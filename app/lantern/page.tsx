"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { useState, useEffect } from "react";

export default function LanternPage() {
  const router = useRouter();
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    const imageElements = document.querySelectorAll("img");
    let loadedCount = 0;

    imageElements.forEach((img) => {
      if (img.complete) loadedCount++;
      else img.onload = () => {
        loadedCount++;
        if (loadedCount === imageElements.length) setImagesLoaded(true);
      };
    });

    if (loadedCount === imageElements.length) setImagesLoaded(true);
  }, []);

  useEffect(() => {
    if (imagesLoaded) {
      const timer = setTimeout(() => {
        router.push("/present");
      }, 22000);
      return () => clearTimeout(timer);
    }
  }, [imagesLoaded, router]);

  return (
    <div className="relative flex items-end justify-center min-h-screen bg-black overflow-hidden">

      <Image
        src="/images/theone.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute bottom-0 left-10 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/Lantern-removebg-preview.png"
        alt="lantern"
        width={200}
        height={300}
        className="absolute bottom-0 opacity-100 mix-blend-screen float-slow"
      />

      <Image
        src="/images/thesec.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute bottom-1/2 translate-x-1/2 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/thethird.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute left-2 top-10 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/thefour.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute right-10 translate-x-1/2 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/thefi.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute left-4 z-0 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/thesix.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute bottom-0 z-0 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/these.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute bottom-0 z-0 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/theei.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute left-0 bottom-8 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/theni.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute bottom-0 z-0 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/theten.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute bottom-10 right-10 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/theele.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute top-10 right-5 opacity-100 mix-blend-screen"
      />

      <Image
        src="/images/thetw.png"
        alt="background lantern"
        width={640}
        height={960}
        className="float-medium absolute right-0 top-10 opacity-100 mix-blend-screen"
      />

      {/* TEXT INTRO */}
{imagesLoaded && (
  <div
    className="absolute top-1/2 w-full text-center text-white text-5xl text-appear"
    style={{
      fontFamily: "'Phudu', cursive",
      zIndex: 50,
      opacity: 0,
      willChange: "opacity, transform",
    }}
  >
    Lời cầu nguyện của bạn đã được nghe thấy
  </div>
)}

</div>
  );
}

