import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link> {' | '}
      <Link to="/apropos">À propos</Link> {' | '}
      <Link to="/contact">Contact</Link> {' | '}
      <Link to="/inscription">Inscription</Link> {' | '}
      <Link to="/profil/1">Profil</Link>
    </nav>
  );
}
