
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="container">
      <section className="hero">
        <p className="eyebrow">ERROR 404</p>

        <h1>Página no encontrada.</h1>

        <p className="hero-description">
          La dirección que intentás visitar no existe o fue modificada.
        </p>

        <Link to="/" className="crypto-link">
          ← Volver al inicio
        </Link>
      </section>
    </main>
  );
}

export default NotFoundPage;
