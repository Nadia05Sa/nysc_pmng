import { Link, useLocation } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { ROUTES } from '../../types';

export default function RecuperarEnviado() {
  const location = useLocation();
  const email = location.state?.email || 'tu correo';

  return (
    <AuthLayout
      panelTitle="Revisa tu bandeja de entrada"
      panelText="El enlace puede tardar unos minutos. En esta demostración el envío es simulado."
    >
      <div className="pc-alert pc-alert-success" role="status">
        <span aria-hidden="true">✓</span>
        <div>
          <strong style={{ display: 'block', marginBottom: 4 }}>Correo enviado</strong>
          <div>
            Si existe una cuenta asociada a <strong>{email}</strong>, recibirás instrucciones para restablecer tu contraseña.
          </div>
        </div>
      </div>

      <div className="pc-card">
        <h1 className="pc-section-title">Siguiente paso</h1>
        <p className="pc-help" style={{ marginBottom: 16 }}>
          Revisa también la carpeta de spam. Luego vuelve a iniciar sesión con tu nueva contraseña.
        </p>
        <div className="pc-actions">
          <Link to={ROUTES.LOGIN} className="pc-btn pc-btn-primary pc-btn-block">
            Volver a iniciar sesión
          </Link>
          <Link to={ROUTES.RECOVER} className="pc-btn pc-btn-outline pc-btn-block">
            Usar otro correo
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
