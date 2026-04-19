import { useState, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { CSVLink } from "react-csv";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart
} from "recharts";
import {
  useGetNoorTelemetrySummary,
  getGetNoorTelemetrySummaryQueryKey,
  useGetNoorLatencyTrend,
  getGetNoorLatencyTrendQueryKey,
  useGetNoorDomainKpis,
  getGetNoorDomainKpisQueryKey,
  useGetNoorTrlRoadmap,
  getGetNoorTrlRoadmapQueryKey,
  useGetNoorMilestones,
  getGetNoorMilestonesQueryKey,
} from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  RefreshCw, ChevronDown, Check, Sun, Moon, Download, Printer,
  Activity, Zap, Shield, Target, Award, ArrowUp, ArrowDown, Battery
} from "lucide-react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CHART_COLORS = {
  blue: "#00B7FF", // Cyan for NOOR
  purple: "#8B5CF6",
  green: "#10B981",
  red: "#EF4444",
  pink: "#EC4899",
  amber: "#F59E0B"
};

const CHART_COLOR_LIST = [
  CHART_COLORS.blue,
  CHART_COLORS.purple,
  CHART_COLORS.green,
  CHART_COLORS.amber,
  CHART_COLORS.pink,
];

const DATA_SOURCES: string[] = ["Synthetic Mission Telemetry", "NOOR Program Model"];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "6px",
        padding: "10px 14px",
        border: "1px solid #e0e0e0",
        color: "#1a1a1a",
        fontSize: "13px",
      }}
    >
      <div style={{ marginBottom: "6px", fontWeight: 500, display: "flex", alignItems: "center", gap: "6px" }}>
        {payload.length === 1 && payload[0].color && payload[0].color !== "#ffffff" && (
          <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "2px", backgroundColor: payload[0].color, flexShrink: 0 }} />
        )}
        {label}
      </div>
      {payload.map((entry: any, index: number) => (
        <div key={index} style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "3px" }}>
          {payload.length > 1 && entry.color && entry.color !== "#ffffff" && (
            <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "2px", backgroundColor: entry.color, flexShrink: 0 }} />
          )}
          <span style={{ color: "#444" }}>{entry.name}</span>
          <span style={{ marginLeft: "auto", fontWeight: 600 }}>
            {typeof entry.value === "number" ? entry.value.toLocaleString(undefined, { maximumFractionDigits: 1 }) : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function CustomLegend({ payload }: any) {
  if (!payload || payload.length === 0) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 16px", fontSize: "13px" }}>
      {payload.map((entry: any, index: number) => (
        <div key={index} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "2px", backgroundColor: entry.color, flexShrink: 0 }} />
          <span>{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

const INTERVAL_OPTIONS = [
  { label: "Every 1 min", ms: 60 * 1000 },
  { label: "Every 5 min", ms: 5 * 60 * 1000 },
  { label: "Every 15 min", ms: 15 * 60 * 1000 },
  { label: "Every 1 hour", ms: 60 * 60 * 1000 },
];

export default function Dashboard() {
  const queryClient = useQueryClient();
  const [isDark, setIsDark] = useState(true); // Default to true based on styling decisions
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedIntervalMs, setSelectedIntervalMs] = useState(INTERVAL_OPTIONS[1].ms);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const summaryQuery = useGetNoorTelemetrySummary();
  const latencyQuery = useGetNoorLatencyTrend();
  const domainsQuery = useGetNoorDomainKpis();
  const roadmapQuery = useGetNoorTrlRoadmap();
  const milestonesQuery = useGetNoorMilestones();

  const isLoading = summaryQuery.isLoading || latencyQuery.isLoading || domainsQuery.isLoading || roadmapQuery.isLoading || milestonesQuery.isLoading;
  const isFetching = summaryQuery.isFetching || latencyQuery.isFetching || domainsQuery.isFetching || roadmapQuery.isFetching || milestonesQuery.isFetching;
  const loading = isLoading || isFetching;

  useEffect(() => {
    if (loading) {
      setIsSpinning(true);
    } else {
      const t = setTimeout(() => setIsSpinning(false), 600);
      return () => clearTimeout(t);
    }
  }, [loading]);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      queryClient.invalidateQueries({ queryKey: getGetNoorTelemetrySummaryQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetNoorLatencyTrendQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetNoorDomainKpisQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetNoorTrlRoadmapQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetNoorMilestonesQueryKey() });
    }, selectedIntervalMs);
    return () => clearInterval(interval);
  }, [autoRefresh, selectedIntervalMs, queryClient]);

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: getGetNoorTelemetrySummaryQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetNoorLatencyTrendQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetNoorDomainKpisQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetNoorTrlRoadmapQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetNoorMilestonesQueryKey() });
  };

  const lastRefreshedRaw = summaryQuery.dataUpdatedAt || Date.now();
  const lastRefreshed = (() => {
    const d = new Date(lastRefreshedRaw);
    const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase();
    const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return `${time} on ${date}`;
  })();

  const gridColor = isDark ? "rgba(255,255,255,0.08)" : "#e5e5e5";
  const tickColor = isDark ? "#98999C" : "#71717a";

  // Data unwrapping
  const summary = summaryQuery.data;
  const latencyData = latencyQuery.data || [];
  const domainData = domainsQuery.data || [];
  const roadmapData = roadmapQuery.data || [];
  const milestonesData = milestonesQuery.data || [];

  // Data table setup
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const milestoneColumns: ColumnDef<any>[] = [
    { accessorKey: "quarter", header: "Quarter" },
    { accessorKey: "objective", header: "Objective", cell: ({ row }) => <span className="font-medium">{row.original.objective}</span> },
    { accessorKey: "owner", header: "Owner" },
    { 
      accessorKey: "confidencePct", 
      header: "Confidence", 
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 rounded-full overflow-hidden bg-muted">
            <div 
              className="h-full" 
              style={{ 
                width: `${row.original.confidencePct}%`,
                backgroundColor: row.original.confidencePct > 80 ? CHART_COLORS.green : (row.original.confidencePct > 50 ? CHART_COLORS.amber : CHART_COLORS.red)
              }} 
            />
          </div>
          <span className="text-xs">{row.original.confidencePct}%</span>
        </div>
      )
    },
    { 
      accessorKey: "status", 
      header: "Status",
      cell: ({ row }) => {
        const s = row.original.status;
        let c = "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
        if (s === "On Track") c = "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
        if (s === "At Risk") c = "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400";
        if (s === "Completed") c = "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
        
        return <Badge variant="outline" className={`${c} border-0`}>{s}</Badge>
      }
    }
  ];

  const table = useReactTable({
    data: milestonesData,
    columns: milestoneColumns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 5 } }
  });

  return (
    <div className="min-h-screen bg-background noor-radial px-5 py-4 pt-[32px] pb-[32px] pl-[24px] pr-[24px] overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-start justify-between gap-x-4 gap-y-4">
          <div className="pt-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <h1 className="font-bold text-[32px] tracking-tight">NOOR NEXUS</h1>
            </div>
            <p className="text-muted-foreground mt-1.5 text-[14px]">Sovereign Edge AI Mission Control & Telemetry</p>
            
            {DATA_SOURCES.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                <span className="text-[12px] text-muted-foreground shrink-0">Data Sources:</span>
                {DATA_SOURCES.map((source) => (
                  <span
                    key={source}
                    className="text-[12px] font-bold rounded px-2 py-0.5 truncate print:!bg-[rgb(229,231,235)] print:!text-[rgb(75,85,99)]"
                    title={source}
                    style={{
                      maxWidth: "20ch",
                      backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgb(229, 231, 235)",
                      color: isDark ? "#c8c9cc" : "rgb(75, 85, 99)",
                    }}
                  >
                    {source}
                  </span>
                ))}
              </div>
            )}
            
            {lastRefreshed && <p className="text-[12px] text-muted-foreground mt-2 font-mono">Last sync: {lastRefreshed}</p>}
          </div>
          
          <div className="flex items-center gap-3 pt-2 print:hidden">
            {/* Split Refresh */}
            <div className="relative" ref={dropdownRef}>
              <div
                className="flex items-center rounded-[6px] overflow-hidden h-[26px] text-[12px] border border-border/50"
                style={{
                  backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#F0F1F2",
                  color: isDark ? "#c8c9cc" : "#4b5563",
                }}
              >
                <button onClick={handleRefresh} disabled={loading} className="flex items-center gap-1 px-2 h-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors disabled:opacity-50">
                  <RefreshCw className={`w-3.5 h-3.5 ${isSpinning ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <div className="w-px h-4 shrink-0" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)" }} />
                <button onClick={() => setDropdownOpen((o) => !o)} className="flex items-center justify-center px-1.5 h-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
              {dropdownOpen && (
                <div className="absolute right-0 mt-1 w-48 rounded-md border bg-popover text-popover-foreground shadow-md outline-none z-50 p-1">
                  <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Auto-refresh</div>
                  <div 
                    className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                    onClick={() => setAutoRefresh(!autoRefresh)}
                  >
                    <span className="flex h-3.5 w-3.5 items-center justify-center mr-2">
                      {autoRefresh && <Check className="h-4 w-4" />}
                    </span>
                    <span>Enable</span>
                  </div>
                  <div className="h-px bg-muted my-1" />
                  <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Interval</div>
                  {INTERVAL_OPTIONS.map((opt) => (
                    <div
                      key={opt.ms}
                      className={`relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors ${!autoRefresh ? 'opacity-50 cursor-not-allowed' : 'hover:bg-accent hover:text-accent-foreground'}`}
                      onClick={() => {
                        if (!autoRefresh) return;
                        setSelectedIntervalMs(opt.ms);
                        setDropdownOpen(false);
                      }}
                    >
                      <span className="flex h-3.5 w-3.5 items-center justify-center mr-2">
                        {selectedIntervalMs === opt.ms && autoRefresh && <Check className="h-4 w-4" />}
                      </span>
                      <span>{opt.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => window.print()}
              disabled={loading}
              className="flex items-center justify-center w-[26px] h-[26px] rounded-[6px] transition-colors border border-border/50 disabled:opacity-50"
              style={{ backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#F0F1F2", color: isDark ? "#c8c9cc" : "#4b5563" }}
              aria-label="Export as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsDark((d) => !d)}
              className="flex items-center justify-center w-[26px] h-[26px] rounded-[6px] transition-colors border border-border/50"
              style={{ backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#F0F1F2", color: isDark ? "#c8c9cc" : "#4b5563" }}
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <Card className="bg-card/60 backdrop-blur-md border-border/50">
            <CardContent className="p-5">
              {loading && !summary ? (
                <>
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-32" />
                </>
              ) : summary ? (
                <>
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5"><Activity className="w-4 h-4 text-primary" /> Readiness Score</p>
                    <Badge variant="outline" className={summary.programStatus === 'Active' ? 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20' : ''}>{summary.programStatus}</Badge>
                  </div>
                  <p className="text-3xl font-bold mt-2 tracking-tight" style={{ color: CHART_COLORS.blue }}>{summary.readinessScore.toFixed(1)}/100</p>
                </>
              ) : (
                <><p className="text-sm text-muted-foreground">Readiness Score</p><p className="text-2xl font-bold text-muted-foreground">--</p></>
              )}
            </CardContent>
          </Card>
          
          <Card className="bg-card/60 backdrop-blur-md border-border/50">
            <CardContent className="p-5">
              {loading && !summary ? (
                <>
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-32" />
                </>
              ) : summary ? (
                <>
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5"><Zap className="w-4 h-4 text-amber-500" /> Latency & Power</p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <p className="text-3xl font-bold tracking-tight" style={{ color: CHART_COLORS.blue }}>{summary.latencyNs}ns</p>
                    <p className="text-sm text-muted-foreground">/ {summary.powerW}W</p>
                  </div>
                </>
              ) : (
                <><p className="text-sm text-muted-foreground">Latency & Power</p><p className="text-2xl font-bold text-muted-foreground">--</p></>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-md border-border/50">
            <CardContent className="p-5">
              {loading && !summary ? (
                <>
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-32" />
                </>
              ) : summary ? (
                <>
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-500" /> Sovereign Stack</p>
                    <span className="text-xs text-muted-foreground">{summary.protectedDomains} Domains</span>
                  </div>
                  <p className="text-3xl font-bold mt-2 tracking-tight" style={{ color: CHART_COLORS.blue }}>{summary.sovereignStackPct}%</p>
                </>
              ) : (
                <><p className="text-sm text-muted-foreground">Sovereign Stack</p><p className="text-2xl font-bold text-muted-foreground">--</p></>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-md border-border/50">
            <CardContent className="p-5">
              {loading && !summary ? (
                <>
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-32" />
                </>
              ) : summary ? (
                <>
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5"><Award className="w-4 h-4 text-purple-500" /> TRL Progression</p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <p className="text-3xl font-bold tracking-tight" style={{ color: CHART_COLORS.blue }}>TRL {summary.currentTrl}</p>
                    <p className="text-sm text-muted-foreground">→ TRL {summary.targetTrl}</p>
                  </div>
                </>
              ) : (
                <><p className="text-sm text-muted-foreground">TRL Progression</p><p className="text-2xl font-bold text-muted-foreground">--</p></>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <Card className="bg-card/50 border-border/50">
            <CardHeader className="px-5 pt-5 pb-2 flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base font-semibold">Latency & Efficiency Trend</CardTitle>
              {!loading && latencyData.length > 0 && (
                <CSVLink data={latencyData} filename="latency-trend.csv" className="print:hidden flex items-center justify-center w-[26px] h-[26px] rounded-[6px] transition-colors hover:opacity-80 border border-border/40" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#F0F1F2", color: isDark ? "#c8c9cc" : "#4b5563" }} aria-label="Export chart data as CSV">
                  <Download className="w-3.5 h-3.5" />
                </CSVLink>
              )}
            </CardHeader>
            <CardContent className="p-2 pt-0 pb-4">
              {loading ? <Skeleton className="w-full h-[300px] m-3" /> : (
                <ResponsiveContainer width="100%" height={300} debounce={0}>
                  <ComposedChart data={latencyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} axisLine={false} tickLine={false} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}ns`} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}`} />
                    <Tooltip content={<CustomTooltip />} isAnimationActive={false} cursor={{ fill: 'rgba(0,0,0,0.05)', stroke: 'none' }} />
                    <Legend content={<CustomLegend />} />
                    <Bar yAxisId="right" dataKey="efficiencyUwMhz" name="Efficiency (uW/MHz)" fill={CHART_COLORS.purple} fillOpacity={0.2} radius={[2, 2, 0, 0]} isAnimationActive={false} />
                    <Line yAxisId="left" type="monotone" dataKey="latencyNs" name="Latency (ns)" stroke={CHART_COLORS.blue} strokeWidth={3} dot={{ r: 3, fill: CHART_COLORS.blue, strokeWidth: 0 }} activeDot={{ r: 5, fill: CHART_COLORS.blue, stroke: '#ffffff', strokeWidth: 2 }} isAnimationActive={false} />
                  </ComposedChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border/50">
            <CardHeader className="px-5 pt-5 pb-2 flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base font-semibold">Domain KPI Readiness</CardTitle>
              {!loading && domainData.length > 0 && (
                <CSVLink data={domainData} filename="domain-kpis.csv" className="print:hidden flex items-center justify-center w-[26px] h-[26px] rounded-[6px] transition-colors hover:opacity-80 border border-border/40" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#F0F1F2", color: isDark ? "#c8c9cc" : "#4b5563" }} aria-label="Export chart data as CSV">
                  <Download className="w-3.5 h-3.5" />
                </CSVLink>
              )}
            </CardHeader>
            <CardContent className="p-2 pt-0 pb-4">
              {loading ? <Skeleton className="w-full h-[300px] m-3" /> : (
                <ResponsiveContainer width="100%" height={300} debounce={0}>
                  <BarChart data={domainData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={true} vertical={false} />
                    <XAxis type="number" tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
                    <YAxis type="category" dataKey="domain" tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} axisLine={false} tickLine={false} width={100} />
                    <Tooltip content={<CustomTooltip />} isAnimationActive={false} cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
                    <Legend content={<CustomLegend />} />
                    <Bar dataKey="readinessPct" name="Readiness %" fill={CHART_COLORS.blue} fillOpacity={0.8} radius={[0, 2, 2, 0]} isAnimationActive={false} />
                    <Bar dataKey="autonomyPct" name="Autonomy %" fill={CHART_COLORS.green} fillOpacity={0.8} radius={[0, 2, 2, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="bg-card/50 border-border/50 lg:col-span-1">
            <CardHeader className="px-5 pt-5 pb-2 flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base font-semibold">TRL Roadmap</CardTitle>
              {!loading && roadmapData.length > 0 && (
                <CSVLink data={roadmapData} filename="trl-roadmap.csv" className="print:hidden flex items-center justify-center w-[26px] h-[26px] rounded-[6px] transition-colors hover:opacity-80 border border-border/40" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#F0F1F2", color: isDark ? "#c8c9cc" : "#4b5563" }} aria-label="Export chart data as CSV">
                  <Download className="w-3.5 h-3.5" />
                </CSVLink>
              )}
            </CardHeader>
            <CardContent className="p-2 pt-0 pb-4">
              {loading ? <Skeleton className="w-full h-[250px] m-3" /> : (
                <ResponsiveContainer width="100%" height={250} debounce={0}>
                  <AreaChart data={roadmapData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gradientTRL" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={CHART_COLORS.blue} stopOpacity={0.3} />
                        <stop offset="100%" stopColor={CHART_COLORS.blue} stopOpacity={0.01} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: tickColor }} stroke={tickColor} axisLine={false} tickLine={false} domain={[0, 9]} tickFormatter={(v) => `TRL ${v}`} />
                    <Tooltip content={<CustomTooltip />} isAnimationActive={false} cursor={{ stroke: tickColor, strokeDasharray: '3 3' }} />
                    <Area type="stepAfter" dataKey="trl" name="TRL Target" fill="url(#gradientTRL)" stroke={CHART_COLORS.blue} fillOpacity={1} strokeWidth={2} activeDot={{ r: 5, fill: CHART_COLORS.blue, stroke: '#ffffff', strokeWidth: 2 }} isAnimationActive={false} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          {/* Detail Table */}
          <Card className="bg-card/50 border-border/50 lg:col-span-2 flex flex-col">
            <CardHeader className="px-5 pt-5 pb-2 border-b border-border/30">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Strategic Milestones</CardTitle>
                <div className="flex gap-2">
                  <Input
                    placeholder="Search milestones..."
                    value={globalFilter}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    className="max-w-[200px] h-8 text-xs bg-background/50"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0 flex-1">
              {loading ? (
                <div className="p-5 space-y-3">
                  <Skeleton className="h-8 w-full" />
                  {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-muted/30">
                        {table.getHeaderGroups().map((headerGroup) => (
                          <TableRow key={headerGroup.id} className="hover:bg-transparent border-border/40">
                            {headerGroup.headers.map((header) => (
                              <TableHead key={header.id} onClick={header.column.getToggleSortingHandler()} className="cursor-pointer select-none text-xs h-10 px-5">
                                <div className="flex items-center gap-1.5">
                                  {flexRender(header.column.columnDef.header, header.getContext())}
                                  {header.column.getIsSorted() === "asc" && <ArrowUp className="w-3 h-3 text-muted-foreground" />}
                                  {header.column.getIsSorted() === "desc" && <ArrowDown className="w-3 h-3 text-muted-foreground" />}
                                </div>
                              </TableHead>
                            ))}
                          </TableRow>
                        ))}
                      </TableHeader>
                      <TableBody>
                        {table.getRowModel().rows.length > 0 ? (
                          table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id} className="border-border/20 hover:bg-muted/20">
                              {row.getVisibleCells().map((cell) => (
                                <TableCell key={cell.id} className="py-2.5 px-5 text-sm">
                                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableCell>
                              ))}
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={milestoneColumns.length} className="h-24 text-center text-muted-foreground">
                              No milestones found.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                  
                  <div className="flex items-center justify-between px-5 py-3 border-t border-border/30 bg-muted/10">
                    <div className="text-xs text-muted-foreground">
                      Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{" "}
                      {Math.min((table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize, table.getFilteredRowModel().rows.length)}{" "}
                      of {table.getFilteredRowModel().rows.length}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button variant="outline" size="sm" className="h-7 text-xs px-2" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Prev</Button>
                      <Button variant="outline" size="sm" className="h-7 text-xs px-2" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}