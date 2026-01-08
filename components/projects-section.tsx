"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { ExternalLink, Github, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "Artistic Case — Mobile Cover Store",
    description:
      "Custom mobile cover storefront built with Next.js, Tailwind, and Strapi CMS. Includes responsive product browsing, secure checkout, and CMS-driven catalog updates.",
    image: "/modern-ecommerce-dashboard-dark-theme.jpg",
    tags: ["Next.js", "Tailwind CSS", "Strapi", "Hosting"],
    category: "E-commerce",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 2,
    title: "Grocery Store (Next.js + Strapi)",
    description:
      "Full-featured grocery experience with auth, cart, and product detail pages powered by Strapi APIs. Tuned for quick navigation and clean UI.",
    image: "/project-management-kanban-board-dark-theme.jpg",
    tags: ["Next.js", "Strapi", "Authentication", "Tailwind"],
    category: "E-commerce",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 3,
    title: "Film Production System",
    description:
      "Workflow to manage film production, distribution, and screening pipelines. Built with Node.js services and Java components for scheduling and ticketing.",
    image: "/analytics-dashboard-with-charts-dark-theme.jpg",
    tags: ["Node.js", "Java", "Express", "PostgreSQL"],
    category: "Backend",
    liveUrl: "",
    githubUrl: "",
    featured: false,
  },
  {
    id: 4,
    title: "Multi-App Web Platform (Live)",
    description:
      "A multi-app platform combining dashboards and utilities into one cohesive web experience, deployed and running live.",
    image: "/ai-code-assistant-dark-interface-with-code-editor.jpg",
    tags: ["Next.js", "Node.js", "Reusable UI", "Deployments"],
    category: "Full Stack",
    liveUrl: "",
    githubUrl: "",
    featured: false,
  },
]

const categories = ["All", "Full Stack", "E-commerce", "Backend"]

export function ProjectsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = projects.filter((project) => activeCategory === "All" || project.category === activeCategory)

  return (
    <section id="projects" className="py-24 bg-card/50">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "text-center mb-12 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <span className="text-primary font-mono text-sm">03. Featured Work</span>
          <div className="h-px w-20 bg-primary mx-auto mt-2 mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Projects I've <span className="gradient-text">built</span>
          </h2>
        </div>

        {/* Category Filter */}
        <div
          className={cn(
            "flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 delay-200",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground border border-border hover:border-primary/50",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={cn(
                "group relative rounded-xl bg-secondary/50 border border-border overflow-hidden hover:border-primary/50 transition-all duration-500",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                project.featured && "md:col-span-2 lg:col-span-1",
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent opacity-60" />
                {project.featured && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-primary text-primary-foreground">Featured</Badge>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <Link
                      href={project.githubUrl || "#"}
                      target="_blank"
                      aria-disabled={!project.githubUrl}
                      className={cn(
                        "p-2 text-muted-foreground transition-colors",
                        project.githubUrl
                          ? "hover:text-primary"
                          : "opacity-60 cursor-not-allowed pointer-events-none",
                      )}
                    >
                      <Github className="h-4 w-4" />
                    </Link>
                    <Link
                      href={project.liveUrl || "#"}
                      target="_blank"
                      aria-disabled={!project.liveUrl}
                      className={cn(
                        "p-2 text-muted-foreground transition-colors",
                        project.liveUrl
                          ? "hover:text-primary"
                          : "opacity-60 cursor-not-allowed pointer-events-none",
                      )}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs rounded bg-background text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={cn(
            "text-center mt-12 transition-all duration-700 delay-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <Button variant="outline" className="group border-border hover:border-primary bg-transparent">
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
