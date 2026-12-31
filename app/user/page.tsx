"use client";

import { useState } from "react";

export default function page() {
  const [userText, setUserText] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  function randomColor(): string {
    return `#${Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0")}`;
  }

  const colors: string[] = [];
  for (let i = 0; i < 10; i++) {
    colors.push(randomColor());
  }

  return (
    <div>
      <div className="flex gap-[10px]">
        <input
          type="text"
          className="bg-white text-black"
          onChange={(e) => {
            setIsSubmitted(false);
            setUserText(e.target.value);
          }}
        />
        <button
          className="border-1 cursor-pointer p-1 bg-white text-black border-[#eedada]"
          onClick={() => setIsSubmitted(true)}
        >
          Submit
        </button>
        <button
          className="border-1 cursor-pointer p-1 bg-white text-black border-[#eedada]"
          onClick={() => {
            setIsSubmitted(false);
            setUserText("");
          }}
        >
          Reset
        </button>
      </div>
      {userText && isSubmitted && (
        <div className="flex flex-col gap-[10px]">
          {colors.map((color) => (
            <h1
              className="text-[20px] font-bold  w-max px-4 py-1"
              style={{ color: color }}
            >
              Hello 2 {userText}
            </h1>
          ))}
        </div>
      )}
    </div>
  );
}
