"use client";
import { useState } from "react";
import styles from "@/app/dashboard/support/support.module.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    orgNumber: "",
    subject: "",
    message: "",
    file: null as File | null,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({
      ...prev,
      file,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sendData = new FormData();
    sendData.append("name", formData.name);
    sendData.append("orgNumber", formData.orgNumber);
    sendData.append("subject", formData.subject);
    sendData.append("message", formData.message);

    if (formData.file) {
      sendData.append("file", formData.file);
    }

    try {
      const response = await fetch("http://localhost:3000/dashboard/support", {
        method: "POST",
        body: sendData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
      }
      alert("Message sent!");
      console.log("Message sent:", result);
    } catch (error) {
      console.error("Error sending form:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <section className={styles.faqContainer}>
      <div className={styles.contactContainer}>
        <div className={styles.contactCard}>
          <form onSubmit={handleSubmit} className={styles.formControl}>
            <input
              name="name"
              type="text"
              placeholder="Namn"
              value={formData.name}
              onChange={handleChange}
              required
              className={styles.input}
            />
            <input
              name="orgNumber"
              type="text"
              placeholder="Organisationsnummer"
              value={formData.orgNumber}
              onChange={handleChange}
              className={styles.input}
            />
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className={styles.select}
            >
              <option value="">Välj ämne</option>
              <option value="offert">API</option>
              <option value="support">Products</option>
              <option value="fakturafråga">Fakturafråga</option>
              <option value="annat">Annat</option>
            </select>
            <textarea
              name="message"
              placeholder="Meddelande"
              value={formData.message}
              onChange={handleChange}
              required
              className={styles.textarea}
            />
            <input
              name="file"
              type="file"
              onChange={handleFileChange}
              className={styles.fileInput}
            />
            <button type="submit" className={styles.buttonPrimary}>
              Skicka
            </button>
          </form>
        </div>
      </div>
      {/* <p className={styles.mt4}>
        ←{' '}
        <button className={styles.linkButton} onClick={() => setMode('faq')}>
          Back to FAQ
        </button>
      </p> */}
    </section>
  );
}
