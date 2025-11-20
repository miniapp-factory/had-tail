"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function RandomNumberGenerator() {
  const [number, setNumber] = useState<number | null>(null);

  const generate = () => {
    const rand = Math.floor(Math.random() * 10) + 1;
    setNumber(rand);
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      <Button onClick={generate}>Generate Random Number (1‑10)</Button>
      {number !== null && (
        <span className="text-2xl font-semibold">{number}</span>
      )}
    </div>
  );
}
