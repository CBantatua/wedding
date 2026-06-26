import { Heart, Link as LinkIcon, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary py-16 text-center border-t border-accent/20">
      <div className="container mx-auto px-6 flex flex-col items-center gap-8">
        <h2 className="text-4xl font-heading tracking-widest text-accent">
          M & S
        </h2>
        
        <p className="font-accent text-2xl md:text-3xl text-white/80 max-w-md">
          Thank you for being part of our special day.
        </p>
        
        <div className="flex gap-6 justify-center text-white/60">
          <a href="#" className="hover:text-accent transition-colors">
            <Heart size={24} />
          </a>
          <a href="#" className="hover:text-accent transition-colors">
            <LinkIcon size={24} />
          </a>
          <a href="#" className="hover:text-accent transition-colors">
            <Mail size={24} />
          </a>
        </div>
        
        <div className="text-sm text-white/40 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Mateo & Sofia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
