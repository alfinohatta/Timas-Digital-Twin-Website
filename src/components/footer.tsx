import Link from "next/link"
import { Mountain, Twitter, Linkedin, Facebook } from "lucide-react"

export default function Footer() {
  return (
    <footer id="footer" className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto py-12 px-4 md:px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <Mountain className="h-6 w-6" />
          <span className="font-headline text-lg font-semibold">Timas Digital Twin</span>
        </div>
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()} Timas. All Rights Reserved.
        </p>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <Link href="#" aria-label="Twitter">
            <Twitter className="h-5 w-5 hover:text-primary transition-colors" />
          </Link>
          <Link href="#" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5 hover:text-primary transition-colors" />
          </Link>
          <Link href="#" aria-label="Facebook">
            <Facebook className="h-5 w-5 hover:text-primary transition-colors" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
