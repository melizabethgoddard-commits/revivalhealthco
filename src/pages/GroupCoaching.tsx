import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Loader2, Check } from "lucide-react";
import { postTrackingEvent, buildTrackingPayload } from "@/lib/tracking";

const GroupCoaching = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const trackingPayload = buildTrackingPayload(
        "group-coaching-waitlist",
        "Group Coaching Waitlist Form",
        {
          first_name: fullName.split(" ")[0] || "",
          last_name: fullName.split(" ").slice(1).join(" ") || "",
          email: email,
        },
        {
          first_name: "First Name",
          last_name: "Last Name",
          email: "Email Address",
        },
        ["group-coaching-waitlist"],
      );

      postTrackingEvent(trackingPayload);
    } catch (error) {
      // Silently handle errors — still show success message
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-12 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
              Prime Time Living Group Coaching
            </h1>
            <p className="text-xl text-foreground/80 font-medium">
              6-Week Longevity & Healthspan Accelerator
            </p>
          </div>

          <div className="bg-secondary/10 p-8 md:p-12 rounded-2xl mb-12 text-center">
            <p className="text-lg text-foreground/80 leading-relaxed">
              A guided group coaching experience designed to help you increase
              energy, improve metabolic health, reduce inflammation, optimize
              recovery, and create a personalized foundation for healthy aging.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-serif text-3xl font-bold text-primary mb-8 text-center">
              Who It's For
            </h2>
            <div className="grid gap-4 max-w-2xl mx-auto">
              {[
                "Want to age proactively",
                "Feel overwhelmed by conflicting health information",
                "Want community and accountability",
                "Are interested in functional medicine health coaching and biohacking",
                "Want practical strategies they can actually implement",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center space-x-3 bg-background p-4 rounded-lg shadow-sm border border-border/50"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <p className="font-medium text-foreground/80">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary text-primary-foreground p-8 md:p-12 rounded-2xl text-center shadow-xl">
            <h2 className="font-serif text-2xl font-bold mb-4">
              Join the Next Cohort
            </h2>
            <p className="text-primary-foreground/80 mb-8">
              Join the waitlist to be notified when the next group coaching
              session begins.
            </p>

            {submitted ? (
              <div className="max-w-md mx-auto bg-primary-foreground/10 rounded-xl p-8 flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-[#D6A85C] flex items-center justify-center">
                  <Check className="w-7 h-7 text-primary" />
                </div>
                <p className="text-lg font-medium text-primary-foreground">
                  You're on the list! We'll notify you when the next cohort
                  opens.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="max-w-md mx-auto space-y-4 text-left"
              >
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-primary-foreground mb-1.5"
                  >
                    Full Name
                  </label>
                  <Input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jane Doe"
                    className="bg-primary-foreground text-primary border-primary-foreground/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-primary-foreground mb-1.5"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="bg-primary-foreground text-primary border-primary-foreground/20"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#D6A85C] text-primary hover:bg-[#D6A85C]/90 text-lg px-8 py-6"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    "Join the Waitlist"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default GroupCoaching;
