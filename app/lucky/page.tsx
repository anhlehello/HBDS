import ShakeBox from "../components/ShakeBox";

export default function Home() {
  return (
    <main
      className="relative min-h-screen bg-no-repeat bg-center"
      style={{ backgroundImage: "url('/images/random.png')", backgroundSize: "1710px 825px" }}
    >
      {/* Container cho hộp – chỉnh vị trí tại đây */}
      <div
        className="absolute"
        style={{
          top: "250px",   // chỉnh lên/xuống
          left: "580px",  // chỉnh trái/phải
          transform: "translate(-10%,-40%)",
        }}
      >
        <ShakeBox />
      </div>
    </main>
  );
}
