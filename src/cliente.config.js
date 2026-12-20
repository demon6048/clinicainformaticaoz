// =========================================================================
// ARCHIVO MAESTRO DEL CLIENTE
// Para cada cliente nuevo, solo reemplaza los valores dentro de FIREBASE_CLIENTE
// con el bloque que te entrega Firebase Console.
// =========================================================================

export const FIREBASE_CLIENTE = {
  apiKey: "AIzaSyBHqfhVoux91LaCUnoIj9Bf7K6XNb9P5fw",
  authDomain: "clinicainformaticaoz.firebaseapp.com",
  projectId: "clinicainformaticaoz",
  storageBucket: "clinicainformaticaoz.firebasestorage.app",
  messagingSenderId: "381656377498",
  appId: "1:381656377498:web:9666e7991b95bbdbc61723"
};

export const OPCIONES_CLIENTE = {
  // false = oculta las credenciales y controles técnicos de Firebase al cliente final
  // true  = muestra todo el panel técnico de Firebase (para pruebas tuyas)
  modoDesarrollador: false,

  // Contraseña inicial de acceso (el cliente luego la puede cambiar en Configuración)
  claveInicial: 'admin123'
};