import { Link } from "wouter";
import { ArrowRight, ShieldAlert, Activity, AlertTriangle, ThermometerSun, Waves, Wind, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetRegions, useGetHazardSummary } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { SEVERITY_COLORS, HAZARD_LABELS } from "@/lib/constants";
import { SeverityBadge } from "@/components/ui/severity-badge";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { data: regionsData, isLoading: loadingRegions } = useGetRegions();
  const { data: hazardSummary, isLoading: loadingSummary } = useGetHazardSummary();

  const hazardIcons = {
    heavy_rain: Waves,
    typhoon: Wind,
    flood: Waves,
    earthquake: Activity,
    heat: ThermometerSun,
    evacuation: AlertTriangle,
    unknown: AlertTriangle,
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      {/* Hero Section */}
      <section className="bg-primary/5 py-20 px-4">
        <div className="container mx-auto max-w-5xl text-center space-y-8">
          <ShieldAlert className="w-16 h-16 mx-auto text-primary opacity-80" />
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
            Clear Guidance in <br />
            <span className="text-primary">Moments of Uncertainty</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            BosaiLens interprets official Japanese disaster alerts into plain language. 
            Understand the risk, know what actions to take, and stay calm.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Button asChild size="lg" className="h-12 px-8 text-base">
              <Link href="/alerts" data-testid="link-view-alerts">View Active Alerts</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base bg-background">
              <Link href="/preparedness" data-testid="link-view-preparedness">Readiness Guides</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Live Context Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Current Situation</h2>
            {loadingSummary ? (
              <Skeleton className="h-6 w-24" />
            ) : (
              <Badge variant="outline" className="text-xs">
                {hazardSummary?.total_alerts || 0} Active Alerts
              </Badge>
            )}
          </div>

          {loadingSummary ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32 w-full rounded-lg" />
              ))}
            </div>
          ) : hazardSummary?.by_hazard && hazardSummary.by_hazard.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hazardSummary.by_hazard.map((hazard) => {
                const Icon = hazardIcons[hazard.hazard_type as keyof typeof hazardIcons] || AlertTriangle;
                return (
                  <Card key={hazard.hazard_type} className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-lg font-medium flex items-center gap-2">
                        <Icon className="h-5 w-5 text-muted-foreground" />
                        {HAZARD_LABELS[hazard.hazard_type as keyof typeof HAZARD_LABELS] || hazard.hazard_type}
                      </CardTitle>
                      <SeverityBadge severity={hazard.max_severity as any} label={hazard.max_severity} className="capitalize text-xs" />
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold">{hazard.count}</p>
                      <p className="text-sm text-muted-foreground mt-1">Alerts issued</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="bg-muted/50 border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <ShieldAlert className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-lg font-medium text-foreground">No active alerts</h3>
                <p className="text-muted-foreground mt-2 max-w-sm">
                  There are currently no significant disaster alerts active in monitored regions.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-5xl space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold tracking-tight mb-4">How BosaiLens Works</h2>
            <p className="text-muted-foreground">
              We process complex official data into actionable, easy-to-understand guidance.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4 p-6 bg-background rounded-xl border border-border/50 shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">Official Sources</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We monitor data directly from the Japan Meteorological Agency (JMA) and local governments.
              </p>
            </div>
            
            <div className="space-y-4 p-6 bg-background rounded-xl border border-border/50 shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">Plain Language</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Technical terminology is translated into clear, actionable advice in English and simple Japanese.
              </p>
            </div>
            
            <div className="space-y-4 p-6 bg-background rounded-xl border border-border/50 shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">Actionable Guidance</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every alert comes with a tailored preparedness checklist based on the hazard type and severity.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
