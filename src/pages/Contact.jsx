import { useState } from "react";
import emailjs from "@emailjs/browser";
import '../style/Contact.css';

function Contact() {
    const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Send email
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        }
      );

      setStatus("Message sent successfully!");

      setForm({
        from_name: "",
        from_email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <div id='contact'>
        
        <section className="contact-box">
            
            <div className='contact-txt'>
            <span><h3>━ Get in Touch</h3></span>
            <h2>Let's Connect!</h2>
            <p>Feel free to reach out for opportunities, collobaration or just a friendly hello!</p>

        </div>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          value={form.from_name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="from_email"
          placeholder="Your Email"
          value={form.from_email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          rows="5"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>

        {status && <p className="contact-status">{status}</p>}

      </form>

    </section>

    </div>
      
        
    </>
  )
}

export default Contact