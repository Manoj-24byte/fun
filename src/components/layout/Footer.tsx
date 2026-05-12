import Link from "next/link";
import { Star, Globe, Phone, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-bold tracking-tight text-white">
                Funn<span className="text-primary">gro</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              Empowering teens to earn, learn, and gain real-world experience through freelance projects and internships.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">For Teens</h4>
            <ul className="space-y-4">
              <li><Link href="/explore" className="text-muted hover:text-primary transition-colors text-sm">Find Projects</Link></li>
              <li><Link href="/explore" className="text-muted hover:text-primary transition-colors text-sm">Build Portfolio</Link></li>
              <li><Link href="/explore" className="text-muted hover:text-primary transition-colors text-sm">Success Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">For Companies</h4>
            <ul className="space-y-4">
              <li><Link href="/explore" className="text-muted hover:text-primary transition-colors text-sm">Hire Talent</Link></li>
              <li><Link href="/explore" className="text-muted hover:text-primary transition-colors text-sm">Post a Project</Link></li>
              <li><Link href="/explore" className="text-muted hover:text-primary transition-colors text-sm">Pricing</Link></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-white font-semibold mb-6">Connect</h4>
            <ul className="space-y-4 mb-6">
              <li className="text-muted text-sm">contact@funngro.com</li>
              <li className="text-muted text-sm">+91 98765 43210</li>
            </ul>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-dark transition-all">
                <Star size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-dark transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-dark transition-all">
                <Phone size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-dark transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            &copy; {new Date().getFullYear()} Funngro. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-muted hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-muted hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
