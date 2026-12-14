export function Hero() {
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero-topline mono">
        <span>Independent designer</span>
        <span>Indore, India · {new Date().getFullYear()}</span>
      </div>
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-line" /> Thoughtful design, made human.</p>
        <h1>
          I make digital
          <br />
          feel <em>more human.</em>
        </h1>
        <div className="hero-bottom">
          <p>
            I’m Dipanshu — a UI/UX and product designer building clear, considered experiences
            for people and the teams behind them.
          </p>
          <a className="text-link" href="#work">
            Explore selected work <span aria-hidden="true">↘</span>
          </a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-sun" />
        <div className="art-caption mono">DESIGNING FOR WHAT’S NEXT</div>
        <div className="art-index mono">01 — 04</div>
      </div>
      <div className="hero-scroll mono"><span /> Scroll to explore</div>
    </section>
  );
}
