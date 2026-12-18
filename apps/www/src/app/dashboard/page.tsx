"use client";

import * as React from "react";
import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  CreditCard,
  DollarSign,
  Download,
  LayoutDashboard,
  Plus,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Logo } from "@/components/Logo";
import { AppShell, NavItem } from "@/components/extensions/app-shell";
import { DataTable } from "@/components/extensions/data-table";
import { MultiSelect, MultiSelectOption } from "@/components/extensions/multi-select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type SectionKey = "Overview" | "Analytics" | "Transactions" | "Team" | "Settings";
type TimeRange = "7d" | "30d" | "90d";
type TxStatus = "success" | "processing" | "pending" | "failed";

interface Transaction {
  id: string;
  customer: string;
  email: string;
  category: string;
  status: TxStatus;
  amount: number;
  date: string;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: "TXN-4091", customer: "Alice Johnson", email: "alice@acme.io", category: "Enterprise Plan", status: "success", amount: 2450, date: "Dec 18, 2026" },
  { id: "TXN-4090", customer: "Marcus Chen", email: "marcus@nova.dev", category: "API Usage", status: "processing", amount: 680, date: "Dec 18, 2026" },
  { id: "TXN-4089", customer: "Sofia Patel", email: "sofia@horizon.co", category: "Team Seats", status: "success", amount: 1290, date: "Dec 17, 2026" },
  { id: "TXN-4088", customer: "Liam O'Connor", email: "liam@cloudscale.ai", category: "Enterprise Plan", status: "pending", amount: 3200, date: "Dec 17, 2026" },
  { id: "TXN-4087", customer: "Elena Rostova", email: "elena@vectra.org", category: "Add-on Storage", status: "failed", amount: 410, date: "Dec 16, 2026" },
  { id: "TXN-4086", customer: "Noah Williams", email: "noah@pulse.app", category: "Pro Plan", status: "success", amount: 890, date: "Dec 16, 2026" },
  { id: "TXN-4085", customer: "Chloe Kim", email: "chloe@kinetix.io", category: "Team Seats", status: "success", amount: 1540, date: "Dec 15, 2026" },
  { id: "TXN-4084", customer: "Ethan Brooks", email: "ethan@foundry.sh", category: "API Usage", status: "processing", amount: 520, date: "Dec 15, 2026" },
];

const RANGE_METRICS: Record<
  TimeRange,
  {
    revenue: string;
    revenueTrend: string;
    users: string;
    usersTrend: string;
    volume: string;
    volumeTrend: string;
    successRate: string;
    successTrend: string;
    chart: { label: string; revenue: number; payouts: number }[];
  }
> = {
  "7d": {
    revenue: "$18,420.50",
    revenueTrend: "+8.4%",
    users: "1,284",
    usersTrend: "+5.1%",
    volume: "$42,890.00",
    volumeTrend: "+11.2%",
    successRate: "98.7%",
    successTrend: "+0.4%",
    chart: [
      { label: "Mon", revenue: 2400, payouts: 1200 },
      { label: "Tue", revenue: 3100, payouts: 1500 },
      { label: "Wed", revenue: 2750, payouts: 1350 },
      { label: "Thu", revenue: 3600, payouts: 1850 },
      { label: "Fri", revenue: 4200, payouts: 2100 },
      { label: "Sat", revenue: 2950, payouts: 1400 },
      { label: "Sun", revenue: 3420, payouts: 1620 },
    ],
  },
  "30d": {
    revenue: "$82,459.00",
    revenueTrend: "+14.2%",
    users: "4,892",
    usersTrend: "+12.8%",
    volume: "$164,320.00",
    volumeTrend: "+18.5%",
    successRate: "99.2%",
    successTrend: "+0.9%",
    chart: [
      { label: "Wk 1", revenue: 16400, payouts: 8200 },
      { label: "Wk 2", revenue: 19200, payouts: 9800 },
      { label: "Wk 3", revenue: 21800, payouts: 11200 },
      { label: "Wk 4", revenue: 25059, payouts: 12600 },
    ],
  },
  "90d": {
    revenue: "$248,910.00",
    revenueTrend: "+27.6%",
    users: "12,410",
    usersTrend: "+22.4%",
    volume: "$492,600.00",
    volumeTrend: "+31.0%",
    successRate: "99.4%",
    successTrend: "+1.2%",
    chart: [
      { label: "Oct", revenue: 68200, payouts: 34100 },
      { label: "Nov", revenue: 84900, payouts: 41200 },
      { label: "Dec", revenue: 95810, payouts: 46800 },
    ],
  },
};

const CHANNEL_DATA = [
  { channel: "Direct", desktop: 4200, mobile: 2800 },
  { channel: "Organic", desktop: 3800, mobile: 3100 },
  { channel: "Partner", desktop: 2900, mobile: 1900 },
  { channel: "Referral", desktop: 2100, mobile: 1650 },
];

const revenueChartConfig = {
  revenue: {
    label: "Gross Revenue",
    color: "var(--chart-1)",
  },
  payouts: {
    label: "Payouts",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const channelChartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const STATUS_OPTIONS: MultiSelectOption[] = [
  { label: "Success", value: "success" },
  { label: "Processing", value: "processing" },
  { label: "Pending", value: "pending" },
  { label: "Failed", value: "failed" },
];

const TEAM_MEMBERS = [
  { name: "John Doe", email: "john@gravcn.ui", role: "Owner", initials: "JD", active: true },
  { name: "Maya Lin", email: "maya@gravcn.ui", role: "Admin", initials: "ML", active: true },
  { name: "Devon Brooks", email: "devon@gravcn.ui", role: "Finance", initials: "DB", active: true },
  { name: "Aria Gomez", email: "aria@gravcn.ui", role: "Viewer", initials: "AG", active: false },
];

function StatusBadge({ status }: { status: TxStatus }) {
  switch (status) {
    case "success":
      return (
        <Badge variant="outline" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20 gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Success
        </Badge>
      );
    case "processing":
      return (
        <Badge variant="outline" className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 gap-1">
          <Activity className="h-3 w-3" />
          Processing
        </Badge>
      );
    case "pending":
      return (
        <Badge variant="outline" className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 gap-1">
          <Clock className="h-3 w-3" />
          Pending
        </Badge>
      );
    case "failed":
      return (
        <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
          <XCircle className="h-3 w-3" />
          Failed
        </Badge>
      );
  }
}

export default function DashboardPage() {
  const [activeSection, setActiveSection] = React.useState<SectionKey>("Overview");
  const [timeRange, setTimeRange] = React.useState<TimeRange>("30d");
  const [chartType, setChartType] = React.useState<"area" | "bar">("area");
  const [globalSearch, setGlobalSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string[]>([]);
  const [transactions, setTransactions] = React.useState<Transaction[]>(INITIAL_TRANSACTIONS);

  // Treasury & Payout state
  const [availableBalance, setAvailableBalance] = React.useState(82459);
  const [dailyUsed, setDailyUsed] = React.useState(3250);
  const [payoutsEnabled, setPayoutsEnabled] = React.useState(true);
  const [payoutDialogOpen, setPayoutDialogOpen] = React.useState(false);
  const [payoutRecipient, setPayoutRecipient] = React.useState("Acme Cloud Services");
  const [payoutAmount, setPayoutAmount] = React.useState("750");

  // Settings state
  const [workspaceName, setWorkspaceName] = React.useState("GravCN Treasury");
  const [webhookUrl, setWebhookUrl] = React.useState("https://api.gravcn.ui/webhooks/payouts");
  const [autoReconcile, setAutoReconcile] = React.useState(true);
  const [instantAlerts, setInstantAlerts] = React.useState(true);
  const [settingsSaved, setSettingsSaved] = React.useState(false);

  const navItems: NavItem[] = [
    { title: "Overview", href: "#overview", icon: LayoutDashboard, active: activeSection === "Overview" },
    { title: "Analytics", href: "#analytics", icon: BarChart3, active: activeSection === "Analytics" },
    { title: "Transactions", href: "#transactions", icon: CreditCard, active: activeSection === "Transactions" },
    { title: "Team", href: "#team", icon: Users, active: activeSection === "Team" },
    { title: "Settings", href: "#settings", icon: Settings, active: activeSection === "Settings" },
  ];

  const columns: ColumnDef<Transaction>[] = [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => (
        <span className="font-mono text-xs font-semibold text-foreground">{row.getValue("id")}</span>
      ),
    },
    {
      accessorKey: "customer",
      header: "Customer",
      cell: ({ row }) => (
        <div>
          <div className="font-medium text-foreground">{row.original.customer}</div>
          <div className="text-xs text-muted-foreground">{row.original.email}</div>
        </div>
      ),
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => (
        <span className="text-xs text-muted-foreground">{row.getValue("category")}</span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
    },
    {
      accessorKey: "date",
      header: "Date",
      cell: ({ row }) => (
        <span className="text-xs text-muted-foreground">{row.getValue("date")}</span>
      ),
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }) => {
        const amt = Number(row.getValue("amount"));
        return (
          <div className="font-semibold tabular-nums">
            ${amt.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
        );
      },
    },
  ];

  const filteredTransactions = React.useMemo(() => {
    const query = globalSearch.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchesStatus =
        statusFilter.length === 0 || statusFilter.includes(tx.status);
      const matchesSearch =
        !query ||
        tx.id.toLowerCase().includes(query) ||
        tx.customer.toLowerCase().includes(query) ||
        tx.email.toLowerCase().includes(query) ||
        tx.category.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [transactions, statusFilter, globalSearch]);

  const metrics = RANGE_METRICS[timeRange];
  const dailyLimit = 10000;
  const dailyPct = Math.min(100, Math.round((dailyUsed / dailyLimit) * 100));

  const handleCreatePayout = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(payoutAmount);
    if (!Number.isFinite(amountNum) || amountNum <= 0 || amountNum > availableBalance) return;

    const newTx: Transaction = {
      id: `TXN-${4092 + transactions.length - INITIAL_TRANSACTIONS.length}`,
      customer: payoutRecipient.trim() || "External Recipient",
      email: "payout@gravcn.ui",
      category: "Scheduled Payout",
      status: "processing",
      amount: amountNum,
      date: "Dec 18, 2026",
    };

    setTransactions((prev) => [newTx, ...prev]);
    setAvailableBalance((prev) => prev - amountNum);
    setDailyUsed((prev) => prev + amountNum);
    setPayoutDialogOpen(false);
  };

  const handleExportCsv = () => {
    const header = "ID,Customer,Email,Category,Status,Amount,Date\n";
    const rows = filteredTransactions
      .map(
        (t) =>
          `${t.id},"${t.customer}",${t.email},"${t.category}",${t.status},${t.amount},"${t.date}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `gravcn-transactions-${timeRange}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  return (
    <AppShell
      brand={{
        name: "gravcn/ui",
        logo: <Logo className="h-6 w-6 text-primary" />,
      }}
      navItems={navItems}
      onNavItemClick={(item) => setActiveSection(item.title as SectionKey)}
      searchValue={globalSearch}
      onSearchChange={setGlobalSearch}
      searchPlaceholder="Search transactions, IDs..."
      user={{
        name: "John Doe",
        email: "john@gravcn.ui",
        avatarUrl: "https://github.com/shadcn.png",
      }}
      headerActions={
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex gap-1.5 rounded-xl">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex gap-1.5 rounded-xl">
            <Link href="/docs">
              <BookOpen className="h-4 w-4" />
              Docs
            </Link>
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Top Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                {activeSection}
              </h1>
              <Badge variant="secondary" className="text-xs">
                Live Workspace
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Built with GravCN AppShell, Chart, MultiSelect, and DataTable components.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as TimeRange)}>
              <TabsList className="rounded-xl">
                <TabsTrigger value="7d" className="text-xs">7D</TabsTrigger>
                <TabsTrigger value="30d" className="text-xs">30D</TabsTrigger>
                <TabsTrigger value="90d" className="text-xs">90D</TabsTrigger>
              </TabsList>
            </Tabs>

            <Button variant="outline" size="sm" onClick={handleExportCsv} className="gap-1.5 rounded-xl">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>

            <Dialog open={payoutDialogOpen} onOpenChange={setPayoutDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" disabled={!payoutsEnabled} className="gap-1.5 rounded-xl">
                  <Plus className="h-4 w-4" />
                  New Payout
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[420px]">
                <DialogHeader>
                  <DialogTitle>Send New Payout</DialogTitle>
                  <DialogDescription>
                    Create a transaction from your available treasury balance ($
                    {availableBalance.toLocaleString()}).
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreatePayout} className="space-y-4 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Recipient</label>
                    <Input
                      value={payoutRecipient}
                      onChange={(e) => setPayoutRecipient(e.target.value)}
                      placeholder="Recipient name"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Amount (USD)</label>
                    <Input
                      type="number"
                      min={1}
                      max={availableBalance}
                      value={payoutAmount}
                      onChange={(e) => setPayoutAmount(e.target.value)}
                      required
                    />
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setPayoutDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Dispatch Payout</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* OVERVIEW SECTION */}
        {activeSection === "Overview" && (
          <>
            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="rounded-2xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Revenue
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.revenue}</div>
                  <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 mt-1 font-medium">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {metrics.revenueTrend} from prior period
                  </p>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Active Accounts
                  </CardTitle>
                  <Users className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.users}</div>
                  <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 mt-1 font-medium">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {metrics.usersTrend} active growth
                  </p>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Processed Volume
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.volume}</div>
                  <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 mt-1 font-medium">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {metrics.volumeTrend} settlement speed
                  </p>
                </CardContent>
              </Card>

              <Card className="rounded-2xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Payout Success Rate
                  </CardTitle>
                  <ShieldCheck className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metrics.successRate}</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <ArrowUpRight className="h-3.5 w-3.5 text-green-500" />
                    {metrics.successTrend} SLA uptime
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Chart & Treasury Grid */}
            <div className="grid gap-6 lg:grid-cols-7">
              <Card className="lg:col-span-4 rounded-2xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <div>
                    <CardTitle className="text-base font-semibold">Revenue vs. Payouts</CardTitle>
                    <CardDescription>Interactive breakdown over selected window</CardDescription>
                  </div>
                  <Tabs value={chartType} onValueChange={(v) => setChartType(v as "area" | "bar")}>
                    <TabsList className="h-8">
                      <TabsTrigger value="area" className="text-xs px-2.5">Area</TabsTrigger>
                      <TabsTrigger value="bar" className="text-xs px-2.5">Bar</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={revenueChartConfig} className="h-[260px] w-full aspect-auto">
                    {chartType === "area" ? (
                      <AreaChart data={metrics.chart} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                          width={42}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="var(--color-revenue)"
                          fill="var(--color-revenue)"
                          fillOpacity={0.18}
                          strokeWidth={2}
                        />
                        <Area
                          type="monotone"
                          dataKey="payouts"
                          stroke="var(--color-payouts)"
                          fill="var(--color-payouts)"
                          fillOpacity={0.12}
                          strokeWidth={2}
                        />
                      </AreaChart>
                    ) : (
                      <BarChart data={metrics.chart} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
                        <YAxis
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                          width={42}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                        <Bar dataKey="payouts" fill="var(--color-payouts)" radius={4} />
                      </BarChart>
                    )}
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="lg:col-span-3 rounded-2xl flex flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-semibold">Treasury &amp; Limits</CardTitle>
                      <CardDescription>Live balance and payout controls</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={payoutsEnabled}
                        onCheckedChange={setPayoutsEnabled}
                        aria-label="Enable payouts"
                      />
                      <Badge
                        variant="outline"
                        className={
                          payoutsEnabled
                            ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
                            : "text-muted-foreground"
                        }
                      >
                        {payoutsEnabled ? "Active" : "Paused"}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="p-4 rounded-xl border border-border bg-muted/30 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-primary text-primary-foreground">
                        <Wallet className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Available Balance</p>
                        <p className="text-xl font-bold">
                          ${availableBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!payoutsEnabled}
                      onClick={() => setPayoutDialogOpen(true)}
                    >
                      Transfer
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Daily Payout Quota</span>
                      <span className="font-semibold">
                        ${dailyUsed.toLocaleString()} / ${dailyLimit.toLocaleString()} ({dailyPct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${dailyPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-border/60">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Active Savings Milestones
                    </p>
                    {[
                      { label: "Infrastructure Reserve", progress: 78, target: "$25,000" },
                      { label: "Q1 Marketing Budget", progress: 54, target: "$12,000" },
                    ].map((goal) => (
                      <div key={goal.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium">{goal.label}</span>
                          <span className="text-muted-foreground">
                            {goal.progress}% of {goal.target}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full bg-foreground/80 rounded-full"
                            style={{ width: `${goal.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Transactions DataTable with MultiSelect Filter */}
            <Card className="rounded-2xl">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-base font-semibold">Recent Transactions</CardTitle>
                  <CardDescription>
                    Filter by status with MultiSelect or search by customer, email, or ID.
                  </CardDescription>
                </div>
                <div className="w-full sm:w-72">
                  <MultiSelect
                    options={STATUS_OPTIONS}
                    value={statusFilter}
                    onChange={setStatusFilter}
                    placeholder="Filter by status..."
                  />
                </div>
              </CardHeader>
              <CardContent>
                <DataTable
                  columns={columns}
                  data={filteredTransactions}
                  searchKey="customer"
                  searchPlaceholder="Filter customer name..."
                />
              </CardContent>
            </Card>
          </>
        )}

        {/* ANALYTICS SECTION */}
        {activeSection === "Analytics" && (
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Acquisition Channels</CardTitle>
                <CardDescription>Desktop vs. Mobile conversion volume</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={channelChartConfig} className="h-[280px] w-full aspect-auto">
                  <BarChart data={CHANNEL_DATA}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="channel" tickLine={false} axisLine={false} tickMargin={8} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                    <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Performance Highlights</CardTitle>
                <CardDescription>Conversion &amp; retention benchmarks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: "Checkout Completion", value: "74.8%", delta: "+4.2%", positive: true },
                  { label: "Average Order Value", value: "$1,412.00", delta: "+9.1%", positive: true },
                  { label: "Chargeback Ratio", value: "0.14%", delta: "-0.05%", positive: true },
                  { label: "Refund Turnaround", value: "4.2 hrs", delta: "+0.3 hrs", positive: false },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-muted/20"
                  >
                    <div>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                      <p className="text-lg font-bold">{stat.value}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        stat.positive
                          ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                      }
                    >
                      {stat.positive ? (
                        <ArrowUpRight className="h-3 w-3 mr-1" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3 mr-1" />
                      )}
                      {stat.delta}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* TRANSACTIONS SECTION */}
        {activeSection === "Transactions" && (
          <Card className="rounded-2xl">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-base font-semibold">All Transactions</CardTitle>
                <CardDescription>
                  Showing {filteredTransactions.length} of {transactions.length} records
                </CardDescription>
              </div>
              <div className="w-full sm:w-72">
                <MultiSelect
                  options={STATUS_OPTIONS}
                  value={statusFilter}
                  onChange={setStatusFilter}
                  placeholder="Filter by status..."
                />
              </div>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={filteredTransactions}
                searchKey="customer"
                searchPlaceholder="Filter customer name..."
              />
            </CardContent>
          </Card>
        )}

        {/* TEAM SECTION */}
        {activeSection === "Team" && (
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Workspace Members</CardTitle>
              <CardDescription>Manage roles and access permissions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.email}
                  className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted/20"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-border">
                      {member.initials === "JD" && (
                        <AvatarImage src="https://github.com/shadcn.png" alt={member.name} />
                      )}
                      <AvatarFallback className="text-xs font-semibold">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{member.role}</Badge>
                    <Badge
                      variant="outline"
                      className={
                        member.active
                          ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
                          : "text-muted-foreground"
                      }
                    >
                      {member.active ? "Active" : "Invited"}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* SETTINGS SECTION */}
        {activeSection === "Settings" && (
          <Card className="rounded-2xl max-w-2xl">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Workspace Settings</CardTitle>
              <CardDescription>Configure treasury defaults and webhook notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveSettings} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Workspace Name</label>
                  <Input
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Webhook Endpoint</label>
                  <Input
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                  />
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl border border-border">
                  <div>
                    <p className="text-sm font-medium">Auto-reconcile payouts</p>
                    <p className="text-xs text-muted-foreground">Automatically match settled transfers daily</p>
                  </div>
                  <Switch checked={autoReconcile} onCheckedChange={setAutoReconcile} />
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl border border-border">
                  <div>
                    <p className="text-sm font-medium">Instant security alerts</p>
                    <p className="text-xs text-muted-foreground">Notify owners on high-value transfers</p>
                  </div>
                  <Switch checked={instantAlerts} onCheckedChange={setInstantAlerts} />
                </div>
                <div className="flex items-center gap-3">
                  <Button type="submit">Save Changes</Button>
                  {settingsSaved && (
                    <span className="text-xs font-medium text-green-600 dark:text-green-400">
                      Settings saved successfully.
                    </span>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
