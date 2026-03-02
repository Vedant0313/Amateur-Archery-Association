import mainLogo from "@/assets/Main-Logo.jpeg";

const Footer = () => (
  <footer className="bg-background border-t border-border py-12">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
      <a href="#home" className="flex items-center gap-3 group">
        <img
          src={mainLogo}
          alt="Amateur Archery Association"
          className="w-14 h-14 rounded-full object-cover border-2 border-primary/30 ring-2 ring-background"
        />
        <span className="font-display text-2xl font-bold text-foreground tracking-wider">
          Amateur Archery<span className="text-primary">.</span>Association
        </span>
      </a>
      <p className="font-body text-sm text-muted-foreground font-medium order-last md:order-none">
        © 2026 Amateur Archery Association. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
