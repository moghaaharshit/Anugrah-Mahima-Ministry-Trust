import Image from "next/image";
import { Envelope } from "./Marks";
import { TRUST_CONTACT } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-media">
          <Image
            src="/images/contact.jpg"
            alt="Children making peace signs at the camera"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="contact-img"
          />
          <div className="contact-email-card">
            <span>Email us at</span>
            <strong>
              <a href="mailto:support@childrenoflife.in">
                support@childrenoflife.in
              </a>
            </strong>
            <Envelope className="envelope" />
          </div>
        </div>

        <div className="contact-panel">
          <span className="eyebrow">Get in touch</span>
          <h2>Get in Touch With Us</h2>
          <p>We&apos;re here to listen, support, and collaborate.</p>
          <p>
            Donor, partner, or volunteer? Share your message, and we&apos;ll
            reply in 3 days.
          </p>

          <dl className="contact-details">
            <div>
              <dt>Director</dt>
              <dd>{TRUST_CONTACT.director}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                {TRUST_CONTACT.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                {TRUST_CONTACT.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`}>
                    {phone}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt>PAN</dt>
              <dd>{TRUST_CONTACT.pan}</dd>
            </div>
          </dl>

          <div className="contact-form">
            <input
              className="field"
              type="text"
              name="name"
              aria-label="Your full name"
              placeholder="Enter your full name"
            />
            <div className="form-row">
              <input
                className="field"
                type="email"
                name="email"
                aria-label="Your email address"
                placeholder="Enter your email address"
              />
              <input
                className="field"
                type="tel"
                name="phone"
                aria-label="Your phone number"
                placeholder="Enter your phone number"
              />
            </div>
            <textarea
              className="field"
              name="message"
              aria-label="Your message"
              placeholder="Tell us about your request or idea..."
            />
            <button type="button" className="btn-submit">
              Submit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
