"use client";

import { useState } from "react";
import { products } from "@/lib/site";
import { IconCheck, IconArrow } from "./icons";

export default function ConsultationForm() {
  const [status, setStatus] = useState("idle"); // idle | loading | done
  const [errors, setErrors] = useState({});

  const validate = (data) => {
    const e = {};
    if (!data.name.trim()) e.name = "Please enter your name.";
    if (!/^[\d\s()+-]{7,}$/.test(data.phone)) e.phone = "Enter a valid phone number.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) e.email = "Enter a valid email.";
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = form.querySelector(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("loading");
    // No backend in this demo — simulate a successful submission.
    setTimeout(() => setStatus("done"), 900);
  };

  if (status === "done") {
    return (
      <div className="form">
        <div className="form-success" role="status" aria-live="polite">
          <div className="check">
            <IconCheck width={34} height={34} />
          </div>
          <h3 className="section-title" style={{ fontSize: "1.8rem" }}>
            Request received
          </h3>
          <p className="lead" style={{ margin: "0.8rem auto 0" }}>
            Thank you. A SSS Blinds specialist will reach out shortly to confirm
            your free in-home consultation.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">
            Full Name <span className="req">*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" placeholder="Jane Doe" />
          {errors.name && <FieldError msg={errors.name} />}
        </div>
        <div className="field">
          <label htmlFor="phone">
            Phone <span className="req">*</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(916) 000-0000" />
          {errors.phone && <FieldError msg={errors.phone} />}
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">
          Email <span className="req">*</span>
        </label>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="jane@email.com" />
        {errors.email && <FieldError msg={errors.email} />}
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="product">Interested In</label>
          <select id="product" name="product" defaultValue="">
            <option value="" disabled>
              Choose a collection
            </option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input id="city" name="city" type="text" autoComplete="address-level2" placeholder="Sacramento" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Tell us about your project</label>
        <textarea
          id="message"
          name="message"
          placeholder="How many windows, rooms, and any style preferences…"
        />
      </div>

      <button className="btn btn-primary" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Request My Free Consultation"}
        {status !== "loading" && <IconArrow width={18} height={18} />}
      </button>
      <p className="form-note">
        No cost, no obligation. We typically respond within one business day.
      </p>
    </form>
  );
}

function FieldError({ msg }) {
  return (
    <span role="alert" style={{ color: "#dc2626", fontSize: "0.85rem", letterSpacing: "0.02em" }}>
      {msg}
    </span>
  );
}
