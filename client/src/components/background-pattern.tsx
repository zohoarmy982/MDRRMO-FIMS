export function BackgroundPattern() {
  return (
    <>
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(18, 26, 115, 0.15) 0%, transparent 25%),
            radial-gradient(circle at 80% 70%, rgba(255, 230, 0, 0.15) 0%, transparent 25%),
            linear-gradient(135deg, rgba(18, 26, 115, 0.05) 0%, transparent 50%)
          `,
        }}
        data-testid="background-pattern"
      />

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: Math.random() * 4 + 1 + "px",
              height: Math.random() * 4 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              background: "rgba(18, 26, 115, 0.4)",
              animation: `particle-float ${20 + Math.random() * 15}s infinite linear`,
              animationDelay: `${Math.random() * 15}s`,
            }}
          />
        ))}

        {[...Array(10)].map((_, i) => (
          <div
            key={`secondary-${i}`}
            className="absolute rounded-full opacity-15"
            style={{
              width: Math.random() * 3 + 1 + "px",
              height: Math.random() * 3 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              background: "rgba(255, 230, 0, 0.4)",
              animation: `particle-float-reverse ${25 + Math.random() * 20}s infinite linear`,
              animationDelay: `${Math.random() * 20}s`,
            }}
          />
        ))}
      </div>

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute opacity-5"
          style={{
            width: "200px",
            height: "200px",
            left: "10%",
            top: "20%",
            background: "radial-gradient(circle, rgba(18, 26, 115, 0.3) 0%, transparent 70%)",
            animation: "pulse-slow 8s infinite ease-in-out",
          }}
        />
        <div
          className="absolute opacity-5"
          style={{
            width: "150px",
            height: "150px",
            right: "15%",
            bottom: "25%",
            background: "radial-gradient(circle, rgba(255, 230, 0, 0.3) 0%, transparent 70%)",
            animation: "pulse-slow 10s infinite ease-in-out",
            animationDelay: "2s",
          }}
        />
      </div>

      <style>{`
        @keyframes particle-float {
          0% { transform: translateY(100vh) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.4; }
          100% { transform: translateY(-100px) translateX(50px) rotate(360deg); opacity: 0; }
        }

        @keyframes particle-float-reverse {
          0% { transform: translateY(-100vh) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.4; }
          90% { opacity: 0.6; }
          100% { transform: translateY(100px) translateX(-50px) rotate(-360deg); opacity: 0; }
        }

        @keyframes pulse-slow {
          0% { transform: scale(1); opacity: 0.05; }
          50% { transform: scale(1.2); opacity: 0.1; }
          100% { transform: scale(1); opacity: 0.05; }
        }
      `}</style>
    </>
  );
}