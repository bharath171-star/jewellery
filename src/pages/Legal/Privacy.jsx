import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, 
  FaShieldAlt, 
  FaUserShield, 
  FaDatabase, 
  FaLock,
  FaCookieBite,
  FaEnvelope,
  FaExclamationTriangle,
  FaGlobe,
  FaUserCheck
} from 'react-icons/fa';
import './Privacy.css';

const Privacy = () => {
  const lastUpdated = "January 25, 2024";
  const effectiveDate = "January 1, 2024";

  return (
    <div className="privacy-page">
      <div className="container">
        {/* Header */}
        <div className="privacy-header">
          <Link to="/" className="back-link">
            <FaArrowLeft />
            Back to Home
          </Link>
          <div className="header-content">
            <h1>
              <FaShieldAlt />
              Privacy Policy
            </h1>
            <p className="subtitle">LumiBella Jewelry - Privacy & Data Protection</p>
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
            <a href="#introduction">1. Introduction</a>
            <a href="#information-collection">2. Information We Collect</a>
            <a href="#information-use">3. How We Use Your Information</a>
            <a href="#information-sharing">4. Information Sharing</a>
            <a href="#data-security">5. Data Security</a>
            <a href="#cookies">6. Cookies & Tracking</a>
            <a href="#user-rights">7. Your Rights</a>
            <a href="#data-retention">8. Data Retention</a>
            <a href="#children-privacy">9. Children's Privacy</a>
            <a href="#international-users">10. International Users</a>
            <a href="#policy-changes">11. Policy Changes</a>
            <a href="#contact">12. Contact Information</a>
          </nav>
        </div>

        {/* Privacy Content */}
        <div className="privacy-content">
          {/* Section 1 */}
          <section id="introduction" className="privacy-section">
            <h2>
              <FaUserShield />
              1. Introduction
            </h2>
            <p>
              Welcome to LumiBella Jewelry. We are committed to protecting your privacy and 
              ensuring the security of your personal information. This Privacy Policy explains 
              how we collect, use, disclose, and safeguard your information when you use our 
              website, mobile application, or services.
            </p>
            <p>
              By using our services, you consent to the data practices described in this policy. 
              If you do not agree with the practices described in this policy, please do not 
              use our services.
            </p>
            <div className="highlight-box">
              <FaLock />
              <div>
                <h4>Our Commitment</h4>
                <p>We are committed to transparency in our data practices and protecting your privacy rights.</p>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section id="information-collection" className="privacy-section">
            <h2>
              <FaDatabase />
              2. Information We Collect
            </h2>
            
            <h3>2.1 Personal Information</h3>
            <p>We may collect the following personal information:</p>
            <ul>
              <li><strong>Contact Information:</strong> Name, email address, phone number, mailing address</li>
              <li><strong>Account Information:</strong> Username, password, profile preferences</li>
              <li><strong>Payment Information:</strong> Credit card details, billing address, payment history</li>
              <li><strong>Order Information:</strong> Purchase history, shipping addresses, product preferences</li>
              <li><strong>Identity Verification:</strong> Government-issued ID for high-value purchases</li>
            </ul>

            <h3>2.2 Automatically Collected Information</h3>
            <p>We automatically collect certain information when you use our services:</p>
            <ul>
              <li><strong>Device Information:</strong> IP address, browser type, device identifiers</li>
              <li><strong>Usage Information:</strong> Pages visited, time spent, click patterns</li>
              <li><strong>Location Information:</strong> General location based on IP address</li>
              <li><strong>Cookies & Tracking:</strong> Information collected through cookies and similar technologies</li>
            </ul>

            <h3>2.3 Information from Third Parties</h3>
            <p>We may receive information from:</p>
            <ul>
              <li>Payment processors and financial institutions</li>
              <li>Shipping and logistics partners</li>
              <li>Social media platforms (if you choose to connect)</li>
              <li>Marketing and analytics services</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section id="information-use" className="privacy-section">
            <h2>
              <FaUserCheck />
              3. How We Use Your Information
            </h2>
            
            <h3>3.1 Primary Uses</h3>
            <p>We use your information to:</p>
            <ul>
              <li><strong>Process Orders:</strong> Handle purchases, payments, and deliveries</li>
              <li><strong>Customer Service:</strong> Respond to inquiries and provide support</li>
              <li><strong>Account Management:</strong> Create and maintain your account</li>
              <li><strong>Communication:</strong> Send order updates, newsletters, and promotional offers</li>
              <li><strong>Security:</strong> Prevent fraud and protect our services</li>
            </ul>

            <h3>3.2 Personalization</h3>
            <p>We may use your information to:</p>
            <ul>
              <li>Recommend products based on your preferences</li>
              <li>Customize your shopping experience</li>
              <li>Show relevant content and advertisements</li>
              <li>Analyze user behavior to improve our services</li>
            </ul>

            <h3>3.3 Legal and Business Purposes</h3>
            <p>We may use your information to:</p>
            <ul>
              <li>Comply with legal obligations and regulations</li>
              <li>Enforce our Terms & Conditions</li>
              <li>Protect our rights and interests</li>
              <li>Conduct business analysis and reporting</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="information-sharing" className="privacy-section">
            <h2>
              <FaGlobe />
              4. Information Sharing
            </h2>
            
            <h3>4.1 Service Providers</h3>
            <p>We may share your information with trusted third-party service providers:</p>
            <ul>
              <li><strong>Payment Processors:</strong> To process payments and prevent fraud</li>
              <li><strong>Shipping Partners:</strong> To deliver your orders</li>
              <li><strong>Technology Providers:</strong> To maintain and improve our platform</li>
              <li><strong>Marketing Services:</strong> To send communications (with your consent)</li>
            </ul>

            <h3>4.2 Legal Requirements</h3>
            <p>We may disclose your information when required by law or to:</p>
            <ul>
              <li>Comply with legal processes or government requests</li>
              <li>Protect our rights, property, or safety</li>
              <li>Investigate potential violations of our terms</li>
              <li>Prevent fraud or other illegal activities</li>
            </ul>

            <h3>4.3 Business Transfers</h3>
            <p>
              In the event of a merger, acquisition, or sale of assets, your information may be 
              transferred as part of the business transaction, subject to confidentiality agreements.
            </p>

            <div className="highlight-box warning">
              <FaExclamationTriangle />
              <div>
                <h4>We Never Sell Personal Data</h4>
                <p>We do not sell, rent, or trade your personal information to third parties for their marketing purposes.</p>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section id="data-security" className="privacy-section">
            <h2>
              <FaLock />
              5. Data Security
            </h2>
            
            <h3>5.1 Security Measures</h3>
            <p>We implement comprehensive security measures to protect your information:</p>
            <ul>
              <li><strong>Encryption:</strong> All sensitive data is encrypted in transit and at rest</li>
              <li><strong>Access Controls:</strong> Limited access to personal information on a need-to-know basis</li>
              <li><strong>Regular Audits:</strong> Regular security assessments and penetration testing</li>
              <li><strong>Employee Training:</strong> All staff trained on data protection practices</li>
              <li><strong>Secure Infrastructure:</strong> Industry-standard security protocols and monitoring</li>
            </ul>

            <h3>5.2 Payment Security</h3>
            <p>
              All payment transactions are processed through PCI DSS compliant payment processors. 
              We do not store complete credit card information on our servers.
            </p>

            <h3>5.3 Data Breach Response</h3>
            <p>
              In the unlikely event of a data breach, we will notify affected users and relevant 
              authorities as required by law, typically within 72 hours of discovery.
            </p>
          </section>

          {/* Section 6 */}
          <section id="cookies" className="privacy-section">
            <h2>
              <FaCookieBite />
              6. Cookies & Tracking Technologies
            </h2>
            
            <h3>6.1 What Are Cookies</h3>
            <p>
              Cookies are small text files stored on your device that help us provide and improve 
              our services. We use both session cookies (deleted when you close your browser) 
              and persistent cookies (remain until deleted or expired).
            </p>

            <h3>6.2 Types of Cookies We Use</h3>
            <ul>
              <li><strong>Essential Cookies:</strong> Required for basic site functionality</li>
              <li><strong>Performance Cookies:</strong> Help us analyze site usage and performance</li>
              <li><strong>Functionality Cookies:</strong> Remember your preferences and settings</li>
              <li><strong>Marketing Cookies:</strong> Show relevant advertisements and track campaign effectiveness</li>
            </ul>

            <h3>6.3 Managing Cookies</h3>
            <p>
              You can control cookies through your browser settings. However, disabling certain 
              cookies may limit your ability to use some features of our website.
            </p>

            <h3>6.4 Third-Party Tracking</h3>
            <p>We may use third-party analytics and advertising services that use cookies:</p>
            <ul>
              <li>Google Analytics (with anonymized IP)</li>
              <li>Facebook Pixel (for advertising)</li>
              <li>Payment processor analytics</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section id="user-rights" className="privacy-section">
            <h2>
              <FaUserShield />
              7. Your Rights & Choices
            </h2>
            
            <h3>7.1 Access & Correction</h3>
            <p>You have the right to:</p>
            <ul>
              <li>Access and review your personal information</li>
              <li>Correct inaccurate or incomplete information</li>
              <li>Update your account preferences</li>
              <li>Download your data in a portable format</li>
            </ul>

            <h3>7.2 Data Deletion</h3>
            <p>You can request deletion of your personal information, subject to:</p>
            <ul>
              <li>Legal requirements to retain certain information</li>
              <li>Legitimate business purposes (e.g., order history for returns)</li>
              <li>Ongoing disputes or investigations</li>
            </ul>

            <h3>7.3 Marketing Communications</h3>
            <p>You can opt out of marketing communications by:</p>
            <ul>
              <li>Clicking "unsubscribe" links in emails</li>
              <li>Updating your account preferences</li>
              <li>Contacting our customer service</li>
            </ul>

            <h3>7.4 Exercising Your Rights</h3>
            <p>
              To exercise any of these rights, please contact us using the information provided 
              in the "Contact Information" section. We will respond to your request within 30 days.
            </p>
          </section>

          {/* Section 8 */}
          <section id="data-retention" className="privacy-section">
            <h2>
              <FaDatabase />
              8. Data Retention
            </h2>
            <p>We retain your personal information for as long as necessary to:</p>
            <ul>
              <li>Provide our services and maintain your account</li>
              <li>Comply with legal and regulatory requirements</li>
              <li>Resolve disputes and enforce our agreements</li>
              <li>Prevent fraud and abuse</li>
            </ul>

            <h3>8.1 Retention Periods</h3>
            <ul>
              <li><strong>Account Information:</strong> Until account deletion or 3 years of inactivity</li>
              <li><strong>Transaction Records:</strong> 7 years for tax and accounting purposes</li>
              <li><strong>Marketing Data:</strong> Until you opt out or 2 years of inactivity</li>
              <li><strong>Support Communications:</strong> 3 years after resolution</li>
            </ul>
          </section>

          {/* Section 9 */}
          <section id="children-privacy" className="privacy-section">
            <h2>
              <FaUserCheck />
              9. Children's Privacy
            </h2>
            <p>
              Our services are not intended for children under 18 years of age. We do not 
              knowingly collect personal information from children under 18. If we become aware 
              that we have collected information from a child under 18, we will take steps to 
              delete such information promptly.
            </p>
            <p>
              If you are a parent or guardian and believe your child has provided us with 
              personal information, please contact us immediately.
            </p>
          </section>

          {/* Section 10 */}
          <section id="international-users" className="privacy-section">
            <h2>
              <FaGlobe />
              10. International Users
            </h2>
            <p>
              Our services are primarily intended for users in India. If you access our services 
              from outside India, please be aware that your information may be transferred to, 
              stored, and processed in India where our servers are located.
            </p>
            <p>
              By using our services, you consent to the transfer of your information to India 
              and the processing of your information in accordance with this Privacy Policy.
            </p>
          </section>

          {/* Section 11 */}
          <section id="policy-changes" className="privacy-section">
            <h2>
              <FaExclamationTriangle />
              11. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy periodically to reflect changes in our practices, 
              technology, legal requirements, or other factors. We will notify you of material 
              changes by:
            </p>
            <ul>
              <li>Posting the updated policy on our website</li>
              <li>Sending email notification to registered users</li>
              <li>Displaying a prominent notice on our platform</li>
            </ul>
            <p>
              Your continued use of our services after the effective date of the updated policy 
              constitutes acceptance of the changes.
            </p>
          </section>

          {/* Section 12 */}
          <section id="contact" className="privacy-section">
            <h2>
              <FaEnvelope />
              12. Contact Information
            </h2>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy 
              or our data practices, please contact us:
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <strong>Privacy Officer:</strong>
                <a href="mailto:privacy@lumibella.com">privacy@lumibella.com</a>
              </div>
              <div className="contact-item">
                <strong>Data Protection:</strong>
                <a href="mailto:dataprotection@lumibella.com">dataprotection@lumibella.com</a>
              </div>
              <div className="contact-item">
                <strong>Phone:</strong>
                <a href="tel:+91-1234567890">+91-1234567890</a>
              </div>
              <div className="contact-item">
                <strong>Address:</strong>
                <span>
                  LumiBella Jewelry Pvt. Ltd.<br />
                  Data Protection Officer<br />
                  123 Jewelry District<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </span>
              </div>
            </div>

            <div className="gdpr-notice">
              <FaShieldAlt />
              <div>
                <h4>Your Privacy Rights</h4>
                <p>
                  You have the right to request access, correction, or deletion of your personal 
                  data. Contact us using the information above to exercise these rights.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="privacy-footer">
          <div className="footer-links">
            <Link to="/terms" className="footer-link">Terms & Conditions</Link>
            <Link to="/returns" className="footer-link">Returns Policy</Link>
            <Link to="/contact" className="footer-link">Contact Us</Link>
          </div>
          <p className="footer-note">
            This privacy policy is designed to be transparent and comprehensive. 
            We are committed to protecting your privacy and data security.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
