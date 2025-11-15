"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";

export default function Page() {
  const router = useRouter();

  const [animate, setAnimate] = useState(false);
  const [text, setText] = useState("");

  const textRef = useRef<HTMLTextAreaElement | null>(null);

  // Trigger animation sau 1 lượng thời gian nhẹ
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handleDoubleClick = () => {
    router.push("/lantern");
  };

  // Auto expand textbox
  useEffect(() => {
    if (textRef.current) {
      textRef.current.style.height = "30px";
      textRef.current.style.height = textRef.current.scrollHeight + "px";
    }
  }, [text]);

  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div
        className="w-screen h-screen relative flex items-center justify-center overflow-hidden"
        onDoubleClick={handleDoubleClick}
        style={{
          backgroundImage: "url('/images/lan.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "1710px 825px",
          backgroundColor: "black",
        }}
      >
        {/* Ảnh fade + slide */}
        <img
          src="/images/new.png"
          alt="second"
          className="absolute z-10 object-contain"
          style={{
            width: "1400px",
            height: "auto",
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(-10px)" : "translateY(20px)",
            transition: "opacity 1.2s ease, transform 1.2s ease",
          }}
        />

        {/* Dòng chữ trên */}
        <div
          className="absolute z-20"
          style={{
            top: "43%",
            color: "#EDA247",
            fontFamily: "'Baloo 2', cursive",
            fontSize: "30px",
            fontWeight: 600,
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(-100px)" : "translateY(10px)",
            transition: "opacity 1.2s ease, transform 1.2s ease",
          }}
        >
          Hãy gửi gắm ước nguyện của bạn
        </div>

        {/* Textbox */}
        <textarea
          ref={textRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập hoặc dán kí tự vào đây nè"
          className="absolute z-20 w-[600px] min-h-[30px] bg-white/90 text-black p-3 rounded-xl shadow-lg resize-none outline-none border border-gray-300"
          style={{
            top: "55%",
            fontFamily: "'Baloo 2', cursive",
            fontSize: "18px",
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(-130px)" : "translateY(10px)",
            transition: "opacity 1.2s ease, transform 1.2s ease",
          }}
        />

        {/* Dòng chữ Gửi */}
        <div
          className="absolute z-20"
          style={{
            top: "66%",
            color: "#52453D",
            fontFamily: "'Baloo 2', cursive",
            fontSize: "28px",
            fontWeight: 700,
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(-55px)" : "translateY(10px)",
            transition: "opacity 1.2s ease, transform 1.2s ease",
          }}
        >
          Gửi
        </div>
      </div>
    </>
  );
}