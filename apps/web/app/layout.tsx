
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediCore | Hospital Management",
  description: "Hospital, Appointment and Patient Care Management Platform",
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
