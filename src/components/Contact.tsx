"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\nFrom: ${data.get("name")} <${data.get("email")}>`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <form className="contact-form glass-card" onSubmit={send}>
      <div className="form-row">
        <label>
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input name="subject" type="text" placeholder="What would you like to discuss?" required />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" rows={5} placeholder="Tell me about the opportunity or project..." required />
      </label>
      <button className="button button-primary form-submit" type="submit">
        Open email draft <ArrowUpRight size={17} />
      </button>
      <p className="form-status" role="status">
        {submitted
          ? "A draft should open in your email app. Send it there to complete the message."
          : "This secure form opens a pre-filled email draft in your email app."}
      </p>
    </form>
  );
}
