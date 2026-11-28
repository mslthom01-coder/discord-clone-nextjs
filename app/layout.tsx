import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { cn } from "@/lib/utils";
import { ModalProvider } from "@/components/providers/modal-provider";
import { SocketProvider } from "@/components/providers/socket-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { Analytics } from "@vercel/analytics/react"

const font = Open_Sans({ subsets: ["latin"] });
const clerkPublishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export const metadata: Metadata = {
  title: "Discord Clone",
  description: "Discord Clone created by @impruthvi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!clerkPublishableKey) {
    return (
      <html lang="fr">
        <body className={cn(font.className, "bg-[#313338] text-white")}>
          <main className="flex min-h-screen items-center justify-center px-6 text-center">
            <div className="max-w-md space-y-3">
              <h1 className="text-2xl font-semibold">Configuration incomplète</h1>
              <p className="text-sm text-zinc-400">
                La connexion utilisateur n’est pas configurée pour cette application.
              </p>
            </div>
          </main>
        </body>
      </html>
    );
  }

  return (
    <ClerkProvider publishableKey={clerkPublishableKey}>
      <html lang="fr">
        <body className={cn(font.className, "bg-white dark:bg-[#313338]")}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            storageKey="discord-theme"
          >
            <SocketProvider>
              <ModalProvider />
              <QueryProvider>{children}</QueryProvider>
            </SocketProvider>
          </ThemeProvider>
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}
