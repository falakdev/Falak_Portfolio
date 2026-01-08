"use client"

import { useInView } from "@/hooks/use-in-view"
import { Code2, Brain, Server, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const highlights = [
  {
    icon: Code2,
    title: "Product-ready Frontends",
    description: "Next.js, React, Tailwind, and shadcn/UI for fast, responsive experiences.",
  },
  {
    icon: Brain,
    title: "AI-Powered UX",
    description: "OpenAI/Together APIs, LLM prompts, and ML-driven features that feel native.",
  },
  {
    icon: Server,
    title: "API & CMS Integrations",
    description: "Node.js, Express, Strapi, MongoDB, and secure auth for content-rich apps.",
  },
  {
    icon: Zap,
    title: "Shipping & Reliability",
    description: "Cloud platform / Render deploys, observability, and iterative delivery with Git/GitHub.",
  },
]

export function AboutSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section id="about" className="py-24 bg-card/50">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={cn(
              "space-y-6 transition-all duration-700",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <div className="inline-block">
              <span className="text-primary font-mono text-sm">01. About Me</span>
              <div className="h-px w-20 bg-primary mt-2" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Building <span className="gradient-text">impactful, AI-forward</span> web products
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm an AI-focused web developer who enjoys pairing delightful UI with reliable backends. Recent work
                spans responsive React/Next.js interfaces, Strapi-powered content workflows, and secure auth for
                e‑commerce flows.
              </p>
              <p>
                On the backend, I deliver Node.js/Express APIs with MongoDB and Prisma, automate deployments on cloud platforms
                and Render, and keep performance sharp with profiling and accessibility checks. I also experiment with
                LLM integrations, prompt design, and lightweight ML to elevate UX.
              </p>
              <p>
                Outside of shipping features, I keep leveling up—network labs in Cisco Packet Tracer, Java projects, and
                certifications in OOP, Full-Stack JavaScript, and Python fundamentals.
              </p>
            </div>
          </div>

          <div
            className={cn(
              "grid grid-cols-2 gap-4 transition-all duration-700 delay-200",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <item.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
