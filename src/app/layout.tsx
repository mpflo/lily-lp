import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const clash = localFont({
  src: "./fonts/clashdisplay-variable.woff2",
  variable: "--font-clash",
  weight: "300 700",
  display: "swap",
});

const poppins = localFont({
  src: [
    {
      path: "./fonts/poppins-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/poppins-semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/poppins-bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lily LP",
  description: "Landing page Lily",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${clash.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
