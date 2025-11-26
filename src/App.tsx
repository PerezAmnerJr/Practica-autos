import { useState } from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { VehicleMakes } from './components/VehicleMakes';
import { About } from './components/About';
import { Purchases } from './components/Purchases';

function App() {
  const [currentSection, setCurrentSection] = useState('inicio');
  const clientName = 'Perez Auto Motors'; // Puedes cambiar esto por el nombre del cliente

  const renderContent = () => {
    switch (currentSection) {
      case 'inicio':
        return <Home clientName={clientName} />;
      case 'marcas':
        return <VehicleMakes />;
      case 'acerca':
        return <About />;
      case 'compras':
        return <Purchases />;
      default:
        return <Home clientName={clientName} />;
    }
  };

  return (
    <div className="app">
      <Navbar onNavigate={setCurrentSection} currentSection={currentSection} />
      <main className="app-content">{renderContent()}</main>
    </div>
  );
}

export default App;
