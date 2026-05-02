import * as React from "react";
import { BookOpen, CheckCircle2, ShieldAlert, Waves, Wind, Activity, ThermometerSun, AlertTriangle } from "lucide-react";
import { useGetPreparednessChecklists } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function PreparednessPage() {
  const { data, isLoading } = useGetPreparednessChecklists();
  
  // Local state to keep track of checked items per hazard
  const [checkedItems, setCheckedItems] = React.useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getHazardIcon = (type: string) => {
    switch (type) {
      case 'heavy_rain': return <Waves className="h-4 w-4" />;
      case 'typhoon': return <Wind className="h-4 w-4" />;
      case 'flood': return <Waves className="h-4 w-4" />;
      case 'earthquake': return <Activity className="h-4 w-4" />;
      case 'heat': return <ThermometerSun className="h-4 w-4" />;
      case 'evacuation': return <AlertTriangle className="h-4 w-4" />;
      default: return <ShieldAlert className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'immediate': return "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300";
      case 'evacuation': return "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300";
      case 'supplies': return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300";
      case 'communication': return "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300";
      case 'shelter': return "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300";
      default: return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-12 space-y-4">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
          <BookOpen className="h-8 w-8" />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Preparedness Guides</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Readiness checklists for various hazard types in Japan. Complete these before an emergency happens.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-8">
          <Skeleton className="h-12 w-full max-w-2xl mx-auto" />
          <Skeleton className="h-[400px] w-full" />
        </div>
      ) : data?.checklists && data.checklists.length > 0 ? (
        <Tabs defaultValue={data.checklists[0].hazard_type} className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="flex flex-wrap h-auto p-1 bg-muted/50 border border-border/50">
              {data.checklists.map((checklist) => (
                <TabsTrigger 
                  key={checklist.hazard_type} 
                  value={checklist.hazard_type}
                  className="flex items-center gap-2 py-2 px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                >
                  {getHazardIcon(checklist.hazard_type)}
                  <span className="capitalize">{checklist.hazard_name_en}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {data.checklists.map((checklist) => {
            // Group items by category
            const groupedItems = checklist.items.reduce((acc: any, item: any) => {
              if (!acc[item.category]) acc[item.category] = [];
              acc[item.category].push(item);
              return acc;
            }, {});

            // Calculate progress
            const totalItems = checklist.items.length;
            const completedItems = checklist.items.filter(item => checkedItems[item.id]).length;
            const progress = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

            return (
              <TabsContent key={checklist.hazard_type} value={checklist.hazard_type} className="space-y-6 focus-visible:outline-none">
                <Card className="border-border/60 shadow-sm overflow-hidden bg-card">
                  <div className="bg-primary/5 px-6 py-6 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl flex items-center gap-2">
                        {getHazardIcon(checklist.hazard_type)}
                        {checklist.hazard_name_en} Preparation
                      </CardTitle>
                      <CardDescription className="mt-1 text-sm">
                        {checklist.hazard_name_ja}の備え
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-4 bg-background p-3 rounded-lg border border-border shadow-sm min-w-[200px]">
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-xs font-medium text-muted-foreground">Progress</span>
                          <span className="text-xs font-bold text-primary">{progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all duration-500 ease-in-out" 
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-center pl-4 border-l border-border">
                        <span className="block text-xl font-bold leading-none">{completedItems}</span>
                        <span className="text-[10px] text-muted-foreground uppercase">of {totalItems}</span>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="space-y-8">
                      {Object.entries(groupedItems).map(([category, items]: [string, any]) => (
                        <div key={category} className="space-y-4">
                          <h3 className="font-semibold text-lg flex items-center gap-2 capitalize border-b border-border pb-2">
                            <Badge variant="outline" className={getCategoryColor(category)}>
                              {category}
                            </Badge>
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {items.sort((a: any, b: any) => a.priority - b.priority).map((item: any) => (
                              <div 
                                key={item.id} 
                                className={`flex items-start space-x-3 p-4 rounded-lg border transition-all duration-200 ${
                                  checkedItems[item.id] 
                                    ? "bg-primary/5 border-primary/30" 
                                    : "bg-background border-border/50 hover:border-border hover:bg-muted/20"
                                }`}
                                onClick={() => toggleItem(item.id)}
                              >
                                <Checkbox 
                                  id={`prep-${item.id}`} 
                                  checked={checkedItems[item.id] || false}
                                  onCheckedChange={() => toggleItem(item.id)}
                                  className="mt-1"
                                />
                                <div className="grid gap-1.5 leading-none cursor-pointer flex-1">
                                  <label
                                    htmlFor={`prep-${item.id}`}
                                    className={`text-sm font-medium leading-tight cursor-pointer transition-colors ${
                                      checkedItems[item.id] ? "text-primary" : "text-foreground"
                                    }`}
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    {item.text_en}
                                  </label>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {item.text_ja}
                                  </p>
                                </div>
                                {checkedItems[item.id] && (
                                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 opacity-80" />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      ) : (
        <div className="text-center p-12 bg-muted/20 rounded-xl border border-dashed">
          <p className="text-muted-foreground">No preparedness checklists available.</p>
        </div>
      )}
    </div>
  );
}
