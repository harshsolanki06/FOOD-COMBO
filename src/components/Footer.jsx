export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>
            🍽️ Food<span>Compare</span>
          </h3>
          <p>
            India's smartest food delivery price comparison platform. Compare prices
            across Zomato, Swiggy and more to find the best deals on your favourite
            food.
          </p>
        </div>

        <div className="footer-links">
          <h4>Product</h4>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#pricing">Premium</a>
          <a href="#api">API Access</a>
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
          <a href="#contact">Contact Us</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 FoodCompare. All rights reserved.</p>
        <p>Made with 🧡 in India</p>
      </div>
    </footer>
  );
}
