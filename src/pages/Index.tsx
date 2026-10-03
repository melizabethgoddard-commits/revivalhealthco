import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Heart, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HERO_LINE1_PATCH } from "@/lib/heroPatch";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="w-full bg-[#F4EFE6] flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-[1200px]"
          >
            <img
              src="https://vibe.filesafe.space/1781400296142807490/attachments/a7a34562-43f0-490c-8100-7d652fd01077.png"
              alt="Personalized Health. Lasting Vitality. Functional medicine health coaching that uncovers the root cause, restores your energy, and empowers you to thrive for years to come."
              className="w-full h-auto object-contain block"
            />
            {/* Seamless vector overlay replacing Line 1 text with 'Functional medicine health coaching' */}
            <svg
              viewBox="0 0 1023 1537"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <image
                href={HERO_LINE1_PATCH}
                x="134"
                y="663"
                width="350"
                height="26"
                preserveAspectRatio="none"
              />
              <text
                x="142"
                y="683.5"
                fill="#2E342F"
                style={{
                  fontFamily: '"Lato", sans-serif',
                  fontSize: "20.5px",
                  fontWeight: 400,
                  letterSpacing: "-0.1px",
                }}
              >
                Functional medicine health coaching
              </text>
            </svg>
            {/* Visible button positioned below the image */}
            <div className="flex justify-center pb-8 pt-4 bg-[#F4EFE6]">
              <a
                href="https://calendly.com/bethrevivalhealthco/20-minute-1-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="text-lg md:text-xl font-bold bg-[#D6A85C] hover:bg-[#D6A85C]/90 text-primary rounded-md shadow-lg transition-transform hover:scale-105 px-8 py-6">
                  Book Your Clarity Call
                </Button>
              </a>
            </div>
          </motion.div>
        </section>

        {/* The Stakes Section */}
        <section className="py-24 bg-secondary/30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4"
          >
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">
                You've Been Searching for Answers.
              </h2>
              <p className="text-lg text-foreground/80">
                You know something isn't right, but you keep hearing: "Your labs
                are normal."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                "You're exhausted, no matter how much you sleep.",
                "You're doing everything right, but the weight won't budge.",
                "Your symptoms are running your life.",
                "You're worried about your child's future health.",
                "You're afraid this is as good as it gets.",
                "You're tired of trying things that don't work.",
              ].map((stake, i) => (
                <div
                  key={i}
                  className="flex items-start space-x-3 bg-background p-6 rounded-lg shadow-sm border border-border/50"
                >
                  <Activity className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80 font-medium">{stake}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="py-24 bg-primary text-primary-foreground"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4"
          >
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                A Personalized Path to Better Health
              </h2>
              <p className="text-primary-foreground/80 text-lg">
                Whether you're looking for one-on-one guidance, group support,
                or self-paced education, we'll help you create a clear roadmap
                toward lasting health.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Service 1 */}
              <Card className="bg-background/5 border-none text-primary-foreground backdrop-blur-sm flex flex-col">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-[#D6A85C]">
                    Prime Time Living
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="font-medium text-primary-foreground mb-2">
                    Build the foundation for healthy aging.
                  </p>
                  <p className="text-primary-foreground/80 mb-6">
                    A 6-week virtual group experience designed to help you
                    improve energy, reduce inflammation, strengthen metabolic
                    health, and create sustainable habits that support
                    longevity.
                  </p>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Link to="/group-coaching" className="block w-full">
                    <Button className="w-full bg-[#D6A85C] text-primary hover:bg-[#D6A85C]/90">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </Card>

              {/* Service 2 */}
              <Card className="bg-background/5 border-none text-primary-foreground backdrop-blur-sm flex flex-col">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-[#D6A85C]">
                    Signature Longevity Program
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="font-medium text-primary-foreground mb-2">
                    Your personalized roadmap to aging well.
                  </p>
                  <p className="text-primary-foreground/80 mb-6">
                    A 12-month data-driven program designed to optimize energy,
                    metabolic health, and long-term wellness through advanced
                    testing and individualized guidance.
                  </p>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Link to="/signature-longevity" className="block w-full">
                    <Button className="w-full bg-[#D6A85C] text-primary hover:bg-[#D6A85C]/90">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </Card>

              {/* Service 3 */}
              <Card className="bg-background/5 border-none text-primary-foreground backdrop-blur-sm flex flex-col">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-[#D6A85C]">
                    Functional Medicine Health Coaching
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="font-medium text-primary-foreground mb-2">
                    Find the root cause. Feel like yourself again.
                  </p>
                  <p className="text-primary-foreground/80 mb-6">
                    Comprehensive one-on-one functional medicine health coaching
                    that helps uncover what's driving your symptoms and creates
                    a personalized plan to restore balance and vitality.
                  </p>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Link to="/functional-medicine" className="block w-full">
                    <Button className="w-full bg-[#D6A85C] text-primary hover:bg-[#D6A85C]/90">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </motion.div>
        </section>

        {/* Testimonial Section */}
        <section className="py-24 bg-background">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4"
          >
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
                Real Results. Real Hope.
              </h2>
            </div>
            <div className="max-w-4xl mx-auto bg-secondary/20 p-8 md:p-12 rounded-2xl relative">
              <Heart className="w-12 h-12 text-accent/20 absolute top-8 left-8" />
              <div className="relative z-10 text-center">
                <p className="text-xl md:text-2xl font-serif italic text-foreground/90 mb-8 leading-relaxed">
                  "After breast cancer treatment, I was struggling with joint
                  pain, constant sugar cravings, and thinning hair. I knew
                  something still wasn't right, but I couldn't find answers.
                  Working with Beth helped me uncover underlying gut health
                  issues that had been overlooked. My cravings disappeared, my
                  joint pain resolved, and my hair even began growing back. Most
                  importantly, I finally felt like myself again."
                </p>
                <div>
                  <h4 className="font-bold text-primary text-lg">Gloria I.</h4>
                  <p className="text-foreground/60">Columbia, Maryland</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3-Step Plan Section */}
        <section className="py-24 bg-secondary/30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4"
          >
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
                Getting Started Is Simple
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
              <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-primary/20 z-0" />

              {[
                {
                  step: "1",
                  title: "Schedule a Clarity Call",
                  desc: "We'll discuss your health concerns, goals, and what's been getting in the way.",
                },
                {
                  step: "2",
                  title: "Receive Your Personalized Roadmap",
                  desc: "You'll receive a customized report outlining how we can work together to achieve your goals.",
                },
                {
                  step: "3",
                  title: "Start Feeling Better",
                  desc: "Gain clarity, restore your energy, and build a healthier future.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-background border-4 border-primary flex items-center justify-center mb-6 shadow-lg">
                    <span className="font-serif text-3xl font-bold text-primary">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <a
                href="https://calendly.com/bethrevivalhealthco/20-minute-1-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
                >
                  See My Availability
                </Button>
              </a>
            </div>
          </motion.div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-background">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4 max-w-3xl"
          >
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-foreground/80">
                Everything you need to know about working together.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem
                value="item-1"
                className="border-b border-border/50 py-2"
              >
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent transition-colors">
                  What is functional medicine health coaching?
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 text-base leading-relaxed">
                  Functional medicine health coaching is a systems biology-based
                  approach that focuses on identifying and addressing the root
                  cause of disease. Rather than just suppressing symptoms with
                  medication, we look at your genetics, environment, and
                  lifestyle to understand why the symptoms are happening in the
                  first place, allowing your body to truly heal.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-2"
                className="border-b border-border/50 py-2"
              >
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent transition-colors">
                  Do you take insurance?
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 text-base leading-relaxed">
                  We are an out-of-network provider and do not bill insurance
                  directly. This allows us to spend more time with you and order
                  the specific functional labs needed to uncover your root
                  causes, without insurance restrictions. Insurance may cover
                  some testing and services but not all. This program in general
                  is considered above the standard of care and therefore
                  elective as far as the insurance industry is concerned. We do
                  everything we can to make sure Functional Medicine Health
                  Coaching is affordable, and available to everyone! All of our
                  patients are working class, normal people who want to get
                  healthy.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-3"
                className="border-b border-border/50 py-2"
              >
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent transition-colors">
                  Are labs included in the program cost?
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 text-base leading-relaxed">
                  Advanced functional lab testing is recommended but paid
                  directly to the lab company to ensure you get the lowest
                  possible price. Standard blood work can often be run through
                  your insurance depending on your coverage. We will discuss all
                  lab recommendations and costs during your consultation.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-4"
                className="border-b border-border/50 py-2"
              >
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent transition-colors">
                  Where are you located?
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 text-base leading-relaxed">
                  We are a 100% telehealth practice. This means you can consult
                  with us, review your labs, and receive ongoing care entirely
                  from the comfort of your own home through our secure,
                  HIPAA-compliant patient portal.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="item-5"
                className="border-b border-border/50 py-2"
              >
                <AccordionTrigger className="text-left font-serif text-lg text-primary hover:text-accent transition-colors">
                  How long does it take to see results?
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 text-base leading-relaxed">
                  Healing is a journey, not a quick fix. While some patients
                  begin to feel improvements within a few weeks of implementing
                  their personalized protocol, addressing chronic issues and
                  deeply rooted imbalances typically takes 3-6 months or longer.
                  We are here to support you every step of the way.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div
            className="absolute inset-0 z-0 opacity-20"
            style={{
              backgroundImage:
                'url("https://vibe.filesafe.space/1781400296142807490/assets/f6f0d4af-faf0-4c54-9717-18341037c4d8.png")',
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4 relative z-10 text-center max-w-3xl"
          >
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-6">
              You Deserve to Thrive.
            </h2>
            <p className="text-xl text-foreground/80 mb-6 leading-relaxed">
              You've spent too long searching for answers, trying supplements,
              and wondering why you still don't feel well.
            </p>
            <p className="text-xl text-foreground/80 mb-6 leading-relaxed">
              Imagine waking up with more energy, thinking clearly, feeling
              confident in your body, and knowing exactly what steps to take to
              protect your future health.
            </p>
            <p className="text-xl text-foreground/80 mb-10 leading-relaxed">
              Through evidence-based functional medicine health coaching and
              practical strategies, we'll help you uncover what's been holding
              you back and create a plan that moves you forward. Your body was
              designed to heal. Sometimes it just needs the right support.
            </p>
            <a
              href="https://calendly.com/bethrevivalhealthco/20-minute-1-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
              >
                See My Availability
              </Button>
            </a>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
