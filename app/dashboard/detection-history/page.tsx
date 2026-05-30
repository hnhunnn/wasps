"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getDetections, Detection } from '@/lib/data/detections';
import {
  History,
  Search,
  SlidersHorizontal,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  Thermometer,
  Droplets,
  Calendar,
  Eye,
  Loader2,
  Bug,
  Volume2,
  MapPin,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function DetectionHistoryPage() {
  const [detections, setDetections] = useState<Detection[]>([]);
  const [filteredDetections, setFilteredDetections] = useState<Detection[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedCamera, setSelectedCamera] = useState<string>('all');
  const [selectedDetection, setSelectedDetection] = useState<Detection | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      try {
        const data = await getDetections();
        setDetections(data);
        setFilteredDetections(data);
      } catch (error) {
        console.error('Error loading detections:', error);
        toast({
          title: "Data Load Error",
          description: "Failed to retrieve hornet detection logs.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, [toast]);

  // Apply filters whenever a filter state changes
  useEffect(() => {
    let result = detections;

    // Search query (search species, camera, or actions)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        d => d.species.toLowerCase().includes(query) ||
             d.commonName.toLowerCase().includes(query) ||
             d.cameraName.toLowerCase().includes(query) ||
             d.actionTaken.toLowerCase().includes(query)
      );
    }

    // Filter by species
    if (selectedSpecies !== 'all') {
      result = result.filter(d => d.species === selectedSpecies);
    }

    // Filter by severity
    if (selectedSeverity !== 'all') {
      result = result.filter(d => d.severity === selectedSeverity);
    }

    // Filter by camera
    if (selectedCamera !== 'all') {
      result = result.filter(d => d.cameraId === selectedCamera);
    }

    setFilteredDetections(result);
  }, [searchQuery, selectedSpecies, selectedSeverity, selectedCamera, detections]);

  if (loading) {
    return (
      <div className="container mx-auto flex items-center justify-center h-[calc(100vh-12rem)]">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground">Loading detection logs...</h3>
          <p className="text-muted-foreground">Please wait while the system retrieves AI & IoT sensor telemetry.</p>
        </div>
      </div>
    );
  }

  // Get unique camera list for filters
  const cameras = Array.from(new Set(detections.map(d => JSON.stringify({ id: d.cameraId, name: d.cameraName })))).map(c => JSON.parse(c));

  // Determine status color badges
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return (
          <Badge className="bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 flex gap-1 items-center w-fit">
            <AlertCircle className="w-3.5 h-3.5" />
            Critical Danger
          </Badge>
        );
      case 'warning':
        return (
          <Badge className="bg-amber-500/10 text-amber-500 border border-amber-500/20 hover:bg-amber-500/20 flex gap-1 items-center w-fit">
            <AlertTriangle className="w-3.5 h-3.5" />
            Warning Alert
          </Badge>
        );
      case 'info':
        return (
          <Badge className="bg-green-500/10 text-green-500 border border-green-500/20 hover:bg-green-500/20 flex gap-1 items-center w-fit">
            <CheckCircle className="w-3.5 h-3.5" />
            Safe
          </Badge>
        );
      default:
        return null;
    }
  };

  // 12-hour trends chart data
  const trendData = [
    { time: '08:00', 'Hornets': 2, 'Honeybees': 15, 'Temperature (°C)': 27.2 },
    { time: '09:00', 'Hornets': 3, 'Honeybees': 18, 'Temperature (°C)': 28.5 },
    { time: '10:00', 'Hornets': 5, 'Honeybees': 22, 'Temperature (°C)': 29.8 },
    { time: '11:00', 'Hornets': 8, 'Honeybees': 25, 'Temperature (°C)': 31.2 },
    { time: '12:00', 'Hornets': 12, 'Honeybees': 14, 'Temperature (°C)': 32.4 },
    { time: '13:00', 'Hornets': 14, 'Honeybees': 8, 'Temperature (°C)': 33.5 },
    { time: '14:00', 'Hornets': 15, 'Honeybees': 6, 'Temperature (°C)': 33.8 },
    { time: '15:00', 'Hornets': 11, 'Honeybees': 9, 'Temperature (°C)': 34.0 },
    { time: '16:00', 'Hornets': 7, 'Honeybees': 15, 'Temperature (°C)': 34.2 },
    { time: '17:00', 'Hornets': 4, 'Honeybees': 19, 'Temperature (°C)': 32.0 },
  ];

  // Species distribution chart data
  const speciesData = [
    { name: 'V. velutina', 'Sightings': detections.filter(d => d.species === 'Vespa velutina').length, fill: '#ef4444' },
    { name: 'V. crabro', 'Sightings': detections.filter(d => d.species === 'Vespa crabro').length, fill: '#f59e0b' },
    { name: 'V. vulgaris', 'Sightings': detections.filter(d => d.species === 'Vespula vulgaris').length, fill: '#eab308' },
    { name: 'Honeybees', 'Sightings': detections.filter(d => d.species === 'Apis mellifera').length, fill: '#22c55e' },
  ];

  const handleOpenDetail = (detection: Detection) => {
    setSelectedDetection(detection);
    setIsDetailOpen(true);
  };

  return (
    <div className="container mx-auto space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <History className="h-8 w-8 text-primary" />
            AI & IoT Wasp Detection History
          </h1>
          <p className="text-muted-foreground mt-1">
            Real-time monitoring of wasp invasion logs alongside agricultural IoT parameters.
          </p>
        </div>
      </div>

      {/* Key Stats Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card/50 backdrop-blur border-border/40 hover:border-primary/20 transition-all">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Total Detections</span>
              <Bug className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold">{detections.length}</span>
              <span className="text-xs text-green-500 font-medium">Detections</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Data from Edge AI camera nodes</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/40 hover:border-red-500/20 transition-all">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Invasive Hornets (V. Velutina)</span>
              <AlertCircle className="h-5 w-5 text-red-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-red-500">
                {detections.filter(d => d.species === 'Vespa velutina').length}
              </span>
              <span className="text-xs text-red-500 font-medium">Critical Alerts</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Emergency intervention recommended</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/40 hover:border-primary/20 transition-all">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Avg IoT Temperature</span>
              <Thermometer className="h-5 w-5 text-amber-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold">31.2 °C</span>
              <span className="text-xs text-amber-500 font-medium">Hot</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Temperatures triggering high wasp activity</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/40 hover:border-primary/20 transition-all">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Avg IoT Humidity</span>
              <Droplets className="h-5 w-5 text-blue-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold">74.6 %</span>
              <span className="text-xs text-blue-500 font-medium">High Humidity</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Continuously recorded by edge sensors</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Box */}
      <Card className="bg-card/30 border-border/40">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by station, wasp species, or actions..."
              className="pl-9 bg-background/50"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Filter:</span>
            </div>
            
            {/* Filter by Species */}
            <select
              className="bg-background/50 border border-input rounded-md px-3 py-1.5 text-sm outline-none focus:ring-1 focus:ring-primary min-w-[140px]"
              value={selectedSpecies}
              onChange={e => setSelectedSpecies(e.target.value)}
            >
              <option value="all">All Species</option>
              <option value="Vespa velutina">Vespa velutina (Asian)</option>
              <option value="Vespa crabro">Vespa crabro (European)</option>
              <option value="Vespula vulgaris">Vespula vulgaris (Common Wasp)</option>
              <option value="Apis mellifera">Apis mellifera (Honeybee)</option>
            </select>

            {/* Filter by Severity */}
            <select
              className="bg-background/50 border border-input rounded-md px-3 py-1.5 text-sm outline-none focus:ring-1 focus:ring-primary min-w-[120px]"
              value={selectedSeverity}
              onChange={e => setSelectedSeverity(e.target.value)}
            >
              <option value="all">Severity Levels</option>
              <option value="critical">Critical Danger</option>
              <option value="warning">Warning</option>
              <option value="info">Safe</option>
            </select>

            {/* Filter by Camera Station */}
            <select
              className="bg-background/50 border border-input rounded-md px-3 py-1.5 text-sm outline-none focus:ring-1 focus:ring-primary min-w-[150px]"
              value={selectedCamera}
              onChange={e => setSelectedCamera(e.target.value)}
            >
              <option value="all">All Stations</option>
              {cameras.map(cam => (
                <option key={cam.id} value={cam.id}>{cam.name}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content: List and Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Detections List */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-card/50 backdrop-blur border-border/40 overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl font-bold flex justify-between items-center">
                <span>Detailed Detection Log</span>
                <span className="text-sm font-normal text-muted-foreground">Showing {filteredDetections.length} events</span>
              </CardTitle>
              <CardDescription>Historical log integrating edge AI imagery and IoT climate telemetry.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {filteredDetections.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground">
                  <Bug className="h-12 w-12 mx-auto mb-2 text-muted-foreground/55 animate-bounce" />
                  <p className="text-lg font-medium">No detection records found</p>
                  <p className="text-sm text-muted-foreground/80 mt-1">Please try adjusting your search terms or filters.</p>
                </div>
              ) : (
                <div className="divide-y divide-border/40">
                  {filteredDetections.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center hover:bg-muted/30 transition-colors group cursor-pointer"
                      onClick={() => handleOpenDetail(item)}
                    >
                      {/* Image Thumbnail & Main Info */}
                      <div className="flex gap-4 items-start sm:items-center w-full sm:w-auto">
                        <div className="relative h-16 w-16 rounded-md overflow-hidden bg-muted flex-shrink-0 border border-border/60">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.thumbnail}
                            alt={item.commonName}
                            className="object-cover h-full w-full group-hover:scale-105 transition-transform"
                          />
                        </div>
                        
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-foreground">{item.commonName}</span>
                            <span className="text-xs font-mono text-muted-foreground">({item.species})</span>
                          </div>
                          
                          <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-primary/70" />
                              {item.cameraName}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {new Date(item.timestamp).toLocaleString('en-US')}
                            </span>
                          </div>

                          <div className="text-xs text-muted-foreground/80 italic line-clamp-1 max-w-[400px]">
                            {item.actionTaken}
                          </div>
                        </div>
                      </div>

                      {/* IoT Metrics & Action */}
                      <div className="flex sm:flex-col items-end justify-between sm:justify-center w-full sm:w-auto gap-2 pt-2 sm:pt-0 border-t sm:border-0 border-border/40">
                        {getSeverityBadge(item.severity)}

                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex items-center gap-1 text-amber-500 font-medium">
                            <Thermometer className="w-4 h-4" />
                            {item.temperature}°C
                          </span>
                          <span className="flex items-center gap-1 text-blue-500 font-medium">
                            <Droplets className="w-4 h-4" />
                            {item.humidity}%
                          </span>
                          <span className="text-primary font-semibold">
                            {item.confidence}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right 1 Col: AI & IoT Analytical Charts */}
        <div className="space-y-6">
          {/* Chart 1: Species Distribution */}
          <Card className="bg-card/50 backdrop-blur border-border/40">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Species Activity Density
              </CardTitle>
              <CardDescription>Total count of detected specimens by species.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={speciesData}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} vertical={false} />
                    <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                      cursor={{ fill: 'transparent' }}
                    />
                    <Bar dataKey="Sightings" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Chart 2: Climate IoT Correlation */}
          <Card className="bg-card/50 backdrop-blur border-border/40">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Thermometer className="w-5 h-5 text-amber-500" />
                Climate IoT Correlation Analysis
              </CardTitle>
              <CardDescription>Relationship between outdoor ambient temperature and hornet flight activity.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorWasp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} vertical={false} />
                    <XAxis dataKey="time" stroke="#888888" fontSize={10} tickLine={false} />
                    <YAxis stroke="#888888" fontSize={10} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                    <Area type="monotone" dataKey="Temperature (°C)" stroke="#f59e0b" fillOpacity={1} fill="url(#colorTemp)" strokeWidth={2} name="Temperature (°C)" />
                    <Area type="monotone" dataKey="Hornets" stroke="#ef4444" fillOpacity={1} fill="url(#colorWasp)" strokeWidth={2} name="Hornet Sightings" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                * **Scientific Observation:** When ambient temperature exceeds 31°C (from 11:00 to 15:00), hornet hunting activity surges rapidly and peaks, proving the severe impact of ambient thermal conditions on invasive hornet flight behavior.
              </p>
            </CardContent>
          </Card>
        </div>

      </div>

      {/* Popup Dialog for Detailed Detection Viewer */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        {selectedDetection && (
          <DialogContent className="max-w-2xl bg-card border border-border/40 shadow-xl overflow-hidden p-0">
            <div className="relative w-full h-72 bg-black border-b border-border/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedDetection.image}
                alt={selectedDetection.commonName}
                className="object-cover w-full h-full opacity-90"
              />
              
              {/* Drawing simulated Bounding Box over Wasp image */}
              <div
                className="absolute border-2 border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.7)] animate-pulse"
                style={{
                  top: '30%',
                  left: '40%',
                  width: '120px',
                  height: '100px',
                }}
              >
                <span className="absolute -top-6 -left-0.5 bg-red-500 text-white font-mono font-bold text-xs px-1.5 py-0.5 rounded shadow flex items-center gap-1">
                  <Bug className="w-3.5 h-3.5" />
                  {selectedDetection.species} {selectedDetection.confidence}%
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <DialogHeader>
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                      {selectedDetection.commonName}
                      <Badge variant="outline" className="font-mono text-xs text-primary">{selectedDetection.species}</Badge>
                    </DialogTitle>
                    <DialogDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4 text-primary" /> {selectedDetection.cameraName}
                    </DialogDescription>
                  </div>
                  {getSeverityBadge(selectedDetection.severity)}
                </div>
              </DialogHeader>

              {/* Grid: IoT Sensor Data */}
              <div className="grid grid-cols-3 gap-4 p-3 rounded-lg bg-muted/40 border border-border/20">
                <div className="text-center space-y-1">
                  <span className="text-xs text-muted-foreground flex justify-center items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-amber-500" /> Temperature
                  </span>
                  <p className="text-lg font-bold text-amber-500">{selectedDetection.temperature}°C</p>
                </div>
                <div className="text-center space-y-1 border-x border-border/40">
                  <span className="text-xs text-muted-foreground flex justify-center items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" /> Humidity
                  </span>
                  <p className="text-lg font-bold text-blue-500">{selectedDetection.humidity}%</p>
                </div>
                <div className="text-center space-y-1">
                  <span className="text-xs text-muted-foreground flex justify-center items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Date & Time
                  </span>
                  <p className="text-sm font-semibold mt-1">
                    {new Date(selectedDetection.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </p>
                </div>
              </div>

              {/* Detail Content */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground">Detection Analysis:</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selectedDetection.description}</p>
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground">Automated Defensive Action:</h4>
                  <p className="text-sm text-primary font-medium flex items-center gap-1">
                    <Volume2 className="w-4 h-4" /> {selectedDetection.actionTaken}
                  </p>
                </div>

                <div className="space-y-1.5 p-3 rounded bg-red-500/5 border border-red-500/10">
                  <h4 className="text-sm font-bold text-red-500 flex items-center gap-1">
                    <Sparkles className="w-4 h-4" /> Recommended Agricultural Response:
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selectedDetection.solution}</p>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button onClick={() => setIsDetailOpen(false)} variant="secondary" className="px-6">
                  Close Details
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
