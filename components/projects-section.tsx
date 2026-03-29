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
    title: "Grocerapp - Grocery App",
    description:
      "Grocery web app with auth, cart, and product pages; improved navigation speed and user flow by 25%.",
    image: "/modern-ecommerce-dashboard-dark-theme.jpg",
    tags: ["Next.js", "Auth", "Cart", "E-commerce"],
    category: "E-commerce",
    liveUrl: "",
    githubUrl: "https://github.com/falakdev/Grocery-Store-backend-in-strapi-frontend-in-nextjs.git",
    featured: true,
  },
  {
    id: 2,
    title: "Meri Dukaan backend - POS system",
    description:
      "QR-based POS backend built with Node.js; enabled real-time product addition and improved checkout speed by 35%.",
    image: "/analytics-dashboard-with-charts-dark-theme.jpg",
    tags: ["Node.js", "POS", "QR System", "Backend"],
    category: "Backend",
    liveUrl: "",
    githubUrl: "https://github.com/falakdev/meridukaan-backend.git",
    featured: true,
  },
  {
    id: 3,
    title: "Redisense - AI powered Healthcare Intelligence platform",
    description:
      "Healthcare platform with symptom analysis and reporting; reduced response time and improved triage efficiency by 35%.",
    image: "/ai-code-assistant-dark-interface-with-code-editor.jpg",
    tags: ["AI", "Healthcare", "Analytics", "Reporting"],
    category: "AI Platform",
    liveUrl: "https://redi-sense-ai.vercel.app/",
    githubUrl: "",
    featured: true,
  },
  {
    id: 4,
    title: "Meri Dukaan - Admin Panel",
    description:
      "Admin dashboard for POS system with real-time table and order management; improved monitoring efficiency by 40%.",
    image: "/project-management-kanban-board-dark-theme.jpg",
    tags: ["Admin Panel", "Dashboard", "POS", "Real-time"],
    category: "Dashboard",
    liveUrl: "https://admin-meri-dukaan-alpha.vercel.app/",
    githubUrl: "",
    featured: true,
  },
  {
    id: 5,
    title: "Artistic Case — Mobile Cover Store",
    description:
      "Custom mobile cover store built with Next.js, Tailwind, and Strapi; improved UX and load performance by 30%.",
    image: "/modern-ecommerce-dashboard-dark-theme.jpg",
    tags: ["Next.js", "Tailwind CSS", "Strapi", "E-commerce"],
    category: "E-commerce",
    liveUrl: "",
    githubUrl: "",
    featured: false,
  },
  {
    id: 6,
    title: "Film Production System",
    description:
      "Film workflow system using Node.js and Java; improved scheduling and ticketing efficiency by 30%.",
    image: "/analytics-dashboard-with-charts-dark-theme.jpg",
    tags: ["Node.js", "Java", "Workflow", "Management"],
    category: "Management System",
    liveUrl: "",
    githubUrl: "",
    featured: false,
  },
];
const categories = ["All", "E-commerce", "Backend", "AI Platform", "Dashboard", "Management System"]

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
