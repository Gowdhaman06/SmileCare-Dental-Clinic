import type { Metadata, Viewport } from "next";
import { Poppins, Inter, Open_Sans } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FloatingWidgets from "@/components/FloatingWidgets/FloatingWidgets";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-opensans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1E88E5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "SmileCare Dental Clinic | Premium Dental Services",
    template: "%s | SmileCare Dental Clinic",
  },
  description:
    "SmileCare Dental Clinic offers premium dental care in Beverly Hills. Specialties include cosmetic smile makeovers, dental implants, teeth whitening, orthodontics, and 24/7 emergencies.",
  metadataBase: new URL("https://smilecare-clinic.example.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SmileCare Dental Clinic | Premium Dental Care",
    description:
      "Transform your smile with premium care. Experience cosmetic teeth straightening, laser whitening, and expert implants at SmileCare Clinic.",
    url: "https://smilecare-clinic.example.com",
    siteName: "SmileCare Dental Clinic",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=800&q=80",
        width: 800,
        height: 600,
        alt: "SmileCare Dental Clinic Main Facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SmileCare Dental Clinic | Premium Dental Care",
    description:
      "Premium dental treatments: veneers, implants, whitening, and 24/7 emergencies. Book your appointment online today.",
    images: ["https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=800&q=80"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Medical Business JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "SmileCare Dental Clinic",
    "image": "https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=800&q=80",
    "@id": "https://smilecare-clinic.example.com",
    "url": "https://smilecare-clinic.example.com",
    "telephone": "+18005550199",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "100 Dental Care Circle, Suite A",
      "addressLocality": "Beverly Hills",
      "addressRegion": "CA",
      "postalCode": "90210",
      "addressCountry": "US",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 34.07362,
      "longitude": -118.400356,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "14:00",
      },
    ],
    "specialty": "Dentistry",
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${openSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* WCAG 2.1 AA Keyboard Accessibility Skip Link */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Global Navigation Header */}
        <Navbar />

        {/* Main Content Area */}
        <main id="main-content" style={{ flex: '1 0 auto', paddingTop: 'var(--header-height)' }}>
          {children}
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Emergency & Chat Utilities */}
        <FloatingWidgets />
      </body>
    </html>
  );
}
