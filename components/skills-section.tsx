"use client"

import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS & shadcn/ui", level: 95 },
      { name: "Animations (Framer Motion)", level: 85 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js / Express.js", level: 90 },
      { name: "Strapi & REST APIs", level: 88 },
      { name: "Next.js API Routes & Auth", level: 85 },
      { name: "MongoDB / PostgreSQL", level: 82 },
    ],
  },
  {
    title: "AI/ML",
    skills: [
      { name: "OpenAI / Together API", level: 82 },
      { name: "LLMs & Prompt Design", level: 84 },
      { name: "Python (NumPy, Pandas)", level: 80 },
      { name: "Data Visualization", level: 78 },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Git / GitHub", level: 95 },
      { name: "Cloud hosting / Render", level: 90 },
      { name: "Testing (Jest, RTL)", level: 82 },
      { name: "CI/CD & Monitoring", level: 80 },
    ],
  },
]

const technologies = [
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "shadcn/ui",
  "Material UI",
  "Redux",
  "Framer Motion",
  "Node.js",
  "Express.js",
  "Strapi",
  "NextAuth.js",
  "REST APIs",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Firebase",
  "Supabase",
  "OpenAI API",
  "Hugging Face",
  "Python",
  "NumPy",
  "Pandas",
  "Jest",
  "React Testing Library",
  "GitHub Actions",
  "Hosting",
  "Render",
]

export function SkillsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section id="skills" className="py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <span className="text-primary font-mono text-sm">02. Skills & Expertise</span>
          <div className="h-px w-20 bg-primary mx-auto mt-2 mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Technologies I <span className="gradient-text">work with</span>
          </h2>
        </div>

        {/* Skill Bars */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={cn(
                "p-6 rounded-xl bg-card border border-border transition-all duration-700",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
              )}
              style={{ transitionDelay: `${catIndex * 150}ms` }}
            >
              <h3 className="text-xl font-semibold text-foreground mb-6">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{skill.name}</span>
                      <span className="text-sm text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-1000 ease-out",
                          isInView ? `w-[${skill.level}%]` : "w-0",
                        )}
                        style={{ width: isInView ? `${skill.level}%` : "0%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Technology Tags */}
        <div
          className={cn(
            "transition-all duration-700 delay-500",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <h3 className="text-xl font-semibold text-foreground text-center mb-6">Tech Stack</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-secondary border border-border text-sm text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300 cursor-default"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
