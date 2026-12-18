export default function HeroBanner() {
  return (
    <section className="homepage">
      <div className="container">
        <section className="homepage-hero">
          <img
            src="/images/banners/hero-banner.jpg"
            alt="Premium electronics"
          />

          <div className="hero-content">
            <p className="hero-kicker">
              MEGA ELECTRONICS DEALS
            </p>

            <h1>
              PREMIUM TECH.
              <br />
              INSANE PRICES.
            </h1>

            <p>
              Mega electronics deals with discounts you won't believe.
            </p>

            <div className="hero-actions">
              <button type="button">
                SHOP MEGA DEALS
              </button>

              <span>
                Limited time offers • Free delivery
              </span>
            </div>
          </div>

          <div className="hero-price">
            <span>UP TO</span>
            <strong>99%</strong>
            <small>OFF</small>
          </div>
        </section>
      </div>
    </section>
  );
}