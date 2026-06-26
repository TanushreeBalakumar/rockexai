import { useState } from "react";
import { useParams, useNavigate } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  Upload, 
  AlertTriangle, 
  Zap, 
  Mountain, 
  Timer, 
  Shield,
  Activity,
  Siren,
  Phone,
  Users
} from "lucide-react";
import safeZoneImage from "@/assets/safe-zone-view.png";
import dangerZoneImage from "@/assets/zone-b3-danger.png";

type ZoneInfo = { name: string; risk: number; status: string };

const ZONE_DATA: Record<string, ZoneInfo> = {
  A1: { name: "Zone A1", risk: 22, status: "stable" },
  A2: { name: "Zone A2", risk: 35, status: "moderate" },
  A3: { name: "Zone A3", risk: 18, status: "stable" },
  B1: { name: "Zone B1", risk: 48, status: "moderate" },
  B2: { name: "Zone B2", risk: 62, status: "moderate" },
  B3: { name: "Zone B3", risk: 92, status: "critical" },
  C1: { name: "Zone C1", risk: 25, status: "stable" },
  C2: { name: "Zone C2", risk: 52, status: "moderate" },
  C3: { name: "Zone C3", risk: 30, status: "stable" },
  D4: { name: "Zone D4", risk: 18, status: "stable" },
};

const ZoneDetail = () => {
  const { zoneId } = useParams<{ zoneId: string }>();
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const zoneData: ZoneInfo =
    ZONE_DATA[zoneId] || { name: "Unknown Zone", risk: 0, status: "unknown" };

  // AI-generated geological feature readings, deterministic per zone
  const seed = (zoneId || "X").charCodeAt(0) + (zoneId?.charCodeAt(1) ?? 0);
  const rand = (min: number, max: number, offset = 0) =>
    +(min + (((seed + offset) * 9301 + 49297) % 233280) / 233280 * (max - min)).toFixed(1);
  const geo = {
    slopeAngle: rand(28, 62, 1),
    crackDensity: rand(0.8, 4.2, 2),
    displacementVelocity: rand(0.2, 8.5, 3),
    moisture: rand(8, 38, 4),
    rainfall: rand(0, 95, 5),
    vibration: rand(0.4, 4.8, 6),
  };
  const failureHours = +(0.5 + (100 - zoneData.risk) / 12).toFixed(1);
  const probabilityLabel =
    zoneData.risk >= 80 ? "Critical" : zoneData.risk >= 50 ? "High" : zoneData.risk >= 30 ? "Moderate" : "Low";
  const recommendedAction =
    zoneData.risk >= 80
      ? "Immediate Evacuation"
      : zoneData.risk >= 50
      ? "Restrict Access & Deploy Barriers"
      : zoneData.risk >= 30
      ? "Increase Monitoring Frequency"
      : "Routine Monitoring";

  const isHighRisk = zoneData.risk > 70;
  const zoneImage = isHighRisk ? dangerZoneImage : safeZoneImage;

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const getRiskColor = (risk: number) => {
    if (risk >= 71) return "text-destructive";
    if (risk >= 31) return "text-warning";
    return "text-success";
  };

  const emergencyActions = isHighRisk ? [
    "Install 50 kJ barrier at 25 m from toe",
    "Clear equipment in Zone B within 30 min",
    "Evacuate personnel immediately", 
    "Contact emergency services"
  ] : [
    "Continue routine monitoring",
    "Maintain safety protocols",
    "Regular equipment inspection"
  ];

  return (
    <div className="min-h-screen bg-gradient-mining p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate("/zones")}
            className="mining-button"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{zoneData.name}</h1>
            <p className="text-muted-foreground">Detailed Zone Analysis</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Badge variant={isHighRisk ? "destructive" : "outline"} 
                 className={isHighRisk ? "animate-pulse" : ""}>
            Risk: {zoneData.risk}%
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Zone View */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="mining-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">
                Zone Visualization
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative overflow-hidden rounded-lg bg-black">
                <img
                  src={zoneImage}
                  alt="Zone Visualization"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {isHighRisk && (
                  <div className="absolute top-4 left-4 bg-destructive/90 text-destructive-foreground px-3 py-2 rounded-lg text-sm">
                    🚨 HIGH RISK ZONE
                  </div>
                )}
                {!isHighRisk && (
                  <div className="absolute top-4 left-4 bg-success/90 text-success-foreground px-3 py-2 rounded-lg text-sm">
                    ✅ SAFE ZONE
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* AI Geological Features */}
          <Card className="mining-card border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mountain className="h-5 w-5 text-primary" />
                AI-Generated Geological Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { label: "Slope Angle", value: `${geo.slopeAngle}°` },
                  { label: "Crack Density", value: `${geo.crackDensity} /m²` },
                  { label: "Displacement Velocity", value: `${geo.displacementVelocity} mm/day` },
                  { label: "Moisture %", value: `${geo.moisture}%` },
                  { label: "Rainfall Accumulation", value: `${geo.rainfall} mm` },
                  { label: "Vibration Intensity", value: `${geo.vibration} m/s²` },
                ].map((f) => (
                  <div key={f.label} className="sensor-reading">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">{f.label}</p>
                    <p className="text-lg font-bold text-foreground mt-1">{f.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Risk Assessment Panel */}
          <Card
            className={`mining-card ${
              zoneData.risk >= 70 ? "border-destructive/40" : "border-warning/30"
            }`}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className={`h-5 w-5 ${zoneData.risk >= 70 ? "text-destructive" : "text-warning"}`} />
                AI Risk Assessment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="sensor-reading">
                  <p className="text-xs text-muted-foreground uppercase">Risk Score</p>
                  <p className={`text-2xl font-bold ${getRiskColor(zoneData.risk)}`}>{zoneData.risk}%</p>
                </div>
                <div className="sensor-reading">
                  <p className="text-xs text-muted-foreground uppercase">Failure Probability</p>
                  <p className={`text-lg font-bold ${getRiskColor(zoneData.risk)}`}>{probabilityLabel}</p>
                </div>
                <div className="sensor-reading">
                  <p className="text-xs text-muted-foreground uppercase">Predicted Failure Time</p>
                  <p className="text-lg font-bold text-foreground">{failureHours} Hours</p>
                </div>
                <div className="sensor-reading">
                  <p className="text-xs text-muted-foreground uppercase">Recommended Action</p>
                  <p className={`text-sm font-bold ${zoneData.risk >= 70 ? "text-destructive" : "text-warning"}`}>
                    {recommendedAction}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Drone Image Upload */}
          <Card className="mining-card border-primary/30 shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Upload className="h-6 w-6 text-primary animate-pulse" />
                <span className="bg-gradient-to-r from-primary to-warning bg-clip-text text-transparent">
                  Drone Image Upload
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="drone-upload" className="text-foreground font-semibold">
                    Upload Recent Drone Images
                  </Label>
                  <Input
                    id="drone-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="mt-2 border-primary/30 focus:border-primary transition-all duration-300"
                  />
                </div>
                {uploadedFile && (
                  <div className="p-4 bg-gradient-to-r from-success/20 to-primary/10 border border-success/30 rounded-lg backdrop-blur-sm">
                    <p className="text-success font-bold text-lg">✓ {uploadedFile.name}</p>
                    <p className="text-sm text-muted-foreground">File uploaded successfully. Processing...</p>
                    <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-gradient-to-r from-success to-primary h-2 rounded-full w-3/4 animate-pulse"></div>
                    </div>
                  </div>
                )}
                <Button className="mining-button w-full text-lg py-6 bg-gradient-to-r from-primary to-destructive hover:from-destructive hover:to-primary transition-all duration-500 shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                  <Activity className="mr-2 h-5 w-5 animate-spin" />
                  Process Image Analysis
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Risk Assessment */}
          <Card className="mining-card border-warning/30 shadow-[0_0_25px_rgba(234,179,8,0.2)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <AlertTriangle className="h-6 w-6 text-warning animate-pulse" />
                <span className="bg-gradient-to-r from-warning to-destructive bg-clip-text text-transparent">
                  Risk Assessment
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {isHighRisk ? (
                <div className="space-y-4">
                  {/* Blinking SMS Alert */}
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 animate-pulse">
                    <p className="text-destructive font-bold text-sm">🚨 AUTOMATIC SMS ALERT AND ACTION PLAN GENERATED</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Rockfall Probability</span>
                    <span className="font-bold text-destructive text-lg animate-pulse">
                      {zoneData.risk}% HIGH
                    </span>
                  </div>
                  
                  {/* B3 Risk Parameters */}
                  <div className="space-y-3">
                    <div className="bg-muted/20 rounded-lg p-3 border border-destructive/20">
                      <p className="text-xs text-muted-foreground">ENERGY OF FIRST IMPACT</p>
                      <p className="font-bold text-destructive text-lg animate-pulse">1,250 kJ</p>
                    </div>
                    <div className="bg-muted/20 rounded-lg p-3 border border-destructive/20">
                      <p className="text-xs text-muted-foreground">RUN-OUT DISTANCE</p>
                      <p className="font-bold text-destructive text-lg animate-pulse">45.2 m</p>
                    </div>
                    <div className="bg-muted/20 rounded-lg p-3 border border-destructive/20">
                      <p className="text-xs text-muted-foreground">IMPACT DISTANCE</p>
                      <p className="font-bold text-destructive text-lg animate-pulse">38.7 m</p>
                    </div>
                  </div>
                  
                  {/* Recommended Actions */}
                  <div className="border-t border-destructive/20 pt-4">
                    <h4 className="font-bold text-sm mb-3 text-destructive">RECOMMENDED ACTIONS:</h4>
                    <div className="space-y-2">
                      {emergencyActions.map((action, index) => (
                        <div key={index} className="bg-warning/10 border border-warning/20 rounded p-2">
                          <p className="text-warning text-sm font-medium">• {action}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Rockfall Probability</span>
                    <span className="font-bold text-success text-lg">
                      {zoneData.risk}% LOW
                    </span>
                  </div>
                  <div className="text-center py-8">
                    <p className="text-success text-xl font-bold mb-2">✅ SAFE ZONE</p>
                    <p className="text-muted-foreground text-sm">No significant risk parameters detected</p>
                    <p className="text-muted-foreground text-sm mt-2">Routine monitoring continues</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Emergency Controls */}
          <Card className="mining-card border-destructive/40 shadow-[0_0_30px_rgba(220,38,38,0.3)] bg-gradient-to-br from-red-900/20 to-black/90">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive text-xl">
                <Shield className="h-6 w-6 animate-pulse" />
                <span className="bg-gradient-to-r from-destructive to-warning bg-clip-text text-transparent">
                  Emergency Controls
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="emergency-button w-full text-lg py-6 bg-gradient-to-r from-destructive to-red-600 hover:from-red-600 hover:to-destructive transition-all duration-300 shadow-[0_0_15px_rgba(220,38,38,0.5)]">
                <Siren className="mr-3 h-5 w-5 animate-bounce" />
                Activate Siren
              </Button>
              <Button className="emergency-button w-full text-lg py-6 bg-gradient-to-r from-orange-600 to-destructive hover:from-destructive hover:to-orange-600 transition-all duration-300">
                <Phone className="mr-3 h-5 w-5" />
                Alert Rescue Teams
              </Button>
              <Button className="emergency-button w-full text-lg py-6 bg-gradient-to-r from-red-700 to-destructive hover:from-destructive hover:to-red-700 transition-all duration-300">
                <Users className="mr-3 h-5 w-5" />
                Evacuate Personnel
              </Button>
              <Button variant="outline" className="w-full text-lg py-6 border-2 border-warning text-warning hover:bg-warning/20 transition-all duration-300 shadow-[0_0_10px_rgba(234,179,8,0.3)]">
                Deploy Safety Barriers
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ZoneDetail;