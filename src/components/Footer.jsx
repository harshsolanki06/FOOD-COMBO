export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>🍽️ Food Combo</h3>
          <p>
            Your AI Food Decision Engine. Compare prices across Zomato and Swiggy,
            find the best deals, and save money on every order — powered by smart data.
          </p>
        </div>

        <div className="footer-links">
          <h4>Product</h4>
          <a href="#hero">Home</a>
          <a href="#battle-section">Food Battles</a>
          <a href="#combo-section">Combo Finder</a>
          <a href="#savings-section">Savings Tracker</a>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <a href="#about">About Us</a>
          <a href="#careers">Careers</a>
          <a href="#blog">Blog</a>
          <a href="#press">Press Kit</a>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <a href="#help">Help Center</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Food Combo. Your AI Food Decision Engine.</p>
        <p>Made with 💚 in India</p>
      </div>
    </footer>
  );
}
