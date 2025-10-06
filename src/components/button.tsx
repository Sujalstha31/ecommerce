import React from "react";

interface ButtonProps {
  text: string;
  type?: "primary" | "secondary";
  onClick?: () => void;
}

export function Button({ text, type = "primary", onClick }: ButtonProps) {
  const baseStyles = "px-10 py-4 font-semibold ";
  const styles =
    type === "primary"
      ? `${baseStyles} bg-[#8CA28D] hover:bg-[#7B927C] text-white`
      : `${baseStyles} bg-white text-black hover:bg-[#7B927C] hover:text-white`;

  return (
    <button onClick={onClick} className={styles}>
      {text}
    </button>
  );
}
