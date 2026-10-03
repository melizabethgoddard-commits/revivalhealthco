import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/#services" },
    { name: "Courses", href: "/courses" },
    { name: "Shop", href: "/shop" },
    {
      name: "Patient Portal",
      href: "https://client.practicebetter.io/#/signin",
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-[96px] items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2 md:space-x-3">
          <img
            src="https://vibe.filesafe.space/1781400296142807490/attachments/b91d9f5d-718d-4756-8ee5-7442b63a150c.png"
            alt="Revival Health Collective Logo"
            width={2500}
            height={1000}
            className="h-[50px] sm:h-[60px] md:h-[90px] w-auto object-contain"
          />
          <span className="font-serif text-base sm:text-xl md:text-2xl font-bold text-primary leading-tight max-w-[140px] sm:max-w-none">
            Revival Health Collective
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            if (link.name === "Shop") {
              return (
                <DropdownMenu key={link.name}>
                  <DropdownMenuTrigger className="flex items-center text-sm font-medium transition-colors hover:text-primary outline-none">
                    {link.name} <ChevronDown className="ml-1 h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <a href={link.href} className="w-full cursor-pointer">
                        Shop Home
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a
                        href="https://us.fullscript.com/welcome/mgoddard1686886600/store-start"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full cursor-pointer"
                      >
                        Fullscript
                      </a>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }
            if (link.name === "About") {
              return (
                <DropdownMenu key={link.name}>
                  <DropdownMenuTrigger className="flex items-center text-sm font-medium transition-colors hover:text-primary outline-none">
                    {link.name} <ChevronDown className="ml-1 h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <a href={link.href} className="w-full cursor-pointer">
                        About Beth
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a
                        href="/what-is-functional-medicine"
                        className="w-full cursor-pointer"
                      >
                        What Is Functional Medicine Health Coaching?
                      </a>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }
            return (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="https://calendly.com/bethrevivalhealthco/20-minute-1-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Book Consultation
            </Button>
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background px-4 py-4 space-y-4">
          {navLinks.map((link) => {
            if (link.name === "Shop") {
              return (
                <div key={link.name} className="space-y-3">
                  <a
                    href={link.href}
                    className="block text-sm font-medium transition-colors hover:text-primary"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                  <a
                    href="https://us.fullscript.com/welcome/mgoddard1686886600/store-start"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-medium transition-colors hover:text-primary pl-4 text-muted-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Fullscript
                  </a>
                </div>
              );
            }
            if (link.name === "About") {
              return (
                <div key={link.name} className="space-y-3">
                  <a
                    href={link.href}
                    className="block text-sm font-medium transition-colors hover:text-primary"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    About Beth
                  </a>
                  <a
                    href="/what-is-functional-medicine"
                    className="block text-sm font-medium transition-colors hover:text-primary pl-4 text-muted-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    What Is Functional Medicine Health Coaching?
                  </a>
                </div>
              );
            }
            return (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="block text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="https://calendly.com/bethrevivalhealthco/20-minute-1-1"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Book Consultation
            </Button>
          </a>
        </div>
      )}
    </header>
  );
};
