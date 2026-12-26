import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Medinova Retreat | Indore",
  description:
    "Explore bone and joint rehabilitation, obesity treatment, yoga, naturopathy, spa therapies and more at The Medinova Retreat in Indore.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
