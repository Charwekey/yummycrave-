'use client';

import styles from "./contact.module.css";

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
    e.target.reset();
  };

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Get in <span>Touch</span></h1>
        <p>Have a question or feedback? We&apos;d love to hear from you.</p>
      </header>
      
      <div className="container">
        <div className={`${styles.card} glass`}>
          <h2>Send a <span>Message</span></h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.group}>
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" required />
            </div>
            <div className={styles.group}>
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" required />
            </div>
            <div className={styles.group}>
              <label>Message</label>
              <textarea placeholder="Write your message here..." required rows={5}></textarea>
            </div>
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </main>
  );
}
