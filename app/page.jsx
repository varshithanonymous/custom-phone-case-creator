'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Page() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="gradient-text">Create Your Perfect Phone Case</h1>
          <p>Empower your creativity and design sustainable, custom phone cases with cutting-edge technology.</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="grid">
          <div className="feature-card glass">
            <h2>AR Visualizer</h2>
            <p>Preview your designs in augmented reality before purchasing.</p>
          </div>
          <div className="feature-card glass">
            <h2>Eco-Friendly</h2>
            <p>All cases are made from sustainable materials.</p>
          </div>
          <div className="feature-card glass">
            <h2>Hyper-Personalization</h2>
            <p>Choose from hundreds of templates and customize every detail.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Us</h2>
        <p>We focus on merging technology with design to create phone cases that are both functional and environmental-friendly.</p>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="grid">
          <div className="service-card">
            <h3>Custom Case Design</h3>
            <p>Create your own design from scratch or modify our templates.</p>
          </div>
          <div className="service-card">
            <h3>Bulk Orders</h3>
            <p>Ideal for corporate gifting or personalized events.</p>
          </div>
          <div className="service-card">
            <h3>Fast Shipping</h3>
            <p>Get your custom cases delivered to your doorstep quickly!</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="carousel">
          <div className="testimonial">
            <p>"The AR visualizer is a game-changer. I could see exactly how my case would look!"</p>
            <h4>- Sarah L.</h4>
          </div>
          <div className="testimonial">
            <p>"Great quality and eco-friendly. Highly recommend!"</p>
            <h4>- James T.</h4>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing">
        <h2>Pricing</h2>
        <div className="toggle">
          <button>Monthly</button>
          <button>Yearly</button>
        </div>
        <div className="pricing-plans grid">
          <div className="plan">
            <h3>Basic</h3>
            <p>$10/month</p>
            <p>Includes basic templates and AR previews.</p>
          </div>
          <div className="plan premium">
            <h3>Premium</h3>
            <p>$20/month</p>
            <p>Access to all features, templates, and rapid shipping.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-item">
          <h3>How does the AR visualizer work?</h3>
          <p>Simply upload your design, and our AR tool will show you a 3D preview.</p>
        </div>
        <div className="faq-item">
          <h3>Are your cases eco-friendly?</h3>
          <p>Yes, all our cases are made using biodegradable and recycled materials.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send</button>
        </form>
      </section>
    </main>
  );
}