import type { Metadata } from "next";
import "@fontsource-variable/sora";
import "./globals.css";

const title = "Raju Goruva | Software Engineer Portfolio";
const description = "Explore the portfolio of Raju Goruva, a Computer Science graduate skilled in Java, React.js, Spring Boot, Python, SQL and full-stack application development.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title, description,
  openGraph: { title, description, type: "website", url: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
