import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const WeatherDataChart = () => {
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

  const weatherData = [
    { time: "09:31 PM", rainfall: 12, temperature: 18 },
    { time: "12:31 AM", rainfall: 8, temperature: 16 },
    { time: "03:31 AM", rainfall: 5, temperature: 14 },
    { time: "06:31 AM", rainfall: 10, temperature: 15 },
    { time: "09:31 AM", rainfall: 15, temperature: 20 },
    { time: "12:31 PM", rainfall: 18, temperature: 25 },
    { time: "03:31 PM", rainfall: 14, temperature: 23 },
    { time: "07:31 PM", rainfall: 10, temperature: 19 },
  ];

  const maxRainfall = 25;
  const maxTemp = 30;
  
  const points = weatherData.map((d, i) => ({
    x: 60 + (i * 400) / (weatherData.length - 1),
    rainfallY: 160 - (d.rainfall / maxRainfall) * 120,
    tempY: 160 - (d.temperature / maxTemp) * 120,
    ...d
  }));

  const createSmoothPath = (points: any[], yKey: string) => {
    if (points.length === 0) return "";
    
    let path = `M ${points[0].x} ${points[0][yKey]}`;
    
    for (let i = 0; i < points.length - 1; i++) {
      const current = points[i];
      const next = points[i + 1];
      const controlX1 = current.x + (next.x - current.x) * 0.4;
      const controlX2 = current.x + (next.x - current.x) * 0.6;
      
      path += ` C ${controlX1} ${current[yKey]}, ${controlX2} ${next[yKey]}, ${next.x} ${next[yKey]}`;
    }
    
    return path;
  };

  const visiblePoints = points.slice(0, Math.floor(points.length * animationProgress) + 1);
  const rainfallPath = createSmoothPath(visiblePoints, 'rainfallY');
  const tempPath = createSmoothPath(visiblePoints, 'tempY');

  return (
    <Card className="bg-black/50 border-blue-500/30 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <span className="text-blue-400">🌦️</span> Environmental Conditions
        </CardTitle>
        <p className="text-gray-400 text-sm">Weather and seismic activity monitoring</p>
      </CardHeader>
      <CardContent>
        <div className="relative h-48 w-full">
          <svg width="100%" height="100%" viewBox="0 0 500 200">
            {/* Grid lines */}
            {[0, 5, 10, 15, 20, 25].map((value) => (
              <g key={value}>
                <line
                  x1="50"
                  y1={160 - (value / maxRainfall) * 120}
                  x2="480"
                  y2={160 - (value / maxRainfall) * 120}
                  stroke="#1e3a8a"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
                <text
                  x="45"
                  y={165 - (value / maxRainfall) * 120}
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
              <linearGradient id="rainfallGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="temperatureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Rainfall area */}
            {visiblePoints.length > 1 && (
              <path
                d={`${rainfallPath} L ${visiblePoints[visiblePoints.length - 1].x} 160 L ${visiblePoints[0].x} 160 Z`}
                fill="url(#rainfallGradient)"
              />
            )}

            {/* Temperature area */}
            {visiblePoints.length > 1 && (
              <path
                d={`${tempPath} L ${visiblePoints[visiblePoints.length - 1].x} 160 L ${visiblePoints[0].x} 160 Z`}
                fill="url(#temperatureGradient)"
              />
            )}

            {/* Rainfall line */}
            <path
              d={rainfallPath}
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2.5"
            />

            {/* Temperature line */}
            <path
              d={tempPath}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
            />

            {/* Data points */}
            {visiblePoints.map((point, index) => (
              <g key={index}>
                <circle
                  cx={point.x}
                  cy={point.rainfallY}
                  r="4"
                  fill="#06b6d4"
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
                  cy={point.tempY}
                  r="4"
                  fill="#f59e0b"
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
                <text
                  x={point.x}
                  y="180"
                  fill="#9ca3af"
                  fontSize="9"
                  textAnchor="middle"
                >
                  {point.time}
                </text>
              </g>
            ))}

            {/* Legend */}
            <g>
              <circle cx="60" cy="20" r="4" fill="#06b6d4" />
              <text x="70" y="24" fill="#06b6d4" fontSize="12">Rainfall (mm/h)</text>
              <circle cx="200" cy="20" r="4" fill="#f59e0b" />
              <text x="210" y="24" fill="#f59e0b" fontSize="12">Temperature (°C)</text>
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
              <div className="text-cyan-400">Rainfall: {hoveredPoint.data.rainfall.toFixed(1)} mm/h</div>
              <div className="text-amber-400">Temperature: {hoveredPoint.data.temperature.toFixed(1)} °C</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default WeatherDataChart;