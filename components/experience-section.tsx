"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

const experiences = [
  {
    title: "Freelance Software Engineer",
    company: "Upwork",
    companyUrl: "https://github.com/falakdev",
    period: "2024 — Present",
    description:
      "Delivered client-based solutions including backend development and API integrations.Built and deployed custom applications based on client requirements.Improved system performance and ensured reliable, production-ready delivery.",
    technologies: ["Node.js", "Express.js", "Strapi", "MongoDB", "Render"],
  },

  {
    title: "Software Engineer",
    company: "Devflow",
    companyUrl: "https://github.com/falakdev",
    period: "May 2024 — Aug 2025",
    description:
      "Developed and maintained backend systems using Python and REST APIs.Built scalable features and improved application performance.Collaborated on real-world projects, focusing on clean architecture and efficient code.",
    technologies: ["React", "Next.js", "Tailwind", "Strapi", "Hosting"],
  },
]

export function ExperienceSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="experience" className="py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <span className="text-primary font-mono text-sm">04. Experience</span>
          <div className="h-px w-20 bg-primary mx-auto mt-2 mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Where I've <span className="gradient-text">worked</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={cn(
                "relative pl-8 pb-12 last:pb-0 transition-all duration-700",
                isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-2 h-2 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background" />

              <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                  <span className="text-sm text-muted-foreground font-mono">{exp.period}</span>
                </div>

                <Link
                  href={exp.companyUrl}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-primary hover:underline mb-4"
                >
                  {exp.company}
                  <ExternalLink className="h-3 w-3" />
                </Link>

                <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
