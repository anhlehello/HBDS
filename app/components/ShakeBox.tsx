"use client";

import { motion, useAnimation } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ShakeBox() {
  const controls = useAnimation();
  const [isShaking, setIsShaking] = useState(false);
  const router = useRouter();

  const handleDoubleClick = async () => {
    if (isShaking) return;
    setIsShaking(true);

    // hiệu ứng lắc mạnh dần rồi yếu dần
    await controls.start({
      x: [
        0, -4, 4,  // nhẹ
        -8, 8,     // mạnh hơn
        -14, 14,   // mạnh nhất
        -8, 8,     // giảm dần
        -4, 4,
        0
      ],
      transition: {
        duration: 1.2,
        ease: "easeInOut"
      }
    });

    // đợi 1.5 giây rồi chuyển trang
    setTimeout(() => {
      router.push("/msg");
      setIsShaking(false);
    }, 1500);
  };

  return (
    <motion.div
      animate={controls}
      onDoubleClick={handleDoubleClick}
      className="cursor-pointer select-none"
    >
      <Image
        src="/images/invalid.png"
        alt="Hộp quẻ"
        width={700}
        height={1000}
        draggable={false}
      />
    </motion.div>
  );
}


