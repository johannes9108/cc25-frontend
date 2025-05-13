'use client';
import { useRef, useState } from 'react';
import styles from '../app/dashboard/api/api.module.css';

export default function FileUpload() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [response, setResponse] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (selectedFile: File) => {
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const res = await fetch('http://localhost:3000/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Upload failed');
      }

      const data = await res.json();
      setResponse(data);
      setError(null);
    } catch (err: any) {
      setResponse(null);
      setError(err.message);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      handleUpload(selected);
    }
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".xml,.csv,.xlsx"
        className={styles.hiddenDefaultInput}
        onChange={handleFileChange}
      />
      <button
        type="button"
        className={styles.iconButton}
        onClick={() => fileInputRef.current?.click()}
      >
        <svg
          className={styles.icon}
          viewBox="0 0 30 30"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13.75 18.7326C13.75 19.423 14.3096 19.9826 15 19.9826C15.6904 19.9826 16.25 19.423 16.25 18.7326V9.78539L20.3034 13.8388L22.0712 12.0711L15.0001 5L7.92908 12.0711L9.69684 13.8388L13.75 9.78568V18.7326Z"
            fill="black"
          />
          <path
            d="M5 17.5H7.5V22.5H22.5V17.5H25V22.5C25 23.8807 23.8807 25 22.5 25H7.5C6.11929 25 5 23.8807 5 22.5V17.5Z"
            fill="black"
          />
        </svg>
      </button>

      {error && <p className={styles.error}>{error}</p>}
      {response && (
        <pre className={styles.response}>
          {JSON.stringify(response, null, 2)}
        </pre>
      )}
    </div>
  );
}
