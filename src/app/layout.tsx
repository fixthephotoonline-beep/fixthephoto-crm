import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FixThePhoto CRM",
  description: "Client, editing order and free-trial operations workspace for FixThePhoto."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
