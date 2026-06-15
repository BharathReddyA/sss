import Link from "next/link";
import { IconArrow } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: "calc(var(--nav-h) + 6rem)", textAlign: "center", minHeight: "70vh" }}>
      <div className="container">
        <span className="eyebrow" style={{ justifyContent: "center" }}>404</span>
        <h1 className="display">This page drew the blinds.</h1>
        <p className="lead" style={{ margin: "1.2rem auto 2rem" }}>
          The page you’re looking for can’t be found. Let’s get you back to the light.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to Home <IconArrow width={18} height={18} />
        </Link>
      </div>
    </section>
  );
}
