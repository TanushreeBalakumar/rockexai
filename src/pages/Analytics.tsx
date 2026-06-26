import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "@/lib/router-compat";

const Analytics = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("alerts");
  const [animationProgress, setAnimationProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for scroll-triggered animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (chartRef.current) {
      observer.observe(chartRef.current);
    }

    return () => {
      if (chartRef.current) {
        observer.unobserve(chartRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (activeTab && isVisible) {
      setAnimationProgress(0);
      const duration = 5000; // 5 seconds to draw from beginning to end
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Smooth ease-in-out for natural, continuous drawing
        const eased = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        
        setAnimationProgress(eased);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [activeTab, isVisible]);

  const generateAlertTrendData = () => {
    const days = Array.from({length: 30}, (_, i) => `Sep ${i + 1}`);
    return days.map((day, i) => ({
      day,
      alerts: 8 + Math.sin(i * 0.3) * 4 + Math.random() * 2,
      criticalZones: Math.floor(Math.random() * 2) + (i > 15 ? 1 : 0),
    }));
  };

  const generateSensorData = () => {
    const hours = Array.from({length: 24}, (_, i) => {
      const hour = i + 2;
      const isPM = hour >= 12;
      const displayHour = hour > 12 ? hour - 12 : hour;
      return `${displayHour.toString().padStart(2, '0')}:${(i * 30) % 60 < 30 ? '16' : '46'} ${isPM ? 'PM' : 'AM'}`;
    });
    return hours.map((hour, i) => ({
      hour,
      displacement: 2 + Math.sin(i * 0.5) * 1.2 + Math.random() * 0.3,
      strain: 1.5 + Math.cos(i * 0.3) * 0.8 + Math.random() * 0.4,
      vibration: 0.8 + Math.sin(i * 0.4) * 0.4 + Math.random() * 0.2,
    }));
  };

  const generateRiskData = () => {
    return [
      { zone: "Zone A1", risk: 25, status: "Safe" },
      { zone: "Zone A2", risk: 35, status: "Safe" },
      { zone: "Zone B1", risk: 45, status: "Warning" },
      { zone: "Zone B2", risk: 55, status: "Warning" },
      { zone: "Zone B3", risk: 85, status: "Danger" },
      { zone: "Zone C1", risk: 30, status: "Safe" },
      { zone: "Zone C2", risk: 65, status: "Warning" },
    ];
  };

  const alertTrendData = generateAlertTrendData();
  const sensorData = generateSensorData();
  const riskData = generateRiskData();

  const InteractiveChart = ({ data, type }: { data: any[], type: string }) => {
    const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; data: any; index: number } | null>(null);
    
    const visibleDataLength = Math.floor(data.length * animationProgress);
    const visibleData = data.slice(0, visibleDataLength);

    const chartWidth = type === "alerts" ? 1400 : 1400;
    const chartHeight = 380;
    const padding = { left: 80, right: 80, top: 60, bottom: 80 };
    const dataWidth = chartWidth - padding.left - padding.right;
    const dataHeight = chartHeight - padding.top - padding.bottom;

    const createSmoothPath = (points: {x: number, y: number}[]) => {
      if (points.length === 0) return "";
      let path = `M ${points[0].x} ${points[0].y}`;
      for (let i = 0; i < points.length - 1; i++) {
        const curr = points[i];
        const next = points[i + 1];
        const cp1x = curr.x + (next.x - curr.x) * 0.5;
        const cp1y = curr.y;
        const cp2x = curr.x + (next.x - curr.x) * 0.5;
        const cp2y = next.y;
        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
      }
      return path;
    };

    if (type === "alerts") {
      const maxAlerts = Math.max(...data.map(d => d.alerts));
      const maxCritical = Math.max(...data.map(d => d.criticalZones));
      const maxValue = Math.max(maxAlerts, maxCritical * 5);

      const alertPoints = visibleData.map((d, i) => ({
        x: padding.left + (i / (data.length - 1)) * dataWidth,
        y: padding.top + dataHeight - (d.alerts / maxValue) * dataHeight,
        originalData: d,
        index: i
      }));

      const criticalPoints = visibleData.map((d, i) => ({
        x: padding.left + (i / (data.length - 1)) * dataWidth,
        y: padding.top + dataHeight - (d.criticalZones / maxValue) * dataHeight * 5,
        originalData: d,
        index: i
      }));

      const alertPath = createSmoothPath(alertPoints);
      const criticalPath = createSmoothPath(criticalPoints);

      return (
        <div className="relative h-96 w-full">
          <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
            <defs>
              <linearGradient id="alertGradientFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="criticalGradientFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Vertical grid lines */}
            {data.map((_, i) => (
              <line
                key={`v-${i}`}
                x1={padding.left + (i / (data.length - 1)) * dataWidth}
                y1={padding.top}
                x2={padding.left + (i / (data.length - 1)) * dataWidth}
                y2={padding.top + dataHeight}
                stroke="#1e3a8a"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
            ))}

            {/* Horizontal grid lines */}
            {[0, 4, 8, 12, 16].map((value) => (
              <g key={value}>
                <line
                  x1={padding.left}
                  y1={padding.top + dataHeight - (value / 16) * dataHeight}
                  x2={padding.left + dataWidth}
                  y2={padding.top + dataHeight - (value / 16) * dataHeight}
                  stroke="#1e3a8a"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
                <text
                  x={padding.left - 10}
                  y={padding.top + dataHeight - (value / 16) * dataHeight + 5}
                  fill="#6b7280"
                  fontSize="12"
                  textAnchor="end"
                >
                  {value}
                </text>
              </g>
            ))}

            {/* Alert area */}
            {alertPoints.length > 1 && (
              <path
                d={`${alertPath} L ${alertPoints[alertPoints.length - 1].x} ${padding.top + dataHeight} L ${alertPoints[0].x} ${padding.top + dataHeight} Z`}
                fill="url(#alertGradientFill)"
              />
            )}

            {/* Critical area */}
            {criticalPoints.length > 1 && (
              <path
                d={`${criticalPath} L ${criticalPoints[criticalPoints.length - 1].x} ${padding.top + dataHeight} L ${criticalPoints[0].x} ${padding.top + dataHeight} Z`}
                fill="url(#criticalGradientFill)"
              />
            )}

            {/* Alert line with glow - smooth continuous drawing */}
            <path 
              d={alertPath} 
              fill="none" 
              stroke="#3b82f6" 
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))',
                transition: 'none'
              }}
            />

            {/* Critical line with glow - smooth continuous drawing */}
            <path 
              d={criticalPath} 
              fill="none" 
              stroke="#ef4444" 
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))',
                transition: 'none'
              }}
            />

            {/* Data points with staggered animation */}
            {alertPoints.map((point, i) => {
              const pointDelay = i * 0.05;
              const pointProgress = Math.max(0, Math.min(1, (animationProgress - pointDelay) / (1 - pointDelay)));
              
              return (
                <g key={`alert-${i}`}>
                  {/* Point glow */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={12 * pointProgress}
                    fill="#3b82f6"
                    opacity={0.3 * pointProgress}
                    style={{
                      filter: 'blur(4px)',
                      transition: 'all 0.3s ease-out'
                    }}
                  />
                  {/* Main point */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={6}
                    fill="#3b82f6"
                    stroke="#1e293b"
                    strokeWidth="2"
                    className="cursor-pointer transition-all duration-300"
                    style={{
                      opacity: pointProgress,
                      transform: `scale(${pointProgress})`,
                      transformOrigin: 'center'
                    }}
                    onMouseEnter={(e) => {
                      const svgRect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                      if (svgRect) {
                        setHoveredPoint({
                          x: e.clientX - svgRect.left,
                          y: e.clientY - svgRect.top,
                          data: point.originalData,
                          index: i
                        });
                      }
                      e.currentTarget.setAttribute('r', '8');
                    }}
                    onMouseLeave={(e) => {
                      setHoveredPoint(null);
                      e.currentTarget.setAttribute('r', '6');
                    }}
                  />
                </g>
              );
            })}

            {criticalPoints.map((point, i) => {
              const pointDelay = i * 0.05;
              const pointProgress = Math.max(0, Math.min(1, (animationProgress - pointDelay) / (1 - pointDelay)));
              
              return (
                <g key={`critical-${i}`}>
                  {/* Point glow */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={12 * pointProgress}
                    fill="#ef4444"
                    opacity={0.3 * pointProgress}
                    style={{
                      filter: 'blur(4px)'
                    }}
                  />
                  {/* Main point */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={6}
                    fill="#ef4444"
                    stroke="#1e293b"
                    strokeWidth="2"
                    style={{
                      opacity: pointProgress,
                      transform: `scale(${pointProgress})`,
                      transformOrigin: 'center'
                    }}
                  />
                </g>
              );
            })}

            {/* X-axis labels */}
            {data.map((d, i) => (
              <text
                key={i}
                x={padding.left + (i / (data.length - 1)) * dataWidth}
                y={padding.top + dataHeight + 30}
                fill="#9ca3af"
                fontSize="11"
                textAnchor="middle"
              >
                {d.day}
              </text>
            ))}
          </svg>

          {hoveredPoint && (
            <div
              className="absolute bg-gray-900/95 border border-blue-500 p-3 rounded-lg text-sm z-50 pointer-events-none shadow-xl"
              style={{
                left: Math.min(hoveredPoint.x + 20, chartWidth - 200),
                top: hoveredPoint.y - 80,
              }}
            >
              <div className="text-gray-400 text-xs mb-1">{hoveredPoint.data.day}</div>
              <div className="text-blue-400 font-medium">Total Alerts : {Math.round(hoveredPoint.data.alerts)}</div>
              <div className="text-red-400 font-medium">Critical Zones : {hoveredPoint.data.criticalZones}</div>
            </div>
          )}
        </div>
      );
    }

    if (type === "sensor") {
      const maxDisplacement = Math.max(...data.map(d => d.displacement));
      const maxStrain = Math.max(...data.map(d => d.strain));
      const maxVibration = Math.max(...data.map(d => d.vibration));
      const maxValue = Math.max(maxDisplacement, maxStrain, maxVibration);

      const displacementPoints = visibleData.map((d, i) => ({
        x: padding.left + (i / (data.length - 1)) * dataWidth,
        y: padding.top + dataHeight - (d.displacement / maxValue) * dataHeight,
        originalData: d,
        index: i
      }));

      const strainPoints = visibleData.map((d, i) => ({
        x: padding.left + (i / (data.length - 1)) * dataWidth,
        y: padding.top + dataHeight - (d.strain / maxValue) * dataHeight,
        originalData: d,
        index: i
      }));

      const vibrationPoints = visibleData.map((d, i) => ({
        x: padding.left + (i / (data.length - 1)) * dataWidth,
        y: padding.top + dataHeight - (d.vibration / maxValue) * dataHeight,
        originalData: d,
        index: i
      }));

      const displacementPath = createSmoothPath(displacementPoints);
      const strainPath = createSmoothPath(strainPoints);
      const vibrationPath = createSmoothPath(vibrationPoints);

      return (
        <div className="relative h-96 w-full">
          <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
            <defs>
              <linearGradient id="displacementGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="strainGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="vibrationGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Vertical grid lines */}
            {data.map((_, i) => {
              if (i % 3 === 0) {
                return (
                  <line
                    key={`v-${i}`}
                    x1={padding.left + (i / (data.length - 1)) * dataWidth}
                    y1={padding.top}
                    x2={padding.left + (i / (data.length - 1)) * dataWidth}
                    y2={padding.top + dataHeight}
                    stroke="#1e3a8a"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                  />
                );
              }
              return null;
            })}

            {/* Horizontal grid lines */}
            {[0, 0.95, 1.9, 2.85, 3.8].map((value, idx) => (
              <g key={value}>
                <line
                  x1={padding.left}
                  y1={padding.top + dataHeight - (idx / 4) * dataHeight}
                  x2={padding.left + dataWidth}
                  y2={padding.top + dataHeight - (idx / 4) * dataHeight}
                  stroke="#1e3a8a"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
                <text
                  x={padding.left - 10}
                  y={padding.top + dataHeight - (idx / 4) * dataHeight + 5}
                  fill="#6b7280"
                  fontSize="12"
                  textAnchor="end"
                >
                  {value.toFixed(2)}
                </text>
              </g>
            ))}

            {/* Areas */}
            {displacementPoints.length > 1 && (
              <path
                d={`${displacementPath} L ${displacementPoints[displacementPoints.length - 1].x} ${padding.top + dataHeight} L ${displacementPoints[0].x} ${padding.top + dataHeight} Z`}
                fill="url(#displacementGradient)"
              />
            )}

            {strainPoints.length > 1 && (
              <path
                d={`${strainPath} L ${strainPoints[strainPoints.length - 1].x} ${padding.top + dataHeight} L ${strainPoints[0].x} ${padding.top + dataHeight} Z`}
                fill="url(#strainGradient)"
              />
            )}

            {vibrationPoints.length > 1 && (
              <path
                d={`${vibrationPath} L ${vibrationPoints[vibrationPoints.length - 1].x} ${padding.top + dataHeight} L ${vibrationPoints[0].x} ${padding.top + dataHeight} Z`}
                fill="url(#vibrationGradient)"
              />
            )}

            {/* Lines with glow effects */}
            <path 
              d={displacementPath} 
              fill="none" 
              stroke="#3b82f6" 
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: 'drop-shadow(0 0 6px rgba(59, 130, 246, 0.5))',
                transition: 'none'
              }}
            />
            <path 
              d={strainPath} 
              fill="none" 
              stroke="#8b5cf6" 
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: 'drop-shadow(0 0 6px rgba(139, 92, 246, 0.5))',
                transition: 'none'
              }}
            />
            <path 
              d={vibrationPath} 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.5))',
                transition: 'none'
              }}
            />

            {/* Data points with staggered animation */}
            {displacementPoints.map((point, i) => {
              const pointDelay = i * 0.04;
              const pointProgress = Math.max(0, Math.min(1, (animationProgress - pointDelay) / (1 - pointDelay)));
              
              return (
                <g key={`disp-${i}`}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={10 * pointProgress}
                    fill="#3b82f6"
                    opacity={0.2 * pointProgress}
                    style={{ filter: 'blur(3px)' }}
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={5}
                    fill="#3b82f6"
                    stroke="#1e293b"
                    strokeWidth="2"
                    className="cursor-pointer transition-all duration-300"
                    style={{
                      opacity: pointProgress,
                      transform: `scale(${pointProgress})`
                    }}
                    onMouseEnter={(e) => {
                      const svgRect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                      if (svgRect) {
                        setHoveredPoint({
                          x: e.clientX - svgRect.left,
                          y: e.clientY - svgRect.top,
                          data: point.originalData,
                          index: i
                        });
                      }
                      e.currentTarget.setAttribute('r', '7');
                    }}
                    onMouseLeave={(e) => {
                      setHoveredPoint(null);
                      e.currentTarget.setAttribute('r', '5');
                    }}
                  />
                </g>
              );
            })}

            {strainPoints.map((point, i) => {
              const pointDelay = i * 0.04;
              const pointProgress = Math.max(0, Math.min(1, (animationProgress - pointDelay) / (1 - pointDelay)));
              
              return (
                <g key={`strain-${i}`}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={10 * pointProgress}
                    fill="#8b5cf6"
                    opacity={0.2 * pointProgress}
                    style={{ filter: 'blur(3px)' }}
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={5}
                    fill="#8b5cf6"
                    stroke="#1e293b"
                    strokeWidth="2"
                    style={{
                      opacity: pointProgress,
                      transform: `scale(${pointProgress})`
                    }}
                  />
                </g>
              );
            })}

            {vibrationPoints.map((point, i) => {
              const pointDelay = i * 0.04;
              const pointProgress = Math.max(0, Math.min(1, (animationProgress - pointDelay) / (1 - pointDelay)));
              
              return (
                <g key={`vib-${i}`}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={10 * pointProgress}
                    fill="#10b981"
                    opacity={0.2 * pointProgress}
                    style={{ filter: 'blur(3px)' }}
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={5}
                    fill="#10b981"
                    stroke="#1e293b"
                    strokeWidth="2"
                    style={{
                      opacity: pointProgress,
                      transform: `scale(${pointProgress})`
                    }}
                  />
                </g>
              );
            })}

            {/* X-axis labels */}
            {data.map((d, i) => {
              if (i % 3 === 0) {
                return (
                  <text
                    key={i}
                    x={padding.left + (i / (data.length - 1)) * dataWidth}
                    y={padding.top + dataHeight + 30}
                    fill="#9ca3af"
                    fontSize="11"
                    textAnchor="middle"
                  >
                    {d.hour}
                  </text>
                );
              }
              return null;
            })}
          </svg>

          {hoveredPoint && (
            <div
              className="absolute bg-gray-900/95 border border-blue-500 p-3 rounded-lg text-sm z-50 pointer-events-none shadow-xl"
              style={{
                left: Math.min(hoveredPoint.x + 20, chartWidth - 280),
                top: hoveredPoint.y - 100,
              }}
            >
              <div className="text-gray-400 text-xs mb-2">{hoveredPoint.data.hour}</div>
              <div className="text-blue-400 font-medium">Displacement (mm) : {hoveredPoint.data.displacement.toFixed(2)}</div>
              <div className="text-purple-400 font-medium">Strain (µε) : {hoveredPoint.data.strain.toFixed(2)}</div>
              <div className="text-green-400 font-medium">Vibration (m/s²) : {hoveredPoint.data.vibration.toFixed(2)}</div>
            </div>
          )}
        </div>
      );
    }

    if (type === "risk") {
      const maxRisk = 100;
      const barWidth = 70;
      const barSpacing = dataWidth / data.length;

      return (
        <div className="relative h-96 w-full">
          <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
            <defs>
              <linearGradient id="safeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#16a34a" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="warningGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#d97706" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="dangerGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#dc2626" stopOpacity="0.8" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Horizontal grid lines with fade-in */}
            {[0, 25, 50, 75, 100].map((value, idx) => (
              <g key={value}>
                <line
                  x1={padding.left}
                  y1={padding.top + dataHeight - (value / 100) * dataHeight}
                  x2={padding.left + dataWidth}
                  y2={padding.top + dataHeight - (value / 100) * dataHeight}
                  stroke="#1e3a8a"
                  strokeWidth="1"
                  strokeDasharray="4,4"
                  opacity={animationProgress * 0.6}
                  style={{
                    transition: 'opacity 0.8s ease-in-out',
                  }}
                />
                <text
                  x={padding.left - 15}
                  y={padding.top + dataHeight - (value / 100) * dataHeight + 5}
                  fill="#6b7280"
                  fontSize="13"
                  textAnchor="end"
                  opacity={animationProgress}
                  style={{
                    transition: 'opacity 0.6s ease-in-out',
                  }}
                >
                  {value}%
                </text>
              </g>
            ))}

            {/* Bars with staggered spring animation */}
            {data.map((item: any, i: number) => {
              const barHeight = (item.risk / maxRisk) * dataHeight;
              const x = padding.left + i * barSpacing + (barSpacing - barWidth) / 2;
              const baseY = padding.top + dataHeight;
              
              // Stagger delay for each bar
              const delay = i * 0.08;
              const barProgress = Math.max(0, Math.min(1, (animationProgress - delay) / (1 - delay)));
              
              // Spring easing for bar growth
              const springProgress = barProgress < 0.5
                ? 2 * barProgress * barProgress
                : 1 - Math.pow(-2 * barProgress + 2, 2) / 2;
              
              const currentHeight = barHeight * springProgress;
              const currentY = baseY - currentHeight;

              const getGradient = (status: string) => {
                if (status === "Safe") return "url(#safeGradient)";
                if (status === "Warning") return "url(#warningGradient)";
                return "url(#dangerGradient)";
              };

              const getGlowColor = (status: string) => {
                if (status === "Safe") return "#22c55e";
                if (status === "Warning") return "#f59e0b";
                return "#ef4444";
              };

              return (
                <g key={i}>
                  {/* Glow shadow effect */}
                  <rect
                    x={x - 3}
                    y={currentY - 3}
                    width={barWidth + 6}
                    height={currentHeight + 6}
                    fill={getGlowColor(item.status)}
                    opacity={springProgress * 0.4}
                    rx="8"
                    style={{
                      filter: 'blur(10px)',
                      transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  />
                  
                  {/* Main bar with hover effect */}
                  <rect
                    x={x}
                    y={currentY}
                    width={barWidth}
                    height={currentHeight}
                    fill={getGradient(item.status)}
                    rx="6"
                    className="cursor-pointer"
                    style={{
                      transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      transformOrigin: 'bottom',
                    }}
                    onMouseEnter={(e) => {
                      const svgRect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                      if (svgRect) {
                        setHoveredPoint({
                          x: e.clientX - svgRect.left,
                          y: e.clientY - svgRect.top,
                          data: item,
                          index: i
                        });
                      }
                      e.currentTarget.style.transform = 'scaleY(1.08) scaleX(1.05)';
                      e.currentTarget.style.filter = 'brightness(1.2)';
                    }}
                    onMouseLeave={(e) => {
                      setHoveredPoint(null);
                      e.currentTarget.style.transform = 'scaleY(1) scaleX(1)';
                      e.currentTarget.style.filter = 'brightness(1)';
                    }}
                  />
                  
                  {/* Animated value label */}
                  <text
                    x={x + barWidth / 2}
                    y={currentY - 12}
                    fill="#ffffff"
                    fontSize="16"
                    fontWeight="bold"
                    textAnchor="middle"
                    opacity={springProgress}
                    style={{
                      transition: 'opacity 0.5s ease-in-out',
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
                    }}
                  >
                    {Math.round(item.risk * springProgress)}%
                  </text>
                  
                  {/* Zone label */}
                  <text
                    x={x + barWidth / 2}
                    y={padding.top + dataHeight + 25}
                    fill="#e5e7eb"
                    fontSize="13"
                    fontWeight="600"
                    textAnchor="middle"
                    opacity={animationProgress}
                    style={{
                      transition: 'opacity 0.6s ease-in-out',
                    }}
                  >
                    {item.zone}
                  </text>
                  
                  {/* Status badge */}
                  <text
                    x={x + barWidth / 2}
                    y={padding.top + dataHeight + 45}
                    fill={getGlowColor(item.status)}
                    fontSize="11"
                    fontWeight="700"
                    textAnchor="middle"
                    opacity={animationProgress}
                    style={{
                      transition: 'opacity 0.6s ease-in-out',
                    }}
                  >
                    {item.status}
                  </text>
                </g>
              );
            })}

            {/* Y-axis label */}
            <text
              x={padding.left - 55}
              y={padding.top + dataHeight / 2}
              fill="#9ca3af"
              fontSize="13"
              fontWeight="600"
              textAnchor="middle"
              transform={`rotate(-90, ${padding.left - 55}, ${padding.top + dataHeight / 2})`}
              opacity={animationProgress}
            >
              Risk Level (%)
            </text>
          </svg>

          {hoveredPoint && (
            <div
              className="absolute bg-gradient-to-br from-gray-900/98 to-gray-800/98 border-2 p-4 rounded-xl text-sm z-50 pointer-events-none shadow-2xl backdrop-blur-sm animate-scale-in"
              style={{
                left: Math.min(hoveredPoint.x + 25, chartWidth - 220),
                top: hoveredPoint.y - 110,
                borderColor: hoveredPoint.data.status === "Safe" ? "#22c55e" :
                            hoveredPoint.data.status === "Warning" ? "#f59e0b" : "#ef4444",
              }}
            >
              <div className="text-gray-300 text-xs mb-3 font-bold tracking-wide uppercase">
                {hoveredPoint.data.zone}
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full shadow-lg"
                    style={{
                      backgroundColor: hoveredPoint.data.status === "Safe" ? "#22c55e" :
                                     hoveredPoint.data.status === "Warning" ? "#f59e0b" : "#ef4444",
                      boxShadow: `0 0 12px ${hoveredPoint.data.status === "Safe" ? "#22c55e" :
                                             hoveredPoint.data.status === "Warning" ? "#f59e0b" : "#ef4444"}`,
                    }}
                  />
                  <span className="text-white font-semibold">
                    Status: {hoveredPoint.data.status}
                  </span>
                </div>
                <div 
                  className="text-xl font-bold"
                  style={{
                    color: hoveredPoint.data.status === "Safe" ? "#22c55e" :
                           hoveredPoint.data.status === "Warning" ? "#f59e0b" : "#ef4444",
                  }}
                >
                  Risk: {hoveredPoint.data.risk}%
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Analytics</h1>
              <p className="text-gray-400">Advanced data analysis and trends</p>
            </div>
          </div>
        </div>

        {/* Analytics Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-black/50 border border-red-500/30">
            <TabsTrigger value="alerts" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
              Alert Trends
            </TabsTrigger>
            <TabsTrigger value="sensor" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
              Sensor Performance
            </TabsTrigger>
            <TabsTrigger value="risk" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
              Risk Distribution
            </TabsTrigger>
          </TabsList>

          <TabsContent value="alerts" className="mt-6">
            <Card 
              ref={chartRef}
              className="bg-black/50 border-red-500/30 backdrop-blur-sm animate-fade-in"
              style={{
                animation: isVisible ? 'fade-in 0.8s ease-out, scale-in 0.6s ease-out' : 'none'
              }}
            >
              <CardHeader>
                <CardTitle className="text-white">Alert Trends (Last 30 Days)</CardTitle>
                <p className="text-gray-400">Daily alert counts and risk levels over time</p>
              </CardHeader>
              <CardContent>
                <InteractiveChart data={alertTrendData} type="alerts" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sensor" className="mt-6">
            <Card 
              ref={chartRef}
              className="bg-black/50 border-red-500/30 backdrop-blur-sm animate-fade-in"
              style={{
                animation: isVisible ? 'fade-in 0.8s ease-out, scale-in 0.6s ease-out' : 'none'
              }}
            >
              <CardHeader>
                <CardTitle className="text-white">Sensor Performance (Last 6 Hours)</CardTitle>
                <p className="text-gray-400">Real-time sensor readings across all monitored parameters</p>
              </CardHeader>
              <CardContent>
                <InteractiveChart data={sensorData} type="sensor" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="risk" className="mt-6">
            <Card className="bg-black/50 border-red-500/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Risk Distribution</CardTitle>
                <p className="text-gray-400">Zone-wise risk assessment and status overview</p>
              </CardHeader>
              <CardContent>
                <InteractiveChart data={riskData} type="risk" />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Analytics;
