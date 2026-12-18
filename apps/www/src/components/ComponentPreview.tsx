"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Import Extensions
import { MultiSelect } from "@/components/extensions/multi-select";
import { DataTable } from "@/components/extensions/data-table";
import { AppShell } from "@/components/extensions/app-shell";

// Import Primitives for previews
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, CartesianGrid } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  Bold,
  Check,
  Copy,
  FileText,
  Info,
  Italic,
  LayoutDashboard,
  Mail,
  Send,
  Settings,
  Share2,
  Sparkles,
  Terminal,
  User,
} from "lucide-react";

interface ComponentPreviewProps {
  name: string;
  className?: string;
}

export function ComponentPreview({ name, className }: ComponentPreviewProps) {
  // MultiSelect State
  const [selectedFrameworks, setSelectedFrameworks] = React.useState<string[]>(["react", "nextjs"]);
  const frameworkOptions = [
    { label: "React", value: "react" },
    { label: "Next.js", value: "nextjs" },
    { label: "Vue", value: "vue" },
    { label: "Angular", value: "angular" },
    { label: "Svelte", value: "svelte" },
  ];

  // AppShell Preview State
  const [shellTab, setShellTab] = React.useState("Dashboard");

  // Interactive Primitive States
  const [textareaValue, setTextareaValue] = React.useState("");
  const [textareaSent, setTextareaSent] = React.useState(false);
  const [emailInput, setEmailInput] = React.useState("alex@gravcn.ui");
  const [termsChecked, setTermsChecked] = React.useState(true);
  const [updatesChecked, setUpdatesChecked] = React.useState(false);
  const [airplaneMode, setAirplaneMode] = React.useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [projectName, setProjectName] = React.useState("gravcn-dashboard");
  const [deployed, setDeployed] = React.useState(false);

  // DataTable Config
  interface Payment {
    id: string;
    amount: number;
    status: "pending" | "processing" | "success" | "failed";
    email: string;
  }
  const paymentColumns = [
    { accessorKey: "id", header: "ID" },
    { accessorKey: "email", header: "Email" },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: { row: { getValue: (key: string) => unknown } }) => {
        const status = String(row.getValue("status"));
        return (
          <Badge variant={status === "failed" ? "destructive" : status === "success" ? "default" : "secondary"}>
            {status}
          </Badge>
        );
      },
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }: { row: { getValue: (key: string) => unknown } }) => {
        const amount = parseFloat(String(row.getValue("amount")));
        return <div className="font-medium tabular-nums">${amount.toFixed(2)}</div>;
      },
    },
  ];
  const paymentData: Payment[] = [
    { id: "PAY-1001", amount: 100, status: "success", email: "alice@example.com" },
    { id: "PAY-1002", amount: 250, status: "pending", email: "bob@example.com" },
    { id: "PAY-1003", amount: 80, status: "processing", email: "charlie@example.com" },
    { id: "PAY-1004", amount: 450, status: "success", email: "david@example.com" },
    { id: "PAY-1005", amount: 120, status: "failed", email: "eve@example.com" },
  ];

  const renderPreview = () => {
    switch (name) {
      case "multi-select":
        return (
          <div className="w-full max-w-md mx-auto space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
              Frameworks
            </label>
            <MultiSelect
              options={frameworkOptions}
              value={selectedFrameworks}
              onChange={setSelectedFrameworks}
              placeholder="Select frameworks..."
            />
            <div className="text-xs text-muted-foreground">
              Selected ({selectedFrameworks.length}): {selectedFrameworks.join(", ") || "None"}
            </div>
          </div>
        );

      case "data-table":
        return (
          <div className="w-full max-w-3xl mx-auto">
            <DataTable columns={paymentColumns} data={paymentData} searchKey="email" searchPlaceholder="Filter emails..." />
          </div>
        );

      case "app-shell":
        return (
          <div className="w-full max-w-4xl mx-auto border border-border rounded-xl overflow-hidden shadow-lg h-[420px] bg-background">
            <AppShell
              className="h-full min-h-0"
              brand={{
                name: "SaaSPro",
                logo: <LayoutDashboard className="h-5 w-5 text-primary" />,
              }}
              navItems={[
                { title: "Dashboard", href: "#dashboard", icon: LayoutDashboard, active: shellTab === "Dashboard" },
                { title: "Documents", href: "#documents", icon: FileText, active: shellTab === "Documents" },
                { title: "Settings", href: "#settings", icon: Settings, active: shellTab === "Settings" },
              ]}
              onNavItemClick={(item) => setShellTab(item.title)}
              user={{
                name: "John Doe",
                email: "john@example.com",
                avatarUrl: "https://github.com/shadcn.png",
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">{shellTab}</h2>
                    <p className="text-xs text-muted-foreground">
                      Interactive AppShell layout preview.
                    </p>
                  </div>
                  <Badge variant="secondary">Live</Badge>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1.5">
                      <CardTitle className="text-xs font-medium text-muted-foreground">Total Revenue</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-bold">$45,231.89</div>
                      <p className="text-[11px] text-green-500 mt-0.5">+20.1% from last month</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1.5">
                      <CardTitle className="text-xs font-medium text-muted-foreground">Subscriptions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-bold">+2,350</div>
                      <p className="text-[11px] text-muted-foreground mt-0.5">+180 active this week</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </AppShell>
          </div>
        );

      case "button":
        return (
          <div className="flex flex-wrap gap-3 items-center justify-center max-w-lg mx-auto">
            <Button variant="default">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button size="sm" className="gap-1.5">
              <Send className="h-3.5 w-3.5" />
              With Icon
            </Button>
          </div>
        );

      case "badge":
        return (
          <div className="flex flex-wrap gap-3 items-center justify-center">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
              Active
            </Badge>
          </div>
        );

      case "avatar":
        return (
          <div className="flex items-center justify-center gap-6">
            <div className="relative">
              <Avatar className="h-12 w-12 border border-border">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-background" />
            </div>
            <div className="flex -space-x-2.5">
              <Avatar className="h-10 w-10 border-2 border-background">
                <AvatarImage src="https://github.com/shadcn.png" alt="User 1" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar className="h-10 w-10 border-2 border-background">
                <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">JD</AvatarFallback>
              </Avatar>
              <Avatar className="h-10 w-10 border-2 border-background">
                <AvatarFallback className="bg-secondary text-secondary-foreground text-xs font-semibold">MK</AvatarFallback>
              </Avatar>
            </div>
          </div>
        );

      case "accordion":
        return (
          <div className="w-full max-w-md mx-auto rounded-xl border border-border bg-card px-5 py-1 shadow-sm">
            <Accordion type="single" collapsible defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger>Is it customizable?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes! All components are directly imported as source files into your project.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-b-0">
                <AccordionTrigger>Is it accessible?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Absolutely. Everything is built on accessible Radix UI primitives.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        );

      case "alert":
        return (
          <div className="w-full max-w-md mx-auto space-y-3">
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                You can add components to your project using the CLI.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Session expired</AlertTitle>
              <AlertDescription>
                Please sign in again to continue managing your registry.
              </AlertDescription>
            </Alert>
          </div>
        );

      case "alert-dialog":
        return (
          <div className="flex justify-center">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Delete Account</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        );

      case "card":
        return (
          <Card className="w-full max-w-sm mx-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Create Project</CardTitle>
                <Badge variant="secondary">Next.js</Badge>
              </div>
              <CardDescription>Deploy your web app in a single step.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Project Name</label>
                <Input
                  value={projectName}
                  onChange={(e) => {
                    setProjectName(e.target.value);
                    setDeployed(false);
                  }}
                />
              </div>
              {deployed && (
                <p className="text-xs font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
                  <Check className="h-3.5 w-3.5" />
                  Deployment queued for {projectName || "project"}.
                </p>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={() => setDeployed(false)}>
                Reset
              </Button>
              <Button onClick={() => setDeployed(true)}>Deploy</Button>
            </CardFooter>
          </Card>
        );

      case "dialog":
        return (
          <div className="flex justify-center">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Edit Profile</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Edit profile</DialogTitle>
                  <DialogDescription>
                    Make changes to your profile here. Click save when you&apos;re done.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-3 py-2">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Display Name</label>
                    <Input defaultValue="John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Username</label>
                    <Input defaultValue="@johndoe" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button">Save changes</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        );

      case "popover":
        return (
          <div className="flex justify-center">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Dimensions</Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-3">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-sm leading-none">Dimensions</h4>
                    <p className="text-xs text-muted-foreground">
                      Set the dimensions for the preview layer.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input defaultValue="100%" className="h-8 text-xs" />
                    <Input defaultValue="320px" className="h-8 text-xs" />
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        );

      case "table":
        return (
          <div className="w-full max-w-lg mx-auto border border-border bg-card rounded-xl overflow-hidden shadow-sm">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow>
                  <TableHead className="w-[100px]">Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono text-xs font-medium">INV-01</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                      Paid
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">Credit Card</TableCell>
                  <TableCell className="text-right font-medium tabular-nums">$250.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs font-medium">INV-02</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Pending</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">ACH Transfer</TableCell>
                  <TableCell className="text-right font-medium tabular-nums">$120.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-xs font-medium">INV-03</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                      Paid
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">Wire</TableCell>
                  <TableCell className="text-right font-medium tabular-nums">$640.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        );

      case "tabs":
        return (
          <Tabs defaultValue="account" className="w-full max-w-md mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>
            <TabsContent value="account" className="border border-border p-4 rounded-xl mt-2 bg-card space-y-3">
              <div>
                <h4 className="text-sm font-semibold">Account Details</h4>
                <p className="text-xs text-muted-foreground">Update your display name and email.</p>
              </div>
              <Input defaultValue="John Doe" className="h-9" />
            </TabsContent>
            <TabsContent value="security" className="border border-border p-4 rounded-xl mt-2 bg-card space-y-3">
              <div>
                <h4 className="text-sm font-semibold">Password &amp; 2FA</h4>
                <p className="text-xs text-muted-foreground">Configure multi-factor auth and active sessions.</p>
              </div>
              <Input type="password" defaultValue="••••••••••••" className="h-9" />
            </TabsContent>
          </Tabs>
        );

      case "dropdown-menu":
        return (
          <div className="flex justify-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Open Menu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 rounded-xl p-1 shadow-md">
                <DropdownMenuLabel className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                  My Account
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer rounded-lg">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                  <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer rounded-lg">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                  <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );

      case "input":
        return (
          <Card className="w-full max-w-sm mx-auto">
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="preview-email" className="text-xs font-medium text-foreground">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="preview-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@company.com"
                    className="pl-9"
                  />
                </div>
                <p className="text-[11px] text-muted-foreground">
                  We&apos;ll send component release notes to this address.
                </p>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="preview-disabled" className="text-xs font-medium text-muted-foreground">
                  Workspace ID (Read-only)
                </label>
                <Input id="preview-disabled" disabled value="ws_gravcn_0192" />
              </div>
            </CardContent>
          </Card>
        );

      case "textarea":
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardContent className="pt-6 space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="preview-textarea" className="text-sm font-medium text-foreground">
                  Release Notes &amp; Feedback
                </label>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {textareaValue.length}/280
                </span>
              </div>
              <Textarea
                id="preview-textarea"
                maxLength={280}
                value={textareaValue}
                onChange={(e) => {
                  setTextareaValue(e.target.value);
                  setTextareaSent(false);
                }}
                placeholder="Write a message or describe an issue..."
                className="min-h-[100px] resize-y"
              />
              <div className="flex items-center justify-between pt-1">
                <p className="text-xs text-muted-foreground">
                  {textareaSent ? "Feedback recorded!" : "Supports multiline markdown text."}
                </p>
                <Button
                  size="sm"
                  onClick={() => setTextareaSent(true)}
                  disabled={!textareaValue.trim()}
                >
                  {textareaSent ? "Sent" : "Submit"}
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case "checkbox":
        return (
          <Card className="w-full max-w-sm mx-auto">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="terms"
                  checked={termsChecked}
                  onCheckedChange={(v) => setTermsChecked(v === true)}
                  className="mt-0.5"
                />
                <div className="grid gap-1 leading-none">
                  <label htmlFor="terms" className="text-sm font-medium cursor-pointer">
                    Accept terms and conditions
                  </label>
                  <p className="text-xs text-muted-foreground">
                    You agree to our Terms of Service and Privacy Policy.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="updates"
                  checked={updatesChecked}
                  onCheckedChange={(v) => setUpdatesChecked(v === true)}
                  className="mt-0.5"
                />
                <div className="grid gap-1 leading-none">
                  <label htmlFor="updates" className="text-sm font-medium cursor-pointer">
                    Subscribe to UI changelog
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Receive monthly updates on new registry blocks.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case "switch":
        return (
          <Card className="w-full max-w-sm mx-auto">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <label htmlFor="airplane-mode" className="text-sm font-medium cursor-pointer block">
                    Airplane Mode
                  </label>
                  <p className="text-xs text-muted-foreground">Disable all wireless connections</p>
                </div>
                <Switch
                  id="airplane-mode"
                  checked={airplaneMode}
                  onCheckedChange={setAirplaneMode}
                />
              </div>
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-border">
                <div>
                  <label htmlFor="notifications-mode" className="text-sm font-medium cursor-pointer block">
                    Push Notifications
                  </label>
                  <p className="text-xs text-muted-foreground">Instant alerts on workspace events</p>
                </div>
                <Switch
                  id="notifications-mode"
                  checked={notificationsEnabled}
                  onCheckedChange={setNotificationsEnabled}
                />
              </div>
            </CardContent>
          </Card>
        );

      case "sheet":
        return (
          <div className="flex justify-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Open Sheet</Button>
              </SheetTrigger>
              <SheetContent className="bg-background border-l border-border p-6 shadow-xl">
                <SheetHeader className="space-y-1">
                  <SheetTitle className="text-lg font-bold">Edit profile</SheetTitle>
                  <SheetDescription className="text-sm text-muted-foreground">
                    Make changes to your profile here. Click save when you&apos;re done.
                  </SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 py-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Name</label>
                    <Input defaultValue="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Email</label>
                    <Input defaultValue="john@gravcn.ui" />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        );

      case "tooltip":
        return (
          <TooltipProvider delayDuration={150}>
            <div className="flex flex-col items-center gap-4">
              <div className="inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" aria-label="Bold">
                      <Bold className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="flex items-center gap-2">
                    <span>Bold</span>
                    <kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      ⌘B
                    </kbd>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" aria-label="Italic">
                      <Italic className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="flex items-center gap-2">
                    <span>Italic</span>
                    <kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      ⌘I
                    </kbd>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" aria-label="Copy link">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Copy link to clipboard</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" aria-label="Share">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">Share with workspace</TooltipContent>
                </Tooltip>

                <div className="mx-1 h-5 w-px bg-border" />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" className="h-8 gap-1.5 rounded-lg text-xs">
                      <Info className="h-3.5 w-3.5 text-primary" />
                      Hover me
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="flex items-center gap-1.5 font-medium">
                      <Sparkles className="h-3.5 w-3.5 text-primary" />
                      Add component to library
                    </p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <p className="text-xs text-muted-foreground">
                Hover or focus any toolbar button to inspect tooltip placement and shortcuts.
              </p>
            </div>
          </TooltipProvider>
        );

      case "skeleton":
        return (
          <Card className="w-full max-w-sm mx-auto">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3.5 w-1/2" />
                </div>
              </div>
              <Skeleton className="h-24 w-full rounded-xl" />
            </CardContent>
          </Card>
        );

      case "chart": {
        const chartData = [
          { month: "January", desktop: 186, mobile: 80 },
          { month: "February", desktop: 305, mobile: 200 },
          { month: "March", desktop: 237, mobile: 120 },
          { month: "April", desktop: 143, mobile: 190 },
          { month: "May", desktop: 209, mobile: 130 },
          { month: "June", desktop: 214, mobile: 140 },
        ];
        const chartConfig = {
          desktop: {
            label: "Desktop",
            color: "var(--chart-1)",
          },
          mobile: {
            label: "Mobile",
            color: "var(--chart-2)",
          },
        };
        return (
          <div className="w-full max-w-lg mx-auto">
            <ChartContainer config={chartConfig} className="min-h-[220px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
              </BarChart>
            </ChartContainer>
          </div>
        );
      }

      default:
        return <div className="text-muted-foreground text-sm">Preview not found for {name}</div>;
    }
  };

  const isTallPreview = name === "app-shell" || name === "data-table";

  return (
    <div
      className={cn(
        "not-prose group relative my-4 flex w-full items-center justify-center rounded-xl border border-border bg-card/40 p-6 md:p-10 transition-colors overflow-hidden",
        isTallPreview ? "min-h-[420px]" : "min-h-[260px]",
        className
      )}
      style={{
        backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -20%, rgba(120,119,198,0.10), transparent)`,
      }}
    >
      {/* Subtle Dot Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="relative z-10 flex w-full items-center justify-center">
        {renderPreview()}
      </div>
    </div>
  );
}
