const footerLinks = {
  about: ['About DealVolt', 'About Us', 'Contact', 'Careers'],
  support: ['Help Center', 'Returns', 'Shipping', 'Payments'],
  policies: ['Privacy', 'Terms', 'Refund Policy'],
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>ABOUT DEALVOLT</h3>
          <ul>
            {footerLinks.about.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3>CUSTOMER SUPPORT</h3>
          <ul>
            {footerLinks.support.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3>POLICIES</h3>
          <ul>
            {footerLinks.policies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3>FOLLOW US</h3>
          <div className="social-links">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>X</span>
            <span>Youtube</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">© DealVolt — Premium Tech. Insane Prices.</div>
    </footer>
  )
}
