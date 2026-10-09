import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Reenk Rathod — Full Stack Developer & Blockchain Specialist",
  description:
    "Portfolio of Reenk Rathod, Computer Science Engineer (9.01 CGPA at VIT) and Full Stack Developer specializing in React, Node.js, PostgreSQL, Blockchain, and AI integrations.",
  keywords: [
    "Reenk Rathod",
    "Full Stack Developer",
    "Blockchain Developer",
    "React",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Hyperledger Fabric",
    "Solidity",
    "Portfolio",
  ],
  authors: [{ name: "Reenk Rathod" }],
  openGraph: {
    title: "Reenk Rathod — Full Stack Developer & Blockchain Specialist",
    description:
      "Explore the portfolio, projects, and engineering journey of Reenk Rathod.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
