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

  const goToReady = () => {
    router.push("/ready");
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center bg-center"
      style={{
        backgroundImage: "url('/images/thư.png')",
        backgroundSize: "1705px 825px",
        backgroundRepeat: "no-repeat",
      }}
      onDoubleClick={goToReady} // ← Thêm sự kiện double click
    >
      {/* Nội dung khác nếu có */}
    </main>
  );
}
