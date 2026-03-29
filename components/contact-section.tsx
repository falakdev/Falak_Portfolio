"use client"

import type React from "react"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { Mail, MapPin, Phone, Send, Github, Linkedin } from "lucide-react"
import Link from "next/link"
import { toast } from '@/hooks/use-toast'

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "shairfalak241@gmail.com",
    href: "mailto:shairfalak241@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 323 367 8900",
    href: "tel:+923233678900",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pakistan (remote-friendly)",
    href: "#",
  },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/falakdev", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/muhammad-falak-shair/", label: "LinkedIn" },
]

export function ContactSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [isSending, setIsSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSending(true)
    try {
      const res = await fetch('/api/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()
      if (res.ok) {
        toast({ title: 'Message sent', description: 'Thanks — I will get back to you soon.' })
        setFormData({ name: '', email: '', subject: '', message: '' })
        if (data.previewUrl) {
          toast({ title: 'Preview URL', description: data.previewUrl })
        }
      } else {
        toast({ title: 'Send failed', description: data?.error || 'Unable to send message.' })
      }
    } catch (err) {
      toast({ title: 'Send failed', description: 'Network error — please try again later.' })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" className="py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <span className="text-primary font-mono text-sm">06. Get In Touch</span>
          <div className="h-px w-20 bg-primary mx-auto mt-2 mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Let's work <span className="gradient-text">together</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            I'm currently open to AI-forward web roles and collaborations. Whether you have a project in mind or just
            want to say hi, feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div
            className={cn(
              "lg:col-span-2 space-y-8 transition-all duration-700",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.value}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={cn(
              "lg:col-span-3 transition-all duration-700 delay-200",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-card border-border focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-card border-border focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <Input
                  id="subject"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="bg-card border-border focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-card border-border focus:border-primary resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isSending}
              >
                {isSending ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Follow me on</p>
              <div className="flex gap-3 justify-center">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    className="p-3 rounded-lg bg-secondary border border-border hover:border-primary hover:text-primary transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
