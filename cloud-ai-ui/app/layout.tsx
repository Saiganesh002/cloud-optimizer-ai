import "./globals.css";
import { Inter } from "next/font/google";
import Sidebar from "../components/Sidebar";
import ThemeToggle from "../components/ThemeToggle";
import ClientLayout from "./ClientLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Cloud AI Optimizer",
  description: "Automated cloud cost optimization powered by AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground`}>

        <ClientLayout>
          <div className="flex h-screen overflow-hidden">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Section */}
            <div className="flex-1 flex flex-col">

              {/* Top Bar */}
              <header className="theme-card border-b p-4 flex justify-between items-center shadow-sm">
                <h1 className="font-semibold text-theme text-lg sm:text-xl tracking-wide">
                  ☁️ Cloud AI Optimizer
                </h1>
                <ThemeToggle />
              </header>

              {/* Page Content */}
              <main className="px-8 py-6 overflow-y-auto max-w-5xl mx-auto w-full">
                {children}
              </main>

            </div>
          </div>
        </ClientLayout>

      </body>
    </html>
  );
}
