import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, 
  FaUndo, 
  FaShippingFast, 
  FaClock, 
  FaCheckCircle,
  FaTimesCircle,
  FaCreditCard,
  FaBox,
  FaExclamationTriangle,
  FaEnvelope,
  FaPhone,
  FaCertificate
} from 'react-icons/fa';
import './Returns.css';

const Returns = () => {
  const lastUpdated = "January 25, 2024";
  const effectiveDate = "January 1, 2024";

  return (
    <div className="returns-page">
      <div className="container">
        {/* Header */}
        <div className="returns-header">
          <Link to="/" className="back-link">
            <FaArrowLeft />
            Back to Home
          </Link>
          <div className="header-content">
            <h1>
              <FaUndo />
              Returns & Refunds Policy
            </h1>
            <p className="subtitle">LumiBella Jewelry - Return, Exchange & Refund Guidelines</p>
            <div className="dates-info">
              <span>Effective Date: {effectiveDate}</span>
              <span>Last Updated: {lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Quick Overview */}
        <div className="policy-overview">
          <h2>Policy Overview</h2>
          <div className="overview-grid">
            <div className="overview-card">
              <FaClock />
              <h3>30-Day Return Window</h3>
              <p>Return items within 30 days of delivery for a full refund</p>
            </div>
            <div className="overview-card">
              <FaShippingFast />
              <h3>Free Return Shipping</h3>
              <p>We provide prepaid return labels for orders over ₹2,000</p>
            </div>
            <div className="overview-card">
              <FaCreditCard />
              <h3>Quick Refunds</h3>
              <p>Refunds processed within 5-7 business days after inspection</p>
            </div>
            <div className="overview-card">
              <FaCertificate />
              <h3>Quality Guarantee</h3>
              <p>All jewelry comes with authenticity certificates and quality assurance</p>
            </div>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="table-of-contents">
          <h2>Table of Contents</h2>
          <nav className="toc-nav">
            <a href="#return-eligibility">1. Return Eligibility</a>
            <a href="#return-process">2. Return Process</a>
            <a href="#refund-policy">3. Refund Policy</a>
            <a href="#exchange-policy">4. Exchange Policy</a>
            <a href="#non-returnable-items">5. Non-Returnable Items</a>
            <a href="#damaged-items">6. Damaged or Defective Items</a>
            <a href="#return-shipping">7. Return Shipping</a>
            <a href="#processing-time">8. Processing Time</a>
            <a href="#contact-support">9. Contact Support</a>
          </nav>
        </div>

        {/* Returns Content */}
        <div className="returns-content">
          {/* Section 1 */}
          <section id="return-eligibility" className="returns-section">
            <h2>
              <FaCheckCircle />
              1. Return Eligibility
            </h2>
            
            <h3>Eligible Items</h3>
            <p>The following items are eligible for return within 30 days of delivery:</p>
            <ul>
              <li>Jewelry in original, unworn condition</li>
              <li>Items with all original packaging and certificates</li>
              <li>Products with intact security seals</li>
              <li>Accessories and gift boxes in original condition</li>
            </ul>

            <h3>Return Conditions</h3>
            <div className="condition-grid">
              <div className="condition-item eligible">
                <FaCheckCircle />
                <div>
                  <h4>Must Have</h4>
                  <ul>
                    <li>Original packaging and tags</li>
                    <li>Certificate of authenticity</li>
                    <li>Receipt or order confirmation</li>
                    <li>Unworn condition</li>
                  </ul>
                </div>
              </div>
              <div className="condition-item not-eligible">
                <FaTimesCircle />
                <div>
                  <h4>Cannot Return If</h4>
                  <ul>
                    <li>Item shows signs of wear</li>
                    <li>Missing original packaging</li>
                    <li>Damaged due to misuse</li>
                    <li>Past 30-day return window</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section id="return-process" className="returns-section">
            <h2>
              <FaBox />
              2. Return Process
            </h2>
            
            <h3>Step-by-Step Return Process</h3>
            <div className="process-steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Initiate Return Request</h4>
                  <p>Contact our customer service or use your account dashboard to start a return request.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Receive Return Authorization</h4>
                  <p>We'll provide a Return Authorization Number (RAN) and return instructions within 24 hours.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Package Your Item</h4>
                  <p>Securely pack the item with all original accessories, certificates, and packaging.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h4>Ship the Item</h4>
                  <p>Use the prepaid return label provided or choose your preferred shipping method.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">5</div>
                <div className="step-content">
                  <h4>Inspection & Processing</h4>
                  <p>We'll inspect the item and process your refund or exchange within 3-5 business days.</p>
                </div>
              </div>
            </div>

            <div className="important-note">
              <FaExclamationTriangle />
              <div>
                <h4>Important Note</h4>
                <p>Returns without a Return Authorization Number may be delayed or rejected. Please ensure you have received your RAN before shipping.</p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section id="refund-policy" className="returns-section">
            <h2>
              <FaCreditCard />
              3. Refund Policy
            </h2>
            
            <h3>Refund Methods</h3>
            <p>Refunds will be processed using the original payment method:</p>
            <ul>
              <li><strong>Credit/Debit Cards:</strong> 5-7 business days after processing</li>
              <li><strong>UPI/Digital Wallets:</strong> 3-5 business days after processing</li>
              <li><strong>Net Banking:</strong> 5-7 business days after processing</li>
              <li><strong>Cash on Delivery:</strong> Bank transfer or store credit (customer choice)</li>
            </ul>

            <h3>Refund Timeline</h3>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker">Day 1</div>
                <div className="timeline-content">
                  <h4>Return Received</h4>
                  <p>Item arrives at our facility and inspection begins</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker">Day 2-3</div>
                <div className="timeline-content">
                  <h4>Quality Inspection</h4>
                  <p>Detailed inspection to verify condition and authenticity</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker">Day 4-5</div>
                <div className="timeline-content">
                  <h4>Refund Processing</h4>
                  <p>Refund initiated and confirmation sent to customer</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker">Day 6-12</div>
                <div className="timeline-content">
                  <h4>Refund Credited</h4>
                  <p>Amount credited to original payment method</p>
                </div>
              </div>
            </div>

            <h3>Partial Refunds</h3>
            <p>Partial refunds may be applied in the following situations:</p>
            <ul>
              <li>Items with minor signs of wear (20% deduction)</li>
              <li>Missing original packaging (10% deduction)</li>
              <li>Items returned after 15 days but within 30 days (15% restocking fee)</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="exchange-policy" className="returns-section">
            <h2>
              <FaUndo />
              4. Exchange Policy
            </h2>
            
            <h3>Size Exchanges</h3>
            <p>We offer free size exchanges for rings and bracelets:</p>
            <ul>
              <li>Free exchange within 30 days of purchase</li>
              <li>One exchange per item allowed</li>
              <li>Subject to size availability</li>
              <li>Exchange processed within 5-7 business days</li>
            </ul>

            <h3>Product Exchanges</h3>
            <p>Exchange for a different product under these conditions:</p>
            <ul>
              <li>Price difference must be paid if new item costs more</li>
              <li>Refund issued if new item costs less</li>
              <li>Both items must be in the same product category</li>
              <li>Subject to availability</li>
            </ul>

            <div className="exchange-flow">
              <h4>Exchange Process</h4>
              <div className="flow-steps">
                <div className="flow-step">Request Exchange</div>
                <div className="flow-arrow">→</div>
                <div className="flow-step">Return Original Item</div>
                <div className="flow-arrow">→</div>
                <div className="flow-step">Inspection Complete</div>
                <div className="flow-arrow">→</div>
                <div className="flow-step">New Item Shipped</div>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section id="non-returnable-items" className="returns-section">
            <h2>
              <FaTimesCircle />
              5. Non-Returnable Items
            </h2>
            
            <h3>Custom & Personalized Items</h3>
            <p>The following items cannot be returned due to their personalized nature:</p>
            <ul>
              <li>Custom-designed jewelry pieces</li>
              <li>Engraved items with personal messages</li>
              <li>Items made to specific measurements</li>
              <li>Bespoke wedding sets</li>
            </ul>

            <h3>Special Occasion Items</h3>
            <ul>
              <li>Items purchased during final sale events</li>
              <li>Clearance jewelry marked "Final Sale"</li>
              <li>Gift cards and vouchers</li>
              <li>Digital certificates and services</li>
            </ul>

            <div className="non-returnable-notice">
              <FaExclamationTriangle />
              <h4>Please Note</h4>
              <p>Non-returnable items are clearly marked on the product page and order confirmation. Please review carefully before purchase.</p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="damaged-items" className="returns-section">
            <h2>
              <FaExclamationTriangle />
              6. Damaged or Defective Items
            </h2>
            
            <h3>Manufacturing Defects</h3>
            <p>If you receive an item with manufacturing defects:</p>
            <ul>
              <li>Contact us immediately (within 7 days of delivery)</li>
              <li>Provide clear photos of the defect</li>
              <li>We'll arrange immediate return and replacement</li>
              <li>Full refund or replacement at no cost to you</li>
            </ul>

            <h3>Shipping Damage</h3>
            <p>For items damaged during shipping:</p>
            <ul>
              <li>Inspect your package upon delivery</li>
              <li>Note any damage on the delivery receipt</li>
              <li>Contact us within 48 hours with photos</li>
              <li>We'll file insurance claims and provide immediate replacement</li>
            </ul>

            <div className="damage-reporting">
              <h4>How to Report Damage</h4>
              <div className="reporting-steps">
                <div className="report-step">
                  <FaEnvelope />
                  <p>Email photos to returns@lumibella.com</p>
                </div>
                <div className="report-step">
                  <FaPhone />
                  <p>Call our support line: +91-1234567890</p>
                </div>
                <div className="report-step">
                  <FaBox />
                  <p>Include order number and description</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 7 */}
          <section id="return-shipping" className="returns-section">
            <h2>
              <FaShippingFast />
              7. Return Shipping
            </h2>
            
            <h3>Free Return Shipping</h3>
            <p>We provide free return shipping for:</p>
            <ul>
              <li>Orders over ₹2,000</li>
              <li>Defective or damaged items</li>
              <li>Wrong items sent by mistake</li>
              <li>Size exchanges for rings and bracelets</li>
            </ul>

            <h3>Return Shipping Costs</h3>
            <p>Customer pays return shipping for:</p>
            <ul>
              <li>Orders under ₹2,000 (₹150 shipping fee)</li>
              <li>Change of mind returns</li>
              <li>Multiple return requests for the same item</li>
            </ul>

            <h3>Packaging Guidelines</h3>
            <div class="packaging-guide">
              <h4>Secure Packaging Instructions</h4>
              <ul>
                <li>Use original jewelry box or pouches</li>
                <li>Wrap in bubble wrap or soft cloth</li>
                <li>Include all certificates and documentation</li>
                <li>Use sturdy outer packaging</li>
                <li>Include printed return authorization form</li>
              </ul>
            </div>
          </section>

          {/* Section 8 */}
          <section id="processing-time" className="returns-section">
            <h2>
              <FaClock />
              8. Processing Time
            </h2>
            
            <h3>Standard Processing Times</h3>
            <div class="processing-table">
              <div class="table-row header">
                <div>Return Type</div>
                <div>Inspection Time</div>
                <div>Refund Processing</div>
                <div>Total Time</div>
              </div>
              <div class="table-row">
                <div>Standard Return</div>
                <div>2-3 business days</div>
                <div>1-2 business days</div>
                <div>3-5 business days</div>
              </div>
              <div class="table-row">
                <div>High-Value Items (>₹50,000)</div>
                <div>3-5 business days</div>
                <div>2-3 business days</div>
                <div>5-8 business days</div>
              </div>
              <div class="table-row">
                <div>Custom Items (if eligible)</div>
                <div>5-7 business days</div>
                <div>2-3 business days</div>
                <div>7-10 business days</div>
              </div>
              <div class="table-row">
                <div>Defective Items</div>
                <div>1-2 business days</div>
                <div>Same day</div>
                <div>1-2 business days</div>
              </div>
            </div>

            <h3>Factors Affecting Processing Time</h3>
            <ul>
              <li>Item condition and completeness</li>
              <li>Complexity of quality inspection</li>
              <li>Payment method used for original purchase</li>
              <li>Bank processing times</li>
              <li>Holiday seasons and weekends</li>
            </ul>
          </section>

          {/* Section 9 */}
          <section id="contact-support" className="returns-section">
            <h2>
              <FaEnvelope />
              9. Contact Support
            </h2>
            
            <h3>Return Support Channels</h3>
            <div class="contact-grid">
              <div class="contact-method">
                <FaEnvelope />
                <h4>Email Support</h4>
                <p><strong>Returns:</strong> <a href="mailto:returns@lumibella.com">returns@lumibella.com</a></p>
                <p><strong>Response Time:</strong> Within 4 hours</p>
              </div>
              <div class="contact-method">
                <FaPhone />
                <h4>Phone Support</h4>
                <p><strong>Phone:</strong> <a href="tel:+91-1234567890">+91-1234567890</a></p>
                <p><strong>Hours:</strong> Mon-Sat, 9 AM - 7 PM IST</p>
              </div>
              <div class="contact-method">
                <FaBox />
                <h4>Return Address</h4>
                <p>
                  LumiBella Jewelry Returns<br/>
                  123 Jewelry District<br/>
                  Mumbai, Maharashtra 400001<br/>
                  India
                </p>
              </div>
            </div>

            <h3>What to Include in Your Request</h3>
            <ul>
              <li>Order number and date of purchase</li>
              <li>Item name and SKU number</li>
              <li>Reason for return or exchange</li>
              <li>Photos (if applicable for defects)</li>
              <li>Preferred resolution (refund/exchange)</li>
            </ul>

            <div class="support-promise">
              <FaCheckCircle />
              <div>
                <h4>Our Service Promise</h4>
                <p>We're committed to making returns and exchanges as smooth as possible. Our dedicated support team is here to help you every step of the way.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="returns-footer">
          <div className="footer-links">
            <Link to="/terms" className="footer-link">Terms & Conditions</Link>
            <Link to="/privacy" className="footer-link">Privacy Policy</Link>
            <Link to="/contact" className="footer-link">Contact Us</Link>
          </div>
          <p className="footer-note">
            This returns policy is designed to ensure customer satisfaction while protecting our business interests. 
            We reserve the right to refuse returns that don't meet our policy guidelines.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Returns;
