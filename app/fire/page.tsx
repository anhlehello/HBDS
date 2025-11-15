"use client"
import { useEffect, useState } from "react";

export default function GifExample() {
  const [showMessage, setShowMessage] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Bắt đầu fade out sau 6s
    const timer = setTimeout(() => {
      setFadeOut(true);

      // Hiển thị thông điệp sau khi fade out xong (1.5s)
      setTimeout(() => {
        setShowMessage(true);
      }, 1500);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background + GIF */}
      <div
        className={`absolute inset-0 transition-opacity duration-1500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
        style={{
          backgroundImage: "url('/images/back.png')",
          backgroundSize: "1710px 820px",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <img
          src="/images/big.gif"
          alt="funny gif"
          style={{
            width: "1700px",
            height: "400px",
            position: "absolute",
            top: "80%",
            left: "50.5%",
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>

      {/* Thông điệp xuất hiện */}
      {showMessage && (
        <div
          className="absolute top-1/2 whitespace-nowrap text-4xl font-bold"
          style={{
            left: "-100%",
            animation: "slideRight 5s linear forwards",
          }}
        >
          Bạn đốt chùa thật luôn...
        </div>
      )}

      {/* CSS animation */}
      <style jsx>{`
        @keyframes slideRight {
          from {
            left: -100%;
          }
          to {
            left: 50%;
            transform: translateX(-50%);
          }
        }
        .duration-1500 {
          transition-duration: 1.5s;
        }
      `}</style>
    </div>
  );
}
