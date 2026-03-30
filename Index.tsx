import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/Layout";
import ScrollReveal from "@/components/ScrollReveal";
import InquiryForm from "@/components/InquiryForm";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";
import founder from "@/assets/founder.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import serviceFull from "@/assets/service-full.jpg";
import serviceVirtual from "@/assets/service-virtual.jpg";

const heroImages = [hero1, hero2, hero3, hero4];

const Index = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Layout>
      {/* Section 1 — Opening Visual */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        {/* Stacked crossfade images */}
        <AnimatePresence mode="sync">
          <motion.img
            key={current}
            src={heroImages[current]}
            alt="Chapter interior design"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.8, ease: "easeInOut" }, scale: { duration: 6, ease: "easeOut" } }}
          />
        </AnimatePresence>

        {/* Overlay */}
        <div className="absolute inset-0 bg-background/40" />

        {/* Centered text */}
        <div className="relative z-10 text-center px-6 max-w-2xl">
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-5 text-foreground">
            Every home has a story.
            <br />
            We design the next chapter.
          </h1>
          <p className="font-sans text-sm md:text-base text-muted-foreground">
            Timeless spaces, thoughtfully composed. Never overwhelming.
          </p>
        </div>
      </section>

      {/* Section 2 — Brand Statement */}
      <section className="py-24 md:py-40 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-8">
              Design Studio · Orlando
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-snug">
              Great design is about composition. Knowing what to add, what to
              refine, and how everything works together.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <p className="font-sans text-base md:text-lg text-muted-foreground mt-10 max-w-xl mx-auto leading-relaxed">
              Most homes don't lack potential. They lack direction. We create
              spaces that feel calm, balanced, and intentional.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3 — About Preview */}
      <section className="px-6 md:px-12 pb-24 md:pb-40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <ScrollReveal>
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={founder}
                alt="Ingrid Resende, founder of Chapter"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-6">
                Meet the Designer
              </p>
              <h3 className="font-serif text-3xl md:text-4xl mb-6">
                Ingrid Resende
              </h3>
              <p className="font-sans text-base text-muted-foreground leading-relaxed mb-6">
                Originally from Brazil and based in Orlando since 2017, Ingrid
                brings a deeper understanding of how a home can feel both
                functional and meaningful. Her work is guided by intention and
                shaped in dialogue with the architecture.
              </p>
              <Link
                to="/about"
                className="font-sans text-xs tracking-widest uppercase border-b border-foreground pb-1 hover:opacity-60 transition-opacity"
              >
                Read More
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4 — Services Preview */}
      <section className="bg-secondary py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-4 text-center">
              Our Services
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-center mb-16 md:mb-24">
              How We Work
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <ScrollReveal delay={0.1}>
              <Link to="/services/full-service" className="group block">
                <div className="aspect-[4/3] overflow-hidden mb-6">
                  <img
                    src={serviceFull}
                    alt="Full Service Design"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mb-3">
                  Full Service Design
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  A complete, hands-on design experience for projects in the
                  Orlando area. From concept to final installation.
                </p>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <Link to="/services/virtual-design" className="group block">
                <div className="aspect-[4/3] overflow-hidden mb-6">
                  <img
                    src={serviceVirtual}
                    alt="Virtual Design"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mb-3">
                  Virtual Design
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  A flexible, remote design service for clients who want
                  professional guidance with freedom to implement at their own
                  pace.
                </p>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 5 — Projects Preview */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground mb-4">
              Selected Work
            </p>
            <div className="flex justify-between items-end mb-16">
              <h2 className="font-serif text-3xl md:text-5xl">Projects</h2>
              <Link
                to="/projects"
                className="font-sans text-xs tracking-widest uppercase border-b border-foreground pb-1 hover:opacity-60 transition-opacity"
              >
                View All
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: project1, title: "The Meridian Residence" },
              { img: project2, title: "Lake Nona Retreat" },
              { img: project3, title: "Winter Park Estate" },
            ].map((project, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Link to="/projects" className="group block">
                  <div className="aspect-[3/4] overflow-hidden mb-4">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-serif text-xl">{project.title}</h3>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 — Inquiry CTA */}
      <InquiryForm />
    </Layout>
  );
};

export default Index;
