# Implementación de Autenticación con Firebase

## 📝 Descripción de los Cambios Realizados

Se ha implementado un sistema completo de **registro e inicio de sesión con Firebase** para la plataforma DimencioG Estudios.

## 🔄 Flujo de Autenticación

### Registro (Sign Up)
1. Usuario completa el formulario con: Nombre, Apellido, Email, Contraseña, Confirmación de Contraseña
2. Se valida en el cliente (email válido, contraseña ≥ 6 caracteres, contraseñas coinciden)
3. Se crea el usuario en **Firebase Authentication** con el email y contraseña
4. Se guardan los datos adicionales en **Firestore** (colección `usuarios`)
5. Se crea una sesión local en `localStorage`
6. El usuario es redirigido al inicio (`index.html`)

### Inicio de Sesión (Sign In)
1. Usuario ingresa email y contraseña
2. Se valida en el cliente (email válido, contraseña ≥ 6 caracteres)
3. Se autentica en **Firebase Authentication**
4. Se buscan los datos del usuario en **Firestore**
5. Si existe, se crea una sesión local en `localStorage`
6. El usuario es redirigido al inicio (`index.html`)
7. Si no existe en Firestore, se muestra error

### Cierre de Sesión (Sign Out)
1. Se ejecuta `firebase.auth().signOut()`
2. Se limpia la sesión local de `localStorage`
3. Se remueve el widget del usuario de la navbar
4. Se remueve el panel de administrador

## 📁 Archivos Creados y Modificados

### Archivos Creados
1. **firebase-config.js** - Configuración de Firebase y CDNs
   - Inicializa Firebase con tus credenciales
   - Debe ser actualizado con tus valores de Firebase Console

2. **FIREBASE_SETUP.md** - Guía paso a paso para configurar Firebase

### Archivos Modificados
1. **auth.js**
   - Reemplazadas funciones `doLogin()` y `doRegister()` con versiones Firebase
   - Actualizada función `logout()` para usar `firebase.auth().signOut()`
   - Ahora interactúa con Firestore para leer/escribir datos de usuarios

2. **login.html**
   - Agregados CDNs de Firebase (app, auth, firestore)
   - Agregada carga de `firebase-config.js` antes de `auth.js`
   - Actualizadas funciones `handleLogin()` y `handleRegister()` para usar Firebase
   - Ahora redirige a `index.html` después de login exitoso

3. **index.html**, **servicios.html**, **contacto.html**, **galeria.html**, **mercancia.html**
   - Agregados CDNs de Firebase
   - Agregada carga de `firebase-config.js` antes de `auth.js`
   - Necesario para que el widget de usuario funcione en todas las páginas

## 🔑 Credenciales de Firebase

Para que el sistema funcione, debes:

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com)
2. Copiar las credenciales
3. Actualizar `firebase-config.js` con tus valores:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

Sigue la guía completa en **FIREBASE_SETUP.md**

## 🗄️ Estructura de la Base de Datos (Firestore)

La colección `usuarios` almacena:

```javascript
{
  uid: string,              // ID único de Firebase Auth
  nombre: string,
  apellido: string,
  email: string,
  role: "cliente" | "administrador",
  fechaRegistro: Timestamp,
  estado: "activo" | "inactivo"
}
```

## 🔒 Validaciones Implementadas

### Cliente
- ✅ Email válido (formato)
- ✅ Contraseña ≥ 6 caracteres
- ✅ Las contraseñas coinciden (en registro)
- ✅ Aceptación de términos (en registro)
- ✅ Todos los campos obligatorios completos

### Servidor (Firebase)
- ✅ Email único en Authentication
- ✅ Contraseña criptografía
- ✅ Documentos únicos en Firestore

## 📱 Sessión Local

La sesión se guarda en `localStorage` con la clave `dimenciog_session`:

```javascript
{
  id: "uid de Firebase",
  name: "Nombre Apellido",
  email: "usuario@email.com",
  role: "cliente" // o "administrador"
}
```

Esto permite que:
- El usuario permanezca logueado al recargar
- Se muestre su nombre en la navbar
- Se habilite el panel de administrador si es admin

## 🛡️ Manejo de Errores

Se manejan estos errores de Firebase:
- `auth/user-not-found` - Usuario no registrado
- `auth/wrong-password` - Contraseña incorrecta
- `auth/email-already-in-use` - Email ya registrado
- `auth/weak-password` - Contraseña muy débil
- `auth/invalid-email` - Formato de email inválido
- `auth/user-disabled` - Cuenta desactivada
- `auth/operation-not-allowed` - Registro deshabilitado

Cada error muestra un mensaje amigable al usuario.

## 🎯 Características

✅ Registro con validación en tiempo real
✅ Inicio de sesión con verificación en BD
✅ Cierre de sesión seguro
✅ Widget de usuario en navbar
✅ Sesión persistente (localStorage)
✅ Roles de usuario (cliente/administrador)
✅ Mensajes de error personalizados
✅ Indicador de carga mientras se procesa
✅ Redireccionamiento automático post-login
✅ Integración con Firestore para datos adicionales

## 🚀 Próximos Pasos (Opcional)

Para mejorar aún más tu implementación:

1. **Recuperación de contraseña**
   ```javascript
   firebase.auth().sendPasswordResetEmail(email)
   ```

2. **Perfil de usuario**
   - Crear página para editar perfil
   - Actualizar documento en Firestore

3. **Verificación de email**
   ```javascript
   user.sendEmailVerification()
   ```

4. **Logout de sesiones activas**
   ```javascript
   firebase.auth().signOut()
   ```

5. **Google/GitHub Login**
   - Usar `GoogleAuthProvider` o `GithubAuthProvider`

## 📞 Soporte

Si encuentras problemas:
1. Revisa la consola del navegador (F12)
2. Verifica Firebase Console para errors
3. Lee FIREBASE_SETUP.md para configuración
4. Comprueba que los CDNs se carguen correctamente

---

¡Implementación completada! 🎉
