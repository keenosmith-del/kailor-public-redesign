import Wordmark from "./components/brand/Wordmark";

import "./App.css";

export default function App() {
  return (
    <main className="identity-preview">
      <div className="identity-preview__samples">
        <div className="identity-preview__sample">
          <Wordmark size="hero" />

          <p className="identity-preview__caption">Hero wordmark</p>
        </div>

        <div className="identity-preview__sample">
          <Wordmark size="navigation" />

          <p className="identity-preview__caption">Navigation wordmark</p>
        </div>
      </div>
    </main>
  );
}
