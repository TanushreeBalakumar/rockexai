import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Download, ArrowLeft, AlertTriangle, TrendingUp, FileText } from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "@/lib/router-compat";

const Reports = () => {
  const navigate = useNavigate();
  const [selectedZone, setSelectedZone] = useState<string>("");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date>();

  const reportTemplates = [
    {
      title: "Safety Compliance Report",
      description: "Monthly safety metrics and compliance status",
      icon: AlertTriangle,
      type: "current",
      lastGenerated: "2024-01-15"
    },
    {
      title: "Risk Assessment Summary",
      description: "Comprehensive risk analysis for all monitored zones",
      icon: TrendingUp,
      type: "current",
      lastGenerated: "2024-01-10"
    },
    {
      title: "Incident Analysis Report",
      description: "Detailed analysis of alerts and incidents",
      icon: FileText,
      type: "outdated",
      lastGenerated: "2024-01-12"
    }
  ];

  const dailyReports = [
    "Sensor Data Report",
    "Weather Data Report", 
    "Risk Evaluation Report"
  ];

  const weeklyMonthlyReports = [
    "Weekly Safety Summary",
    "Monthly Consolidation Report"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-6">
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
              <h1 className="text-3xl font-bold">Reports</h1>
              <p className="text-gray-400">Generate and manage mining safety reports</p>
            </div>
          </div>
        </div>

        {/* Report Filters */}
        <Card className="bg-black/50 border-red-500/30 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="text-white">Report Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm text-gray-300 mb-2 block">Zone</label>
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger className="bg-black/50 border-gray-600 text-white">
                    <SelectValue placeholder="Select zone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Zones</SelectItem>
                    <SelectItem value="A1">Zone A1</SelectItem>
                    <SelectItem value="B3">Zone B3</SelectItem>
                    <SelectItem value="C1">Zone C1</SelectItem>
                    <SelectItem value="D4">Zone D4</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-gray-300 mb-2 block">Time Period</label>
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="bg-black/50 border-gray-600 text-white">
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">7 Days</SelectItem>
                    <SelectItem value="1month">1 Month</SelectItem>
                    <SelectItem value="3months">3 Months</SelectItem>
                    <SelectItem value="6months">6 Months</SelectItem>
                    <SelectItem value="1year">1 Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-gray-300 mb-2 block">Custom Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal bg-black/50 border-gray-600 text-white hover:bg-black/70"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-black border-gray-600">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      initialFocus
                      className="text-white"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex items-end">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Report Templates */}
        <Card className="bg-black/50 border-red-500/30 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="text-white">Report Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reportTemplates.map((template, index) => (
                <div key={index} className="bg-black/30 p-6 rounded-lg border border-gray-700">
                  <div className="flex items-start justify-between mb-4">
                    <template.icon className="h-8 w-8 text-red-400" />
                    <span className={`px-2 py-1 rounded text-xs ${
                      template.type === 'current' 
                        ? 'bg-blue-600 text-blue-100' 
                        : 'bg-gray-600 text-gray-300'
                    }`}>
                      {template.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{template.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{template.description}</p>
                  <p className="text-xs text-gray-500 mb-4">Last: {template.lastGenerated}</p>
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Generate
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Daily Reports */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-black/50 border-red-500/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Daily Reports</CardTitle>
              <p className="text-gray-400 text-sm">Available for each day</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dailyReports.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-black/30 rounded-lg border border-gray-700">
                    <span className="text-white">{report}</span>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/50 border-red-500/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Periodic Reports</CardTitle>
              <p className="text-gray-400 text-sm">Weekly and monthly summaries</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {weeklyMonthlyReports.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-black/30 rounded-lg border border-gray-700">
                    <span className="text-white">{report}</span>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Reports;