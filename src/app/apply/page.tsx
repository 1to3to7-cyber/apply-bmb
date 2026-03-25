"use client";
import { useState } from "react";

export default function Apply() {
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-3xl mb-6">🎓 Student Application</h1>

      <input
        className="p-3 rounded text-black mb-3"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        className="p-3 rounded text-black mb-3"
        value={school}
        onChange={(e) => setSchool(e.target.value)}
      >
        <option value="">Select School</option>
        <option>School A</option>
        <option>School B</option>
      </select>

      <button className="bg-blue-600 px-6 py-2 rounded">
        Submit
      </button>
    </main>
  );
}