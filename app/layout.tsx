
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Container } from "@mui/material";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gemini E-Commerce",
  description: "A modern e-commerce website built with Next.js and Material-UI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <Container component="main" sx={{ mt: 4, mb: 4 }}>
          {children}
        </Container>
        <Footer />
      </body>
    </html>
  );
}
