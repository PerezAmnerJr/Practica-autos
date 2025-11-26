import { useEffect, useState } from 'react';
import { getMakesForCar, type VehicleMake } from '../services/vehicleService';
import '../styles/VehicleMakes.css';
import { MakeCard } from './MakeCard';

export function VehicleMakes() {
  const [makes, setMakes] = useState<VehicleMake[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchMakes = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMakesForCar();
        setMakes(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Error al cargar las marcas'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMakes();
  }, []);



  // Mostrar únicamente estas marcas (en minúsculas para comparación):
  const allowedBrands = ['mazda', 'hyundai', 'peugeot', 'toyota', 'mitsubishi', 'ford', 'chevrolet', 'nissan',];
  const allowedMakes = makes.filter((make) =>
    allowedBrands.includes(make.MakeName.toLowerCase())
  );

  // Aplicar búsqueda sólo dentro de las marcas permitidas
  const filteredAllowedMakes = allowedMakes.filter((make) =>
    make.MakeName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="makes-container">
        <div className="loading">
          <span className="spinner"></span>
          <p>Cargando marcas de vehículos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="makes-container">
        <div className="error">
          <p>Error: {error}</p>
          <button onClick={() => window.location.reload()}>
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="makes-container">
      <h1 className="makes-title">Marcas de Vehículos</h1>

      <div className="search-section">
        <input
          type="text"
          placeholder="Buscar marca..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <p className="results-count">
          Mostrando {filteredAllowedMakes.length} de {allowedMakes.length} marcas
        </p>
      </div>

      <div className="makes-grid">
        {filteredAllowedMakes.length > 0 ? (
          filteredAllowedMakes.map((make) => (
            <MakeCard key={make.MakeId} make={make} />
          ))
        ) : (
          <div className="no-results">
            <p>No se encontraron marcas que coincidan con tu búsqueda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
