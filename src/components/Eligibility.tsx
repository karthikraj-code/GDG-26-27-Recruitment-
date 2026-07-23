import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Scan, Shield } from 'lucide-react';

const requirements = [
  { id: 1, text: '2nd or 3rd year student with a genuine interest in technology' },
  { id: 2, text: 'Willing to contribute to the campus tech community' },
  { id: 3, text: 'Ready to learn, collaborate, and lead with GDG' },
];

const Eligibility = () => {
  const [scanning, setScanning] = useState(false);
  const [verified, setVerified] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !scanning && verified.length === 0) {
            startScan();
          }
        });
      },
      { threshold: 0.45 }
    );

    const element = document.getElementById('eligibility');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [scanning, verified.length]);

  const startScan = () => {
    setScanning(true);
    setVerified([]);

    requirements.forEach((_, index) => {
      setTimeout(() => {
        setVerified((prev) => [...prev, index + 1]);
        if (index === requirements.length - 1) {
          setTimeout(() => setScanning(false), 500);
        }
      }, 800 * (index + 1));
    });
  };

  return (
    <section id="eligibility" className="relative px-4 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="section-kicker">
            <Shield className="h-4 w-4 text-primary" />
            Eligibility
          </div>
          <h2 className="section-heading">
            Verify your fit for the core team
          </h2>
          <p className="section-copy">
            We look for enthusiastic 2nd and 3rd year students who are ready to learn, contribute, and grow with the community.
          </p>
        </motion.div>

        <motion.div className="google-card p-6 md:p-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-[0_8px_22px_rgba(15,23,42,0.03)]">
            <div className="flex items-center gap-3">
              <Scan className={`h-5 w-5 ${scanning ? 'text-primary animate-pulse' : 'text-slate-600'}`} />
              <span className="text-sm font-medium text-slate-700">
                {scanning ? 'Scanning your profile...' : verified.length === 3 ? 'Verification complete' : 'Ready to verify'}
              </span>
            </div>
            {verified.length === 3 && (
              <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                Verified
              </div>
            )}
          </div>

          <div className="space-y-3">
            {requirements.map((req, index) => {
              const isVerified = verified.includes(req.id);
              return (
                <div key={req.id} className={`flex items-center gap-3 rounded-2xl border p-4 transition-all ${isVerified ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-white'}`}>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${isVerified ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {isVerified ? <CheckCircle className="h-5 w-5" /> : <span className="text-sm font-semibold">{index + 1}</span>}
                  </div>
                  <span className={`flex-1 text-sm font-medium ${isVerified ? 'text-emerald-700' : 'text-slate-700'}`}>{req.text}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button onClick={startScan} disabled={scanning} className="google-button-secondary">
              {scanning ? 'Scanning...' : 'Run Verification Scan'}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Eligibility;
