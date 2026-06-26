import { useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, AlertTriangle, MapPin, Eye } from "lucide-react";
import zoneHeatmapImage from "@/assets/zone-heatmap-new.png";

const zones = [
  { id: "A1", name: "Zone A1", risk: "low", x: 35, y: 25, riskLevel: 15 },
  { id: "B3", name: "Zone B3", risk: "high", x: 50, y: 45, riskLevel: 85 },
  { id: "C2", name: "Zone C2", risk: "medium", x: 65, y: 35, riskLevel: 52 },
  { id: "D4", name: "Zone D4", risk: "low", x: 25, y: 60, riskLevel: 18 },
];

const ZoneOverview = () => {
  const navigate = useNavigate();
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high": return "text-destructive";
      case "low": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case "high": return "destructive" as const;
      case "low": return "outline" as const;
      default: return "outline" as const;
    }
  };

  const getMarkerColor = (risk: string) => {
    switch (risk) {
      case "high": return "bg-destructive border-destructive";
      case "medium": return "bg-warning border-warning";
      case "low": return "bg-success border-success";
      default: return "bg-muted border-muted";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-mining p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate("/")}
            className="mining-button"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">ZONESENSE</h1>
            <p className="text-muted-foreground">Mine Risk Zone Monitoring</p>
          </div>
        </div>
        <Badge variant="outline" className="bg-success/20 text-success border-success animate-pulse">
          Live Monitoring
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Heatmap */}
        <div className="lg:col-span-3">
          <Card className="mining-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Risk Zone Heatmap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative overflow-hidden rounded-lg border border-border">
                <img
                  src={zoneHeatmapImage}
                  alt="Mine risk heatmap"
                  className="w-full h-[480px] object-cover"
                />

                {/* Zone Markers */}
                {zones.map((zone) => (
                  <button
                    key={zone.id}
                    type="button"
                    style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer`}
                    onClick={() => {
                      setSelectedZone(zone.id);
                      navigate(`/zone/${zone.id}`);
                    }}
                    onMouseEnter={() => setSelectedZone(zone.id)}
                    onMouseLeave={() => setSelectedZone(null)}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full border-2 shadow-lg ${getMarkerColor(zone.risk)} ${
                        zone.risk === "high" ? "animate-pulse" : ""
                      } ${selectedZone === zone.id ? "scale-150" : "scale-100"} transition-transform`}
                    />
                    <span className="absolute left-1/2 -translate-x-1/2 mt-2 px-2 py-0.5 rounded bg-background/80 backdrop-blur text-xs font-semibold whitespace-nowrap border border-border">
                      {zone.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Legend */}
              <div className="mt-6 flex items-center justify-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-success rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Low Risk (0-30%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-warning rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Medium Risk (31-70%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-destructive rounded-full"></div>
                  <span className="text-sm text-muted-foreground">High Risk (71-100%)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Zone Details Sidebar */}
        <div className="space-y-4">
          <Card className="mining-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Eye className="h-5 w-5 text-primary" />
                Zone Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {zones.map((zone) => (
                <div
                  key={zone.id}
                  className={`p-3 rounded-lg border transition-all cursor-pointer hover:shadow-lg ${
                    selectedZone === zone.id
                      ? "bg-primary/10 border-primary"
                      : "bg-muted/20 border-border hover:bg-muted/30"
                  }`}
                  onMouseEnter={() => setSelectedZone(zone.id)}
                  onMouseLeave={() => setSelectedZone(null)}
                  onClick={() => navigate(`/zone/${zone.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{zone.name}</h4>
                    <Badge variant={getRiskBadgeVariant(zone.risk)}>
                      {zone.riskLevel}%
                    </Badge>
                  </div>
                  <p className={`text-sm mt-1 ${getRiskColor(zone.risk)}`}>
                    {zone.risk.charAt(0).toUpperCase() + zone.risk.slice(1)} Risk
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="mining-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Critical Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg animate-pulse">
                <p className="font-semibold text-destructive">Zone B3</p>
                <p className="text-sm text-muted-foreground">Critical rockfall risk detected</p>
                <p className="text-xs text-muted-foreground">2 mins ago</p>
              </div>
              <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                <p className="font-semibold text-success">All Other Zones</p>
                <p className="text-sm text-muted-foreground">Low rockfall probability</p>
                <p className="text-xs text-muted-foreground">Continuous monitoring</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ZoneOverview;
