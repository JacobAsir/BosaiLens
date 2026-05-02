import * as React from "react";
import { Link } from "wouter";
import { format } from "date-fns";
import { AlertCircle, AlertTriangle, Clock, MapPin, Activity, ShieldAlert, ChevronRight, Wind, Waves, ThermometerSun } from "lucide-react";
import { 
  useGetAlerts, 
  useGetDemoAlerts, 
  useGetRegions, 
  getGetAlertsQueryKey 
} from "@workspace/api-client-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { SeverityBadge } from "@/components/ui/severity-badge";
import { HAZARD_LABELS } from "@/lib/constants";

export default function AlertsPage() {
  const [region, setRegion] = React.useState<string>("");
  const [demoMode, setDemoMode] = React.useState(false);

  const { data: regionsData } = useGetRegions();
  
  const { data: liveAlertsData, isLoading: loadingLive } = useGetAlerts(
    { region: region || undefined },
    { query: { enabled: !demoMode, queryKey: getGetAlertsQueryKey({ region: region || undefined }) } }
  );

  const { data: demoAlertsData, isLoading: loadingDemo } = useGetDemoAlerts({
    query: { enabled: demoMode }
  });

  const alertsData = demoMode ? demoAlertsData : liveAlertsData;
  const isLoading = demoMode ? loadingDemo : loadingLive;
  
  // Client side filtering for demo mode since API doesn't support it directly
  const displayAlerts = React.useMemo(() => {
    if (!alertsData?.alerts) return [];
    if (demoMode && region) {
      return alertsData.alerts.filter(a => a.region === region);
    }
    return alertsData.alerts;
  }, [alertsData, demoMode, region]);

  const hazardIcons = {
    heavy_rain: Waves,
    typhoon: Wind,
    flood: Waves,
    earthquake: Activity,
    heat: ThermometerSun,
    evacuation: AlertCircle,
    unknown: AlertTriangle,
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Active Alerts</h1>
          <p className="text-muted-foreground mt-2">
            Monitor official emergency warnings and advisories across Japan.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-muted/30 p-4 rounded-lg border border-border/50">
          <div className="space-y-1 w-full sm:w-48">
            <Label className="text-xs text-muted-foreground">Filter by Region</Label>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger data-testid="select-region">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regionsData?.regions.map((r) => (
                  <SelectItem key={r.code} value={r.code}>
                    {r.name_en} ({r.name_ja})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2 pt-1 sm:pt-0 sm:pl-4 sm:border-l border-border h-full">
            <Switch 
              id="demo-mode" 
              checked={demoMode} 
              onCheckedChange={setDemoMode} 
              data-testid="switch-demo-mode"
            />
            <Label htmlFor="demo-mode" className="cursor-pointer">Demo Mode</Label>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map(i => (
            <Card key={i} className="flex flex-col">
              <CardHeader className="pb-2">
                <Skeleton className="h-6 w-1/3 mb-2" />
                <Skeleton className="h-4 w-1/4" />
              </CardHeader>
              <CardContent className="flex-1">
                <Skeleton className="h-16 w-full" />
              </CardContent>
              <CardFooter>
                <Skeleton className="h-10 w-full" />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : displayAlerts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayAlerts.map(alert => {
            const Icon = hazardIcons[alert.hazard_type as keyof typeof hazardIcons] || AlertTriangle;
            return (
              <Card key={alert.id} className="flex flex-col border-border/60 hover:border-primary/30 transition-colors shadow-sm">
                <CardHeader className="pb-3 border-b border-border/40 bg-muted/10">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <div className="bg-background p-2 rounded-md shadow-sm border border-border/50">
                        <Icon className="h-4 w-4 text-foreground/70" />
                      </div>
                      <div>
                        <Badge variant="outline" className="mb-1 text-[10px] uppercase font-semibold text-muted-foreground border-border/50">
                          {HAZARD_LABELS[alert.hazard_type as keyof typeof HAZARD_LABELS] || alert.hazard_type}
                        </Badge>
                        <CardTitle className="text-lg line-clamp-1">{alert.raw_title}</CardTitle>
                      </div>
                    </div>
                    <SeverityBadge severity={alert.severity as any} label={alert.severity_label_en} />
                  </div>
                </CardHeader>
                <CardContent className="pt-4 flex-1">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{format(new Date(alert.issued_at), 'MMM d, HH:mm')}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      <span className="capitalize">{alert.region}</span>
                    </div>
                  </div>
                  <p className="text-sm line-clamp-2 text-foreground/80 leading-relaxed">
                    {alert.raw_body}
                  </p>
                  
                  <div className="mt-4 flex items-center gap-2">
                    <Badge variant="secondary" className="text-[10px] bg-secondary/50 text-secondary-foreground/70 font-normal">
                      Source: {alert.source}
                    </Badge>
                    {alert.processing_mode !== 'live' && (
                      <Badge variant="outline" className="text-[10px] border-amber-200 text-amber-700 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-900/50">
                        {alert.processing_mode.toUpperCase()}
                      </Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="pt-0 pb-4 px-6">
                  <Button asChild variant="default" className="w-full justify-between group">
                    <Link href={`/alerts/${alert.id}`} data-testid={`link-alert-${alert.id}`}>
                      Interpret Alert
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="border-dashed bg-muted/20">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="bg-background p-4 rounded-full shadow-sm mb-4">
              <ShieldAlert className="h-8 w-8 text-muted-foreground opacity-50" />
            </div>
            <h3 className="text-lg font-medium text-foreground">No alerts found</h3>
            <p className="text-muted-foreground mt-2 max-w-sm">
              {demoMode 
                ? "No demo alerts available for the selected filters." 
                : "There are currently no active alerts for the selected region. Everything is clear."}
            </p>
            {region && region !== 'all' && (
              <Button variant="outline" className="mt-6" onClick={() => setRegion('all')}>
                Clear Region Filter
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

