import { ShieldAlert, ExternalLink, Info, Map, Database, Server } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl space-y-12">
      <div className="text-center space-y-4 mb-12">
        <ShieldAlert className="w-16 h-16 text-primary mx-auto opacity-90" />
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">About BosaiLens</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Translating complex official disaster information into actionable, calm guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              Data Sources
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground text-sm leading-relaxed">
            <p>
              BosaiLens relies on official data published by Japanese authorities. We do not generate our own alerts or predictions.
            </p>
            <ul className="space-y-2 list-disc pl-4 text-foreground/80">
              <li><strong>Japan Meteorological Agency (JMA):</strong> Weather warnings, earthquake early warnings, tsunami alerts, and volcano information.</li>
              <li><strong>Local Governments:</strong> Evacuation orders (Level 3-5) and local hazard information.</li>
              <li><strong>Cabinet Secretariat:</strong> J-Alert system for civil protection information.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              Our Methodology
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground text-sm leading-relaxed">
            <p>
              We process incoming alerts through a deterministic rule engine to extract hazard type, severity, and impacted regions.
            </p>
            <p>
              The risk levels and core directives are derived directly from the official data, not AI. We only use Large Language Models to rephrase the technical explanations into plain, accessible language and map them to appropriate preparedness checklists.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-amber-200/50 bg-amber-50/30 dark:bg-amber-950/10 shadow-sm">
        <CardHeader>
          <CardTitle className="text-amber-800 dark:text-amber-400">Important Limitations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-amber-900/80 dark:text-amber-200/80 text-sm">
          <p><strong>Not a replacement for official channels:</strong> BosaiLens is a supplemental interpretation tool. Always defer to official instructions from local authorities.</p>
          <p><strong>Latency:</strong> While we aim for real-time processing, there may be slight delays between an official alert issuance and its appearance on BosaiLens.</p>
          <p><strong>Translation nuances:</strong> Automated translation of complex disaster terminology may lack perfect nuance. When in doubt, seek assistance from a native Japanese speaker or official multilingual resources.</p>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight border-b pb-2">Official Resources</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button asChild variant="outline" className="h-auto py-4 justify-start">
            <a href="https://www.jma.go.jp/jma/indexe.html" target="_blank" rel="noreferrer">
              <div className="text-left">
                <div className="font-semibold flex items-center">
                  Japan Meteorological Agency <ExternalLink className="ml-2 h-3 w-3" />
                </div>
                <div className="text-xs text-muted-foreground font-normal">Official weather & earthquake data</div>
              </div>
            </a>
          </Button>
          
          <Button asChild variant="outline" className="h-auto py-4 justify-start">
            <a href="https://www3.nhk.or.jp/nhkworld/en/news/tags/82/" target="_blank" rel="noreferrer">
              <div className="text-left">
                <div className="font-semibold flex items-center">
                  NHK World Japan <ExternalLink className="ml-2 h-3 w-3" />
                </div>
                <div className="text-xs text-muted-foreground font-normal">English disaster news broadcast</div>
              </div>
            </a>
          </Button>

          <Button asChild variant="outline" className="h-auto py-4 justify-start">
            <a href="https://www.jnto.go.jp/safety-tips/eng/index.html" target="_blank" rel="noreferrer">
              <div className="text-left">
                <div className="font-semibold flex items-center">
                  JNTO Safety Tips <ExternalLink className="ml-2 h-3 w-3" />
                </div>
                <div className="text-xs text-muted-foreground font-normal">Information for foreign travelers</div>
              </div>
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
