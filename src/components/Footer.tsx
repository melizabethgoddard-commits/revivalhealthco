import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { postTrackingEvent, buildTrackingPayload } from "@/lib/tracking";

export const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const trackingPayload = buildTrackingPayload(
      "website-email-newsletter-subscriber",
      "Website Email Newsletter Subscriber",
      {
        email: email,
      },
      {
        email: "Email Address",
      },
    );

    postTrackingEvent(trackingPayload);

    toast.success("Thanks for subscribing!");
    setEmail("");
  };
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-background">
              Revival Health Collective
            </h3>
            <p className="text-sm text-background/80">
              Functional medicine health coaching dedicated to uncovering the
              root cause of your health concerns.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-[#D6A85C]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link
                  to="/"
                  className="hover:text-background transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-background transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/#services"
                  className="hover:text-background transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <a
                  href="https://client.practicebetter.io/#/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-background transition-colors"
                >
                  Patient Portal
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-[#D6A85C]">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>hello@RevivalHealthCo.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-[#D6A85C]">
              Stay Connected
            </h4>
            <p className="text-sm text-background/80 mb-4">
              Join our newsletter for health tips and clinic updates.
            </p>
            <form className="space-y-2" onSubmit={handleSubscribe}>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50 focus-visible:ring-[#D6A85C]"
              />
              <Button
                type="submit"
                className="w-full bg-[#D6A85C] text-foreground hover:bg-[#D6A85C]/90"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/20 flex flex-col md:flex-row justify-between items-center text-sm text-background/60">
          <p>
            &copy; {new Date().getFullYear()} Revival Health Collective. All
            rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link
              to="/privacy-policy"
              className="hover:text-background transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-use"
              className="hover:text-background transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
