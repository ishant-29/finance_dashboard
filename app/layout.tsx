import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { GlassSidebar } from "@/components/ui/GlassSidebar";
import { MainContent } from "@/components/ui/MainContent";
import { Toast } from "@/components/ui/Toast";
import { TransactionForm } from "@/components/transactions/TransactionForm";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { CommandPalette } from "@/components/CommandPalette";
import { SpendingCoachPanel } from "@/components/ui/SpendingCoachPanel";
import { OnboardingFlow } from "@/components/ui/OnboardingFlow";
import { KeyboardShortcutsProvider } from "@/components/KeyboardShortcutsProvider";

export const metadata: Metadata = {
  title: "Finance Dashboard",
  description: "Liquid Glass Finance Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full antialiased dark font-sans overflow-x-hidden">
        <Providers>
          <KeyboardShortcutsProvider>
            <AuroraBackground />
            <CursorGlow />
            <GlassSidebar />
            <MainContent>{children}</MainContent>
            <Toast />
            <TransactionForm />
            <CommandPalette />
            <SpendingCoachPanel />
            <OnboardingFlow />
          </KeyboardShortcutsProvider>
        </Providers>
      </body>
    </html>
  );
}
