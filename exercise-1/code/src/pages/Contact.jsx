import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1>Contact Us</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Have questions about our examination portal? We're here to help you succeed.
        </p>
      </div>

      <div className="grid">
        <div className="card glass-panel">
          <h3>Get in Touch</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Fill out the form below and we'll get back to you shortly.</p>
          
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name</label>
              <input type="text" id="name" className="form-input" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <input type="email" id="email" className="form-input" placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="message">Message</label>
              <textarea id="message" className="form-input" rows="4" placeholder="How can we help?"></textarea>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }}>
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'var(--background)', borderRadius: '50%', color: 'var(--primary)' }}>
              <MapPin size={24} />
            </div>
            <div>
              <h3>Our Location</h3>
              <p style={{ color: 'var(--text-muted)' }}>123 Education Lane<br/>Tech City, TC 12345</p>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'var(--background)', borderRadius: '50%', color: 'var(--primary)' }}>
              <Mail size={24} />
            </div>
            <div>
              <h3>Email Us</h3>
              <p style={{ color: 'var(--text-muted)' }}>support@eduportal.com<br/>info@eduportal.com</p>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: 'var(--background)', borderRadius: '50%', color: 'var(--primary)' }}>
              <Phone size={24} />
            </div>
            <div>
              <h3>Call Us</h3>
              <p style={{ color: 'var(--text-muted)' }}>+1 (555) 123-4567<br/>Mon-Fri, 9am-6pm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
