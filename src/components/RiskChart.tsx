import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { useNavigate } from "@/lib/router-compat";
import { useState } from "react";

const RiskChart = () => {
  const navigate = useNavigate();
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  
  // Monthly risk data based on the reference chart
  const monthlyData = [
    { month: "Jan", risk: 8, predictions: 45 },
    { month: "Feb", risk: 11, predictions: 52 },
    { month: "Mar", risk: 10, predictions: 38 },
    { month: "Apr", risk: 13, predictions: 61 },
    { month: "May", risk: 16, predictions: 74 },
    { month: "Jun", risk: 20, predictions: 89 },
    { month: "Jul", risk: 18, predictions: 67 },
    { month: "Aug", risk: 24, predictions: 94 },
    { month: "Sep", risk: 28, predictions: 112 },
    { month: "Oct", risk: 15, predictions: 58 },
    { month: "Nov", risk: 30, predictions: 125 },
    { month: "Dec", risk: 29, predictions: 108 },
  ];

  const handleMonthClick = (monthIndex: number) => {
    navigate(`/history?month=${monthIndex + 1}`);
  };

  return (
    <Card className="mining-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <TrendingUp className="h-5 w-5" />
          Risk Trend Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-64 bg-black rounded-lg overflow-hidden border border-primary/20">
          {/* Grid lines */}
          <div className="absolute inset-0">
            {/* Horizontal grid lines */}
            {[0, 10, 20, 30, 40].map((line) => (
              <div
                key={line}
                className="absolute left-0 right-0 border-t border-gray-700/50"
                style={{ top: `${100 - (line / 40) * 100}%` }}
              />
            ))}
            {/* Vertical grid lines */}
            {monthlyData.map((_, index) => (
              <div
                key={index}
                className="absolute top-0 bottom-0 border-l border-gray-700/30"
                style={{ left: `${(index / (monthlyData.length - 1)) * 100}%` }}
              />
            ))}
          </div>

          {/* Chart Area */}
          <div className="relative h-full p-4">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              {/* Risk trend line */}
              <polyline
                fill="none"
                stroke="#22c55e"
                strokeWidth="3"
                points={monthlyData.map((data, index) => 
                  `${(index / (monthlyData.length - 1)) * 360 + 20},${180 - (data.risk / 40) * 160}`
                ).join(' ')}
              />
              
              {/* Data points */}
              {monthlyData.map((data, index) => {
                const x = (index / (monthlyData.length - 1)) * 360 + 20;
                const y = 180 - (data.risk / 40) * 160;
                return (
                  <g key={index}>
                    <circle
                      cx={x}
                      cy={y}
                      r="4"
                      fill="#22c55e"
                      stroke="#fff"
                      strokeWidth="2"
                      className="cursor-pointer hover:r-6 transition-all"
                      onMouseEnter={() => setHoveredMonth(index)}
                      onMouseLeave={() => setHoveredMonth(null)}
                      onClick={() => handleMonthClick(index)}
                    />
                    {hoveredMonth === index && (
                      <g>
                        <rect
                          x={x - 25}
                          y={y - 35}
                          width="50"
                          height="25"
                          fill="rgba(0,0,0,0.8)"
                          rx="4"
                        />
                        <text
                          x={x}
                          y={y - 20}
                          textAnchor="middle"
                          fontSize="10"
                          fill="white"
                        >
                          {data.predictions} predictions
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
            
            {/* Month labels */}
            <div className="absolute bottom-2 left-0 right-0 flex justify-between px-5 text-xs text-gray-300">
              {monthlyData.map((data, index) => (
                <span 
                  key={index} 
                  className="cursor-pointer hover:text-primary transition-colors"
                  onClick={() => handleMonthClick(index)}
                >
                  {data.month}
                </span>
              ))}
            </div>
            
            {/* Y-axis labels */}
            <div className="absolute left-1 top-0 bottom-0 flex flex-col justify-between py-4 text-xs text-gray-400">
              <span>40%</span>
              <span>30%</span>
              <span>20%</span>
              <span>10%</span>
              <span>0%</span>
            </div>
          </div>

          {/* Legend */}
          <div className="absolute top-2 right-2 text-xs">
            <div className="flex items-center gap-2 bg-black/60 px-2 py-1 rounded">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-green-200">Risk Percentage</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RiskChart;