"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ReadyPage() {
  const router = useRouter();
  const words = ["Nếu", "có", "thì", "chúng ta", "đi", "thôi", "nào."];
  const [index, setIndex] = useState(0);

  // Chạy từng chữ 1 lần rồi tự dừng
  useEffect(() => {
    if (index >= words.length - 1) return; // <-- DỪNG Ở ĐÂY, KHÔNG CHẠY LẠI

    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 250);

    return () => clearInterval(interval);
  }, [index]);

  // Chuyển trang sau 2.5 giây
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/Go");
    }, 4000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-black">
      <h1 className="text-white text-4xl font-bold">{words[index]}</h1>
    </main>
  );
}


