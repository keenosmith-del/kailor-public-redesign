import Wordmark from "./components/brand/Wordmark";

import "./App.css";

export default function App() {
  return (
    <main className="identity-preview">
      <div className="identity-preview__samples">
        <div className="identity-preview__sample">
          <Wordmark size="hero" />

          <div className="hero-introduction">
            <h1 className="hero-heading">
              technology consultancy and engineering.
            </h1>

            <p className="hero-description">
              We work with organisations across industries to understand
              business challenges, define technology strategies and engineer
              solutions from concept through implementation.
            </p>
          </div>
        </div>

        <div className="identity-preview__sample">
          <Wordmark size="navigation" />

          <p className="identity-preview__caption">Navigation wordmark</p>
        </div>
      </div>
    </main>
  );
}
