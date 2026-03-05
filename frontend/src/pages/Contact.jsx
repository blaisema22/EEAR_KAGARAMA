import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with actual form submission logic (e.g., EmailJS, backend API)
    setSent(true);
  };

  return (
    <div className="page contact-page">
      <div className="page-hero page-hero--green">
        <div className="page-hero-content">
          <span className="section-tag white">We'd Love to Hear From You</span>
          <h1 className="page-hero-title">Contact Us</h1>
          <p className="page-hero-sub">Whether you have a question, prayer request, or just want to say hello — reach out!</p>
        </div>
      </div>

      <section className="section">
        <div className="container two-col contact-layout">
          {/* Contact Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>

            <div className="contact-block">
              <span className="contact-ico">📍</span>
              <div>
                <h4>Our Address</h4>
                <p>123 Church Road, Nairobi, Kenya<br />P.O. Box 00100 – 12345</p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-ico">📞</span>
              <div>
                <h4>Phone Numbers</h4>
                <p>+254 700 000 000<br />+254 720 000 001</p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-ico">✉️</span>
              <div>
                <h4>Email</h4>
                <p>info@eearchurch.org<br />pastor@eearchurch.org</p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-ico">🕐</span>
              <div>
                <h4>Office Hours</h4>
                <p>Mon – Fri: 9:00 AM – 5:00 PM<br />Saturday: 10:00 AM – 2:00 PM<br />Sunday: After Services</p>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="map-placeholder">
              <div className="map-inner">
                <span className="map-icon">🗺</span>
                <p>Google Maps</p>
                <p className="map-hint">Replace this with a Google Maps embed iframe using your church's coordinates.</p>
                {/* REPLACE: <iframe src="https://maps.google.com/maps?q=YOUR_ADDRESS&output=embed" width="100%" height="300" frameBorder="0" title="Church Location"></iframe> */}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            <h2>Send a Message</h2>
            {sent ? (
              <div className="form-success">
                <span>✅</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We will get back to you shortly.</p>
                <button className="btn-primary" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone (Optional)</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+254 700 000 000" />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <select name="subject" value={form.subject} onChange={handleChange}>
                      <option>General Inquiry</option>
                      <option>Prayer Request</option>
                      <option>Event Information</option>
                      <option>Membership</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="How can we help you?" rows={5} required></textarea>
                </div>
                <button type="submit" className="btn-primary btn-full">Send Message ✉️</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
