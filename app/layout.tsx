import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Friday Sessions | The Learning Room",
  description: "A weekly community learning room for science, astronomy, computing, ideas and useful knowledge.",
  applicationName: "Friday Sessions",
  openGraph: {
    title: "Friday Sessions | The Learning Room",
    description: "One new idea. One Friday at a time.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f1e7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
