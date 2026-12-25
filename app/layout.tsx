import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JW Reminder Poster Creator",
  description: "Create and download your personalised JW reminder poster.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
