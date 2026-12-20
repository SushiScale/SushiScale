"use client";

import { useState } from "react";


const faqs = [
  {
    question: "What is white-label marketing fulfillment?",
    answer:
      "White-label marketing fulfillment allows your agency to outsource services such as Meta Ads management, GoHighLevel setup, sales funnels, and automation to a fulfillment partner. We work behind the scenes while you deliver the services under your own agency brand.",
  },
  {
    question: "How much does white-label Meta Ads management cost?",
    answer:
      "Our services start at $270 per month per client. The exact cost depends on the services required. Advertising spend is separate from our management fee.",
  },
  {
    question: "How much ad spend does a client need?",
    answer:
      "We recommend a minimum of $500 per month in advertising spend to generate meaningful campaign data and work toward consistent lead generation. This budget is paid separately from our management fee.",
  },
  {
    question: "Do you provide GoHighLevel services for agencies?",
    answer:
      "Yes. We provide GoHighLevel setup, CRM configuration, pipelines, workflows, lead routing, and automation services. Our GHL setup pricing currently ranges from $80 to $300.",
  },
  {
    question: "Can you work completely under my agency's brand?",
    answer:
      "Yes. Our white-label fulfillment model is designed for agencies. We work behind the scenes so you can maintain the client relationship and deliver services under your own brand.",
  },
  {
    question: "Do I need an existing website or landing page?",
    answer:
      "No. We can create sales funnels and landing pages for your campaigns if needed. You can discuss your requirements with us during a strategy call.",
  },
  {
    question: "How long does it take to see advertising results?",
    answer:
      "Campaigns can begin generating data within the first few days after launch. Optimization and scaling take time as performance data becomes available. Results vary depending on the offer, audience, competition, and advertising budget.",
  },
  {
    question: "Do you guarantee leads or advertising results?",
    answer:
      "No. We don't guarantee a specific number of leads, revenue, or return on ad spend. We focus on campaign setup, testing, optimization, tracking, and continuous improvement.",
  },
  {
    question: "How can my agency get started?",
    answer:
      "Complete the qualification form on our website and schedule a strategy call. We'll discuss your agency, client requirements, services, and the next steps for working together.",
  },
];


export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-white px-6 py-24"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white" />

      <div className="relative mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
            FAQ
          </div>

          <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Common Questions
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Everything you need to know before getting started.
          </p>
        </div>

        {/* FAQ Card */}
        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white/80 shadow-xl backdrop-blur-xl">
          {faqs.map((faq, index) => {
            const isOpen = open === index;

            return (
              <div
  id={`faq-answer-${index}`}
  role="region"
  aria-labelledby={`faq-question-${index}`}
  className={`grid transition-all duration-300 ${
    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
  }`}
>
                <<button
  type="button"
  aria-expanded={isOpen}
  aria-controls={`faq-answer-${index}`}
  id={`faq-question-${index}`}
  onClick={() => setOpen(isOpen ? null : index)}
  className="flex w-full items-center justify-between px-8 py-7 text-left transition-colors hover:bg-slate-50"
>
                  onClick={() =>
                    setOpen(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between px-8 py-7 text-left transition-colors hover:bg-slate-50"
                >
                  <span className="pr-4 text-lg font-semibold text-slate-900">
                    {faq.question}
                  </span>

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                      }`}
                  >
                    <svg
                      className="h-5 w-5 text-slate-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ${isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-8 pb-7">
                      <p className="leading-8 text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
