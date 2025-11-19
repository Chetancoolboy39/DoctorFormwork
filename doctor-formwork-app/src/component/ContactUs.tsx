import "./ContactUs.css";

const ContactUs = () => {
  return (
    <div className="contactus-container">
      <div className="contactus-card contactus-flex">
        <div className="contactus-main">
          <h2>Contact Us</h2>
          <div className="contactus-address">
            <strong>Address:</strong>
            <p>
              Shanti Niketan,
              <br />
              Shani Mandir Rd, Sector 20,
              <br />
              Airoli, Navi Mumbai,
              <br />
              Maharashtra 400708
            </p>
            <strong>Mobile:</strong>
            <p>
              <a href="tel:+918928994179" className="contactus-link">
                +91 - 8928994179
              </a>
            </p>
            <strong>Email:</strong>
            <p>
              <a
                href="mailto:info@doctorformwork.com"
                className="contactus-link"
              >
                info@doctorformwork.com
              </a>
            </p>
          </div>
          <form className="contactus-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows={5} required />
            <button type="submit">Send Message</button>
          </form>
        </div>
        <div className="contactus-map">
          <iframe
            src="https://www.google.com/maps?q=19.164067204714904,72.99088885249881&z=15&output=embed"
            width="100%"
            height="250"
            style={{ border: 0, borderRadius: "8px" }}
            allowFullScreen={true}
            loading="lazy"
            title="Our Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
