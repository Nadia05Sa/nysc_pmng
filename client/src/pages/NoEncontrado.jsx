import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../types';

export default function NoEncontrado() {
  const navigate = useNavigate();

  return (
    <div className="pc-app">
      <div className="pc-auth">
        <div className="pc-card">
          <h1 className="pc-title" style={{ fontSize: 24 }}>Página no encontrada</h1>
          <p className="pc-subtitle">
            La ruta no existe o ya no está disponible. Puedes volver a la bienvenida.
          </p>
          <button
            type="button"
            className="pc-btn pc-btn-primary pc-btn-block"
            onClick={() => navigate(ROUTES.WELCOME)}
          >
            Ir a bienvenida
          </button>
        </div>
      </div>
    </div>
  );
}
