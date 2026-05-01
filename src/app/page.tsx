"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [number, setNumber] = useState(6);

  useEffect(() => {
    const utterance = new SpeechSynthesisUtterance("six");
    window.speechSynthesis.speak(utterance);
  }, []);

  const handleTap = () => {
    const newNumber = number === 6 ? 7 : 6;
    setNumber(newNumber);

    const utterance = new SpeechSynthesisUtterance(newNumber === 6 ? "six" : "seven");
    window.speechSynthesis.speak(utterance);
  };

  return (
    <main
      className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center cursor-pointer"
      onClick={handleTap}
    >
      <div className="text-white text-2xl mb-8 select-none">
        Tap the screen...
      </div>
      <div className="text-white text-9xl font-bold select-none">
        {number}
      </div>
    </main>
  );
}
