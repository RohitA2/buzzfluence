import React, { useState, useEffect } from 'react';

const BeeLoadingScreen = () => {
  const [loading, setLoading] = useState(true);

  // Simulating a load time (e.g., 3 seconds) - remove this if you manage loading via props
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.container}>
        {/* Modern Influence Bee SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
          style={styles.logo}
        >
          {/* Definitions for gradients and animations */}
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD000" />
              <stop offset="100%" stopColor="#FF9100" />
            </linearGradient>
            <style>
              {`
                @keyframes float {
                  0% { transform: translateY(0px); }
                  50% { transform: translateY(-15px); }
                  100% { transform: translateY(0px); }
                }
                @keyframes flapLeft {
                  0%, 100% { transform: rotateY(0deg); }
                  50% { transform: rotateY(40deg); }
                }
                @keyframes flapRight {
                  0%, 100% { transform: rotateY(0deg); }
                  50% { transform: rotateY(-40deg); }
                }
                @keyframes pulseText {
                  0%, 100% { opacity: 0.6; }
                  50% { opacity: 1; }
                }
                .bee-body { animation: float 3s ease-in-out infinite; transform-origin: center; }
                .wing-left { animation: flapLeft 0.4s ease-in-out infinite; transform-origin: 100px 90px; }
                .wing-right { animation: flapRight 0.4s ease-in-out infinite; transform-origin: 100px 90px; }
              `}
            </style>
          </defs>

          {/* Glowing Background Glow effect */}
          <circle cx="100" cy="100" r="60" fill="url(#goldGradient)" opacity="0.15" filter="blur(10px)" />

          {/* Animated Bee Group */}
          <g className="bee-body">
            {/* Left Wing (Signal/Influence Waves) */}
            <g className="wing-left">
              <path d="M75 80 C50 65, 35 80, 50 100 C60 112, 75 95, 75 80 Z" fill="url(#goldGradient)" opacity="0.8" />
              <path d="M65 70 C35 50, 15 70, 35 100 C40 108, 60 90, 65 70 Z" fill="url(#goldGradient)" opacity="0.4" />
            </g>

            {/* Right Wing (Signal/Influence Waves) */}
            <g className="wing-right">
              <path d="M125 80 C150 65, 165 80, 150 100 C140 112, 125 95, 125 80 Z" fill="url(#goldGradient)" opacity="0.8" />
              <path d="M135 70 C165 50, 185 70, 165 100 C160 108, 140 90, 135 70 Z" fill="url(#goldGradient)" opacity="0.4" />
            </g>

            {/* Antennae */}
            <path d="M90 65 Q85 50 75 52" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M110 65 Q115 50 125 52" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="75" cy="52" r="3" fill="url(#goldGradient)" />
            <circle cx="125" cy="52" r="3" fill="url(#goldGradient)" />

            {/* Bee Body (Tech Hexagon Shield Style) */}
            <path d="M100 65 L120 80 L120 110 L100 135 L80 110 L80 80 Z" fill="#1A1A1E" stroke="url(#goldGradient)" strokeWidth="4" />
            
            {/* Cyber Stripes */}
            <path d="M83 90 L117 90" stroke="url(#goldGradient)" strokeWidth="4" strokeLinecap="round" />
            <path d="M85 102 L115 102" stroke="url(#goldGradient)" strokeWidth="4" strokeLinecap="round" />

            {/* Glowing Core (The Influencer Heart) */}
            <circle cx="100" cy="80" r="4" fill="#FFFFFF" />
          </g>
        </svg>

        {/* Agency Name / Loading Text */}
        <h1 style={styles.text}>Welcome to BUZZ</h1>
        <div style={styles.progressBarContainer}>
          <div style={styles.progressBar}></div>
        </div>
      </div>
    </div>
  );
};

// Sleek, dark mode styles for a premium agency aesthetic
const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#0F0F11', // Ultra deep charcoal/black
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  logo: {
    width: '160px',
    height: '160px',
    marginBottom: '24px',
  },
  text: {
    color: '#FFFFFF',
    fontFamily: '"Poppins", "Inter", sans-serif',
    fontSize: '14px',
    fontWeight: '600',
    letterSpacing: '4px',
    margin: '0 0 16px 0',
    animation: 'pulseText 1.5s ease-in-out infinite',
  },
  progressBarContainer: {
    width: '100px',
    height: '2px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '2px',
    overflow: 'hidden',
    position: 'relative',
  },
  progressBar: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFBE0B',
    position: 'absolute',
    animation: 'load 1.5s infinite linear',
    transformOrigin: 'left',
  },
};

// Injecting the keyframe for the progress bar directly into the document
if (typeof document !== 'undefined') {
  const styleSheet = document.styleSheets[0] || document.head.appendChild(document.createElement('style')).sheet;
  try {
    styleSheet.insertRule(`
      @keyframes load {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `, styleSheet.cssRules.length);
  } catch (e) {}
}

export default BeeLoadingScreen;