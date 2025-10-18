import { Mail, Phone, MapPin, Twitter, Facebook, Instagram } from "lucide-react";
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full bg-card mt-[7rem] border-t border-border">
      <div className="w-[98%] md:w-[90%] 2xl:w-[80%] mx-auto py-12">
        <div className="w-full flex flex-col items-center text-center">
          <div className="flex gap-1 items-center mb-8">
            <h1 className="text-2xl font-bold text-primary">savewise</h1>
          </div>

          <nav className="flex items-center gap-4 flex-wrap justify-center mb-8">
            <Link href="https://twitter.com" className="text-lg px-4 py-2 rounded-full text-foreground hover:text-primary transition-colors">Twitter</Link>
            <Link href="/features" className="text-lg px-4 py-2 rounded-full text-foreground hover:text-primary transition-colors">Features</Link>
            <Link href="/security" className="text-lg px-4 py-2 rounded-full text-foreground hover:text-primary transition-colors">Security</Link>
            <Link href="/about" className="text-lg px-4 py-2 rounded-full text-foreground hover:text-primary transition-colors">About</Link>
          </nav>

          <hr className="w-full border-border my-8" />

          <div className="flex flex-col md:flex-row items-center gap-4 mb-8 text-left md:text-center flex-wrap justify-center">
            <div className="flex items-center gap-2 text-foreground">
              <Mail className="w-5 h-5 text-primary" />
              <span>hello@savewise.com</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Phone className="w-5 h-5 text-primary" />
              <span>+234 123 456 789</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Lagos, Nigeria</span>
            </div>
          </div>

          <hr className="w-full border-border my-8" />

          <div className="flex flex-col items-center gap-4 w-full">
            <div className="flex items-center gap-4">
              <Link href="https://twitter.com" className="p-2 rounded-full bg-secondary text-primary hover:bg-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="https://facebook.com" className="p-2 rounded-full bg-secondary text-primary hover:bg-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="https://instagram.com" className="p-2 rounded-full bg-secondary text-primary hover:bg-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 savewise. All rights reserved.</p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <span>|</span>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
