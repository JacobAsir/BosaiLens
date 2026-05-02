import * as React from "react";
import { useParams, Link } from "wouter";
import { ArrowLeft, ExternalLink, ShieldAlert, CheckCircle2, AlertTriangle, AlertCircle, Info, Clock, MapPin, Shield } from "lucide-react";
import { useInterpretAlert } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { SeverityBadge } from "@/components/ui/severity-badge";
import { HAZARD_LABELS } from "@/lib/constants";
import { format } from "date-fns";

export default function AlertDetailPage() {
  const params = useParams();
  const id = params.id;
  
  const interpretMutation = useInterpretAlert();
  const [interpretedData, setInterpretedData] = React.useState<any>(null);
  const [error, setError] = React.useState<string | null>(null);

  // Use a ref to ensure we only call this once per ID
  const calledRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (id && calledRef.current !== id) {
      calledRef.current = id;
      interpretMutation.mutate(
        { data: { alert_id: id } },
        {
          onSuccess: (data) => setInterpretedData(data),
          onError: () => setError("Failed to interpret alert. It may no longer exist.")
        }
      );
    }
  }, [id, interpretMutation]);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Button asChild variant="ghost" className="mb-6 -ml-4 text-muted-foreground">
          <Link href="/alerts"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Alerts</Link>
        </Button>
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <AlertCircle className="h-12 w-12 text-destructive mb-4" />
            <h2 className="text-xl font-bold text-foreground">Alert Not Found</h2>
            <p className="text-muted-foreground mt-2">{error}</p>
            <Button asChild className="mt-6">
              <Link href="/alerts">View Active Alerts</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!interpretedData || interpretMutation.isPending) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
        <Skeleton className="h-10 w-32 mb-6" />
        <Skeleton className="h-32 w-full rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  const {
    official_alerts,
    hazard_type,
    interpreted_risk_level,
    risk_color,
    recommended_actions,
    preparedness_checklist,
    official_vs_interpreted,
    summary_ja,
    summary_en,
    warnings,
    processing_mode
  } = interpretedData;

  const mainAlert = official_alerts[0]; // Assume first is primary

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button asChild variant="ghost" className="mb-6 -ml-4 text-muted-foreground hover:text-foreground">
        <Link href="/alerts"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Alerts</Link>
      </Button>

      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="outline" className="uppercase font-semibold text-xs border-primary/20 bg-primary/5 text-primary">
            {HAZARD_LABELS[hazard_type as keyof typeof HAZARD_LABELS] || hazard_type}
          </Badge>
          <SeverityBadge severity={interpreted_risk_level as any} label={interpreted_risk_level} />
          {processing_mode !== 'live' && (
            <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100">
              {processing_mode.toUpperCase()} MODE
            </Badge>
          )}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          {mainAlert?.raw_title || "Disaster Alert"}
        </h1>
        {mainAlert && (
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>Issued: {format(new Date(mainAlert.issued_at), 'PPpp')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              <span className="capitalize">{mainAlert.region}</span>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* INTERPRETED GUIDANCE - Left Column (Primary Focus) */}
        <div className="space-y-6">
          <Card className="border-primary/30 shadow-md bg-card overflow-hidden">
            <div className="bg-primary/10 px-6 py-3 border-b border-primary/20 flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <h2 className="font-semibold text-primary">Interpretation / 解釈</h2>
            </div>
            <CardContent className="p-6 space-y-6">
              
              <div className="space-y-4">
                <h3 className="font-medium text-foreground flex items-center gap-2">
                  <Info className="h-4 w-4 text-muted-foreground" />
                  What it means
                </h3>
                <div className="space-y-3">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-foreground leading-relaxed">{summary_en}</p>
                    <Separator className="my-3 border-border/50" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{summary_ja}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-medium text-foreground flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                  Recommended Actions
                </h3>
                <ul className="space-y-2">
                  {recommended_actions.map((action: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 bg-background border border-border/50 p-3 rounded-md shadow-sm">
                      <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-sm font-medium leading-tight">{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </CardContent>
          </Card>

          {preparedness_checklist && preparedness_checklist.length > 0 && (
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3 border-b border-border/50 bg-muted/20">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
                  Action Checklist
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                {preparedness_checklist.map((item: any) => (
                  <div key={item.id} className="flex items-start space-x-3 p-2 hover:bg-muted/30 rounded-md transition-colors">
                    <Checkbox id={`check-${item.id}`} />
                    <div className="grid gap-1.5 leading-none">
                      <label
                        htmlFor={`check-${item.id}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {item.text_en}
                      </label>
                      <p className="text-xs text-muted-foreground">
                        {item.text_ja}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* OFFICIAL SOURCE DATA - Right Column (Secondary Focus) */}
        <div className="space-y-6">
          <Card className="border-border/50 shadow-sm bg-muted/10 opacity-90">
            <div className="bg-muted px-6 py-3 border-b border-border/50 flex items-center gap-2 text-muted-foreground">
              <ShieldAlert className="h-5 w-5" />
              <h2 className="font-medium">Official Source / 公式情報</h2>
            </div>
            <CardContent className="p-6 space-y-6">
              {mainAlert && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs bg-background">
                      {mainAlert.source}
                    </Badge>
                    {mainAlert.source_url && (
                      <Button variant="ghost" size="sm" className="h-8 text-xs h-auto py-1" asChild>
                        <a href={mainAlert.source_url} target="_blank" rel="noreferrer" className="flex items-center">
                          View Original <ExternalLink className="ml-1 h-3 w-3" />
                        </a>
                      </Button>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-foreground mb-2">{mainAlert.raw_title}</h3>
                    <div className="bg-background border border-border/60 rounded-md p-4 max-h-[300px] overflow-y-auto">
                      <p className="text-sm text-foreground/80 whitespace-pre-wrap font-mono text-xs">
                        {mainAlert.raw_body}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-amber-200/50 bg-amber-50/50 dark:bg-amber-950/10 shadow-sm">
            <CardContent className="p-4 flex gap-3 text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
              <div className="space-y-2 text-sm">
                <p className="font-semibold">Important Disclaimer</p>
                <ul className="list-disc pl-4 space-y-1 opacity-90">
                  {warnings.map((w: string, i: number) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
