"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ReadyPage() {
  const router = useRouter();
  const words = [
    "Bạn", "đã", "sẵn sàng", "cho", "một", "bất", "ngờ", "mới?",
  ];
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
      router.push("/Set");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  // Tự chuyển sang trang /two sau 10 giây
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/Set");
    }, 4000); // 3 giây
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-black">
      <h1 className="text-white text-4xl font-bold">{words[index]}</h1>
    </main>
  );
}

