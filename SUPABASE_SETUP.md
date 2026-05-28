# DimencioG Estudios - Guía de Configuración Supabase

Este proyecto utiliza **Supabase** para guardar los mensajes de contacto. Sigue estos pasos para configurarlo.

## 📋 Requisitos

- Una cuenta de Google
- Acceso a [Supabase Console](https://supabase.com)

## 🚀 Pasos de Configuración

### 1. Crear un Proyecto en Supabase Console

1. Dirígete a [Supabase](https://supabase.com)
2. Haz clic en **"Start your project"** o inicia sesión
3. Haz clic en **"New project"**
4. Ingresa los datos:
   - **Name**: `dimenciog` (o el que prefieras)
   - **Database Password**: Crea una contraseña fuerte
   - **Region**: Selecciona la región más cercana a tu ubicación
5. Haz clic en **"Create new project"**
6. Espera a que se cree (toma unos minutos)

### 2. Obtener las Credenciales

1. Una vez creado el proyecto, ve a **Settings > API**
2. En la sección **Project API keys**, copia:
   - `Project URL` → esto es tu `SUPABASE_URL`
   - `anon public` → esto es tu `SUPABASE_ANON_KEY`

### 3. Actualizar supabase-messaging.js y supabase-config.js

Abre ambos archivos y reemplaza:

**En `supabase-messaging.js` (línea 4-5):**
```javascript
const SUPABASE_URL = "https://tu-proyecto.supabase.co";
const SUPABASE_ANON_KEY = "tu-anon-key";
```

**En `supabase-config.js` (línea 4-5):**
```javascript
const SUPABASE_URL = "https://tu-proyecto.supabase.co";
const SUPABASE_ANON_KEY = "tu-anon-key";
```

Con tus valores reales de Supabase.

### 4. Crear la Tabla de Mensajes en Supabase

1. En Supabase Console, ve a **SQL Editor**
2. Haz clic en **"New query"**
3. Copia y pega este SQL:

```sql
-- Crear tabla mensajes_contacto
CREATE TABLE IF NOT EXISTS public.mensajes_contacto (
  id bigserial PRIMARY KEY,
  nombre text NOT NULL,
  email text NOT NULL,
  telefono text,
  asunto text NOT NULL,
  servicio text,
  mensaje text NOT NULL,
  estado text DEFAULT 'nuevo',
  fecha_creacion timestamp with time zone DEFAULT now(),
  fecha_leida timestamp with time zone,
  respuesta text,
  created_at timestamp with time zone DEFAULT now()
);

-- Agregar índices para búsquedas rápidas
CREATE INDEX IF NOT EXISTS idx_email ON public.mensajes_contacto(email);
CREATE INDEX IF NOT EXISTS idx_estado ON public.mensajes_contacto(estado);
CREATE INDEX IF NOT EXISTS idx_fecha ON public.mensajes_contacto(fecha_creacion);
```

4. Haz clic en **"Run"** (botón ▶️)
5. Verifica que se haya creado exitosamente

### 5. Configurar Políticas de Seguridad (RLS)

1. Ve a **Authentication > Policies**
2. Selecciona la tabla `mensajes_contacto`
3. Haz clic en **"New Policy"**
4. Crea una política:
   - **Nome**: `Allow insert for everyone`
   - **Privilegio**: `INSERT`
   - **Roles**: `Public`
   - **Expresión**: Dejar en blanco o `true`
5. Haz clic en **"Review"** y luego **"Save policy"**

**Opcional**: Para que solo usuarios autenticados puedan ver sus mensajes:
```sql
-- Política SELECT
CREATE POLICY "Users can view their own messages"
ON public.mensajes_contacto
FOR SELECT
USING (
  auth.email() = email
);
```

### 6. Verificar Conexión

1. Abre `contacto.html` en tu navegador
2. Abre la consola (F12)
3. Completa y envía el formulario
4. Deberías ver en la consola: **"✅ Supabase inicializado correctamente"** y **"✅ Mensaje guardado en Supabase"**

### 7. Ver Mensajes en Supabase

1. En Supabase Console, ve a **Table Editor**
2. Selecciona `mensajes_contacto`
3. ¡Deberías ver tu mensaje aquí!

## 🔐 Estructura de la Tabla

```
id              | bigserial    | ID único (auto-incremento)
nombre          | text         | Nombre del remitente
email           | text         | Email del remitente
telefono        | text         | Teléfono (opcional)
asunto          | text         | Asunto del mensaje
servicio        | text         | Tipo de servicio solicitado
mensaje         | text         | Contenido del mensaje
estado          | text         | Estado: 'nuevo', 'leído', 'respondido'
fecha_creacion  | timestamp    | Fecha/hora de envío
fecha_leida     | timestamp    | Fecha/hora de lectura
respuesta       | text         | Respuesta del administrador
created_at      | timestamp    | Timestamp del servidor
```

## 📝 Estados de los Mensajes

- **nuevo**: Mensaje recién recibido
- **leído**: El administrador ha leído el mensaje
- **respondido**: Se ha enviado una respuesta al usuario

## 🛡️ Reglas de Seguridad Recomendadas

Para **producción**, restringe el acceso:

```sql
-- Solo permitir inserts (para el formulario público)
CREATE POLICY "Allow anonymous inserts"
ON public.mensajes_contacto
FOR INSERT
TO public
WITH CHECK (true);

-- Lectura solo para autenticados
CREATE POLICY "Authenticated users can read messages"
ON public.mensajes_contacto
FOR SELECT
TO authenticated
USING (true);
```

## 🧪 Probar Desde la Consola

Abre la consola del navegador (F12) y ejecuta:

```javascript
// Verificar que Supabase está listo
await initSupabase();

// Guardar un mensaje de prueba
await guardarMensajeSupabase({
    nombre: "Juan Test",
    email: "test@example.com",
    telefono: "300 000 0000",
    asunto: "Prueba",
    servicio: "dibujo",
    mensaje: "Este es un mensaje de prueba"
});
```

## 📊 Consultas Útiles en SQL

### Ver todos los mensajes nuevos
```sql
SELECT * FROM mensajes_contacto 
WHERE estado = 'nuevo' 
ORDER BY fecha_creacion DESC;
```

### Ver mensajes por email
```sql
SELECT * FROM mensajes_contacto 
WHERE email = 'usuario@example.com' 
ORDER BY fecha_creacion DESC;
```

### Actualizar estado de un mensaje
```sql
UPDATE mensajes_contacto 
SET estado = 'leído' 
WHERE id = 1;
```

### Contar mensajes no leídos
```sql
SELECT COUNT(*) as sin_leer 
FROM mensajes_contacto 
WHERE estado = 'nuevo';
```

## 🔐 Variables de Entorno (Para Producción)

En un proyecto real, usa variables de entorno:

**`.env.local`**
```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

Luego, en tu código:
```javascript
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
```

## 🐛 Solución de Problemas

| Problema | Solución |
|----------|----------|
| "Supabase SDK no está disponible" | Verifica que el CDN se cargue antes de `supabase-messaging.js` |
| "Error: relation \"mensajes_contacto\" does not exist" | Ejecuta el SQL para crear la tabla |
| "Permission denied" | Verifica las políticas de seguridad (RLS) |
| El mensaje no se guarda | Abre F12, mira la consola para errores específicos |
| "CORS error" | Configura CORS en Supabase Settings > API |

## 📞 Recursos Útiles

- [Supabase Console](https://supabase.com)
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [SQL Editor Guide](https://supabase.com/docs/guides/sql)

---

¡Configuración completada! Tu formulario de contacto ahora guarda mensajes en Supabase. 🎉
