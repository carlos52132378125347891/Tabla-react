import { useAlumnoContext } from "../context/AlumnoContext";

function PerfilResumen() {
  const { alumno } = useAlumnoContext();

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", marginTop: "20px", borderRadius: "8px" }}>
      <h2>Resumen del perfil</h2>
      <p><strong>Estudiante:</strong> {alumno.nombre}</p>
      <p><strong>Carrera:</strong> {alumno.carrera}</p>
    </div>
  );
}

export default PerfilResumen;