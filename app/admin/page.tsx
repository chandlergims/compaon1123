"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function AdminPage() {
  const [valuation, setValuation] = useState("");
  const [shareholders, setShareholders] = useState("");
  const [treasury, setTreasury] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const docRef = doc(db, "metrics", "company");
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        setValuation(data.valuation || "0");
        setShareholders(data.shareholders || "0");
        setTreasury(data.treasury || "0");
      }
    } catch (error) {
      console.error("Error fetching metrics:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, "metrics", "company"), {
        valuation,
        shareholders,
        treasury,
        updatedAt: new Date().toISOString()
      });
      alert("Metrics updated successfully!");
    } catch (error) {
      console.error("Error updating metrics:", error);
      alert("Error updating metrics");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d0d0df2] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0d0df2] p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-8">Admin Panel</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Valuation ($)</label>
            <input
              type="text"
              value={valuation}
              onChange={(e) => setValuation(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded px-4 py-2 text-white"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Shareholders</label>
            <input
              type="text"
              value={shareholders}
              onChange={(e) => setShareholders(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded px-4 py-2 text-white"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Treasury ($)</label>
            <input
              type="text"
              value={treasury}
              onChange={(e) => setTreasury(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded px-4 py-2 text-white"
              placeholder="0"
            />
          </div>

          <div className="pt-4 text-xs text-gray-500">
            <p>Note: Progress to $1B is automatically calculated from valuation</p>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-3 rounded hover:bg-gray-200 transition-colors"
          >
            Update Metrics
          </button>
        </form>

        <a 
          href="/" 
          className="block text-center text-gray-500 text-sm mt-8 hover:text-white transition-colors"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  );
}
