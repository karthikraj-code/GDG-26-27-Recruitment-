import { motion } from 'framer-motion';
import { Globe2, Lightbulb, Rocket, Users } from 'lucide-react';

const MissionBrief = () => {
  const features = [
    { icon: Users, text: 'Build a vibrant tech community on campus' },
    { icon: Lightbulb, text: 'Learn Google technologies through real experiences' },
    { icon: Globe2, text: 'Connect with developers and peers beyond campus' },
    { icon: Rocket, text: 'Lead workshops, events, and innovative initiatives' },
  ];

  return (
    <section id="about" className="relative px-4 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="section-kicker">
            <Lightbulb className="h-4 w-4 text-primary" />
            Mission Brief
          </div>
          <h2 className="section-heading">
            Empowering students through technology and community
          </h2>
          <p className="section-copy">
            GDG On Campus KARE is where curiosity turns into impact through learning, collaboration, and leadership.
          </p>
        </motion.div>

        <motion.div className="google-card p-6 md:p-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-5">
              <p className="text-lg leading-8 text-slate-700">
                Google Developer Groups On Campus KARE is a student-led community focused on helping people learn, build, and grow with Google technologies.
              </p>
              <p className="text-lg leading-8 text-slate-700">
                As a core team member, you will have the opportunity to organize events, guide peers, and contribute to a thriving campus ecosystem of innovation.
              </p>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
              <div className="grid gap-3">
                {features.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_8px_20px_rgba(15,23,42,0.03)]">
                    <div className="rounded-full bg-primary/10 p-2 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionBrief;
