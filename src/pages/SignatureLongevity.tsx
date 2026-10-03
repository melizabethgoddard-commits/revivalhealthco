import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const SignatureLongevity = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
              Prime Time Living Signature Longevity
            </h1>
            <p className="text-xl text-foreground/80 font-medium">
              Personalized Longevity & Health Optimization Program
            </p>
          </div>

          <div className="bg-secondary/10 p-8 md:p-12 rounded-2xl mb-12">
            <p className="text-lg text-foreground/80 leading-relaxed">
              A comprehensive, personalized program designed to help you
              optimize your health, energy, metabolic function, and healthy
              aging through advanced testing, clinical assessment, and
              individualized guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-6">
                What's Included
              </h2>
              <ul className="space-y-4">
                {[
                  "Comprehensive 90-Minute Longevity Assessment",
                  "Three 60-Minute Follow-Up Visits (to be used within 12 months)",
                  "Quarterly Laboratory Retesting to Monitor Progress and Refine Your Personalized Treatment Plan",
                  "Personalized Health Optimization Plan",
                  "Nutrition & Lifestyle Recommendations",
                  "Fitness & Exercise Guidance",
                  "Access to Recommended Supplements",

                  "Educational Guides, Resources, and Implementation Handouts",
                  "Optional Access to Prime Time Living Group Coaching Community",
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 bg-background p-6 rounded-lg border border-border/50 shadow-sm">
                <h3 className="font-bold text-primary mb-3">
                  Comprehensive Longevity Lab Panel Including:
                </h3>
                <ul className="list-disc pl-5 text-foreground/80 space-y-1">
                  <li>Hormones</li>
                  <li>Thyroid Function</li>
                  <li>Metabolic Health</li>
                  <li>Cardiovascular Risk Markers</li>
                  <li>Inflammation Markers</li>
                  <li>Vitamins & Minerals</li>
                </ul>
              </div>
            </div>

            <div>
              <div className="mb-10">
                <h2 className="font-serif text-2xl font-bold text-primary mb-6">
                  Ideal For
                </h2>
                <p className="text-foreground/80 mb-4">
                  Adults seeking a proactive, data-driven approach to:
                </p>
                <ul className="space-y-3">
                  {[
                    "Improving energy and vitality",
                    "Optimizing metabolic health",
                    "Supporting hormone balance",
                    "Reducing inflammation",
                    "Improving body composition",
                    "Enhancing cognitive health",
                    "Promoting healthy aging and longevity",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-lg">
                <h2 className="font-serif text-2xl font-bold mb-2">
                  Investment
                </h2>
                <p className="text-4xl font-bold text-[#D6A85C] mb-6">$2499</p>
                <p className="text-sm text-primary-foreground/80 italic mb-8">
                  Advanced testing, imaging, supplements, and CGM programs may
                  incur additional costs and are not included unless otherwise
                  specified.
                </p>
                <Button
                  className="w-full bg-[#D6A85C] text-primary hover:bg-[#D6A85C]/90 text-lg py-6"
                  onClick={() =>
                    window.open(
                      "https://my.practicebetter.io/#/69f124be4063d96f5bb3334d/bookings?s=6a2302c842602f0efd69f55f",
                      "_blank",
                    )
                  }
                >
                  Book Your Consultation
                </Button>
              </div>

              <div className="mt-8">
                <h3 className="font-bold text-primary mb-4">
                  Optional Advanced Testing (Additional Cost)
                </h3>
                <ul className="list-disc pl-5 text-foreground/80 space-y-2 text-sm">
                  <li>Food Sensitivity Testing</li>
                  <li>Comprehensive Gut Health Testing</li>
                  <li>90-Day Continuous Glucose Monitoring (CGM)</li>
                  <li>
                    Additional Functional Medicine Testing as Clinically
                    Appropriate
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SignatureLongevity;
