export default function Home() {
  return (
    <main className="page">
      <section className="card">
        <header className="hero">
          <h1>Нарисованный человек</h1>
          <p>
            Минималистичная фигура, созданная только при помощи HTML и CSS, с
            тёплой палитрой и мягкими линиями.
          </p>
        </header>
        <div className="illustration">
          <div className="glow" aria-hidden="true" />
          <div className="person" role="img" aria-label="Стиллизованный человек">
            <div className="head">
              <div className="face">
                <span className="eye eye-left" />
                <span className="eye eye-right" />
                <span className="smile" />
              </div>
              <div className="hair" />
            </div>
            <div className="neck" />
            <div className="torso" />
            <div className="arm arm-left">
              <span className="hand" />
            </div>
            <div className="arm arm-right">
              <span className="hand" />
            </div>
            <div className="leg leg-left">
              <span className="foot" />
            </div>
            <div className="leg leg-right">
              <span className="foot" />
            </div>
          </div>
          <svg
            className="sparkles"
            viewBox="0 0 120 120"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <g fill="none" strokeLinecap="round" strokeWidth="3">
              <path
                d="M15 30c6 1 11 5 12 10 1 5-2 10-8 14"
                stroke="var(--sparkle-primary)"
              />
              <path
                d="M110 55c-8 2-14 7-15 13-1 6 3 12 11 16"
                stroke="var(--sparkle-secondary)"
              />
              <path
                d="M60 12l4 10 11 2-9 6 1 11-9-7-9 7 1-11-9-6 11-2z"
                stroke="var(--sparkle-primary)"
              />
              <path
                d="M33 98l3 6 6 1-5 3 1 6-5-4-5 4 1-6-5-3 6-1z"
                stroke="var(--sparkle-tertiary)"
              />
            </g>
          </svg>
        </div>
      </section>
    </main>
  );
}
