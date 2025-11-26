import "./globals.css";
import { Inter } from "next/font/google";
import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Cloud AI Optimizer",
  description: "Automated cloud cost optimization powered by AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        
        <nav className="border-b p-4 shadow-sm flex justify-between items-center"
             style={{ backgroundColor: "var(--card)", color: "var(--foreground)" }}>
          
          <h1 className="text-lg font-semibold text-theme">
            ☁️ Cloud AI Optimizer
          </h1>

          <div className="flex items-center gap-6">
            <Link 
              href="/" 
              className="text-theme hover:text-blue-500 transition"
            >
              Dashboard
            </Link>

            <span className="text-muted cursor-not-allowed">
              Settings (soon)
            </span>

            <ThemeToggle />
          </div>
        </nav>

        <main className="max-w-4xl mx-auto p-6 text-theme">
          {children}
        </main>

      </body>
    </html>
  );
}
