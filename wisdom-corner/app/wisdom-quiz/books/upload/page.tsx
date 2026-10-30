"use client";

import { useState, useEffect } from "react";

export default function UploadBookPage() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        fetch("/api/books/upload", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title: "Bhagavad Gita As It Is",
            }),
        }).then(() => {
            setLoading(false);
        }).catch((error) => {
            console.error("Error uploading book:", error);
            setLoading(false);
            setError("Failed to upload book. Please try again.");
        });     
    }, []);
  return (
    <div className="mx-auto max-w-4xl p-6">
      {loading && <p>Uploading book...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && (
        <p className="text-green-600">Book uploaded successfully!</p>
      )}
    </div>

  );
}