import React from 'react'
import "./footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>Company</h3>
          <a href="#">about us</a>
          <a href="#">blog</a>
          <a href="#">returns</a>
          <a href="#">order status</a>
        </div>

        <div className="footer-section">
          <h3>Info</h3>
          <a href="#">How it works?</a>
          <a href="#">our promises</a>
          <a href="#">FAQ</a>
        </div>

        <div className="footer-section">
          <h3>Contact us</h3>
          <p>📍 123 Main Street, Anytown, USA</p>
          <p>📞 +1 (555) 123-4567</p>
          <p>✉️ TechHeimSupport@gmail.com</p>
        </div>

        <div className="footer-section">
          <h3>Sign up for News and updates</h3>

          <div className="email-box">
            <input type="email" placeholder="E-mail Address" />
            <button>➤</button>
          </div>

          <div className="social">
            <i>🌐</i>
            <i>🐦</i>
            <i>📷</i>
            <i>▶️</i>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="pay">
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/PayPal_logo.svg" alt="" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="" />
        </div>

        <p>© 2023 Tech Heim.</p>

        <div className="links">
          <a href="#">cookie settings</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms and Conditions</a>
          <a href="#">Imprint</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
