import { useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Calendar, TrendingUp, AlertTriangle, CheckCircle, Filter } from "lucide-react";

const historyData = [
  {
    id: 1,
    date: "2024-01-15",
    time: "14:30",
    zone: "Zone B3",
    risk: 85,
    status: "high",
    event: "High vibration detected",
    action: "Emergency evacuation initiated",
    outcome: "Successful",
  },
  {
    id: 2,
    date: "2024-01-14",
    time: "09:15",
    zone: "Zone A1",
    risk: 65,
    status: "medium",
    event: "Slope instability warning",
    action: "Safety barriers deployed",
    outcome: "Resolved",
  },
  {
    id: 3,
    date: "2024-01-13",
    time: "16:45",
    zone: "Zone C2",
    risk: 90,
    status: "high",
    event: "Critical rockfall prediction",
    action: "Full zone evacuation",
    outcome: "Prevented incident",
  },
  {
    id: 4,
    date: "2024-01-12",
    time: "11:20",
    zone: "Zone A1",
    risk: 45,
    status: "medium",
    event: "Weather alert triggered",
    action: "Monitoring increased",
    outcome: "Stable",
  },
  {
    id: 5,
    date: "2024-01-11",
    time: "08:30",
    zone: "Zone B3",
    risk: 78,
    status: "high",
    event: "Pore pressure anomaly",
    action: "Drainage system activated",
    outcome: "Mitigated",
  },
];

const History = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [zoneFilter, setZoneFilter] = useState<string>("all");

  const filteredData = historyData.filter((item) => {
    const matchesSearch = item.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.zone.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesZone = zoneFilter === "all" || item.zone === zoneFilter;
    
    return matchesSearch && matchesStatus && matchesZone;
  });

  const getRiskColor = (risk: number) => {
    if (risk >= 71) return "text-destructive";
    if (risk >= 31) return "text-warning";
    return "text-success";
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "high": return "destructive";
      case "medium": return "secondary";
      case "low": return "default";
      default: return "outline";
    }
  };

  const getOutcomeIcon = (outcome: string) => {
    switch (outcome.toLowerCase()) {
      case "successful":
      case "resolved":
      case "prevented incident":
      case "stable":
      case "mitigated":
        return <CheckCircle className="h-4 w-4 text-success" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-warning" />;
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
            <h1 className="text-3xl font-bold text-foreground">Diagnostic History</h1>
            <p className="text-muted-foreground">Previous predictions and safety interventions</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-success">
            <TrendingUp className="mr-1 h-3 w-3" />
            95% Success Rate
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card className="mining-card mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-primary" />
            Filter & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events or zones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
              </SelectContent>
            </Select>
            <Select value={zoneFilter} onValueChange={setZoneFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by zone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Zones</SelectItem>
                <SelectItem value="Zone A1">Zone A1</SelectItem>
                <SelectItem value="Zone B3">Zone B3</SelectItem>
                <SelectItem value="Zone C2">Zone C2</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => {
              setSearchTerm("");
              setStatusFilter("all");
              setZoneFilter("all");
            }}>
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* History Table */}
      <Card className="mining-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Event Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredData.map((item) => (
              <div
                key={item.id}
                className="p-4 border border-border rounded-lg hover:bg-muted/20 transition-colors"
              >
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                  <div>
                    <p className="font-semibold text-foreground">{item.date}</p>
                    <p className="text-sm text-muted-foreground">{item.time}</p>
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-1">
                      {item.zone}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <span className={`text-sm font-semibold ${getRiskColor(item.risk)}`}>
                        {item.risk}%
                      </span>
                      <Badge variant={getStatusBadgeVariant(item.status)}>
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{item.event}</p>
                    <p className="text-sm text-muted-foreground">{item.action}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getOutcomeIcon(item.outcome)}
                    <span className="text-sm font-medium">{item.outcome}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate(`/zone/${item.zone.replace("Zone ", "")}`)}
                    >
                      View Zone
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredData.length === 0 && (
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No events match your current filters.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default History;