"use client"

import { useEffect, useRef } from "react"
import { ArrowDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }[] = []

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      })
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.x += particle.speedX
        particle.y += particle.speedY

        if (particle.x > canvas.width) particle.x = 0
        if (particle.x < 0) particle.x = canvas.width
        if (particle.y > canvas.height) particle.y = 0
        if (particle.y < 0) particle.y = canvas.height

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(94, 234, 212, ${particle.opacity})`
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Available for opportunities</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                Hi, I'm <span className="gradient-text">M.M. Falak Shair</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-muted-foreground">
                   AI-Enabled Software Engineer
              </h2>
            </div>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Results-driven Software Engineer specializing in building modern, scalable applications using React, Next.js, Tailwind CSS, and Node.js (Strapi). Passionate about creating user-centric web experiences and integrating AI-powered features, with a strong focus on reliable cloud deployment and performance.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="#projects">View My Work</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border hover:bg-secondary bg-transparent">
                <Link href="/resumee.pdf" target="_blank" download>
                  Download CV
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="hover:bg-secondary">
                <Link href="#contact">Get In Touch</Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-foreground">1.5+</div>
                <div className="text-sm text-muted-foreground">Years building products</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">10+</div>
                <div className="text-sm text-muted-foreground">Projects delivered</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">4</div>
                <div className="text-sm text-muted-foreground">Live apps</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-80 h-80 mx-auto">
              {/* Profile Image Placeholder */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 animate-float" />
              <div className="absolute inset-4 rounded-full bg-secondary border-2 border-primary/30 flex items-center justify-center overflow-hidden">
                <img src="/professional-developer-portrait-dark-theme.jpg" alt="Profile" className="w-full h-full object-cover" />
              </div>
              {/* Floating Tech Icons */}
              <div
                className="absolute -top-4 -right-4 p-3 glass rounded-xl border border-border animate-float"
                style={{ animationDelay: "0.5s" }}
              >
                <span className="text-2xl">🤖</span>
              </div>
              <div
                className="absolute -bottom-4 -left-4 p-3 glass rounded-xl border border-border animate-float"
                style={{ animationDelay: "1s" }}
              >
                <span className="text-2xl">⚛️</span>
              </div>
              <div
                className="absolute top-1/2 -right-8 p-3 glass rounded-xl border border-border animate-float"
                style={{ animationDelay: "1.5s" }}
              >
                <span className="text-2xl">🧠</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </section>
  )
}
