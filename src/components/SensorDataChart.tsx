import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SensorDataChart = () => {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; data: any } | null>(null);
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (animationProgress < 1) {
        setAnimationProgress(prev => Math.min(prev + 0.015, 1));
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [animationProgress]);

  const sensorData = [
    { time: "02:46 PM", vibration: 2.85, porePressure: 0.95 },
    { time: "03:16 PM", vibration: 2.85, porePressure: 1.2 },
    { time: "03:46 PM", vibration: 2.4, porePressure: 0.95 },
    { time: "04:16 PM", vibration: 1.9, porePressure: 0.6 },
    { time: "04:46 PM", vibration: 1.5, porePressure: 0.95 },
    { time: "05:16 PM", vibration: 3.8, porePressure: 0.95 },
    { time: "05:46 PM", vibration: 3.4, porePressure: 0.7 },
    { time: "06:16 PM", vibration: 2.9, porePressure: 0.7 },
    { time: "06:46 PM", vibration: 1.5, porePressure: 1.1 },
    { time: "07:16 PM", vibration: 2.0, porePressure: 1.2 },
    { time: "07:46 PM", vibration: 2.5, porePressure: 1.3 },
    { time: "08:16 PM", vibration: 2.85, porePressure: 0.7 },
  ];

  const maxValue = 4;
  const points = sensorData.map((d, i) => ({
    x: 50 + (i * 420) / (sensorData.length - 1),
    vibrationY: 160 - (d.vibration / maxValue) * 120,
    porePressureY: 160 - (d.porePressure / maxValue) * 120,
    ...d
  }));

  const createSmoothPath = (points: any[], yKey: string) => {
    if (points.length === 0) return "";
    
    let path = `M ${points[0].x} ${points[0][yKey]}`;
    
    for (let i = 0; i < points.length - 1; i++) {
      const current = points[i];
      const next = points[i + 1];
      const controlX = (current.x + next.x) / 2;
      
      path += ` C ${current.x + (next.x - current.x) * 0.3} ${current[yKey]}, ${controlX} ${(current[yKey] + next[yKey]) / 2}, ${next.x} ${next[yKey]}`;
    }
    
    return path;
  };

  const visiblePoints = points.slice(0, Math.floor(points.length * animationProgress) + 1);
  const vibrationPath = createSmoothPath(visiblePoints, 'vibrationY');
  const porePressurePath = createSmoothPath(visiblePoints, 'porePressureY');

  return (
    <Card className="bg-black/50 border-blue-500/30 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <span className="text-blue-400">⚡</span> Sensor Performance (Last 6 Hours)
        </CardTitle>
        <p className="text-gray-400 text-sm">Real-time sensor readings across all monitored parameters</p>
      </CardHeader>
      <CardContent>
        <div className="relative h-48 w-full">
          <svg width="100%" height="100%" viewBox="0 0 500 200">
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map((value) => (
              <g key={value}>
                <line
                  x1="45"
                  y1={160 - (value / maxValue) * 120}
                  x2="480"
                  y2={160 - (value / maxValue) * 120}
                  stroke="#1e3a8a"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
                <text
                  x="40"
                  y={165 - (value / maxValue) * 120}
                  fill="#6b7280"
                  fontSize="10"
                  textAnchor="end"
                >
                  {value}
                </text>
              </g>
            ))}

            {/* Defs for gradients */}
            <defs>
              <linearGradient id="vibrationGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="porePressureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Vibration area */}
            {visiblePoints.length > 1 && (
              <path
                d={`${vibrationPath} L ${visiblePoints[visiblePoints.length - 1].x} 160 L ${visiblePoints[0].x} 160 Z`}
                fill="url(#vibrationGradient)"
              />
            )}

            {/* Pore Pressure area */}
            {visiblePoints.length > 1 && (
              <path
                d={`${porePressurePath} L ${visiblePoints[visiblePoints.length - 1].x} 160 L ${visiblePoints[0].x} 160 Z`}
                fill="url(#porePressureGradient)"
              />
            )}

            {/* Vibration line */}
            <path
              d={vibrationPath}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
            />

            {/* Pore Pressure line */}
            <path
              d={porePressurePath}
              fill="none"
              stroke="#ef4444"
              strokeWidth="2.5"
            />

            {/* Data points */}
            {visiblePoints.map((point, index) => (
              <g key={index}>
                <circle
                  cx={point.x}
                  cy={point.vibrationY}
                  r="4"
                  fill="#3b82f6"
                  stroke="#1e293b"
                  strokeWidth="2"
                  className="cursor-pointer transition-all duration-200 hover:r-6"
                  onMouseEnter={(e) => {
                    const svgRect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                    if (svgRect) {
                      setHoveredPoint({
                        x: e.clientX - svgRect.left,
                        y: e.clientY - svgRect.top,
                        data: point
                      });
                    }
                  }}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
                <circle
                  cx={point.x}
                  cy={point.porePressureY}
                  r="4"
                  fill="#ef4444"
                  stroke="#1e293b"
                  strokeWidth="2"
                  className="cursor-pointer transition-all duration-200 hover:r-6"
                  onMouseEnter={(e) => {
                    const svgRect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                    if (svgRect) {
                      setHoveredPoint({
                        x: e.clientX - svgRect.left,
                        y: e.clientY - svgRect.top,
                        data: point
                      });
                    }
                  }}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
                {index % 2 === 0 && (
                  <text
                    x={point.x}
                    y="180"
                    fill="#9ca3af"
                    fontSize="9"
                    textAnchor="middle"
                  >
                    {point.time}
                  </text>
                )}
              </g>
            ))}

            {/* Legend */}
            <g>
              <circle cx="60" cy="20" r="4" fill="#3b82f6" />
              <text x="70" y="24" fill="#3b82f6" fontSize="12">Vibration (m/s²)</text>
              <circle cx="200" cy="20" r="4" fill="#ef4444" />
              <text x="210" y="24" fill="#ef4444" fontSize="12">Pore Pressure (µε)</text>
            </g>
          </svg>

          {/* Tooltip */}
          {hoveredPoint && (
            <div
              className="absolute bg-gray-900/95 border border-blue-500 p-3 rounded-lg text-sm z-10 pointer-events-none shadow-lg"
              style={{
                left: hoveredPoint.x + 10,
                top: hoveredPoint.y - 80,
              }}
            >
              <div className="text-gray-300 font-medium mb-1">{hoveredPoint.data.time}</div>
              <div className="text-blue-400">Vibration: {hoveredPoint.data.vibration.toFixed(2)} m/s²</div>
              <div className="text-red-400">Pore Pressure: {hoveredPoint.data.porePressure.toFixed(2)} µε</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SensorDataChart;