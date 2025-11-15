"use client";
import { useEffect } from "react";
import TypingEffect from "./components/TypingEffect";
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/one");
    }, 13500); // 13.5s

    return () => clearTimeout(timer); // dọn dẹp khi component bị hủy
  }, [router]);
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-vietnam dark:bg-black px-4">
      <h1 className="text-3xl font-semibold text-center text-zinc-800 dark:text-zinc-100 leading-relaxed">
        <TypingEffect>
          Xin chào Scorpiony. Chào mừng đến với Giải Nghiệp Tự, ngôi chùa có thể gột rửa những bực bội và thanh tẩy nghiệp quả.
        </TypingEffect>
      </h1>
    </div>
  );
}