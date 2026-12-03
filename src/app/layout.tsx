import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farid M. — Full-Stack Developer & DevOps/MLOps Engineer",
  description:
    "I build web and mobile products end to end and run them reliably in production: Django, React, Kubernetes, CI/CD, MLOps.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-slate-950 font-sans text-slate-200">{children}</body>
    </html>
  );
}
