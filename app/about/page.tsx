"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Eye,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";

import { TeamsProfile } from "@/components/teams-profile";
import { Button } from "@/components/ui/button";
import SealImage from "@/public/images/transparency_seal.webp";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function AnimatedSection({
  children,
  className = "",
  id = "",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.section>
  );
}

const coreValues = [
  { initial: "R", value: "Responsive to the needs of the community" },
  { initial: "N", value: "Nurturing changes towards quality" },
  { initial: "I", value: "Integrity as public servants" },
  { initial: "T", value: "Transparency, teamwork, and timeliness" },
];

export default function AboutPage() {
  return (
    <div className="wrapper__wide overflow-hidden bg-slate-50">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-primary via-[#2d7da8] to-[#1b6084] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky-200/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-secondary/15 blur-3xl"
        />
        <div className="wrapper relative grid gap-10 py-16 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div
              variants={itemVariants}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-sm"
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              About RNIT
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Skills, opportunity, and a stronger Romblon.
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-7 text-white/80 md:text-lg"
            >
              Romblon National Institute of Technology is a TESDA-accredited
              institution committed to quality technical education and skills
              development for our communities.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button
                size="lg"
                asChild
                className="bg-white text-primary shadow-md hover:bg-white/90"
              >
                <Link href="#vision-mission">
                  Discover RNIT
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/30 bg-white/10 text-white shadow-none hover:border-white/50 hover:bg-white/20 hover:text-white"
              >
                <Link href="#meettheteam">Meet our team</Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="relative rounded-3xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-md sm:p-8"
          >
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-sm">
                <Image
                  src={SealImage}
                  alt="Transparency Seal"
                  width={64}
                  height={64}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
                  Public service
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                  Transparency in action
                </h2>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-white/80 sm:text-base">
              We value open communication, accountability, and accessible
              information for every learner and stakeholder we serve.
            </p>
            <Link
              href="/transparency"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-secondary focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Visit our transparency directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.aside>
        </div>
      </section>

      <AnimatedSection id="vision-mission" className="bg-slate-50">
        <div className="wrapper py-16 md:py-20">
          <motion.div variants={itemVariants} className="mb-9 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              What guides us
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Our vision and mission
            </h2>
            <p className="mt-3 text-muted-foreground">
              Building a future where practical learning creates lasting
              opportunity.
            </p>
          </motion.div>

          <div className="grid gap-5 lg:grid-cols-2">
            <motion.article
              variants={itemVariants}
              className="rounded-3xl border border-primary/10 bg-gradient-to-br from-white via-white to-sky-50/90 p-7 shadow-sm sm:p-9"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Our vision
              </p>
              <p className="mt-3 text-xl font-medium leading-8 text-slate-800 sm:text-2xl">
                By 2028, RNIT will become a Polytechnic Institute providing
                professional education, skills training, and lifelong learning
                for Romblon.
              </p>
            </motion.article>

            <motion.article
              variants={itemVariants}
              className="rounded-3xl border border-white/20 bg-gradient-to-br from-primary via-[#2d7da8] to-[#1b6084] p-7 text-white shadow-lg sm:p-9"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                <HeartHandshake className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/75">
                Our mission
              </p>
              <p className="mt-3 text-xl font-medium leading-8 sm:text-2xl">
                To provide students with professional, practical, and positive
                learning experiences so they become competent, valuable
                individuals with greater career opportunities and academic
                pathways.
              </p>
            </motion.article>
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-5 grid gap-6 rounded-3xl border border-primary/10 bg-white/80 p-6 shadow-sm backdrop-blur-sm lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-8"
          >
            <div>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/15 text-secondary-foreground">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Values that shape our work
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                We value quality, integrity, and sustainability, and put those
                principles into practice in service to Romblon.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {coreValues.map((item) => (
                <li
                  key={item.initial}
                  className="flex items-center gap-3 rounded-2xl bg-slate-50/90 p-3.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {item.initial}
                  </span>
                  <span className="text-sm leading-5 text-slate-700">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-white">
        <motion.div variants={itemVariants}>
          <TeamsProfile />
        </motion.div>
      </AnimatedSection>

      <AnimatedSection id="org-structure" className="bg-white">
        <div className="wrapper grid gap-8 py-16 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
          <motion.div variants={itemVariants}>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              How we work
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Organizational structure
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Meet the teams and leadership supporting RNIT’s training,
              assessment, and community services.
            </p>
            <Button size="lg" asChild className="mt-6">
              <a
                href="/images/2026-org-chart.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                View organizational chart
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="rounded-3xl border border-primary/10 bg-gradient-to-br from-white to-sky-50/80 p-3 shadow-sm sm:p-4"
          >
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src="/images/2026-org-chart.jpg"
                alt="RNIT organizational structure chart"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="assessment" className="bg-slate-50">
        <div className="wrapper py-16 md:py-20">
          <motion.div variants={itemVariants} className="mb-9 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Skills assessment
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Accredited assessment center
            </h2>
            <p className="mt-3 text-muted-foreground">
              Quality assessment services help learners demonstrate their
              skills and take the next step in their careers.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            <motion.article
              variants={itemVariants}
              className="rounded-3xl border border-primary/10 bg-gradient-to-br from-white via-white to-sky-50/80 p-7 shadow-sm sm:p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BadgeCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                Clear, approved fees
              </h3>
              <p className="mt-2 leading-6 text-muted-foreground">
                View the current assessment fees and plan your certification
                journey with confidence.
              </p>
              <Button size="lg" asChild className="mt-6">
                <a
                  href="/documents/assessment-fee-2024.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download assessment fees
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </motion.article>

            <motion.article
              variants={itemVariants}
              className="rounded-3xl border border-secondary/20 bg-gradient-to-br from-white via-white to-orange-50/80 p-7 shadow-sm sm:p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary-foreground">
                <HeartHandshake className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                Trusted assessment services
              </h3>
              <p className="mt-2 leading-6 text-muted-foreground">
                Our assessment center supports learners through reliable,
                high-quality assessment for accredited programs.
              </p>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="mt-6"
              >
                <Link href="/programs">
                  Explore our programs
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </motion.article>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="citizen-charter" className="bg-white">
        <div className="wrapper py-16 md:py-20">
          <motion.div variants={itemVariants} className="mb-9 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our commitment to you
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Citizen’s Charter
            </h2>
            <p className="mt-3 text-muted-foreground">
              The principles and service commitments that guide our work with
              every learner and community member.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <motion.article
              variants={itemVariants}
              className="rounded-3xl border border-primary/10 bg-gradient-to-br from-white to-sky-50/80 p-6 shadow-sm sm:p-7"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Vision
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                By 2028, RNIT will become a Polytechnic Institute providing
                professional education, skills training, and lifelong learning
                for Romblon.
              </p>
            </motion.article>

            <motion.article
              variants={itemVariants}
              className="rounded-3xl border border-border/70 bg-slate-50/80 p-6 shadow-sm sm:p-7"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Mission
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                To provide professional, practical, and positive learning
                experiences that build competence, confidence, and opportunity.
              </p>
            </motion.article>

            <motion.article
              variants={itemVariants}
              className="rounded-3xl border border-secondary/20 bg-gradient-to-br from-white to-orange-50/80 p-6 shadow-sm sm:p-7"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground">
                Core values
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                {coreValues.map((item) => (
                  <li key={item.initial}>
                    <strong>{item.initial}</strong> — {item.value}
                  </li>
                ))}
              </ul>
            </motion.article>

            <motion.article
              variants={itemVariants}
              className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#2d7da8] to-[#1b6084] p-7 text-white shadow-lg sm:p-9 md:col-span-2 lg:col-span-3"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-28 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl"
              />
              <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
                Service commitment
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                Accessible, inclusive, quality TVET
              </h3>
              <p className="mt-4 max-w-4xl leading-7 text-white/85">
                RNIT is committed to providing accessible, inclusive, and
                quality technical and vocational education and training that
                equips people with the skills to succeed at work and contribute
                to national development. We pledge to maintain transparency,
                accountability, and excellence in every service.
              </p>
              <Link
                href="/transparency"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-secondary focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Read our public records
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.article>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
