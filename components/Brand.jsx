/**
 * Brand logo — uses the official SSS Blinds wordmark.
 * variant="light" renders a knocked-out white version for dark surfaces.
 */
import { asset } from "@/lib/asset";

export default function Brand({ height = 52, variant = "color", className = "" }) {
  const width = Math.round((height * 2560) / 1895);
  return (
    <img
      src={asset("/sss-logo.png")}
      alt="SSS Blinds — Smart Shades & Shutters"
      width={width}
      height={height}
      className={`brand-logo ${variant === "light" ? "brand-logo--light" : ""} ${className}`}
      style={{ height, width: "auto" }}
      decoding="async"
    />
  );
}
