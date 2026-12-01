import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Logo />
        <nav className="nav-links" aria-label="Sections">
          <a href="#probleme">Le problème</a>
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#hors-ligne">Hors ligne</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#telecharger" className="btn btn-small">
          Télécharger
        </a>
      </div>
    </header>
  );
}
