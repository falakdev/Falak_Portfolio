"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"
import { GraduationCap, Award, BookOpen } from "lucide-react"

const education = [
  {
    degree: "BS Software Engineering",
    institution: "Superior University",
    period: "2023 - 2027",
    description: "Innovative Software Engineer crafting modern, data-driven web and AI-powered applications.",
    gpa: "3.45",
  },
  {
    degree: "Computer Programming (Diploma)",
    institution: "Superior",
    period: "2025",
    description: "Core programming foundations with hands-on projects in JavaScript and Java.",
    
  },
]

const certifications = [
  {
    name: "Object Oriented Programming Specialization",
    issuer: "Superior",
    year: "Apr 2023",
  },
  {
    name: "IBM Full Stack JavaScript Developer",
    issuer: "Coursera",
    year: "2025",
  },
  {
    name: "Python 3",
    issuer: "Codecademy",
    year: "July 2025",
  },
]

export function EducationSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="education" className="py-24 bg-card/50">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <span className="text-primary font-mono text-sm">05. Education & Certifications</span>
          <div className="h-px w-20 bg-primary mx-auto mt-2 mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Academic <span className="gradient-text">background</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div
            className={cn(
              "transition-all duration-700",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-primary/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <span className="text-sm text-primary font-mono whitespace-nowrap">{edu.period}</span>
                  </div>
                  <p className="text-primary mb-2">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mb-2">{edu.description}</p>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">GPA: {edu.gpa}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div
            className={cn(
              "transition-all duration-700 delay-200",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/50 transition-all duration-300"
                >
                  <div>
                    <h4 className="font-medium text-foreground">{cert.name}</h4>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  </div>
                  <span className="text-sm text-primary font-mono">{cert.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
