"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Zen_Maru_Gothic } from "next/font/google";

const zen = Zen_Maru_Gothic({
  weight: "500",
  subsets: ["latin"],
});

export default function Home() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState("");

  const words = [
    "安", "福", "禄", "寿", "吉", "喜",
    "荣", "顺", "康", "财", "旺", "和",
    "富", "昌", "瑞", "安", "美", "乐"
  ];

  // Delay cho nút xuất hiện
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(t);
  }, []);

  // Random chữ
  useEffect(() => {
    const random = words[Math.floor(Math.random() * words.length)];
    setSelected(random);
  }, []);

  const goToSend = () => {
    router.push("/send");
  };

  return (
    <main
      className={`${zen.className} relative min-h-screen flex items-center justify-center bg-[url('/images/msg.png')] bg-no-repeat bg-center`}
      style={{ backgroundSize: "1710px 825px" }}
    >
      {/* Random word */}
      <span
        style={{
          color: "#c93519",
          fontSize: "140px",
          fontWeight: 700,
          textShadow: "4px 4px 10px rgba(0,0,0,0.4)",
        }}
      >
        {selected}
      </span>

      {/* Button */}
      <button
        onClick={goToSend}
        style={{
          position: "absolute",
          top: "70%",
          left: "50.5%",
          transform: "translate(-50%, -50%)",
          backgroundColor: "#c93519",
          color: "white",
          padding: "10px 24px",
          fontSize: "20px",
          borderRadius: "12px",
          boxShadow: "0 0 10px rgba(0,0,0,0.4)",
          cursor: "pointer",
        }}
      >
        <p style={{ color: "#fff", fontSize: "16px", fontWeight: "700" }}>
          Thả đèn thôiii
        </p>
      </button>
    </main>
  );
}
