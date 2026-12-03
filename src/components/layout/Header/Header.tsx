import Wordmark from "../../brand/Wordmark";

import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <a href="/" aria-label="kailor home">
        <Wordmark size="navigation" />
      </a>
    </header>
  );
}
