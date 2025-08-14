import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, 
  FaGavel, 
  FaShieldAlt, 
  FaUserCheck, 
  FaExclamationTriangle,
  FaCreditCard,
  FaTruck,
  FaEnvelope
} from 'react-icons/fa';
import './Terms.css';

const Terms = () => {
  const lastUpdated = "January 25, 2024";
  const effectiveDate = "January 1, 2024";

  return (
    <div className="terms-page">
      <div className="container">
        {/* Header */}
        <div className="terms-header">
          <Link to="/" className="back-link">
            <FaArrowLeft />
            Back to Home
          </Link>
          <div className="header-content">
            <h1>
              <FaGavel />
              Terms & Conditions
            </h1>
            <p className="subtitle">LumiBella Jewelry - Legal Terms of Service</p>
            <div className="dates-info">
              <span>Effective Date: {effectiveDate}</span>
              <span>Last Updated: {lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="table-of-contents">
          <h2>Table of Contents</h2>
          <nav className="toc-nav">
            <a href="#acceptance">1. Acceptance of Terms</a>
            <a href="#description">2. Description of Service</a>
            <a href="#user-accounts">3. User Accounts</a>
            <a href="#products-orders">4. Products & Orders</a>
            <a href="#payment-pricing">5. Payment & Pricing</a>
            <a href="#shipping-delivery">6. Shipping & Delivery</a>
            <a href="#returns-refunds">7. Returns & Refunds</a>
            <a href="#intellectual-property">8. Intellectual Property</a>
            <a href="#user-conduct">9. User Conduct</a>
            <a href="#privacy">10. Privacy Policy</a>
            <a href="#disclaimers">11. Disclaimers</a>
            <a href="#limitation-liability">12. Limitation of Liability</a>
            <a href="#termination">13. Termination</a>
            <a href="#governing-law">14. Governing Law</a>
            <a href="#contact">15. Contact Information</a>
          </nav>
        </div>

        {/* Terms Content */}
        <div className="terms-content">
          {/* Section 1 */}
          <section id="acceptance" className="terms-section">
            <h2>
              <FaUserCheck />
              1. Acceptance of Terms
            </h2>
            <p>
              Welcome to LumiBella Jewelry. By accessing or using our website, mobile application, 
              or services, you agree to be bound by these Terms & Conditions ("Terms"). If you do 
              not agree to these Terms, please do not use our services.
            </p>
            <p>
              These Terms constitute a legally binding agreement between you and LumiBella Jewelry 
              ("we," "us," or "our"). Your use of our services indicates your acceptance of these 
              Terms and our Privacy Policy.
            </p>
          </section>

          {/* Section 2 */}
          <section id="description" className="terms-section">
            <h2>
              <FaShieldAlt />
              2. Description of Service
            </h2>
            <p>
              LumiBella Jewelry operates an e-commerce platform specializing in fine jewelry, 
              including but not limited to:
            </p>
            <ul>
              <li>Diamond jewelry (rings, necklaces, earrings, bracelets)</li>
              <li>Gold and silver jewelry</li>
              <li>Precious and semi-precious gemstone jewelry</li>
              <li>Custom jewelry design services</li>
              <li>Jewelry repair and maintenance services</li>
            </ul>
            <p>
              We reserve the right to modify, suspend, or discontinue any aspect of our services 
              at any time without prior notice.
            </p>
          </section>

          {/* Section 3 */}
          <section id="user-accounts" className="terms-section">
            <h2>
              <FaUserCheck />
              3. User Accounts
            </h2>
            <h3>Account Registration</h3>
            <p>
              To make purchases or access certain features, you must create an account. You agree to:
            </p>
            <ul>
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and update your account information</li>
              <li>Keep your password secure and confidential</li>
              <li>Accept responsibility for all activities under your account</li>
            </ul>
            
            <h3>Account Security</h3>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials. 
              Notify us immediately if you suspect unauthorized access to your account.
            </p>
          </section>

          {/* Section 4 */}
          <section id="products-orders" className="terms-section">
            <h2>
              <FaTruck />
              4. Products & Orders
            </h2>
            <h3>Product Information</h3>
            <p>
              We strive to display accurate product information, including:
            </p>
            <ul>
              <li>Product descriptions and specifications</li>
              <li>High-quality product images</li>
              <li>Pricing and availability</li>
              <li>Gemstone certifications where applicable</li>
            </ul>
            
            <h3>Order Process</h3>
            <p>
              When you place an order:
            </p>
            <ul>
              <li>Your order constitutes an offer to purchase</li>
              <li>We may accept or decline your order at our discretion</li>
              <li>Order confirmation does not guarantee product availability</li>
              <li>We reserve the right to limit quantities</li>
            </ul>
            
            <h3>Product Availability</h3>
            <p>
              All products are subject to availability. In case of unavailability, we will:
            </p>
            <ul>
              <li>Notify you promptly</li>
              <li>Offer suitable alternatives</li>
              <li>Process a full refund if no alternatives are acceptable</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section id="payment-pricing" className="terms-section">
            <h2>
              <FaCreditCard />
              5. Payment & Pricing
            </h2>
            <h3>Pricing</h3>
            <p>
              All prices are displayed in Indian Rupees (INR) and include applicable taxes unless 
              otherwise stated. Prices may change without notice, but changes will not affect 
              orders already confirmed.
            </p>
            
            <h3>Payment Methods</h3>
            <p>We accept the following payment methods:</p>
            <ul>
              <li>Credit/Debit Cards (Visa, MasterCard, RuPay)</li>
              <li>UPI (Unified Payments Interface)</li>
              <li>Net Banking</li>
              <li>Digital Wallets</li>
              <li>Cash on Delivery (for eligible orders)</li>
            </ul>
            
            <h3>Payment Security</h3>
            <p>
              All payment transactions are processed through secure, encrypted connections. 
              We do not store your complete payment information on our servers.
            </p>
          </section>

          {/* Section 6 */}
          <section id="shipping-delivery" className="terms-section">
            <h2>
              <FaTruck />
              6. Shipping & Delivery
            </h2>
            <h3>Shipping Policy</h3>
            <p>
              We offer shipping across India with the following terms:
            </p>
            <ul>
              <li>Free shipping on orders above ₹2,000</li>
              <li>Standard delivery: 3-7 business days</li>
              <li>Express delivery: 1-3 business days (additional charges apply)</li>
              <li>Special handling for high-value items</li>
            </ul>
            
            <h3>Delivery Terms</h3>
            <ul>
              <li>Delivery requires signature confirmation</li>
              <li>We are not responsible for delays due to unforeseen circumstances</li>
              <li>Risk of loss transfers to you upon delivery</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section id="returns-refunds" className="terms-section">
            <h2>
              <FaArrowLeft />
              7. Returns & Refunds
            </h2>
            <h3>Return Policy</h3>
            <p>
              We offer a 30-day return policy with the following conditions:
            </p>
            <ul>
              <li>Items must be in original condition</li>
              <li>Original packaging and certificates must be included</li>
              <li>Custom-made items are non-returnable</li>
              <li>Return shipping costs may apply</li>
            </ul>
            
            <h3>Refund Process</h3>
            <p>
              Refunds will be processed within 5-7 business days after we receive and inspect 
              the returned item. Refunds will be issued to the original payment method.
            </p>
            
            <p>
              For detailed return instructions, please refer to our 
              <Link to="/returns" className="inline-link">Returns Policy</Link>.
            </p>
          </section>

          {/* Section 8 */}
          <section id="intellectual-property" className="terms-section">
            <h2>
              <FaShieldAlt />
              8. Intellectual Property
            </h2>
            <p>
              All content on our website, including but not limited to text, graphics, logos, 
              images, and software, is the property of LumiBella Jewelry and is protected by 
              copyright, trademark, and other intellectual property laws.
            </p>
            <p>
              You may not reproduce, distribute, modify, or create derivative works of our 
              content without our express written permission.
            </p>
          </section>

          {/* Section 9 */}
          <section id="user-conduct" className="terms-section">
            <h2>
              <FaExclamationTriangle />
              9. User Conduct
            </h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use our services for any illegal or unauthorized purpose</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Interfere with or disrupt our services</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Post false, misleading, or defamatory content</li>
              <li>Engage in fraudulent activities</li>
            </ul>
          </section>

          {/* Section 10 */}
          <section id="privacy" className="terms-section">
            <h2>
              <FaShieldAlt />
              10. Privacy Policy
            </h2>
            <p>
              Your privacy is important to us. Our Privacy Policy explains how we collect, use, 
              and protect your personal information. By using our services, you consent to the 
              collection and use of your information as described in our 
              <Link to="/privacy" className="inline-link">Privacy Policy</Link>.
            </p>
          </section>

          {/* Section 11 */}
          <section id="disclaimers" className="terms-section">
            <h2>
              <FaExclamationTriangle />
              11. Disclaimers
            </h2>
            <h3>Service Availability</h3>
            <p>
              Our services are provided "as is" and "as available." We do not guarantee 
              uninterrupted or error-free service.
            </p>
            
            <h3>Product Information</h3>
            <p>
              While we strive for accuracy, we do not warrant that product descriptions, 
              pricing, or other content is accurate, complete, or error-free.
            </p>
            
            <h3>Third-Party Services</h3>
            <p>
              We are not responsible for third-party services, including payment processors 
              and shipping carriers.
            </p>
          </section>

          {/* Section 12 */}
          <section id="limitation-liability" className="terms-section">
            <h2>
              <FaShieldAlt />
              12. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, LumiBella Jewelry shall not be liable for:
            </p>
            <ul>
              <li>Indirect, incidental, or consequential damages</li>
              <li>Loss of profits, data, or business opportunities</li>
              <li>Damages exceeding the amount paid for the product or service</li>
            </ul>
          </section>

          {/* Section 13 */}
          <section id="termination" className="terms-section">
            <h2>
              <FaTimes />
              13. Termination
            </h2>
            <p>
              We may terminate or suspend your account and access to our services immediately, 
              without prior notice, for conduct that we believe violates these Terms or is 
              harmful to other users, us, or third parties.
            </p>
          </section>

          {/* Section 14 */}
          <section id="governing-law" className="terms-section">
            <h2>
              <FaGavel />
              14. Governing Law
            </h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of India. 
              Any disputes arising under these Terms shall be subject to the exclusive 
              jurisdiction of the courts in Mumbai, Maharashtra.
            </p>
          </section>

          {/* Section 15 */}
          <section id="contact" className="terms-section">
            <h2>
              <FaEnvelope />
              15. Contact Information
            </h2>
            <p>
              If you have any questions about these Terms & Conditions, please contact us:
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <strong>Email:</strong>
                <a href="mailto:legal@lumibella.com">legal@lumibella.com</a>
              </div>
              <div className="contact-item">
                <strong>Phone:</strong>
                <a href="tel:+91-1234567890">+91-1234567890</a>
              </div>
              <div className="contact-item">
                <strong>Address:</strong>
                <span>
                  LumiBella Jewelry Pvt. Ltd.<br />
                  123 Jewelry District<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="terms-footer">
          <div className="footer-links">
            <Link to="/privacy" className="footer-link">Privacy Policy</Link>
            <Link to="/returns" className="footer-link">Returns Policy</Link>
            <Link to="/contact" className="footer-link">Contact Us</Link>
          </div>
          <p className="footer-note">
            These terms are subject to change. We recommend reviewing them periodically.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
