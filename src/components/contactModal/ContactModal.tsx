"use client";

import { useState } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ContactModal({ isOpen, onClose }: Props) {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Här skulle du vanligtvis skicka till en API-route med FormData
    console.log(formData);
    onClose(); // Stäng modalen efter skickat
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
        <button
          className="absolute top-2 right-3 text-gray-500 hover:text-black"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-xl font-semibold mb-4">Kontakta oss</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            name="name"
            type="text"
            placeholder="Namn"
            value={formData.name}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />

          <input
            name="orgNumber"
            type="text"
            placeholder="Organisationsnummer"
            value={formData.orgNumber}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          >
            <option value="">Välj ämne</option>
            <option value="offert">Begär offert</option>
            <option value="support">Support</option>
            <option value="fakturafråga">Fakturafråga</option>
            <option value="annat">Annat</option>
          </select>

          <textarea
            name="message"
            placeholder="Meddelande"
            value={formData.message}
            onChange={handleChange}
            required
            className="border p-2 rounded min-h-[100px]"
          />

          <input
            name="file"
            type="file"
            onChange={handleFileChange}
            className="border p-2 rounded"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Skicka
          </button>
        </form>
      </div>
    </div>
  );
}
