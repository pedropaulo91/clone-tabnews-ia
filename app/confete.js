"use client";

import dynamic from "next/dynamic";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  return (
    <ReactConfetti
      recycle={false}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
