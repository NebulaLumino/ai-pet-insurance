"use client";

import { useState } from "react";

const ACCENT = "hsl(210, 70%, 55%)";

export default function PetInsurancePage() {
  const [petType, setPetType] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [healthHistory, setHealthHistory] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ petType, breed, age, healthHistory, location, budget }),
      });
      const data = await res.json();
      setOutput(data.output || "No response generated.");
    } catch {
      setOutput("Error generating response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>
            Pet Insurance Navigator
          </h1>
          <p className="text-gray-400">
            Get coverage recommendations and claims navigation assistance for your pet.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
            Your Pet&apos;s Profile
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Pet Type</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="e.g., Dog, Cat..."
                  value={petType}
                  onChange={(e) => setPetType(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Breed</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="e.g., French Bulldog, Maine Coon..."
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Age</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="e.g., 3 years, 8 years..."
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Health History</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition resize-none"
                rows={3}
                placeholder="e.g., No prior conditions, hip dysplasia diagnosed at age 2, one surgery..."
                value={healthHistory}
                onChange={(e) => setHealthHistory(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Location</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="e.g., California, New York, UK..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Monthly Budget</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="e.g., Up to $50/month, flexible..."
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Finding Coverage Options..." : "Get Coverage Recommendations"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
              Coverage Recommendations
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
