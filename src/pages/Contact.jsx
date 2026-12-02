
import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    numberOfGuards: "",
    location: "",
    duration: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Security enquiry: ${formData.serviceType}`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Location: ${formData.location}`,
      `Service: ${formData.serviceType}`,
      `Number of guards: ${formData.numberOfGuards}`,
      `Duration: ${formData.duration}`,
      `Message: ${formData.message || "Not provided"}`,
    ].join("\n");
    window.location.href = `mailto:Rks.royalkings@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">LET’S PLAN YOUR SECURITY</span>
          <h1>Start a <em>conversation.</em></h1>
          <p>Tell us what you need protected. We’ll help you discuss the right service, coverage and next steps.</p>
        </div>
        <span className="contact-hero-number"><span>07</span> / CONTACT</span>
      </section>

      <section className="contact-details" aria-label="Contact details">
        <a className="contact-detail-card" href="tel:+917073350667">
          <Phone size={20} aria-hidden="true" />
          <span>CALL OUR TEAM</span>
          <strong>+91 70733 50667</strong>
          <small>Tap to call</small>
        </a>
        <a className="contact-detail-card" href="mailto:Rks.royalkings@gmail.com">
          <Mail size={20} aria-hidden="true" />
          <span>EMAIL RKS</span>
          <strong>Rks.royalkings@gmail.com</strong>
          <small>Send your requirements</small>
        </a>
        <a className="contact-detail-card" href="https://maps.google.com/?q=Man+Ji+Ka+Hatta,+Paota,+Jodhpur,+Rajasthan+342001" target="_blank" rel="noreferrer">
          <MapPin size={20} aria-hidden="true" />
          <span>HEAD OFFICE</span>
          <strong>Paota, Jodhpur</strong>
          <small>Rajasthan · 342001</small>
        </a>
      </section>

      {/* FORM SECTION */}
      <section className="contact-form-section">

        <div className="contact-form-intro">
          <span>REQUEST A QUOTE</span>
          <h2>
            Tell us what
            <br />
            you <em>need.</em>
          </h2>
          <p>
            Share a few details below so we can understand
            your requirements.
          </p>
        </div>

        <form className="quote-form" onSubmit={handleSubmit}>

          <div className="form-heading">
            <span>01 — PERSONAL DETAILS</span>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="contact-name">FULL NAME *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">EMAIL ADDRESS *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-phone">PHONE NUMBER *</label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="Your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-location">LOCATION *</label>
              <input
                id="contact-location"
                type="text"
                name="location"
                placeholder="City, State"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-heading form-heading-space">
            <span>02 — SECURITY REQUIREMENTS</span>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="contact-service">SERVICE REQUIRED *</label>
              <select
                id="contact-service"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option value="Security Guard Services">
                  Security Guard Services
                </option>
                <option value="Corporate Security">
                  Corporate Security
                </option>
                <option value="Event Security">
                  Event Security
                </option>
                <option value="Surveillance Services">
                  Surveillance Services
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-guards">NUMBER OF GUARDS *</label>
              <input
                id="contact-guards"
                type="number"
                name="numberOfGuards"
                min="1"
                placeholder="e.g. 10"
                value={formData.numberOfGuards}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-duration">DURATION *</label>
              <input
                id="contact-duration"
                type="text"
                name="duration"
                placeholder="e.g. 2 days, 1 month"
                value={formData.duration}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group form-message">
            <label htmlFor="contact-message">ADDITIONAL MESSAGE</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell us more about your security requirements..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <div className="form-submit-area">
            <p>
              * Required fields. Please provide accurate information.
            </p>

            <button type="submit" className="quote-submit">
              SUBMIT ENQUIRY
              <ArrowUpRight size={19} />
            </button>
          </div>

        </form>
      </section>

    </main>
  );
}

export default Contact;
