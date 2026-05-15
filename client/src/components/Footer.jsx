import { useState } from "react";

function Footer() {
  const [inquiry, setInquiry] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setInquiry({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <footer className="footer">

      {/* TOP SECTION */}
      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-col">
          <h3 className="footer-brand">🛍️ <span>MyShop</span></h3>
          <p className="footer-tagline">Your one-stop destination for premium products at unbeatable prices. Shop smart, live better.</p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-btn facebook" title="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-btn twitter" title="Twitter / X">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn instagram" title="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path fill="#0a0a0a" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#0a0a0a" strokeWidth="2"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-btn youtube" title="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon fill="#0a0a0a" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="social-btn whatsapp" title="WhatsApp">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L.057 23.5l5.797-1.522A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.651-.502-5.178-1.381l-.371-.22-3.844 1.009 1.028-3.752-.242-.386A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="social-btn tiktok" title="TikTok">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z"/></svg>
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/">🏠 Home</a></li>
            <li><a href="/cart">🛒 Cart</a></li>
            <li><a href="/register">📝 Register</a></li>
            <li><a href="/">📦 Track Order</a></li>
            <li><a href="/">🔄 Returns & Refunds</a></li>
            <li><a href="/">❓ FAQ</a></li>
          </ul>
        </div>

        {/* CATEGORIES */}
        <div className="footer-col">
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li><a href="/">📱 Electronics</a></li>
            <li><a href="/">👗 Fashion</a></li>
            <li><a href="/">💄 Beauty</a></li>
            <li><a href="/">🏠 Home & Kitchen</a></li>
            <li><a href="/">⚽ Sports</a></li>
            <li><a href="/">🧸 Toys</a></li>
            <li><a href="/">🛒 Grocery</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact Us</h4>
          <ul className="footer-contact-list">
            <li>📍 123 Shop Street, Nairobi, Kenya</li>
            <li>📞 <a href="tel:+254700000000">+254 700 000 000</a></li>
            <li>✉️ <a href="mailto:support@myshop.com">support@myshop.com</a></li>
            <li>🕐 Mon–Fri: 8am – 6pm EAT</li>
            <li>🕐 Sat: 9am – 3pm EAT</li>
          </ul>
        </div>

        {/* INQUIRY FORM */}
        <div className="footer-col footer-col-wide">
          <h4 className="footer-heading">Send an Inquiry</h4>
          {sent ? (
            <div className="inquiry-success">✅ Message sent! We'll get back to you within 24 hours.</div>
          ) : (
            <form className="inquiry-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={inquiry.name}
                onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={inquiry.email}
                onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                required
              />
              <textarea
                placeholder="Your message or inquiry..."
                rows={4}
                value={inquiry.message}
                onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                required
              />
              <button type="submit">Send Inquiry 📨</button>
            </form>
          )}
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MyShop. All rights reserved.</p>
        <p>Made with ❤️ | Secure Payments 🔒 | Free Shipping 🚚</p>
      </div>

    </footer>
  );
}

export default Footer;
