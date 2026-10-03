import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const Courses = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow flex items-center justify-center bg-secondary/30 py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary mb-6">
            Courses
          </h1>
          <div className="w-24 h-1 bg-[#D6A85C] mx-auto mb-8"></div>

          {/* Free Course */}
          <div className="max-w-2xl mx-auto bg-secondary/30 border border-border/50 rounded-2xl p-8 text-left">
            <h3 className="font-serif text-2xl font-bold text-primary mb-3">
              The Functional Athlete
            </h3>
            <p className="text-base text-foreground/70 mb-2 font-medium">
              A Root Cause Approach to Performance
            </p>
            <p className="text-foreground/80 mb-6">
              A free course designed to help you understand the root causes
              behind performance plateaus and how to optimize your body for
              lasting results.
            </p>
            <a
              href="https://cgzlovkydpjhknmnbaw7.app.clientclub.net/courses/offers/20738e41-d3ba-40b9-b0f3-8effcf1cb195"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button className="bg-[#D6A85C] text-primary hover:bg-[#D6A85C]/90 text-lg font-bold px-8 py-6">
                Access Free Course
              </Button>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
