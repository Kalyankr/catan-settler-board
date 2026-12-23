import type { Metadata } from "next";
import "./globals.css";
const title = "Catan Board Generator for 3–6 Players | Settler";
const description = "Generate a random Catan board for the standard game or 5–6 player extension. Hide number tokens during setup and reveal them when your terrain is in place.";

export const metadata: Metadata = {
  title,
  description,
  ...(process.env.SITE_URL && {
    alternates: { canonical: new URL("/", process.env.SITE_URL).href },
  }),
  openGraph: { type: "website", siteName: "Settler", title, description },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
