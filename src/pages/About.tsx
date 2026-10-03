import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-[#F4EFE6]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto"
            >
              <div className="w-full md:w-1/2">
                <img
                  src="https://vibe.filesafe.space/1781400296142807490/attachments/55006da9-6558-4a9d-a0bc-9b2e170b2eda.png"
                  alt="Beth Goddard"
                  className="w-full h-auto rounded-lg shadow-xl object-cover aspect-[4/5]"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary">
                  Beth Goddard
                </h1>
                <p className="text-xl text-primary/80 font-medium tracking-wide">
                  MS, APRN, FNP-C, FMCP-M
                </p>
                <div className="w-16 h-1 bg-[#D6A85C]"></div>
                <p className="text-xl text-foreground/80 leading-relaxed font-serif italic pt-4">
                  "I believe health is about more than the absence of disease.
                  It's about having the energy to play with your children,
                  pursue your passions, show up fully in your relationships, and
                  enjoy the life you've worked so hard to build."
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* My Approach */}
        <section className="py-24 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4 max-w-4xl"
          >
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">
                My Approach
              </h2>
              <div className="w-16 h-1 bg-[#D6A85C] mx-auto"></div>
            </div>
            <div className="space-y-8 text-lg text-foreground/80 leading-relaxed">
              <p>
                That's why I use a functional medicine health coaching approach
                that looks beyond symptoms to uncover the root causes of
                illness.
              </p>

              <div className="py-12 my-12 border-y border-border/50 bg-secondary/10 px-8 rounded-2xl text-center">
                <p className="text-2xl md:text-3xl font-serif text-primary leading-relaxed">
                  Rather than asking, "What medication matches this symptom?" I
                  ask: <br />
                  <span className="font-bold block mt-4 text-[#D6A85C]">
                    Why is this symptom happening in the first place?
                  </span>
                </p>
              </div>

              <p>
                By exploring the interconnected factors that influence
                health—including nutrition, metabolism, hormones, gut health,
                inflammation, stress, sleep, environment, and lifestyle—we can
                create a personalized roadmap that supports your body's natural
                ability to heal and thrive.
              </p>
            </div>
          </motion.div>
        </section>

        {/* My Story */}
        <section className="py-24 bg-secondary/20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4 max-w-4xl"
          >
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">
                My Story
              </h2>
              <div className="w-16 h-1 bg-[#D6A85C] mx-auto"></div>
            </div>
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
              <p>
                Throughout my career, I've been passionate about helping people
                achieve better health—not just treating disease after it
                develops.
              </p>
              <p>
                My background in both nursing and public health shaped the way I
                see healthcare. While conventional medicine plays an important
                role, I became increasingly interested in understanding why
                chronic illness develops and what we can do to prevent it.
              </p>
              <p>
                That curiosity led me to functional medicine health coaching,
                where I found an evidence-based framework that aligned with what
                I had always believed: every person's health story is unique,
                and lasting healing requires looking at the whole picture.
              </p>
              <p>
                Today, I combine my clinical experience, advanced education, and
                functional medicine health coaching training to help patients
                uncover the underlying factors affecting their health and create
                sustainable strategies for long-term wellness.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Credentials */}
        <section className="py-24 bg-primary text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4 max-w-4xl text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 text-[#D6A85C]">
              Credentials & Training
            </h2>

            <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-primary-foreground/10 mb-12">
              <ul className="space-y-6 text-lg md:text-xl font-medium">
                <li className="flex items-center justify-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D6A85C]"></div>
                  Family Nurse Practitioner
                </li>
                <li className="flex items-center justify-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D6A85C]"></div>
                  Master of Science in Public Health Nursing (MS)
                </li>
                <li className="flex items-center justify-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#D6A85C]"></div>
                  Functional Medicine Certified Professional – Medical™
                  (FMCP-M™)
                </li>
                <li className="text-primary-foreground/70 text-base md:text-lg mt-8 pt-6 border-t border-primary-foreground/20">
                  Credentialed through the International Board of Functional
                  Medicine Certification
                </li>
              </ul>
            </div>

            <p className="text-xl md:text-2xl font-serif italic max-w-3xl mx-auto leading-relaxed text-primary-foreground/90">
              "My training allows me to blend personalized patient care with
              evidence-based strategies focused on prevention, longevity, and
              optimal health."
            </p>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
