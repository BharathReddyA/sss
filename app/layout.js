import "./globals.css";
import "./components.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://sssblinds.com"),
  title: {
    default: "SSS Blinds — Custom Window Treatments in Sacramento",
    template: "%s · SSS Blinds",
  },
  description:
    "Discover why Northern California chooses SSS Blinds for premium window coverings, blinds, and shades, and luxury motorized solutions. Free in-home consultation.",
  keywords: [
    "custom window treatments",
    "blinds Sacramento",
    "shades California",
    "motorized blinds",
    "shutters",
    "Northern California",
  ],
  openGraph: {
    title: "SSS Blinds — The Art of Attiring Your Windows",
    description:
      "Custom window treatments in Northern California. Free in-home consultation.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#faf5f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
