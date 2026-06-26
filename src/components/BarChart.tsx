import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const BarChart = () => {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; data: any } | null>(null);
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (animationProgress < 1) {
        setAnimationProgress(prev => Math.min(prev + 0.02, 1));
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [animationProgress]);

  const data = [
    { date: "Sep 1", alerts: 9, critical: 2 },
    { date: "Sep 5", alerts: 12, critical: 2 },
    { date: "Sep 9", alerts: 12, critical: 1 },
    { date: "Sep 13", alerts: 12, critical: 1 },
    { date: "Sep 17", alerts: 10, critical: 1 },
    { date: "Sep 21", alerts: 13, critical: 2 },
    { date: "Sep 25", alerts: 10, critical: 1 },
    { date: "Sep 29", alerts: 7, critical: 1 },
  ];

  const maxValue = 16;
  const points = data.map((d, i) => ({
    x: 60 + (i * 420) / (data.length - 1),
    y: 160 - (d.alerts / maxValue) * 120,
    criticalY: 160 - (d.critical / maxValue) * 120,
    ...d
  }));

  const createSmoothPath = (points: any[], yKey: string) => {
    if (points.length === 0) return "";
    
    let path = `M ${points[0].x} ${points[0][yKey]}`;
    
    for (let i = 0; i < points.length - 1; i++) {
      const current = points[i];
      const next = points[i + 1];
      const midX = (current.x + next.x) / 2;
      
      path += ` Q ${current.x} ${current[yKey]}, ${midX} ${(current[yKey] + next[yKey]) / 2}`;
      path += ` Q ${next.x} ${next[yKey]}, ${next.x} ${next[yKey]}`;
    }
    
    return path;
  };

  const visiblePoints = points.slice(0, Math.floor(points.length * animationProgress));
  const alertPath = createSmoothPath(visiblePoints, 'y');
  const criticalPath = createSmoothPath(visiblePoints, 'criticalY');

  return (
    <Card className="bg-black/50 border-blue-500/30 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <span className="text-blue-400">📊</span> Alert Trends (Last 30 Days)
        </CardTitle>
        <p className="text-gray-400 text-sm">Daily alert counts and risk levels over time</p>
      </CardHeader>
      <CardContent>
        <div className="relative h-80 w-full">
          <svg width="100%" height="100%" viewBox="0 0 500 200">
            {/* Grid lines */}
            {[0, 4, 8, 12, 16].map((value) => (
              <g key={value}>
                <line
                  x1="50"
                  y1={160 - (value / maxValue) * 120}
                  x2="480"
                  y2={160 - (value / maxValue) * 120}
                  stroke="#1e3a8a"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
                <text
                  x="45"
                  y={165 - (value / maxValue) * 120}
                  fill="#6b7280"
                  fontSize="10"
                  textAnchor="end"
                >
                  {value}
                </text>
              </g>
            ))}

            {/* Gradient definitions */}
            <defs>
              <linearGradient id="alertGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="criticalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* Alert area fill */}
            {visiblePoints.length > 0 && (
              <path
                d={`${alertPath} L ${visiblePoints[visiblePoints.length - 1].x} 160 L ${visiblePoints[0].x} 160 Z`}
                fill="url(#alertGradient)"
              />
            )}

            {/* Critical area fill */}
            {visiblePoints.length > 0 && (
              <path
                d={`${criticalPath} L ${visiblePoints[visiblePoints.length - 1].x} 160 L ${visiblePoints[0].x} 160 Z`}
                fill="url(#criticalGradient)"
              />
            )}

            {/* Alert line */}
            <path
              d={alertPath}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
            />

            {/* Critical line */}
            <path
              d={criticalPath}
              fill="none"
              stroke="#ef4444"
              strokeWidth="2.5"
            />

            {/* Data points */}
            {visiblePoints.map((point, index) => (
              <g key={index}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="#3b82f6"
                  stroke="#1e293b"
                  strokeWidth="2"
                  className="cursor-pointer"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setHoveredPoint({
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top,
                      data: point
                    });
                  }}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
                <circle
                  cx={point.x}
                  cy={point.criticalY}
                  r="5"
                  fill="#ef4444"
                  stroke="#1e293b"
                  strokeWidth="2"
                  className="cursor-pointer"
                />
                <text
                  x={point.x}
                  y="180"
                  fill="#9ca3af"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {point.date}
                </text>
              </g>
            ))}

            {/* Legend */}
            <g>
              <circle cx="68" cy="20" r="4" fill="#3b82f6" />
              <text x="78" y="24" fill="#3b82f6" fontSize="12">Total Alerts</text>
              <circle cx="188" cy="20" r="4" fill="#ef4444" />
              <text x="198" y="24" fill="#ef4444" fontSize="12">Critical Zones</text>
            </g>
          </svg>

          {/* Tooltip */}
          {hoveredPoint && (
            <div
              className="absolute bg-gray-900/95 border border-blue-500 p-3 rounded-lg text-sm z-10 pointer-events-none shadow-lg"
              style={{
                left: hoveredPoint.x + 10,
                top: hoveredPoint.y - 70,
              }}
            >
              <div className="text-gray-300 font-medium mb-1">{hoveredPoint.data.date}</div>
              <div className="text-blue-400">Total Alerts: {hoveredPoint.data.alerts}</div>
              <div className="text-red-400">Critical Zones: {hoveredPoint.data.critical}</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BarChart;
