import { useEffect, useState } from 'react';
import {
  type VehicleMake,
  type VehicleType,
  getVehicleTypesForMakeId,
} from '../services/vehicleService';
import '../styles/MakeCard.css';

interface MakeCardProps {
  make: VehicleMake;
}

export function MakeCard({ make }: MakeCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [types, setTypes] = useState<VehicleType[]>([]);
  const [loadingTypes, setLoadingTypes] = useState(false);
  const [errorTypes, setErrorTypes] = useState<string | null>(null);

  useEffect(() => {
    if (!showDetails) return;

    const fetchTypes = async () => {
      try {
        setLoadingTypes(true);
        setErrorTypes(null);
        const data = await getVehicleTypesForMakeId(make.MakeId);
        setTypes(data);
      } catch (err) {
        setErrorTypes(err instanceof Error ? err.message : 'Error al cargar tipos');
      } finally {
        setLoadingTypes(false);
      }
    };

    // fetch only if not already loaded
    if (types.length === 0) fetchTypes();
  }, [showDetails, make.MakeId]);

  return (
    <div className="make-card">
      <div className="card-icon">🚙</div>
      <div className="card-content">
        <h3 className="card-title">{make.MakeName}</h3>
        <p className="card-id">ID: {make.MakeId}</p>
      </div>
      <button
        className="card-button"
        onClick={() => setShowDetails((s) => !s)}
        aria-expanded={showDetails}
      >
        {showDetails ? 'Cerrar' : 'Ver más'}
      </button>

      {showDetails && (
        <div className="card-details">
          {loadingTypes ? (
            <p className="details-loading">Cargando tipos...</p>
          ) : errorTypes ? (
            <p className="details-error">Error: {errorTypes}</p>
          ) : types.length > 0 ? (
            <ul className="types-list">
              {types.map((t) => (
                <li key={t.VehicleTypeId} className="type-item">
                  {t.VehicleTypeName}
                </li>
              ))}
            </ul>
          ) : (
            <p className="details-empty">No se encontraron tipos para esta marca.</p>
          )}
        </div>
      )}
    </div>
  );
}
