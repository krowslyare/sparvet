import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "SparVet – Clínica Veterinaria 24h en La Molina",
  description: "Clínica veterinaria en La Molina con atención 24 horas. Consultas, vacunas, emergencias y medicina preventiva y especializada. Huellas sanas, huellas felices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${outfit.variable} antialiased`} style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
