import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [zarafat, setZarafat] = useState(null);
  const [error, setError] = useState(false);
  const [yenile, setYenile] = useState(0);

  useEffect(() => {
    let ignore = false;

    fetch("https://v2.jokeapi.dev/joke/Any?safe-mode")
      .then((res) => res.json())
      .then((data) => {
        if (ignore) return;
        if (data.error) {
          setError(true);
        } else {
          setZarafat(data);
        }
        setLoading(false);
      })
      .catch(() => {
        if (ignore) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [yenile]);

  const restart = () => {
    setLoading(true);
    setError(false);
    setYenile((p) => p + 1);
  };

  return (
    <main className="wrap">
      <section className="card">
        <header className="card__head">
          <span className="card__badge">😂 Random Joke</span>
          <h1 className="card__title">Zarafat Yarat</h1>
          <p className="card__sub">Hər düyməyə toxunduqda yeni bir zarafat</p>
        </header>

        <div className="card__body">
          {loading && (
            <div className="state state--loading">
              <span className="spinner" />
              <p>Zarafat yüklənir...</p>
            </div>
          )}

          {!loading && error && (
            <div className="state state--error">
              <p>😢 Zarafat tapılmadı. Yenidən cəhd et.</p>
            </div>
          )}

          {!loading && !error && zarafat && (
            <article key={yenile} className="joke">
              {zarafat.type === "single" ? (
                <p className="joke__single">{zarafat.joke}</p>
              ) : (
                <>
                  <p className="joke__setup">{zarafat.setup}</p>
                  <p className="joke__punch">{zarafat.delivery}</p>
                </>
              )}
            </article>
          )}
        </div>

        <footer className="card__foot">
          <button className="btn" onClick={restart} disabled={loading}>
            {loading ? "Yüklənir..." : "🎲 Başqa zarafat"}
          </button>
        </footer>
      </section>
    </main>
  );
}
