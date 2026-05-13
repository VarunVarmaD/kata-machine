import React, { useEffect, useState } from 'react';

interface ProgressRingsProps {
  memoryScore: number;     // 0 to 1
  velocityScore: number;   // 0 to 1
  correctnessScore: number; // 0 to 1
  size?: number;
  children?: React.ReactNode;
}

export const ProgressRings: React.FC<ProgressRingsProps> = ({
  memoryScore,
  velocityScore,
  correctnessScore,
  size = 200,
  children
}) => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const strokeWidth = size * 0.085;
  const gap = size * 0.025;
  const center = size / 2;

  // Radii
  const rMemory = (size / 2) - strokeWidth;
  const rVelocity = rMemory - strokeWidth - gap;
  const rCorrectness = rVelocity - strokeWidth - gap;

  // Circumferences
  const cMemory = 2 * Math.PI * rMemory;
  const cVelocity = 2 * Math.PI * rVelocity;
  const cCorrectness = 2 * Math.PI * rCorrectness;

  // Offsets (starts at circumference, goes to (1 - score) * circumference)
  const oMemory = animated ? cMemory * (1 - Math.min(memoryScore, 1)) : cMemory;
  const oVelocity = animated ? cVelocity * (1 - Math.min(velocityScore, 1)) : cVelocity;
  const oCorrectness = animated ? cCorrectness * (1 - Math.min(correctnessScore, 1)) : cCorrectness;

  return (
    <div style={{ position: 'relative', width: size, height: size }} className="flex items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: 'rotate(-90deg)' }}
      >
        <defs>
          <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background Rings */}
        <circle cx={center} cy={center} r={rMemory} fill="none" stroke="rgba(239, 68, 68, 0.1)" strokeWidth={strokeWidth} />
        <circle cx={center} cy={center} r={rVelocity} fill="none" stroke="rgba(52, 211, 153, 0.1)" strokeWidth={strokeWidth} />
        <circle cx={center} cy={center} r={rCorrectness} fill="none" stroke="rgba(59, 130, 246, 0.1)" strokeWidth={strokeWidth} />

        {/* Foreground Rings */}
        <circle
          cx={center}
          cy={center}
          r={rMemory}
          fill="none"
          stroke="#ef4444" 
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={cMemory}
          strokeDashoffset={oMemory}
          filter="url(#glow-red)"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
        <circle
          cx={center}
          cy={center}
          r={rVelocity}
          fill="none"
          stroke="#34d399" 
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={cVelocity}
          strokeDashoffset={oVelocity}
          filter="url(#glow-green)"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.15s' }}
        />
        <circle
          cx={center}
          cy={center}
          r={rCorrectness}
          fill="none"
          stroke="#3b82f6" 
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={cCorrectness}
          strokeDashoffset={oCorrectness}
          filter="url(#glow-blue)"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s' }}
        />
      </svg>
      
      {children && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ width: size, height: size }}>
          {children}
        </div>
      )}
    </div>
  );
};
