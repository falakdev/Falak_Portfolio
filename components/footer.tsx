import Link from "next/link"
import { Github, Linkedin, Twitter, Heart, BookOpen } from "lucide-react"

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/falakdev/", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/muhammad-falak-shair/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/falakshair77488?s=21", label: "Twitter" },
  { icon: BookOpen, href: "https://www.kaggle.com/helofalak", label: "Kaggle" },

]

export function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="text-xl font-bold gradient-text">
              {"<M.M. Falak Shair />"}
            </Link>
            <p className="text-sm text-muted-foreground">AI-Enabled Software Enginee</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            Designed & Built with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> by M.M. Falak Shair
          </p>
          <p className="text-xs text-muted-foreground mt-2">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
