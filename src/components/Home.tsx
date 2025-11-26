import "../styles/Home.css";
import grupoQLogo from "../assets/grupo-q-logo.jpg";   // tu logo Grupo Q
import cheryBg from "../assets/chery-bg.jpg";          // fondo CHERY

interface HomeProps {
  clientName: string;
}

export function Home({ clientName }: HomeProps) {
  return (
    <div
      className="home-container"
      style={{
        backgroundImage: `url(${cheryBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="home-content">
        <div className="logo-section">
          <img src={grupoQLogo} alt="Logo Grupo Q" className="logo-image" />
        </div>

        <h1 className="home-title">Innovación</h1>

        <div className="client-section">
          <p className="client-label">CLIENTE:</p>
          <p className="client-name">{clientName}</p>
        </div>

        <div className="welcome-message">
          <p>Bienvenido a nuestra plataforma de información de vehículos.</p>
        </div>
      </div>
    </div>
  );
}
