// src/Pages/all/HomePage/HomePage.jsx
import React from 'react';
import Header from '../../../Components/Header/Header';
//  '../../../Components/BackButton/BackButton';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
 <Header />
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to <span className="highlight">MediCare</span> Hospital
            </h1>
            <p className="hero-subtitle">
              Providing quality healthcare with compassion and excellence. 
              Your health is our priority.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">Book Appointment</button>
              <button className="btn-outline">Find a Doctor</button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" id="about">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">👨‍⚕️</div>
              <div className="stat-number">50+</div>
              <div className="stat-label">Expert Doctors</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🏥</div>
              <div className="stat-number">200+</div>
              <div className="stat-label">Hospital Beds</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">❤️</div>
              <div className="stat-number">10K+</div>
              <div className="stat-label">Happy Patients</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🚑</div>
              <div className="stat-number">24/7</div>
              <div className="stat-label">Emergency Care</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="section-header">
            <h2>Our Medical Services</h2>
            <p>Comprehensive healthcare services tailored to your needs</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🫀</div>
              <h3>Cardiology</h3>
              <p>Advanced heart care with modern diagnostic equipment</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🧠</div>
              <h3>Neurology</h3>
              <p>Expert care for brain and nervous system disorders</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🦷</div>
              <h3>Dentistry</h3>
              <p>Complete dental care for the whole family</p>
            </div>
            <div className="service-card">
              <div className="service-icon">👶</div>
              <h3>Pediatrics</h3>
              <p>Specialized care for children and adolescents</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🦴</div>
              <h3>Orthopedics</h3>
              <p>Treatment for bone, joint, and muscle conditions</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🤰</div>
              <h3>Maternity</h3>
              <p>Comprehensive prenatal and postnatal care</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="why-choose-grid">
            <div className="why-choose-content">
              <h2>Why Choose MediCare?</h2>
              <div className="feature-list">
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <div>
                    <h4>State-of-the-art Facilities</h4>
                    <p>Modern equipment and advanced medical technology</p>
                  </div>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <div>
                    <h4>Experienced Specialists</h4>
                    <p>Board-certified doctors with years of experience</p>
                  </div>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <div>
                    <h4>24/7 Emergency Service</h4>
                    <p>Round-the-clock emergency care and ambulance service</p>
                  </div>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <div>
                    <h4>Affordable Healthcare</h4>
                    <p>Quality treatment at competitive prices</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="why-choose-image">
              <div className="image-placeholder">
                <div className="placeholder-content">
                  <span>🏥</span>
                  <p>Modern Hospital Facility</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="doctors-section" id="doctors">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Expert Doctors</h2>
            <p>Dedicated professionals committed to your health</p>
          </div>
          <div className="doctors-grid">
            <div className="doctor-card">
              <div className="doctor-image">
                <div className="doctor-avatar">👨‍⚕️</div>
              </div>
              <h3>Dr. Sarah Johnson</h3>
              <p className="doctor-specialty">Cardiologist</p>
              <p className="doctor-experience">15+ years experience</p>
            </div>
            <div className="doctor-card">
              <div className="doctor-image">
                <div className="doctor-avatar">👩‍⚕️</div>
              </div>
              <h3>Dr. Michael Chen</h3>
              <p className="doctor-specialty">Neurologist</p>
              <p className="doctor-experience">12+ years experience</p>
            </div>
            <div className="doctor-card">
              <div className="doctor-image">
                <div className="doctor-avatar">👨‍⚕️</div>
              </div>
              <h3>Dr. Emily Rodriguez</h3>
              <p className="doctor-specialty">Pediatrician</p>
              <p className="doctor-experience">10+ years experience</p>
            </div>
            <div className="doctor-card">
              <div className="doctor-image">
                <div className="doctor-avatar">👩‍⚕️</div>
              </div>
              <h3>Dr. James Wilson</h3>
              <p className="doctor-specialty">Orthopedic Surgeon</p>
              <p className="doctor-experience">18+ years experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our Patients Say</h2>
            <p>Real stories from people we've helped</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-text">
                "Excellent care and professional staff. The doctors took time to explain everything thoroughly."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👤</div>
                <div>
                  <h4>John Doe</h4>
                  <p>Cardiology Patient</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-text">
                "The facilities are top-notch and the service is exceptional. Highly recommended!"
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👤</div>
                <div>
                  <h4>Jane Smith</h4>
                  <p>Maternity Patient</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-text">
                "Quick response in emergency and excellent follow-up care. Grateful for their service."
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👤</div>
                <div>
                  <h4>Robert Brown</h4>
                  <p>Emergency Patient</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="appointments">
        <div className="container">
          <div className="cta-content">
            <h2>Need Medical Assistance?</h2>
            <p>Book an appointment online or visit our hospital for immediate care</p>
            <div className="cta-buttons">
              <button className="btn-primary-large">Book Appointment Now</button>
              <button className="btn-secondary">Call Emergency: 911</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <h3>🏥 MediCare Hospital</h3>
              <p>Providing quality healthcare since 1995</p>
              <div className="social-links">
     <span>🏥</span>   {/* Hospital Building */}
  <span>👨‍⚕️</span>  {/* Healthcare Professional */}
  <span>🩺</span>   {/* Medical Care / Stethoscope */}
  <span>💊</span>   {/* Medicine / Pharmacy */}
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li>About Us</li>
                <li>Our Services</li>
                <li>Find a Doctor</li>
                <li>Patient Portal</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Info</h4>
              <ul>
                <li>📍 123 Healthcare Ave, Medical District</li>
                <li>📞 +91 99674 62255</li>
                <li>✉️ info@medicare.com</li>
                <li>🕐 24/7 Emergency Service</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Opening Hours</h4>
              <ul>
                <li>Mon - Fri: 8:00 AM - 8:00 PM</li>
                <li>Saturday: 9:00 AM - 5:00 PM</li>
                <li>Sunday: Emergency Only</li>
                <li>Emergency: 24/7 Available</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 MediCare Hospital. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;