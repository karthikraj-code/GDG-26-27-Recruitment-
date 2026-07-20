import { motion } from 'framer-motion';
import {
  Video,
  Camera,
  Pencil,
  Calendar,
  Code,
  Palette,
  Brain,
  Cloud,
  Smartphone,
  Share2,
  Settings,
  Hexagon,
} from 'lucide-react';
import { useDomain } from '@/context/DomainContext';

interface Domain {
  id: string;
  title: string;
  icon: React.ElementType;
  description: string;
  skills: string[];
}

const domains: Domain[] = [
  { id: 'video', title: 'Video Editing', icon: Video, description: 'Create polished event recaps and promotional content', skills: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'] },
  { id: 'media', title: 'Media & Photography', icon: Camera, description: 'Capture standout moments and tell visual stories', skills: ['Photography', 'Lightroom', 'Storytelling'] },
  { id: 'content', title: 'Content Writing', icon: Pencil, description: 'Write blogs, captions, and technical stories', skills: ['Writing', 'Copywriting', 'SEO'] },
  { id: 'events', title: 'Event Management', icon: Calendar, description: 'Plan workshops, meetups, and community experiences', skills: ['Planning', 'Coordination', 'Public Speaking'] },
  { id: 'web', title: 'Web Development', icon: Code, description: 'Build responsive websites and digital experiences', skills: ['React', 'Next.js', 'TypeScript'] },
  { id: 'design', title: 'Graphic Designing', icon: Palette, description: 'Design posters, banners, and brand visuals', skills: ['Figma', 'Illustrator', 'Canva'] },
  { id: 'ml', title: 'Machine Learning', icon: Brain, description: 'Explore AI and share practical learning', skills: ['Python', 'TensorFlow', 'Data Science'] },
  { id: 'cloud', title: 'Cloud Computing', icon: Cloud, description: 'Work with modern cloud platforms and infrastructure', skills: ['GCP', 'AWS', 'Docker'] },
  { id: 'app', title: 'App Development', icon: Smartphone, description: 'Create mobile apps for Android and iOS', skills: ['Flutter', 'Kotlin', 'React Native'] },
  { id: 'social', title: 'Social Media / PR', icon: Share2, description: 'Grow community presence and engagement', skills: ['Strategy', 'Analytics', 'Community Building'] },
  { id: 'devops', title: 'DevOps', icon: Settings, description: 'Automate pipelines and improve reliability', skills: ['CI/CD', 'Kubernetes', 'Monitoring'] },
];

const Domains = () => {
  const { selectedDomains, toggleDomain } = useDomain();

  return (
    <section id="domains" className="relative px-4 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="section-kicker">
            <Hexagon className="h-4 w-4 text-primary" />
            Choose Your Domain
          </div>
          <h2 className="section-heading">
            Pick the areas you want to grow in
          </h2>
          <p className="section-copy">
            Select one or more domains that match your interests and strengths.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {domains.map((domain, index) => {
            const isSelected = selectedDomains.includes(domain.id);
            return (
              <motion.button
                key={domain.id}
                onClick={() => toggleDomain(domain.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full rounded-[24px] border p-6 text-left transition-all ${isSelected ? 'border-primary bg-primary/5 shadow-[0_14px_35px_rgba(66,133,244,0.12)]' : 'border-slate-200 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.05)] hover:border-slate-300 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]'}`}
              >
                <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${isSelected ? 'bg-primary text-white' : 'bg-slate-100 text-slate-700'}`}>
                  <domain.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900">{domain.title}</h3>
                <p className="mb-4 text-sm leading-6 text-slate-600">{domain.description}</p>
                <div className="flex flex-wrap gap-2">
                  {domain.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>

        {selectedDomains.length > 0 && (
          <motion.div className="mt-10 text-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/10 px-5 py-3 text-sm font-medium text-slate-700">
              <span className="font-semibold text-primary">{selectedDomains.length}</span>
              domain{selectedDomains.length > 1 ? 's' : ''} selected
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Domains;
