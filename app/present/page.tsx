"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 500); // delay hiển thị
    return () => clearTimeout(t);
  }, []);

  const goToLetter = () => {
    router.push("/letter");
  };

  return (
<main className="min-h-screen flex items-center justify-center bg-center" 
      style={{
  backgroundImage: "url('/images/bb.jpg')",
  backgroundSize: "1705px 825px",
  backgroundRepeat: "no-repeat",
}}
>
  {/* Hình chữ nhật chính */}
  <div
    style={{
      width: "800px",
      height: "400px",
      backgroundColor: "#fed691",
      borderRadius: "20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-around",
      flexDirection: "column",
      padding: "20px",
      opacity: visible ? 1 : 0,
      transition: "opacity 1s ease, transform 1s ease",
      transform: visible ? "translateY(0)" : "translateY(20px)",
    }}
  >
    {/* Hàng chữ */}
    <p
      style={{
        fontFamily: "'Phudu', cursive",
        fontSize: "24px",
        color: "#b23e34",
        marginBottom: "20px",
        textAlign: "center",
      }}
    >
      Vật phẩm nhận được
    </p>

    {/* Hình 3 và 4 */}
    <div style={{ display: "flex", justifyContent: "space-between", width: "70%" }}>
      {/* Hình 3 */}
      <div style={{ textAlign: "center" }}>
        <img
          src="/images/nob.png"
          alt="bùa"
          style={{
            width: "200px",
            height: "200px",
            borderRadius: "10px",
          }}
        />
        <p style={{ marginTop: "10px", fontSize: "18px", fontWeight: "700", color: "#b23e34ff" }}>
          Bùa bình an
        </p>
      </div>

      {/* Hình 4 */}
      <div style={{ textAlign: "center" }}>
        <img
          src="/images/nobb.png"
          alt="thư"
          style={{
            width: "200px",
            height: "200px",
            borderRadius: "10px",
          }}
        />
        <p style={{ marginTop: "10px", fontSize: "18px", fontWeight: "700", color: "#b23e34ff" }}>
        Bức thư bí ẩn
        </p>
      </div>
    </div>

    {/* Nút đọc thư */}
    <button
      onClick={goToLetter}
      style={{
        marginTop: "10px",
        backgroundColor: "#b23e34",
        color: "#ffffff",
        padding: "12px 25px",
        fontSize: "18px",
        fontWeight: "700",
        borderRadius: "12px",
        cursor: "pointer",
        boxShadow: "0 0 10px rgba(0,0,0,0.4)",
      }}
    >
      Đọc thư
    </button>
  </div>
</main>

  );
}
