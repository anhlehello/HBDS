"use client";
import { useEffect } from "react";
import TypingEffect from "../components/TypingEffect";
import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/two");
    }, 10000); // 10 giây

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-vietnam dark:bg-black px-4">
      <h1 className="text-3xl font-semibold text-center text-zinc-800 dark:text-zinc-100 leading-relaxed">
        <TypingEffect>
          Hãy tham gia các hoạt động trong chùa để nhận lấy lời chúc phúc (và of course là niềm vui nữa).
        </TypingEffect>
      </h1>
    </div>
  );
}