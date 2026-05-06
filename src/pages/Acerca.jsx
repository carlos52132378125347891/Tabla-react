import { useAlumnoContext } from "../context/AlumnoContext";

function Acerca() {

  const { alumno } = useAlumnoContext();
  return (
    <div>
      <h1>Acerca de mí</h1>

      <p><strong>Nombre:</strong> {alumno.nombre}</p>
      <p><strong>Carrera:</strong> {alumno.carrera}</p>
      <p><strong>Grupo:</strong> {alumno.grupo}</p>
      <p><strong>Semestre:</strong> {alumno.semestre}</p>

      <p>
        Soy estudiante de licenciatura en informatica

        tengo 21 años 

        me gustan los videojuegos 

        soy delgado 

        me gustan las mujeres 
      </p>
      <h3>Habilidades</h3>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
        <li>mysql</li>
        <li>word</li>
        <li>power point</li>
        <li>c++</li>
      </ul>

      <img
        src="../public\imagen_actividad.jpeg"
        alt="Foto de perfil"
      />
    </div>
  );
}

export default Acerca;