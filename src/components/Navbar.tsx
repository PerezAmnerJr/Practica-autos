import { useState } from 'react';
import '../styles/Navbar.css';

interface NavbarProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export function Navbar({ onNavigate, currentSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavClick = (section: string) => {
    onNavigate(section);
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="brand-icon">🚗</span>
          <span className="brand-text">AutoAPI</span>
        </div>

        <button
          className={`hamburger ${isOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <li>
            <button
              className={`nav-link ${currentSection === 'inicio' ? 'active' : ''}`}
              onClick={() => handleNavClick('inicio')}
            >
              Inicio
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentSection === 'marcas' ? 'active' : ''}`}
              onClick={() => handleNavClick('marcas')}
            >
              Marcas de vehículos
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentSection === 'acerca' ? 'active' : ''}`}
              onClick={() => handleNavClick('acerca')}
            >
              Acerca de
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentSection === 'compras' ? 'active' : ''}`}
              onClick={() => handleNavClick('compras')}
            >
              Compras
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
