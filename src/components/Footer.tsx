import { motion } from 'framer-motion';
import { ExternalLink, Instagram, Linkedin, Mail, MessageCircle, Twitter, Youtube, Globe2 } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: MessageCircle, href: 'https://chat.whatsapp.com/CQNv4oB339j5LIphyskZff', label: 'WhatsApp' },
    { icon: Globe2, href: 'https://gdg-kare.vercel.app/', label: 'Website' },
    { icon: Instagram, href: 'https://www.instagram.com/gdg_oncampus_kare/', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/gdg-kare/', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://x.com/gdsckare', label: 'Twitter' },
    { icon: Youtube, href: 'https://www.youtube.com/@GDG_Oncampus_KARE', label: 'YouTube' },
    { icon: Mail, href: 'mailto:gdsckare@klu.ac.in', label: 'Email' },
  ];

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 rounded-[30px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_12px_36px_rgba(15,23,42,0.05)] md:grid-cols-3 md:p-8">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-slate-50 shadow-sm">
                <img src="/gdg logo.png" alt="GDG Logo" className="h-8 w-8 object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">GDG On Campus</h3>
                <p className="text-sm text-slate-500">KARE</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-7 text-slate-600">
              Google Developer Groups On Campus - Kalasalingam Academy of Research & Education. Building a community of passionate student developers.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              {['About', 'Domains', 'Eligibility', 'Register'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="transition-colors hover:text-primary">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Connect With Us</h4>
            <div className="mb-6 flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-all hover:border-primary hover:text-primary hover:bg-primary/5">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a href="https://linktr.ee/GDG_on_Campus_Kare" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:border-primary hover:text-primary hover:bg-primary/5">
              <ExternalLink className="h-4 w-4" />
              Visit Linktree
            </a>
          </motion.div>
        </div>

        <motion.div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 md:flex-row" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p>© 2026-2027 GDG On Campus KARE. All rights reserved.</p>
          <img src="/group 2b.png" alt="Club Logo" className="h-8 w-auto" />
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
