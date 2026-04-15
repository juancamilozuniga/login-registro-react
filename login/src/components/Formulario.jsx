const connection = require('./db');

// Nuevo usuario
const nuevoUsuario = {
  nombre: 'Nuevo Usuario',
  correo: 'nuevo@email.com',
  contrasena: 'pass1234',
  tipo_usuario: 'cliente',
  estado: 'activo',
  puntos: 0
};

function agregarUsuario() {
  const query = `
    INSERT INTO usuario 
    (nombre, correo, contrasena, tipo_usuario, estado, puntos)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  connection.query(query, Object.values(nuevoUsuario), (err, results) => {
    if (err) {
      console.error('❌ Error al agregar usuario:', err);
      return;
    }

    console.log('✅ Usuario agregado con ID:', results.insertId);

    // cerrar conexión correctamente
    connection.end((err) => {
      if (err) console.error('Error cerrando conexión:', err);
    });
  });
}

agregarUsuario();