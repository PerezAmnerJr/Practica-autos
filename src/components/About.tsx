import '../styles/About.css';

export function About() {
  return (
    <div className="about-container">
      <h1>Acerca de</h1>
      <div className="about-content">
        <p>
          Esta aplicación utiliza la API de NHTSA (National Highway Traffic
          Safety Administration) para mostrar información sobre marcas de
          vehículos.
        </p>
        <p>
          La API proporciona datos sobre vehículos disponibles para un tipo
          específico de vehículo (en este caso, automóviles).
        </p>
        <div className="about-section">
          <h3>Características:</h3>
          <ul>
            <li>Visualización de marcas de vehículos</li>
            <li>Búsqueda y filtrado de marcas</li>
            <li>Interfaz moderna y responsiva</li>
          </ul>
        </div>
        <div className="about-section">
          <h3>Fuente de datos:</h3>
          <p>
            <a
              href="https://vpic.nhtsa.dot.gov/api/"
              target="_blank"
              rel="noopener noreferrer"
            >
              API VPIC - NHTSA
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
