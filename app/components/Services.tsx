"use client";

import {
  Megaphone,
  LayoutTemplate,
  BarChart3,
  MessageSquare,
  PenTool,
  Workflow,
} from "lucide-react";


const services = [
  {
    icon: Megaphone,
    title: "White-Label Meta Ads Management",
    description:
      "Facebook and Instagram advertising campaign setup, audience targeting, creative testing, optimization, and ongoing campaign management under your agency's brand.",
  },
  {
    icon: Workflow,
    title: "GoHighLevel Setup & Automation",
    description:
      "GoHighLevel CRM configuration, pipelines, workflows, lead routing, and account setup to help agencies manage and convert incoming leads.",
  },
  {
    icon: LayoutTemplate,
    title: "Sales Funnels & Landing Pages",
    description:
      "Conversion-focused sales funnels and landing pages designed to turn advertising traffic into qualified leads and booked appointments.",
  },
  {
    icon: MessageSquare,
    title: "Automated Lead Follow-Up",
    description:
      "SMS, email, and CRM automation workflows that help agencies and their clients respond to new leads and maintain consistent follow-up.",
  },
  {
    icon: PenTool,
    title: "Ad Creatives & Copywriting",
    description:
      "Advertising creatives, ad copy, and messaging tailored to different business niches, offers, and target audiences.",
  },
  {
    icon: BarChart3,
    title: "Conversion Tracking & Reporting",
    description:
      "Conversion tracking, campaign attribution, performance dashboards, and reporting to help agencies monitor marketing performance.",
  },
];


export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white px-6 py-24"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white" />

      <div className="absolute left-0 top-32 h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
            What We Handle
          </div>

          <h2 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
  Your White-Label Marketing Fulfillment Partner.
  <br />
  <span className="text-blue-600">
    We Handle Delivery. You Grow Your Agency.
  </span>
</h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
  Outsource Meta Ads management, GoHighLevel services,
  funnels, and marketing automation to one white-label
  fulfillment team. Deliver under your agency's brand
  without building an in-house team.
</p>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="
                  group
                  rounded-[28px]
                  border
                  border-slate-200
                  bg-white
                  p-7
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-xl
                "
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 transition-colors group-hover:bg-blue-100">
                  <Icon
                    size={26}
                    className="text-blue-600"
                  />
                </div>

                <h3 className="mb-3 text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-16 rounded-[32px] border border-slate-200 bg-white/80 p-8 shadow-xl backdrop-blur-xl md:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
                White-Label Fulfillment
              </p>

              <h3 className="text-3xl font-black tracking-tight text-slate-900">
                Keep The Client.
                <br />
                We Handle The Delivery.
              </h3>

              <p className="mt-4 max-w-2xl text-slate-600">
                No hiring. No training. No managing freelancers.
                Just a complete lead generation system delivered
                under your brand.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
