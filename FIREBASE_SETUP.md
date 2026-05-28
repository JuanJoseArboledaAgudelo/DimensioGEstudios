# DimencioG Estudios - Guía de Configuración Firebase

Este proyecto utiliza **Firebase** para autenticación y almacenamiento de usuarios. Sigue estos pasos para configurarlo.

## 📋 Requisitos

- Una cuenta de Google
- Acceso a [Firebase Console](https://console.firebase.google.com)

## 🚀 Pasos de Configuración

### 1. Crear un Proyecto en Firebase Console

1. Dirígete a [Firebase Console](https://console.firebase.google.com)
2. Haz clic en **"Crear proyecto"**
3. Ingresa el nombre del proyecto: `DimencioG` (o el que prefieras)
4. Sigue los pasos hasta crear el proyecto

### 2. Obtener las Credenciales de Configuración

1. En Firebase Console, ve a **Configuración del Proyecto** (ícono de engranaje)
2. Selecciona la pestaña **"General"**
3. Desplázate hacia abajo y busca la sección **"Tus aplicaciones"**
4. Haz clic en **"Web"** (si no hay aplicaciones registradas)
5. Registra la aplicación web con el nombre que desees
6. Copia el objeto de configuración que contiene:
   ```javascript
   apiKey
   authDomain
   projectId
   storageBucket
   messagingSenderId
   appId
   ```

### 3. Actualizar firebase-config.js

1. Abre el archivo `firebase-config.js` en tu editor
2. Reemplaza los valores en el objeto `firebaseConfig`:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "tu-messaging-sender-id",
  appId: "tu-app-id"
};
```

### 4. Habilitar Authentication por Email/Contraseña

1. En Firebase Console, ve a **Authentication**
2. Haz clic en la pestaña **"Métodos de inicio de sesión"**
3. Haz clic en **"Email/Contraseña"**
4. Activa ambas opciones:
   - ✅ Correo electrónico/Contraseña
   - ✅ Correo electrónico (sin contraseña)
5. Guarda los cambios

### 5. Crear Colección en Firestore

1. En Firebase Console, ve a **Firestore Database**
2. Haz clic en **"Crear base de datos"**
3. Inicia en modo **"Testing"** (para desarrollo)
4. Selecciona la región más cercana
5. Una vez creada, haz clic en **"Iniciar colección"**
6. Crea una colección llamada **`usuarios`**
7. Agrega una prueba de documento (puedes dejarla vacía o agregar un documento de ejemplo)

### 6. Configurar Reglas de Seguridad de Firestore

En la pestaña **Rules** de Firestore, reemplaza las reglas con:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir lectura/escritura de usuarios si están autenticados
    match /usuarios/{document=**} {
      allow read, write: if request.auth != null;
    }
    // Permitir lectura pública si es necesario
    // allow read: if true;
  }
}
```

Publica las reglas haciendo clic en **"Publicar"**

## ✅ ¿Cómo Verificar que Está Funcionando?

1. Abre la página de login (`login.html`)
2. Intenta **registrarte** con un correo y contraseña
3. Si se crea exitosamente, verás un mensaje de confirmación
4. Intenta **iniciar sesión** con las mismas credenciales
5. Verifica en **Firebase Console > Firestore** que el documento se haya creado en la colección `usuarios`
6. Verifica en **Firebase Console > Authentication** que el usuario aparezca en la lista

## 🔐 Estructura de Datos del Usuario (Firestore)

Cada documento en la colección `usuarios` contiene:

```javascript
{
  uid: "abc123xyz...",          // ID del usuario de Firebase Auth
  nombre: "Juan",
  apellido: "Pérez",
  email: "juan@email.com",
  role: "cliente",              // "cliente" o "administrador"
  fechaRegistro: Timestamp(...),
  estado: "activo"
}
```

## 📝 Notas Importantes

- **Nunca** compartas tu `apiKey` en producción. En un proyecto real, usarías variables de entorno
- Las reglas de seguridad mostradas arriba son para desarrollo. En producción, deberías ser más restrictivo
- Los usuarios pueden cambiar su rol solo si eres administrador de la BD
- Después de registrarse, los usuarios pueden iniciar sesión en cualquier página donde exista el modal de autenticación

## 🐛 Solución de Problemas

### "Firebase no está definido"
- Verifica que los CDNs de Firebase se carguen antes de `auth.js`
- Abre la consola del navegador (F12) y busca errores

### "Error al guardar en Firestore"
- Verifica que la colección `usuarios` exista
- Revisa las reglas de seguridad de Firestore
- Comprueba que el usuario esté autenticado

### "El usuario no puede iniciar sesión"
- Verifica que el usuario se haya registrado (debería aparecer en Firebase Auth)
- Comprueba que el documento se haya creado en Firestore
- Intenta limpiar el almacenamiento local del navegador (F12 > Application > Local Storage)

## 📚 Recursos Útiles

- [Firebase Console](https://console.firebase.google.com)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Database Guide](https://firebase.google.com/docs/firestore)
- [Firebase Authentication Guide](https://firebase.google.com/docs/auth)

---

¡Configuración completada! Tu aplicación DimencioG Estudios ahora está conectada a Firebase. 🎉
