import Image from "next/image";
import { BloomMark } from "./Marks";
import { TRUST_CONTACT } from "@/lib/site";

const quickLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Six Pillars", href: "/#pillars" },
  { label: "Our Objectives", href: "/objectives" },
  { label: "Stories", href: "/#stories" },
  { label: "Get Involved", href: "/#contact" },
  { label: "Contact Us", href: "/#contact" },
];

const resources = [
  { label: "FAQs", href: "/#faqs" },
  { label: "Press & Media", href: "/#press" },
  { label: "Reports & Audits", href: "/#impact" },
];

export default function SiteFooter() {
  return (
    <div className="site-footer-wrap">
      <footer id="footer" className="site-footer">
        <div className="footer-brand">
          <BloomMark className="brand-mark" />
          <span className="brand-text">
            <span className="brand-name">Anugrah Mahima</span>
            <span className="brand-sub">Ministry Trust</span>
          </span>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              {resources.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h4>Contact Us</h4>
            <strong>Director: {TRUST_CONTACT.director}</strong>
            <p>
              <span>Address:</span> {TRUST_CONTACT.addressLines.join(", ")}
              <br />
              <span>PAN:</span> {TRUST_CONTACT.pan}
              <br />
              {TRUST_CONTACT.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="footer-phone"
                >
                  {phone}
                </a>
              ))}
              <a href={`mailto:${TRUST_CONTACT.email}`} className="footer-email">
                {TRUST_CONTACT.email}
              </a>
            </p>
          </div>
        </div>

        <div className="socials">
          <a className="social" href="#footer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.6c0-1.34-.03-3.06-1.9-3.06-1.9 0-2.2 1.45-2.2 2.96V21H9V9Z" />
            </svg>
          </a>
          <a className="social" href="#footer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.96.24 2.42.42.6.24 1.04.52 1.5.98.46.46.74.9.98 1.5.18.46.37 1.25.42 2.42.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.05 1.17-.24 1.96-.42 2.42a4 4 0 0 1-.98 1.5c-.46.46-.9.74-1.5.98-.46.18-1.25.37-2.42.42-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.17-.05-1.96-.24-2.42-.42a4 4 0 0 1-1.5-.98 4 4 0 0 1-.98-1.5c-.18-.46-.37-1.25-.42-2.42C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.17.24-1.96.42-2.42.24-.6.52-1.04.98-1.5.46-.46.9-.74 1.5-.98.46-.18 1.25-.37 2.42-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 3.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2Zm0 2.2a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8Zm6.9-2.6a1.55 1.55 0 1 1-3.1 0 1.55 1.55 0 0 1 3.1 0Z" />
            </svg>
          </a>
          <a className="social" href="#footer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 21v-7h2.6l.4-3h-3V9.2c0-.87.24-1.46 1.5-1.46h1.6V5.05C16.32 5 15.6 4.94 14.76 4.94c-2.48 0-4.18 1.5-4.18 4.27V11H8v3h2.58v7h2.92Z" />
            </svg>
          </a>
          <a className="social" href="#footer" aria-label="YouTube">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.2 22 12 22 12s0-3.2-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
            </svg>
          </a>
        </div>

        <Image
          src="/images/doodles.jpg"
          alt=""
          width={1568}
          height={672}
          sizes="380px"
          className="footer-art"
        />

        <div className="footer-bottom">
          <p>© 2025 Anugrah Mahima Ministry Trust. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
