import "./Contact.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-card">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <p>
            <FaMapMarkerAlt className="icon" /> 123 Momo Street, Food City
          </p>
          <p>
            <FaPhoneAlt className="icon" /> +91 98909890000
          </p>
          <p>
            <FaEnvelope className="icon" /> order@momomania.com
          </p>
        </div>

        <div className="map-container">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.874027817836!2d78.48667197451822!3d13.082680015923598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA0JzU4LjQiTiA3OMKwMjknMTIuMiJF!5e0!3m2!1sen!2sin!4v1680000000000"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact;
