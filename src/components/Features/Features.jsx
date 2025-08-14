import React from 'react'
import { FaShippingFast, FaLock, FaHeadset, FaUndo, FaAward, FaGift } from 'react-icons/fa'
import './Features.css'

const Features = () => {
  const features = [
    {
      id: 1,
      icon: <FaShippingFast />,
      title: "Free Shipping",
      description: "Free shipping on all orders above ₹2999 across India",
      color: "#3498db"
    },
    {
      id: 2,
      icon: <FaLock />,
      title: "Secure Payments",
      description: "100% secure payment with SSL encryption & trusted gateways",
      color: "#e74c3c"
    },
    {
      id: 3,
      icon: <FaHeadset />,
      title: "24/7 Support",
      description: "Round the clock customer support via chat, email & phone",
      color: "#f39c12"
    },
    {
      id: 4,
      icon: <FaUndo />,
      title: "Easy Returns",
      description: "Hassle-free 15-day return policy with no questions asked",
      color: "#27ae60"
    },
    {
      id: 5,
      icon: <FaAward />,
      title: "Quality Assured",
      description: "Certified jewelry with hallmark guarantee & quality checks",
      color: "#9b59b6"
    },
    {
      id: 6,
      icon: <FaGift />,
      title: "Gift Wrapping",
      description: "Complimentary elegant gift wrapping for special occasions",
      color: "#e67e22"
    }
  ]

  return (
    <section className="features section">
      <div className="container">
        <div className="features-header">
          <h2>Why Choose LumiBella Fashion?</h2>
          <p>We're committed to providing you with the best jewelry shopping experience</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={feature.id} 
              className="feature-card"
              style={{ '--delay': `${index * 0.1}s`, '--color': feature.color }}
            >
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
