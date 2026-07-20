import { motion } from 'framer-motion';
import { CalendarDays, Sparkles, Users2, Wifi } from 'lucide-react';

const highlights = [
  {
    title: 'Events that matter',
    text: 'From speaker sessions to hands-on builds, every event is designed to help students learn and connect.',
    icon: CalendarDays,
  },
  {
    title: 'A welcoming community',
    text: 'We are building a space where curious minds can share ideas, collaborate, and grow together.',
    icon: Users2,
  },
  {
    title: 'Built around momentum',
    text: 'The energy of the club comes from students who show up, contribute, and help others level up.',
    icon: Wifi,
  },
];

const CommunitySection = () => {
  return (
    <section className="relative px-4 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="community-card overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="border-b border-slate-200/80 bg-gradient-to-br from-slate-50 to-white p-8 md:p-10 lg:border-b-0 lg:border-r">
              <div className="section-kicker">
                <Sparkles className="h-4 w-4 text-primary" />
                Community & Events
              </div>
              <h2 className="section-heading mb-5 text-left">
                A strong student community shaped by real experiences.
              </h2>
              <p className="max-w-xl text-lg leading-8 text-slate-600">
                GDG On Campus KARE is driven by the energy of its members — people who come together to build, learn, and create opportunities for others.
              </p>
              <div className="mt-8 rounded-[24px] border border-primary/15 bg-primary/5 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">What members gain</p>
                <p className="mt-2 text-base leading-7 text-slate-700">
                  Exposure to technology, leadership experience, collaboration, and a network of peers who are equally ambitious.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 md:p-10">
              <div className="space-y-4">
                {highlights.map(({ title, text, icon: Icon }) => (
                  <div key={title} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
                    <div className="flex items-start gap-3">
                      <div className="rounded-2xl bg-primary/10 p-2 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                        <p className="mt-1 text-sm leading-7 text-slate-600">{text}</p>
                      </div>
                    </div>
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

export default CommunitySection;
