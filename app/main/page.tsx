"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(t);
  }, []);

  const goToLucky = () => {
    router.push("/lucky");
  };

  return (
    <main
      onDoubleClick={goToLucky} // 👈 DOUBLE CLICK
      className="min-h-screen flex items-center justify-center bg-[url('/images/back.png')] bg-no-repeat bg-center"
      style={{ backgroundSize: "1710px 825px" }}
    >
      <img
        src="/images/newer.png"
        alt="popup"
        style={{
          width: "950px",
          height: "auto",
          opacity: visible ? 1 : 0,
          transition: "opacity 1s ease, transform 1s ease",
          transform: visible ? "translateY(0)" : "translateY(20px)",
          borderRadius: "10px",
          cursor: "pointer", // optional: nhìn có thể bấm
        }}
      />
    </main>
  );
}


