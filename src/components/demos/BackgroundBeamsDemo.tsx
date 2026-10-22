import React from "react";
import { BackgroundBeams } from "../ui/background-beams";

export function BackgroundBeamsDemo() {
  return (
    <div className="h-[40rem] w-full rounded-2xl bg-neutral-950 relative flex flex-col items-center justify-center antialiased overflow-hidden">
      <div className="max-w-2xl mx-auto p-4 z-10 text-center">
        <h1 className="relative z-10 text-2xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 font-bold">
          Join the waitlist
        </h1>
        <p className="text-neutral-400 max-w-lg mx-auto my-4 text-sm relative z-10 leading-relaxed">
          Welcome to MailJet, the best transactional email service on the web.
          We provide reliable, scalable, and customizable email solutions for
          your business. Whether you&apos;re sending order confirmations,
          password reset emails, or promotional campaigns, MailJet has got you
          covered.
        </p>
        <input
          type="text"
          placeholder="seuemail@empresa.com.br"
          className="rounded-xl border border-neutral-800 focus:ring-2 focus:ring-teal-500 w-full relative z-10 mt-4 px-4 py-3 bg-neutral-900 text-neutral-200 placeholder:text-neutral-600 focus:outline-none"
        />
      </div>
      <BackgroundBeams />
    </div>
  );
}
