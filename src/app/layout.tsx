import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farid M. · Full-stack developer and DevOps engineer",
  description: "I build web apps with Django and React, and run them in production with Docker, Kubernetes and CI/CD.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
