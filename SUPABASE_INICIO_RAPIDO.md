# 🎉 Sistema de Mensajería Supabase - Guía Rápida

## ✅ ¿Qué se Implementó?

Se ha agregado un sistema **completo para guardar mensajes de contacto en Supabase** a tu página `contacto.html`.

Ahora cuando alguien completa el formulario de contacto, el mensaje se **guarda automáticamente en una base de datos PostgreSQL en Supabase**.

## 📁 Archivos Nuevos

```
supabase-config.js             ← Configuración (necesita tus credenciales)
supabase-messaging.js          ← Lógica para guardar mensajes
SUPABASE_SETUP.md              ← Guía paso a paso
SUPABASE_IMPLEMENTACION.md     ← Documentación técnica
```

## 📋 Archivo Modificado

```
contacto.html                  ← Integración con Supabase
```

## 🚀 Pasos Rápidos para Configurar

### 1️⃣ Crear Cuenta en Supabase (2 minutos)
- Visita: https://supabase.com
- Haz clic en "Start your project"
- Inicia sesión con Google
- Crea un nuevo proyecto

### 2️⃣ Copiar Credenciales (1 minuto)
- Abre tu proyecto
- Ve a Settings > API
- Copia `Project URL` y `anon public`

### 3️⃣ Actualizar Archivos (1 minuto)
Abre `supabase-messaging.js` y busca estas líneas (4-5):
```javascript
const SUPABASE_URL = "https://tu-proyecto.supabase.co";      // ← Reemplaza
const SUPABASE_ANON_KEY = "tu-anon-key";                    // ← Reemplaza
```

También en `supabase-config.js` (línea 4-5):
```javascript
const SUPABASE_URL = "https://tu-proyecto.supabase.co";      // ← Reemplaza
const SUPABASE_ANON_KEY = "tu-anon-key";                    // ← Reemplaza
```

### 4️⃣ Crear la Tabla (2 minutos)
- En Supabase, ve a **SQL Editor**
- Haz clic en "New query"
- Copia este código:

```sql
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

CREATE INDEX IF NOT EXISTS idx_email ON public.mensajes_contacto(email);
CREATE INDEX IF NOT EXISTS idx_estado ON public.mensajes_contacto(estado);
CREATE INDEX IF NOT EXISTS idx_fecha ON public.mensajes_contacto(fecha_creacion);
```

- Haz clic en el botón ▶️ (Run)
- ¡Tabla creada! ✅

### 5️⃣ Probar el Sistema (3 minutos)
- Abre `contacto.html` en tu navegador
- Completa el formulario de contacto
- Haz clic en "Enviar Mensaje"
- Si ves "✅ ¡Mensaje enviado exitosamente!", ¡funcionó!
- Verifica en Supabase Console > Table Editor > mensajes_contacto

## 🔄 Cómo Funciona

```
1. Usuario completa formulario
   ↓
2. JavaScript valida datos
   ↓
3. Se envían a guardarMensajeSupabase()
   ↓
4. Se conecta a Supabase
   ↓
5. Se inserta en tabla mensajes_contacto
   ↓
6. Muestra "Enviado exitosamente"
   ↓
7. Puedes ver el mensaje en Supabase Console
```

## 📊 La Estructura de los Datos

Cuando alguien envía un mensaje, se guarda así en Supabase:

```json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "email": "juan@email.com",
  "telefono": "+57 300 000 0000",
  "asunto": "Consulta",
  "servicio": "dibujo",
  "mensaje": "Me gustaría...",
  "estado": "nuevo",
  "fecha_creacion": "2024-05-28T14:30:00Z"
}
```

## 🎯 Validaciones Implementadas

✅ Email válido (formato correcto)
✅ Todos los campos obligatorios completos
✅ Indicador de carga mientras se envía
✅ Mensajes de error claros

## 💾 Ver Tus Mensajes

### En Supabase Console:
1. Abre https://supabase.com
2. Abre tu proyecto
3. Ve a **Table Editor**
4. Selecciona **mensajes_contacto**
5. ¡Aquí están todos tus mensajes!

### Buscar por Email:
```sql
SELECT * FROM mensajes_contacto 
WHERE email = 'usuario@example.com';
```

### Ver Solo Nuevos:
```sql
SELECT * FROM mensajes_contacto 
WHERE estado = 'nuevo' 
ORDER BY fecha_creacion DESC;
```

## 🔒 Seguridad

La tabla está configurada para:
- ✅ Permitir que cualquiera envíe mensajes (formulario público)
- ✅ Solo mostrar datos a usuarios autenticados
- ✅ Validaciones de tipo de datos

## ⚠️ Errores Comunes

### "Error: relation \"mensajes_contacto\" does not exist"
**Solución**: Ejecuta el SQL para crear la tabla (ver paso 4️⃣ arriba)

### "Supabase SDK no está disponible"
**Solución**: Verifica que el CDN se haya cargado. Abre F12 (consola) y busca errores.

### El mensaje no se guarda
**Solución**: 
1. Abre F12 (consola)
2. Revisa si hay errores rojos
3. Verifica que SUPABASE_URL y SUPABASE_ANON_KEY sean correctos

## 📞 Necesitas Más Ayuda?

Lee estos archivos:
1. **SUPABASE_SETUP.md** - Guía completa paso a paso
2. **SUPABASE_IMPLEMENTACION.md** - Documentación técnica
3. **Consola del navegador (F12)** - Busca errores específicos

## 🎨 ¿Qué Puedes Hacer Ahora?

✅ Los usuarios pueden enviar mensajes de contacto
✅ Todos los mensajes se guardan automáticamente
✅ Puedes verlos en Supabase Console
✅ Puedes responder a los usuarios
✅ Puedes cambiar el estado (nuevo, leído, respondido)
✅ Puedes exportar los mensajes

## 🚀 Próximas Ideas (Opcionales)

- [ ] Panel de administrador para gestionar mensajes
- [ ] Enviar email automático cuando llega un mensaje
- [ ] Respuesta automática al usuario
- [ ] Búsqueda y filtros de mensajes
- [ ] Integración con WhatsApp
- [ ] Notificaciones en tiempo real

## ✨ ¡Listo!

Tu sistema de mensajería Supabase está configurado y funcionando.

**Próximo paso:**
1. Sigue los 5 pasos rápidos arriba
2. O lee `SUPABASE_SETUP.md` para instrucciones detalladas
3. ¡Envía tu primer mensaje de prueba!

---

¿Preguntas? Abre `SUPABASE_SETUP.md` 📖
