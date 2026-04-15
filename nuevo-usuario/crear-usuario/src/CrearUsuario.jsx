import { useState } from "react";

export function CrearUsuarios() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [confirmarcontraseña, setConfirmarcontraseña] = useState("");

  return (
    <section className="bg-success-subtle min-vh-100 d-flex justify-content-center align-items-center">
      <div className="container p-5 rounded w-100">
        <h1 className="text-center mb-4">LOGIN</h1>

        <form className="d-flex flex-column gap-4">
          <input
            type="text"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            placeholder="Nombre"
            className="form-control form-control-lg"
          />

          <input
            type="text"
            value={apellido}
            onChange={e => setApellido(e.target.value)}
            placeholder="Apellido"
            className="form-control form-control-lg"
          />

          <input
            type="email"
            value={correo}
            onChange={e => setCorreo(e.target.value)}
            placeholder="Correo"
            className="form-control form-control-lg"
          />

          <input
            type="password"
            value={contraseña}
            onChange={e => setContraseña(e.target.value)}
            placeholder="Contraseña"
            className="form-control form-control-lg"
          />

          <input
            type="password"
            value={confirmarcontraseña}
            onChange={e => setConfirmarcontraseña(e.target.value)}
            placeholder="Confirmar Contraseña"
            className="form-control form-control-lg"
          />

          <button type="submit" className="btn btn-primary rounded-pill w-100 py-3">
            Crear Usuario
          </button>
        </form>
      </div>
    </section>
  );
}

export default CrearUsuarios;