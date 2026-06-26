import { useState, useMemo } from "react";
import { useNavigate } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  History,
  Bell,
  Settings,
  User,
  TrendingUp,
  Activity,
  Thermometer,
  Cloud,
  Zap,
  Mountain,
  AlertTriangle,
  Shield,
  BarChart3,
  Eye,
  ChevronRight,
  LogOut,
  FileText,
  ShieldCheck,
  CircleDot,
} from "lucide-react";
import WeeklyRiskChart from "@/components/WeeklyRiskChart";
import SensorDataChart from "@/components/SensorDataChart";
import WeatherDataChart from "@/components/WeatherDataChart";
import neyveliSatellite from "@/assets/neyveli-mine-satellite.jpg";
import rockxLogo from "@/assets/rockx-logo.png";
import { Brain, Clock, Radio, CloudRain, Camera, Layers } from "lucide-react";

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  severity: "critical" | "warning" | "info";
  unread: boolean;
};

const ALL_ZONES = ["A1", "A2", "A3", "B1", "B2", "B3", "C1", "C2", "C3"];

const Index = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, title: "Zone B3", message: "Risk increased to 92%", time: "2 mins ago", severity: "critical", unread: true },
    { id: 2, title: "Crack Sensor", message: "Anomaly detected in B2 sector", time: "8 mins ago", severity: "warning", unread: true },
    { id: 3, title: "Weather Alert", message: "Heavy rainfall warning — next 6 hours", time: "20 mins ago", severity: "warning", unread: true },
    { id: 4, title: "AI Prediction", message: "Slope instability predicted in C2", time: "45 mins ago", severity: "critical", unread: false },
    { id: 5, title: "Drone Survey", message: "Zone A1-A3 survey completed", time: "2 hours ago", severity: "info", unread: false },
  ]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [riskThreshold, setRiskThreshold] = useState([70]);
  const [alertSensitivity, setAlertSensitivity] = useState([60]);
  const [pushNotif, setPushNotif] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const results: { type: string; label: string; sub: string; action: () => void }[] = [];

    // Zones
    ALL_ZONES.forEach((z) => {
      if (`zone ${z}`.toLowerCase().includes(q) || z.toLowerCase().includes(q)) {
        results.push({
          type: "Zone",
          label: `Zone ${z}`,
          sub: "View zone detail",
          action: () => navigate(`/zone/${z}`),
        });
      }
    });

    // Pages
    const pages = [
      { kw: ["report", "reports"], label: "Reports", sub: "Open reports page", path: "/reports" },
      { kw: ["analytic", "analytics"], label: "Analytics", sub: "Open analytics page", path: "/analytics" },
      { kw: ["history"], label: "History", sub: "Open history page", path: "/history" },
      { kw: ["zonesense", "zone"], label: "ZoneSense", sub: "Open zone overview", path: "/zones" },
    ];
    pages.forEach((p) => {
      if (p.kw.some((k) => k.includes(q) || q.includes(k))) {
        results.push({ type: "Page", label: p.label, sub: p.sub, action: () => navigate(p.path) });
      }
    });

    // Alerts / Critical
    if ("critical".includes(q) || "alert".includes(q) || "alerts".includes(q)) {
      results.push({
        type: "Alerts",
        label: "Critical Alerts",
        sub: "Zone B3 · Zone C2 currently critical",
        action: () => navigate("/zones"),
      });
    }

    return results.slice(0, 8);
  }, [searchQuery, navigate]);

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));

  // Mock data for various components
  const zoneStats = {
    totalZones: 12,
    safeZones: 8,
    warningZones: 3,
    dangerZones: 1,
    averageRisk: 42
  };

  const sensorData = {
    vibration: { value: 2.4, unit: "m/s²", status: "normal", trend: "stable" },
    porePressure: { value: 157, unit: "kPa", status: "elevated", trend: "increasing" },
    temperature: { value: 18, unit: "°C", status: "normal", trend: "stable" },
    rainfall: { value: 12.5, unit: "mm", status: "heavy", trend: "increasing" }
  };

  const recentProjects = [
    { id: 1, name: "Zone B3 Stability Analysis", status: "Active", progress: 85, priority: "High" },
    { id: 2, name: "Barrier Installation C2", status: "Planned", progress: 25, priority: "Medium" },
    { id: 3, name: "Drone Survey A1-A3", status: "Completed", progress: 100, priority: "Low" }
  ];

  const criticalNotifications = [
    { zone: "Zone B3", message: "High vibration threshold exceeded", time: "5 mins ago", severity: "critical" },
    { zone: "Zone C2", message: "Pore pressure anomaly detected", time: "12 mins ago", severity: "warning" },
    { zone: "Zone A1", message: "Scheduled maintenance due", time: "1 hour ago", severity: "info" }
  ];

  const riskTrendData = [
    { day: "Mon", risk: 35 },
    { day: "Tue", risk: 42 },
    { day: "Wed", risk: 38 },
    { day: "Thu", risk: 55 },
    { day: "Fri", risk: 48 },
    { day: "Sat", risk: 62 },
    { day: "Sun", risk: 45 }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "text-destructive";
      case "warning": return "text-warning";
      case "info": return "text-primary";
      default: return "text-muted-foreground";
    }
  };

  const getSensorStatusColor = (status: string) => {
    switch (status) {
      case "elevated": 
      case "heavy": return "text-warning";
      case "critical": return "text-destructive";
      default: return "text-success";
    }
  };

  return (
    <div className="min-h-screen">
      <div className="relative z-10">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <img 
              src={rockxLogo} 
              alt="RockX Logo" 
              className="h-12 w-12"
            />
            <div>
              <h1 className="text-2xl font-bold text-foreground">RockX</h1>
              <p className="text-muted-foreground">Mine Risk Assessment & Monitoring</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <Popover open={searchOpen && !!searchResults && searchResults.length > 0} onOpenChange={setSearchOpen}>
                <PopoverTrigger asChild>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search zones, alerts, reports..."
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setSearchOpen(true);
                      }}
                      onFocus={() => setSearchOpen(true)}
                      className="pl-10 w-64 mining-input"
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  className="w-80 p-2 bg-popover border-border"
                  onOpenAutoFocus={(e) => e.preventDefault()}
                >
                  {searchResults && searchResults.length > 0 ? (
                    <div className="space-y-1">
                      {searchResults.map((r, i) => (
                        <button
                          key={i}
                          className="w-full text-left px-3 py-2 rounded-md hover:bg-muted/50 transition-colors"
                          onClick={() => {
                            r.action();
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-sm">{r.label}</span>
                            <Badge variant="outline" className="text-[10px]">{r.type}</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{r.sub}</p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="px-3 py-2 text-sm text-muted-foreground">No results</p>
                  )}
                </PopoverContent>
              </Popover>
              <div className="text-sm text-muted-foreground">
                Last updated: {new Date().toLocaleTimeString()}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => navigate("/zones")} className="mining-button">ZoneSense</Button>
              <Button variant="outline" onClick={() => navigate("/analytics")} className="mining-button">Analytics</Button>
              <Button variant="outline" onClick={() => navigate("/reports")} className="mining-button">Reports</Button>
              <Button variant="outline" onClick={() => navigate("/history")} className="mining-button">History</Button>

              {/* Notifications */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="icon" className="mining-button relative">
                    <Bell className="h-4 w-4" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-80 p-0 bg-popover border-border">
                  <div className="flex items-center justify-between p-3 border-b border-border">
                    <p className="font-semibold">Notifications</p>
                    <button onClick={markAllRead} className="text-xs text-primary hover:underline">
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors ${
                          n.unread ? "bg-muted/20" : ""
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <CircleDot
                            className={`h-3 w-3 mt-1 shrink-0 ${
                              n.severity === "critical"
                                ? "text-destructive"
                                : n.severity === "warning"
                                ? "text-warning"
                                : "text-primary"
                            } ${n.unread ? "animate-pulse" : "opacity-30"}`}
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className={`text-sm font-semibold ${n.unread ? "text-foreground" : "text-muted-foreground"}`}>
                                {n.title}
                              </p>
                              <span className="text-[10px] text-muted-foreground">{n.time}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">{n.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>

              {/* Settings */}
              <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="icon" className="mining-button">
                    <Settings className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-popover border-border max-w-lg">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5 text-primary" /> Settings
                    </DialogTitle>
                    <DialogDescription>Configure RockX monitoring & alerts</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-2">
                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-foreground">General</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label>Dark Theme</Label>
                          <Switch checked disabled />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label>Alert Sensitivity</Label>
                            <span className="text-xs text-muted-foreground">{alertSensitivity[0]}%</span>
                          </div>
                          <Slider value={alertSensitivity} onValueChange={setAlertSensitivity} max={100} step={5} />
                        </div>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-foreground">Monitoring</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label>Risk Threshold</Label>
                            <span className="text-xs text-warning">{riskThreshold[0]}%</span>
                          </div>
                          <Slider value={riskThreshold} onValueChange={setRiskThreshold} max={100} step={5} />
                        </div>
                        <div className="flex items-center justify-between">
                          <Label>Push Notifications</Label>
                          <Switch checked={pushNotif} onCheckedChange={setPushNotif} />
                        </div>
                        <div className="flex items-center justify-between">
                          <Label>Email Alerts</Label>
                          <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
                        </div>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-foreground">Data Sources</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between p-2 rounded bg-muted/20">
                          <span className="flex items-center gap-2"><Camera className="h-4 w-4 text-primary" /> Drone Feed</span>
                          <Badge variant="outline" className="text-success border-success">Online</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded bg-muted/20">
                          <span className="flex items-center gap-2"><Layers className="h-4 w-4 text-primary" /> DEM Source</span>
                          <Badge variant="outline" className="text-success border-success">Synced</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded bg-muted/20">
                          <span className="flex items-center gap-2"><CloudRain className="h-4 w-4 text-primary" /> Weather API</span>
                          <Badge variant="outline" className="text-success border-success">Connected</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded bg-muted/20">
                          <span className="flex items-center gap-2"><Radio className="h-4 w-4 text-primary" /> Sensor Network</span>
                          <Badge variant="outline" className="text-success border-success">12 / 12 Active</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Profile */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="icon" className="mining-button">
                    <User className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-72 p-0 bg-popover border-border">
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-primary/20 border border-primary flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Admin User</p>
                        <p className="text-xs text-muted-foreground">admin@rockex.ai</p>
                        <Badge variant="outline" className="mt-1 text-[10px] text-warning border-warning">
                          Mine Safety Administrator
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="p-2 space-y-1">
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted/40 transition-colors">
                      <User className="h-4 w-4 text-primary" /> Profile Information
                    </button>
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted/40 transition-colors">
                      <FileText className="h-4 w-4 text-primary" /> Activity Log
                    </button>
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted/40 transition-colors">
                      <ShieldCheck className="h-4 w-4 text-primary" /> System Access
                    </button>
                    <Separator className="my-1" />
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-destructive/10 text-destructive transition-colors">
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </header>


      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* ZONESENSE - Main Feature */}
            <Card className="mining-card cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.02] bg-black/80 border-blue-900/60 hover:border-blue-700" onClick={() => navigate("/zones")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <Shield className="h-8 w-8 text-primary animate-pulse" />
                    <span className="bg-gradient-to-r from-primary to-success bg-clip-text text-transparent font-bold">
                      ZONESENSE
                    </span>
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-success/20 text-success border-success animate-pulse">
                      Live Monitoring
                    </Badge>
                    <ChevronRight className="h-5 w-5 text-primary animate-bounce" />
                  </div>
                </div>
                <p className="text-muted-foreground text-lg">AI-powered rockfall prediction and zone monitoring</p>
              </CardHeader>
              <CardContent>
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={neyveliSatellite}
                    alt="Neyveli Lignite Corporation open-pit mine — satellite view"
                    className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
                    width={1600}
                    height={896}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">Neyveli Mine Monitoring</h3>
                    <p className="text-sm opacity-90">AI-powered rockfall prediction and zone monitoring</p>
                    <p className="text-xs opacity-80 mt-1">{zoneStats.totalZones} Active Zones · Real-time</p>
                  </div>
                </div>

                {/* Data Source / Network Info Panel */}
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="sensor-reading">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wide">
                      <Camera className="h-3.5 w-3.5 text-primary" /> Drone Source
                    </div>
                    <p className="text-sm font-semibold text-foreground mt-1">DJI Mavic 3 Enterprise</p>
                  </div>
                  <div className="sensor-reading">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wide">
                      <Layers className="h-3.5 w-3.5 text-primary" /> DEM Source
                    </div>
                    <p className="text-sm font-semibold text-foreground mt-1">Copernicus DEM</p>
                  </div>
                  <div className="sensor-reading">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wide">
                      <CloudRain className="h-3.5 w-3.5 text-primary" /> Weather
                    </div>
                    <p className="text-sm font-semibold text-success mt-1">Weather API Connected</p>
                  </div>
                  <div className="sensor-reading">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wide">
                      <Radio className="h-3.5 w-3.5 text-primary" /> Sensor Network
                    </div>
                    <p className="text-sm font-semibold text-foreground mt-1">Accelerometer · Crack · Moisture</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Prediction — compact dashboard card */}
            <Card className="mining-card border-destructive/30">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Brain className="h-5 w-5 text-destructive animate-pulse" />
                  AI Rockfall Prediction
                  <Badge variant="outline" className="ml-auto bg-destructive/20 text-destructive border-destructive">
                    Live
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="sensor-reading">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Rockfall Risk Score</p>
                    <p className="text-2xl font-bold text-destructive mt-1">92%</p>
                  </div>
                  <div className="sensor-reading">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Failure Probability</p>
                    <p className="text-2xl font-bold text-destructive mt-1">High</p>
                  </div>
                  <div className="sensor-reading">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wide">
                      <Clock className="h-3.5 w-3.5" /> Predicted Failure Time
                    </div>
                    <p className="text-2xl font-bold text-warning mt-1">4.2 Hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Risk Overview */}
            <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm border border-white/10 mb-6">
              <WeeklyRiskChart />
            </div>

            {/* Sensor Data Chart */}
            <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm border border-white/10 mb-6">
              <SensorDataChart />
            </div>

            {/* Weather Data Chart */}
            <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm border border-white/10">
              <WeatherDataChart />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Critical Notifications */}
            <Card className="mining-card border-destructive/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Critical Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {criticalNotifications.map((notification, index) => (
                  <div key={index} className={`p-3 rounded-lg border ${
                    notification.severity === "critical" ? "bg-destructive/10 border-destructive/20" :
                    notification.severity === "warning" ? "bg-warning/10 border-warning/20" :
                    "bg-primary/10 border-primary/20"
                  }`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <p className={`font-semibold ${getSeverityColor(notification.severity)}`}>
                          {notification.zone}
                        </p>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => navigate(`/zone/${notification.zone.replace("Zone ", "")}`)}
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Sensor Readings */}
            <Card className="mining-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  Live Sensor Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="sensor-reading">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-warning" />
                      <span className="font-semibold">Vibration</span>
                    </div>
                    <Badge variant="outline" className={getSensorStatusColor(sensorData.vibration.status)}>
                      {sensorData.vibration.status}
                    </Badge>
                  </div>
                  <p className="text-lg font-bold text-foreground">
                    {sensorData.vibration.value} {sensorData.vibration.unit}
                  </p>
                </div>

                <div className="sensor-reading">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mountain className="h-4 w-4 text-primary" />
                      <span className="font-semibold">Pore Pressure</span>
                    </div>
                    <Badge variant="outline" className={getSensorStatusColor(sensorData.porePressure.status)}>
                      {sensorData.porePressure.status}
                    </Badge>
                  </div>
                  <p className="text-lg font-bold text-foreground">
                    {sensorData.porePressure.value} {sensorData.porePressure.unit}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Weather Details */}
            <Card className="mining-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="h-5 w-5 text-primary" />
                  Weather Conditions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="sensor-reading">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-4 w-4 text-primary" />
                      <span className="font-semibold">Temperature</span>
                    </div>
                    <Badge variant="outline" className={getSensorStatusColor(sensorData.temperature.status)}>
                      {sensorData.temperature.status}
                    </Badge>
                  </div>
                  <p className="text-lg font-bold text-foreground">
                    {sensorData.temperature.value}{sensorData.temperature.unit}
                  </p>
                </div>

                <div className="sensor-reading">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Cloud className="h-4 w-4 text-warning" />
                      <span className="font-semibold">Rainfall</span>
                    </div>
                    <Badge variant="outline" className={getSensorStatusColor(sensorData.rainfall.status)}>
                      {sensorData.rainfall.status}
                    </Badge>
                  </div>
                  <p className="text-lg font-bold text-foreground">
                    {sensorData.rainfall.value} {sensorData.rainfall.unit}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Index;