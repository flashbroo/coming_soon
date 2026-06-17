"use client";

export default function ComingSoon() {
  return (
    <div className="container">
      <div className="gradientMesh" />
      <div className="noise" />

      <div className="content">
        <h1 className="logo">VALORDOM</h1>

        <p className="tagline">Elevated Fashion Experience</p>

        <h2 className="title">Coming Soon</h2>

        <p className="desc">
          We are curating a refined and modern fashion ecosystem.
          Minimal. Bold. Timeless.
        </p>

        <div className="socials">
          <a href="https://www.instagram.com/wearsvalordom">Instagram</a>
          <a href="https://www.facebook.com/wearsvalordom">Facebook</a>
          <a href="https://twitter.com/wearsvalordom">Twitter</a>
        </div>
      </div>

      <style jsx>{`
        .container {
          height: 100vh;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Inter', sans-serif;
          position: relative;
          overflow: hidden;
          padding: 20px;
          background: linear-gradient(135deg, #f5f5f5, #e8e8e8);
          color: #111;
        }

        /* PREMIUM GRADIENT MESH */
        .gradientMesh {
          position: absolute;
          width: 120%;
          height: 120%;
          background: radial-gradient(circle at 20% 30%, #d6cfc7, transparent 40%),
                      radial-gradient(circle at 80% 70%, #c2b8ae, transparent 40%);
          animation: float 12s ease-in-out infinite;
          z-index: 0;
        }

        @keyframes float {
          0% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-30px) scale(1.05); }
          100% { transform: translateY(0px) scale(1); }
        }

        /* SUBTLE NOISE TEXTURE */
        .noise {
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: url("https://grainy-gradients.vercel.app/noise.svg");
          opacity: 0.05;
          z-index: 1;
        }

        .content {
          text-align: center;
          max-width: 600px;
          z-index: 2;
          backdrop-filter: blur(20px);
          padding: 40px;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.4);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
          animation: fadeUp 1.2s ease forwards;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .logo {
          font-size: clamp(2.5rem, 6vw, 4rem);
          letter-spacing: 10px;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .tagline {
          opacity: 0.6;
          font-size: 0.9rem;
          letter-spacing: 2px;
        }

        .title {
          margin-top: 40px;
          font-size: clamp(1.6rem, 4vw, 2.4rem);
          font-weight: 500;
        }

        .desc {
          margin-top: 15px;
          opacity: 0.7;
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .socials {
          margin-top: 40px;
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .socials a {
          padding: 10px 20px;
          border-radius: 999px;
          text-decoration: none;
          font-size: 0.9rem;
          background: rgba(255, 255, 255, 0.6);
          color: #111;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          border: 1px solid rgba(0,0,0,0.05);
        }

        .socials a:hover {
          transform: translateY(-3px) scale(1.05);
          background: #111;
          color: white;
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .content {
            padding: 25px;
          }

          .logo {
            letter-spacing: 5px;
          }

          .desc {
            font-size: 0.9rem;
          }

          .socials a {
            padding: 8px 14px;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </div>
  );
}