import { motion } from 'framer-motion';
import { ArrowRight, Brain, Code2, Rocket, Sparkles, Users } from 'lucide-react';

const Hero = () => {
  const scrollToForm = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  const highlights = [
    { title: 'Hands-on workshops', icon: Code2 },
    { title: 'Community-led events', icon: Users },
    { title: 'Innovation & growth', icon: Rocket },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden px-4 pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[-8%] top-[-5%] h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-[-4%] top-[10%] h-80 w-80 rounded-full bg-red-500/10 blur-3xl" />
        <div className="absolute bottom-[-8%] left-[20%] h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-6xl items-center">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 shadow-[0_6px_20px_rgba(15,23,42,0.04)]">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-slate-700">GDG On Campus KARE</span>
            </div>

            <h1 className="mb-5 text-4xl font-semibold tracking-[-0.02em] text-slate-900 sm:text-5xl lg:text-7xl">
              Build. Learn. Lead.
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-600 lg:mx-0">
              Join a student-led community creating impact through workshops, hackathons, and hands-on technology experiences.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
              <button onClick={scrollToForm} className="google-button w-full sm:w-auto">
                Apply for Core Team
                <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#domains" className="google-button-secondary w-full sm:w-auto">
                Explore Domains
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {['Workshops', 'Hackathons', 'Community', 'Google Technologies'].map((item) => (
                <span key={item} className="google-pill">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="google-card p-6 md:p-8"
          >
            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-3 text-primary">
                <Brain className="h-5 w-5" />
                <span className="font-semibold">Why students choose GDG</span>
              </div>

              <div className="mt-6 space-y-4">
                {highlights.map(({ title, icon: Icon }) => (
                  <div key={title} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                    <div className="rounded-full bg-primary/10 p-2 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{title}</p>
                      <p className="text-sm text-slate-600">A space to learn, collaborate, and create visible impact.</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-700">
                <p className="font-semibold">Applications are currently closed</p>
                <p className="mt-1">Please check back later or contact the team via the registration section.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
