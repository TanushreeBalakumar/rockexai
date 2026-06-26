import React, { useState, useEffect } from "react";

const WeeklyRiskChart = () => {
  const [hoveredBar, setHoveredBar] = useState<{ x: number; y: number; data: any } | null>(null);
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds for medium speed
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth ease-in-out
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      
      setAnimationProgress(eased);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, []);

  const data = [
    { day: "Tue", risk: 42 },
    { day: "Wed", risk: 88 },
    { day: "Thu", risk: 40 },
    { day: "Fri", risk: 100 },
    { day: "Sat", risk: 87 },
    { day: "Sun", risk: 38 },
    { day: "Mon", risk: 68 },
  ];

  const maxValue = 100;
  const barWidth = 40;
  const barSpacing = 60;
  const chartHeight = 250;
  const startX = 80;

  return (
    <div className="w-full">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-white">Weekly Risk Overview</h3>
        <p className="text-gray-400 text-sm">Historical risk levels and alert frequency</p>
      </div>
      <div className="relative h-80 w-full">
        <svg width="100%" height="100%" viewBox="0 0 600 300">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((value) => (
            <g key={value}>
              <line
                x1="60"
                y1={chartHeight - (value / maxValue) * 200}
                x2="540"
                y2={chartHeight - (value / maxValue) * 200}
                stroke="#1e3a8a"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <text
                x="50"
                y={chartHeight - (value / maxValue) * 200 + 5}
                fill="#6b7280"
                fontSize="12"
                textAnchor="end"
              >
                {value}
              </text>
            </g>
          ))}

          {/* Gradient definitions */}
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" stopOpacity="1" />
              <stop offset="100%" stopColor="#facc15" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Bars */}
          {data.map((item, index) => {
            const barHeight = (item.risk / maxValue) * 200 * animationProgress;
            const x = startX + index * barSpacing;
            const y = chartHeight - barHeight;

            return (
              <g key={index}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill="url(#barGradient)"
                  stroke="#78350f"
                  strokeWidth="2"
                  rx="4"
                  className="cursor-pointer transition-opacity hover:opacity-80"
                  onMouseMove={(e) => {
                    const svgRect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                    if (svgRect) {
                      setHoveredBar({
                        x: e.clientX - svgRect.left,
                        y: e.clientY - svgRect.top,
                        data: item
                      });
                    }
                  }}
                  onMouseLeave={() => setHoveredBar(null)}
                />
                {/* X-axis labels */}
                <text
                  x={x + barWidth / 2}
                  y={chartHeight + 20}
                  fill="#9ca3af"
                  fontSize="12"
                  textAnchor="middle"
                >
                  {item.day}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {hoveredBar && (
          <div
            className="absolute bg-gray-900/95 border border-orange-500 p-3 rounded-lg text-sm z-10 pointer-events-none shadow-lg"
            style={{
              left: hoveredBar.x + 10,
              top: hoveredBar.y - 60,
            }}
          >
            <div className="text-gray-300 font-medium mb-1">{hoveredBar.data.day}</div>
            <div className="text-orange-400">Average Risk % : {hoveredBar.data.risk.toFixed(2)}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeeklyRiskChart;
