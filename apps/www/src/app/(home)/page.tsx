import Link from 'next/link';
import { ArrowRight, LayoutDashboard, Terminal } from 'lucide-react';
import {
  CodeBlock,
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
  Pre,
} from 'fumadocs-ui/components/codeblock';
import { Logo } from '@/components/Logo';
import { DashboardShowcase } from '@/components/DashboardShowcase';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-16 px-4 md:px-8">
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto text-center space-y-8 mb-20 animate-in fade-in slide-in-from-top-4 duration-500">
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-muted/50 text-xs font-medium text-muted-foreground hover:bg-muted transition-colors mx-auto"
        >
          <span>Introducing v1.0.0</span>
          <ArrowRight className="h-3 w-3" />
        </Link>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground font-sans mx-auto leading-tight">
          Build stunning interfaces with
          <br />
          <span className="inline-flex items-center gap-3 mt-4">
            <Logo className="h-12 w-12 md:h-16 md:w-16 text-primary drop-shadow-md" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-indigo-500">
              gravcn/ui
            </span>
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          A premium collection of customizable and extensible components built on top of shadcn/ui. Copy, paste, and make it your own.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Link
            href="/docs"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-md group"
          >
            <span>Get Started</span>
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-border bg-card hover:bg-muted/50 font-semibold transition-all"
          >
            <LayoutDashboard className="h-4 w-4 text-primary" />
            <span>Live Dashboard</span>
          </Link>
          <a
            href="https://github.com/sulemanahm3dse/gravcn-ui"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl border border-border bg-card hover:bg-muted/50 font-semibold transition-all"
          >
            GitHub
          </a>
        </div>

        {/* Installation Preview */}
        <div className="mt-12 max-w-2xl mx-auto text-left">
          <div className="flex items-center gap-2 mb-3 text-sm font-medium text-muted-foreground ml-2">
            <Terminal className="h-4 w-4" />
            <span>Install via CLI</span>
          </div>
          <CodeBlockTabs defaultValue="yarn" groupId="package-manager">
            <CodeBlockTabsList>
              <CodeBlockTabsTrigger value="yarn">yarn</CodeBlockTabsTrigger>
              <CodeBlockTabsTrigger value="npm">npm</CodeBlockTabsTrigger>
              <CodeBlockTabsTrigger value="pnpm">pnpm</CodeBlockTabsTrigger>
              <CodeBlockTabsTrigger value="bun">bun</CodeBlockTabsTrigger>
            </CodeBlockTabsList>
            <CodeBlockTab value="yarn">
              <CodeBlock>
                <Pre className="px-4 py-3">yarn dlx @gravcn/ui init</Pre>
              </CodeBlock>
            </CodeBlockTab>
            <CodeBlockTab value="npm">
              <CodeBlock>
                <Pre className="px-4 py-3">npx @gravcn/ui init</Pre>
              </CodeBlock>
            </CodeBlockTab>
            <CodeBlockTab value="pnpm">
              <CodeBlock>
                <Pre className="px-4 py-3">pnpm dlx @gravcn/ui init</Pre>
              </CodeBlock>
            </CodeBlockTab>
            <CodeBlockTab value="bun">
              <CodeBlock>
                <Pre className="px-4 py-3">bunx @gravcn/ui init</Pre>
              </CodeBlock>
            </CodeBlockTab>
          </CodeBlockTabs>
        </div>
      </div>

      {/* Interactive Dashboard Widgets Showcase */}
      <DashboardShowcase />
    </div>
  );
}
