"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  DollarSign,
  HelpCircle,
  LayoutDashboard,
  Lock,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChartConfig,
  ChartContainer,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const UPCOMING_DATA = [
  { month: "Dec", amount: 1420 },
  { month: "Jan", amount: 2150 },
  { month: "Feb", amount: 1780 },
  { month: "Mar", amount: 2640 },
  { month: "Apr", amount: 1290 },
  { month: "May", amount: 2480 },
];

const SAVINGS_DATA = [
  { month: "Dec", amount: 980 },
  { month: "Jan", amount: 1540 },
  { month: "Feb", amount: 1920 },
  { month: "Mar", amount: 2210 },
  { month: "Apr", amount: 2580 },
  { month: "May", amount: 3120 },
];

const contributionConfig = {
  amount: {
    label: "Contribution ($)",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

interface Milestone {
  id: string;
  name: string;
  amount: number;
  date: string;
}

export function DashboardShowcase() {
  // Card 1: Interactive UI Kit Form
  const [contactName, setContactName] = React.useState("");
  const [contactMessage, setContactMessage] = React.useState("");
  const [selectedTag, setSelectedTag] = React.useState<"Design" | "Engineering">("Design");
  const [sentNotice, setSentNotice] = React.useState(false);

  // Card 2: Contribution Chart
  const [chartTab, setChartTab] = React.useState<"upcoming" | "savings">("upcoming");

  // Card 3: Milestone Creator
  const [goalName, setGoalName] = React.useState("");
  const [targetAmount, setTargetAmount] = React.useState("15000");
  const [targetDate, setTargetDate] = React.useState("Dec 2026");
  const [milestones, setMilestones] = React.useState<Milestone[]>([
    { id: "1", name: "Emergency Reserve", amount: 12000, date: "Oct 2026" },
  ]);

  // Card 4: Device Pairing
  const [deviceConnected, setDeviceConnected] = React.useState(false);

  // Card 5: Workspace Nav
  const [activeNav, setActiveNav] = React.useState("Documents");
  const [payoutThreshold, setPayoutThreshold] = React.useState<"$1,000" | "$2,500" | "$5,000">("$2,500");

  // Card 6: Quick Action & Transfer
  const [isAccountActive, setIsAccountActive] = React.useState(true);
  const [isShieldLocked, setIsShieldLocked] = React.useState(false);
  const [balance, setBalance] = React.useState(82459);
  const [dailyUsed, setDailyUsed] = React.useState(3250);
  const dailyLimit = 5000;
  const [transferOpen, setTransferOpen] = React.useState(false);
  const [transferAmount, setTransferAmount] = React.useState("500");

  const handleSendQuickNote = (e: React.FormEvent) => {
    e.preventDefault();
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 2200);
  };

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalName.trim()) return;
    const numericAmount = Math.max(100, Number(targetAmount.replace(/[^0-9.]/g, "")) || 15000);
    setMilestones((prev) => [
      {
        id: String(Date.now()),
        name: goalName.trim(),
        amount: numericAmount,
        date: targetDate.trim() || "Dec 2026",
      },
      ...prev.slice(0, 1),
    ]);
    setGoalName("");
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(transferAmount);
    if (!Number.isFinite(amt) || amt <= 0) return;
    if (amt > balance || dailyUsed + amt > dailyLimit) return;
    setBalance((prev) => prev - amt);
    setDailyUsed((prev) => prev + amt);
    setTransferOpen(false);
  };

  const dailyPct = Math.min(100, Math.round((dailyUsed / dailyLimit) * 100));
  const chartData = chartTab === "upcoming" ? UPCOMING_DATA : SAVINGS_DATA;

  return (
    <TooltipProvider>
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700 delay-200">
        {/* Section Header with Live Dashboard CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-1">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Component Showcase
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Dashboard Widgets &amp; Blocks
            </h2>
            <p className="text-sm text-muted-foreground">
              Every card below is live and interactive—test inputs, charts, switches, and modals directly.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm shrink-0"
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Open Full Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 6-Card Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Interactive Form & Actions */}
          <form
            onSubmit={handleSendQuickNote}
            className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Button type="submit" size="sm" className="h-8 text-xs px-3">
                  {sentNotice ? (
                    <>
                      Sent <Check className="h-3 w-3 ml-1" />
                    </>
                  ) : (
                    <>
                      Send Note <ArrowUpRight className="h-3 w-3 ml-1" />
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant={selectedTag === "Design" ? "secondary" : "outline"}
                  size="sm"
                  className="h-8 text-xs px-3"
                  onClick={() => setSelectedTag("Design")}
                >
                  Design
                </Button>
                <Button
                  type="button"
                  variant={selectedTag === "Engineering" ? "secondary" : "outline"}
                  size="sm"
                  className="h-8 text-xs px-3"
                  onClick={() => setSelectedTag("Engineering")}
                >
                  Engineering
                </Button>
              </div>

              <div className="space-y-2">
                <Input
                  placeholder="Your name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="bg-muted/20"
                />
                <Textarea
                  placeholder="Write a quick workspace update..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="bg-muted/20 resize-none h-20"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex gap-1.5">
                  <Badge>{selectedTag}</Badge>
                  <Badge variant="secondary">
                    {sentNotice ? "Delivered" : "Draft"}
                  </Badge>
                </div>
                <div className="flex gap-1 items-center">
                  <Avatar className="h-6 w-6 border border-border">
                    <AvatarImage src="https://github.com/shadcn.png" alt="CN" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-6 w-6 border border-border -ml-2">
                    <AvatarFallback className="text-[10px]">SA</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-6 w-6 border border-border -ml-2">
                    <AvatarFallback className="text-[10px]">+3</AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
            <div className="border-t border-border pt-4 mt-6 flex justify-between items-center text-xs text-muted-foreground">
              <span>Primitives &amp; Forms</span>
              <Link
                href="/docs/components/button"
                className="font-semibold text-foreground flex items-center gap-1 hover:underline"
              >
                Explore Components <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </form>

          {/* Card 2: Contribution History Chart (Recharts) */}
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-sm text-foreground">Contribution History</h3>
                  <p className="text-xs text-muted-foreground">Last 6 months of activity</p>
                </div>
                <Badge variant="secondary" className="text-[11px] font-semibold">
                  {chartTab === "upcoming" ? "+14.2%" : "+22.8%"}
                </Badge>
              </div>

              <div className="h-32 w-full">
                <ChartContainer config={contributionConfig} className="h-full w-full aspect-auto">
                  <BarChart data={chartData} margin={{ top: 6, right: 4, left: 4, bottom: 0 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={6}
                      fontSize={10}
                    />
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent hideLabel />}
                    />
                    <Bar
                      dataKey="amount"
                      fill="var(--color-amount)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ChartContainer>
              </div>

              <Tabs
                value={chartTab}
                onValueChange={(val) => setChartTab(val as "upcoming" | "savings")}
                className="w-full pt-3 border-t border-border/60"
              >
                <TabsList className="grid w-full grid-cols-2 bg-muted/50">
                  <TabsTrigger value="upcoming" className="text-[10px] uppercase tracking-wider font-semibold">
                    Upcoming
                  </TabsTrigger>
                  <TabsTrigger value="savings" className="text-[10px] uppercase tracking-wider font-semibold">
                    Savings
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="upcoming" className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-foreground">Dec 2026</p>
                    <p className="text-[10px] text-muted-foreground">Scheduled deposit</p>
                  </div>
                  <span className="text-xs font-semibold text-foreground">$2,480.00</span>
                </TabsContent>
                <TabsContent value="savings" className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-foreground">Accelerated</p>
                    <p className="text-[10px] text-muted-foreground">Auto-compounding</p>
                  </div>
                  <span className="text-xs font-semibold text-foreground">$3,120.00</span>
                </TabsContent>
              </Tabs>
            </div>
            <Button asChild className="w-full mt-5">
              <Link href="/dashboard">View Full Report</Link>
            </Button>
          </div>

          {/* Card 3: Interactive Milestone Goal Creator */}
          <form
            onSubmit={handleCreateGoal}
            className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-sm text-foreground">Set a new milestone</h3>
                <p className="text-xs text-muted-foreground">
                  Define your financial target and we&apos;ll help you pace.
                </p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold uppercase text-muted-foreground">
                    Goal Name
                  </label>
                  <Input
                    placeholder="e.g. New Car, Home Downpayment"
                    value={goalName}
                    onChange={(e) => setGoalName(e.target.value)}
                    className="h-9 text-xs bg-muted/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold uppercase text-muted-foreground">
                      Target Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-2.5 top-2 text-xs text-muted-foreground">$</span>
                      <Input
                        placeholder="15000"
                        value={targetAmount}
                        onChange={(e) => setTargetAmount(e.target.value)}
                        className="h-9 pl-6 text-xs bg-muted/20"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold uppercase text-muted-foreground">
                      Target Date
                    </label>
                    <Input
                      placeholder="Dec 2026"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className="h-9 text-xs bg-muted/20"
                    />
                  </div>
                </div>
              </div>

              {milestones.length > 0 && (
                <div className="rounded-xl border border-border/70 bg-muted/25 px-3 py-2 space-y-1">
                  {milestones.map((m) => (
                    <div key={m.id} className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground truncate pr-2">{m.name}</span>
                      <span className="text-muted-foreground shrink-0">
                        ${m.amount.toLocaleString()} · {m.date}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2 mt-5">
              <Button type="submit" className="w-full" disabled={!goalName.trim()}>
                Create Goal
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  setGoalName("");
                  setTargetAmount("15000");
                  setTargetDate("Dec 2026");
                }}
              >
                Reset
              </Button>
            </div>
          </form>

          {/* Card 4: Mobile Device Sync */}
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex flex-col items-center text-center space-y-4 py-2">
              <div className="relative p-3 bg-white border border-border rounded-xl shadow-inner dark:bg-zinc-100">
                <svg className="w-24 h-24 text-zinc-900" viewBox="0 0 100 100" fill="currentColor">
                  <rect x="0" y="0" width="30" height="30" />
                  <rect x="10" y="10" width="10" height="10" fill="white" />
                  <rect x="70" y="0" width="30" height="30" />
                  <rect x="80" y="10" width="10" height="10" fill="white" />
                  <rect x="0" y="70" width="30" height="30" />
                  <rect x="10" y="80" width="10" height="10" fill="white" />
                  <rect x="40" y="40" width="20" height="20" />
                  <rect x="45" y="45" width="10" height="10" fill="white" />
                  <rect x="40" y="0" width="10" height="10" />
                  <rect x="50" y="20" width="10" height="10" />
                  <rect x="70" y="40" width="10" height="10" />
                  <rect x="90" y="50" width="10" height="10" />
                  <rect x="0" y="40" width="10" height="10" />
                  <rect x="20" y="50" width="10" height="10" />
                  <rect x="80" y="80" width="20" height="20" />
                </svg>
                {deviceConnected && (
                  <span className="absolute -top-2 -right-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-white shadow">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-center gap-1.5">
                  <Smartphone className="h-4 w-4 text-primary" />
                  <h4 className="font-bold text-sm">
                    {deviceConnected ? "Mobile device paired" : "Scan to connect your mobile device"}
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed px-4">
                  {deviceConnected
                    ? "Session verified via end-to-end encrypted mobile handshake."
                    : "Open the GravCN companion app and scan this code to link your session."}
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-4 flex items-center justify-between text-xs text-muted-foreground mt-4">
              <Badge
                variant="outline"
                className={
                  deviceConnected
                    ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
                    : ""
                }
              >
                {deviceConnected ? "Connected" : "Awaiting Scan"}
              </Badge>
              <Button
                type="button"
                variant="link"
                onClick={() => setDeviceConnected((prev) => !prev)}
                className="p-0 h-auto font-semibold text-foreground flex items-center gap-1 text-xs"
              >
                {deviceConnected ? "Disconnect Device" : "Simulate Pairing"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Card 5: Workspace Navigation & Thresholds */}
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <Accordion type="single" collapsible defaultValue="planning" className="w-full -mt-2">
              <AccordionItem value="planning" className="border-border">
                <AccordionTrigger className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider py-3 hover:no-underline">
                  Planning
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2 text-xs">
                    {["Documents", "Budget", "Reports"].map((item) => {
                      const isSelected = activeNav === item;
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() => setActiveNav(item)}
                            className={`flex items-center gap-2 w-full text-left transition-colors ${
                              isSelected
                                ? "text-foreground font-semibold"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <div
                              className={`h-1.5 w-1.5 rounded-full ${
                                isSelected ? "bg-primary" : "bg-border"
                              }`}
                            />
                            {item}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="support" className="border-border border-b-0">
                <AccordionTrigger className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider py-3 hover:no-underline">
                  Support
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2 text-xs">
                    <li>
                      <Link
                        href="/docs"
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        Help Center
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/docs/components"
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Component Docs
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Users className="h-3.5 w-3.5" />
                        Workspace Console
                      </Link>
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="border-t border-border pt-4 mt-6 flex justify-between items-center text-xs text-muted-foreground">
              <span>Payout Threshold ({payoutThreshold})</span>
              <button
                type="button"
                onClick={() =>
                  setPayoutThreshold((prev) =>
                    prev === "$1,000" ? "$2,500" : prev === "$2,500" ? "$5,000" : "$1,000"
                  )
                }
                className="text-foreground font-semibold flex items-center gap-1 hover:underline"
              >
                Cycle Limit <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Card 6: Quick Action & Live Transfer */}
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-foreground">Quick Action</h3>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={isAccountActive}
                    onCheckedChange={setIsAccountActive}
                    aria-label="Toggle account active status"
                  />
                  <Badge
                    variant="outline"
                    className={
                      isAccountActive
                        ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
                        : "bg-muted text-muted-foreground border-border"
                    }
                  >
                    {isAccountActive ? "Active" : "Paused"}
                  </Badge>
                </div>
              </div>

              <div className="p-4 bg-muted/30 rounded-xl border border-border flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-foreground text-background rounded-lg">
                    <DollarSign className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Available balance</p>
                    <p className="text-base font-bold text-foreground">
                      ${balance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
                {isShieldLocked && (
                  <Badge variant="secondary" className="text-[10px]">
                    <Lock className="h-3 w-3 mr-1" />
                    Locked
                  </Badge>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Daily Limit</span>
                  <span className="font-bold text-foreground">
                    ${dailyUsed.toLocaleString()} / ${dailyLimit.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-foreground h-full transition-all duration-300"
                    style={{ width: `${dailyPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <Dialog open={transferOpen} onOpenChange={setTransferOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="flex-1"
                    disabled={!isAccountActive || isShieldLocked || dailyUsed >= dailyLimit}
                  >
                    Transfer
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[380px]">
                  <DialogHeader>
                    <DialogTitle>Quick Transfer</DialogTitle>
                    <DialogDescription>
                      Send funds from your available balance. Remaining daily limit: $
                      {(dailyLimit - dailyUsed).toLocaleString()}.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleTransferSubmit} className="space-y-4 pt-2">
                    <div className="flex gap-2">
                      {["250", "500", "1000"].map((preset) => (
                        <Button
                          key={preset}
                          type="button"
                          variant={transferAmount === preset ? "default" : "outline"}
                          size="sm"
                          onClick={() => setTransferAmount(preset)}
                        >
                          ${preset}
                        </Button>
                      ))}
                    </div>
                    <Input
                      type="number"
                      min={1}
                      max={Math.min(balance, dailyLimit - dailyUsed)}
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      placeholder="Amount in USD"
                    />
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setTransferOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Confirm Transfer</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant={isShieldLocked ? "default" : "outline"}
                    size="icon"
                    onClick={() => setIsShieldLocked((prev) => !prev)}
                    aria-label="Toggle card security lock"
                  >
                    {isShieldLocked ? (
                      <ShieldCheck className="h-4 w-4" />
                    ) : (
                      <Shield className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {isShieldLocked ? "Unlock transfers" : "Lock transfers"}
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
