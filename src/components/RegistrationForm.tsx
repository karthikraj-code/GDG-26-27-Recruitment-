import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Hash, Mail, Phone, Building, GraduationCap, Hexagon, Wrench, MessageSquare, Link, Loader2, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useDomain } from '@/context/DomainContext';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';

const domainMapping: { [key: string]: string } = {
  'video': 'Video Editing',
  'media': 'Media & Photography',
  'content': 'Content Writing',
  'events': 'Event Management',
  'web': 'Web Development',
  'design': 'Graphic Designing',
  'ml': 'Machine Learning',
  'cloud': 'Cloud Computing',
  'app': 'App Development',
  'social': 'Social Media / PR',
  'devops': 'DevOps',
};

// Reverse mapping from domain names to IDs
const reverseDomainMapping: { [key: string]: string } = {
  'Video Editing': 'video',
  'Media & Photography': 'media',
  'Content Writing': 'content',
  'Event Management': 'events',
  'Web Development': 'web',
  'Graphic Designing': 'design',
  'Machine Learning': 'ml',
  'Cloud Computing': 'cloud',
  'App Development': 'app',
  'Social Media / PR': 'social',
  'DevOps': 'devops',
};

const domains = [
  'Video Editing',
  'Media & Photography',
  'Content Writing',
  'Event Management',
  'Web Development',
  'Graphic Designing',
  'Machine Learning',
  'Cloud Computing',
  'App Development',
  'Social Media / PR',
  'DevOps',
];

const RegistrationForm = () => {
  const { toast } = useToast();
  const { selectedDomains, setSelectedDomains } = useDomain();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isEmailDuplicate, setIsEmailDuplicate] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [touchedFields, setTouchedFields] = useState<{ [key: string]: boolean }>({});
  const [formData, setFormData] = useState({
    fullName: '',
    registerNumber: '',
    email: '',
    phone: '',
    department: '',
    section: '',
    yearOfStudy: '2nd Year',
    domains: [] as string[],
    skills: '',
    whyJoin: '',
    portfolio: '',
  });

  // Validation functions
  const validateName = (name: string): string | null => {
    if (name.trim().length < 3) {
      return 'Name must be at least 3 characters long';
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      return 'Name must contain only letters and spaces';
    }
    return null;
  };

  const validateRegisterNumber = (regNo: string): string | null => {
    if (!regNo.startsWith('9925') && !regNo.startsWith('9825') && !regNo.startsWith('9')) {
      return 'Registration number must start with 9925, 9825, or 9';
    }
    if (!/^\d{10,15}$/.test(regNo)) {
      return 'Registration number must be between 10 and 15 digits';
    }
    return null;
  };

  const validatePhone = (phone: string): string | null => {
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return 'Phone number must be exactly 10 digits';
    }
    if (!/^\d{10}$/.test(cleanPhone)) {
      return 'Phone number must contain only digits';
    }
    return null;
  };

  const validateWhyJoin = (text: string): string | null => {
    const length = text.trim().length;
    if (length < 20) {
      return `"Why you want "to"join" must be at least 20 characters (current: ${length})`;
    }
    if (length > 250 ) {
      return `"Why join" must not exceed 250 characters (current: ${length})`;
    }
    return null;
  };

  const validateUrl = (url: string): string | null => {
    if (!url) return null;

    try {
      const urlObj = new URL(url);
      if (!['http:', 'https:'].includes(urlObj.protocol)) {
        return 'URL must start with http:// or https://';
      }
      return null;
    } catch {
      return 'Invalid URL format. Please enter a valid URL';
    }
  };

  const validateEmail = (email: string, registerNumber: string): string | null => {
    if (!email) {
      return 'Email is required';
    }

    const normalizedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail)) {
      return 'Invalid email format';
    }
    if (!normalizedEmail.endsWith('@klu.ac.in')) {
      return 'Email must be from klu.ac.in domain';
    }

    const trimmedRegisterNumber = registerNumber.trim().toLowerCase();
    if (trimmedRegisterNumber) {
      const expectedEmail = `${trimmedRegisterNumber}@klu.ac.in`;
      if (normalizedEmail !== expectedEmail) {
        return `Email must use your registration number, for example ${expectedEmail}`;
      }
    }

    return null;
  };

  // Sync selected domains from context to form when they change
  useEffect(() => {
    const mappedDomains = selectedDomains.map(id => domainMapping[id]).filter(Boolean);
    setFormData((prev) => ({
      ...prev,
      domains: mappedDomains,
    }));
  }, [selectedDomains]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let processedValue = value;

    // Auto-format register number input
    if (name === 'registerNumber') {
      processedValue = value.toUpperCase().replace(/\D/g, '').slice(0, 15);
    }

    // Auto-format phone input to remove non-digits
    if (name === 'phone') {
      processedValue = value.replace(/\D/g, '').slice(0, 10);
    }

    // Auto-add https:// to portfolio URL if missing
    if (name === 'portfolio' && value && !value.startsWith('http')) {
      processedValue = 'https://' + value;
    }

    setFormData({ ...formData, [name]: processedValue });

    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }

    // If user edits email, clear duplicate flag
    if (name === 'email') {
      setIsEmailDuplicate(false);
    }
  };

  const checkEmailExists = async (email: string) => {
    try {
      if (!isSupabaseConfigured() || !supabase) return false;
      const { data, error } = await supabase.from('registrations').select('id').eq('email', email).limit(1);
      if (error) {
        console.error('Error checking email existence:', error);
        return false;
      }
      return Array.isArray(data) && data.length > 0;
    } catch (err) {
      console.error('Error checking email existence:', err);
      return false;
    }
  };

  const handleBlur = async (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouchedFields((prev) => ({ ...prev, [name]: true }));

    // Validate specific field based on its name
    let error: string | null = null;
    const fieldValue = value.trim();

    switch (name) {
      case 'fullName':
        error = validateName(fieldValue);
        break;
      case 'registerNumber':
        error = validateRegisterNumber(fieldValue);
        break;
      case 'email':
        error = validateEmail(fieldValue, formData.registerNumber);
        // If format is valid, check duplicates in DB
        if (!error && fieldValue) {
          const exists = await checkEmailExists(fieldValue);
          if (exists) {
            error = 'An application with this email already exists';
            setIsEmailDuplicate(true);
          } else {
            setIsEmailDuplicate(false);
          }
        }
        break;
      case 'phone':
        error = validatePhone(fieldValue);
        break;
      case 'department':
        if (!fieldValue) error = 'Please enter your department';
        break;
      case 'section':
        if (!fieldValue) error = 'Please enter your section';
        break;
      case 'skills':
        if (!fieldValue) error = 'Please enter your skills';
        break;
      case 'whyJoin':
        error = validateWhyJoin(fieldValue);
        break;
      case 'portfolio':
        if (!fieldValue) {
          error = 'Please provide a portfolio URL (GitHub/LinkedIn/Drive) starting with https://';
        } else {
          error = validateUrl(fieldValue);
        }
        break;
    }

    if (error) {
      setFormErrors((prev) => ({ ...prev, [name]: error }));
    } else {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const toggleDomain = (domain: string) => {
    setFormData((prev) => ({
      ...prev,
      domains: prev.domains.includes(domain)
        ? prev.domains.filter((d) => d !== domain)
        : [...prev.domains, domain],
    }));

    // Update the context as well
    const domainId = reverseDomainMapping[domain];
    if (domainId) {
      setSelectedDomains(
        selectedDomains.includes(domainId)
          ? selectedDomains.filter((d) => d !== domainId)
          : [...selectedDomains, domainId]
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};
    
    // Validate name
    const nameError = validateName(formData.fullName);
    if (nameError) errors.fullName = nameError;

    // Validate register number
    const regError = validateRegisterNumber(formData.registerNumber);
    if (regError) errors.registerNumber = regError;

    // Validate phone
    const phoneError = validatePhone(formData.phone);
    if (phoneError) errors.phone = phoneError;

    // Validate email
    const emailError = validateEmail(formData.email, formData.registerNumber);
    if (emailError) errors.email = emailError;

    // Validate domains
    if (formData.domains.length === 0) {
      errors.domains = 'Please select at least one domain';
    }

    // Validate skills
    if (!formData.skills.trim()) {
      errors.skills = 'Please enter your skills';
    }

    // Validate why join
    const whyJoinError = validateWhyJoin(formData.whyJoin);
    if (whyJoinError) errors.whyJoin = whyJoinError;

    // Validate portfolio URL (required)
    if (!formData.portfolio || !formData.portfolio.trim()) {
      errors.portfolio = 'Portfolio or LinkedIn Or Github URL is required';
    } else {
      const urlError = validateUrl(formData.portfolio);
      if (urlError) errors.portfolio = urlError;
    }

    // Validate department
    if (!formData.department.trim()) {
      errors.department = 'Please enter your department';
    }

    // Validate section
    if (!formData.section.trim()) {
      errors.section = 'Please enter your section';
    }

    // Validate year of study
    if (!formData.yearOfStudy.trim()) {
      errors.yearOfStudy = 'Please select your year of study';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);
    
    try {
      // Check if Supabase is configured
      if (!isSupabaseConfigured() || !supabase) {
        throw new Error('Supabase is not configured. Please create a .env file with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY. See SUPABASE_SETUP.md for instructions.');
      }

      // Re-check duplicate email to avoid race conditions
      const already = await checkEmailExists(formData.email);
      if (already) {
        setFormErrors({ email: 'An application with this email already exists' });
        setIsEmailDuplicate(true);
        setIsSubmitting(false);
        return;
      }

      // Insert data into Supabase
      const { data, error } = await supabase!
        .from('registrations')
        .insert([
          {
            full_name: formData.fullName,
            register_number: formData.registerNumber,
            email: formData.email,
            phone: formData.phone,
            department: formData.department,
            section: formData.section || null,
            year: formData.yearOfStudy,
            year_of_study: formData.yearOfStudy,
            domains: formData.domains,
            skills: formData.skills,
            why_join: formData.whyJoin,
            portfolio: formData.portfolio || null,
          },
        ])
        .select();

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      setIsSubmitting(false);
      setIsSuccess(true);
      
      toast({
        title: "Registration Successful",
        description: "Your application has been submitted successfully!",
      });

      // Reset form after successful submission
      setFormData({
        fullName: '',
        registerNumber: '',
        email: '',
        phone: '',
        department: '',
        section: '',
        yearOfStudy: '2nd Year',
        domains: [],
        skills: '',
        whyJoin: '',
        portfolio: '',
      });
    } catch (error: unknown) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
      
      toast({
        title: "Submission Failed",
        description: error instanceof Error
          ? error.message
          : "An error occurred while submitting your application. Please try again.",
        variant: "destructive",
      });
    }
  };

  const registrationsClosed = true;

  if (registrationsClosed) {
    return (
      <section id="registration" className="relative py-24 px-4 md:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            className="glass-panel rounded-3xl p-12 text-center relative overflow-hidden"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-destructive" />
                <span className="font-mono text-destructive text-sm">// REGISTRATIONS.CLOSED</span>
              </div>

              <h3 className="font-display text-3xl md:text-4xl font-bold neon-text mb-4">
                Registrations Closed
              </h3>

              <p className="font-body text-lg text-foreground/80 mb-6">
                We are closing registrations due to overwhelming responses. If any students still
                want to apply, please contact the team.
              </p>

              <div className="px-6 py-3 rounded-full bg-primary/10 border border-primary/30 inline-block">
                <p className="font-body text-primary">Thank you for your interest!</p>
              </div>
              <div className="mt-6">
                <a
                  href="https://wa.me/919025570276"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition-colors"
                  aria-label="Message on WhatsApp if you're intrested"
                >
                  Message the team on WhatsApp if you're intrested to get a chance
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  if (isSuccess) {
    return (
      <section id="registration" className="relative py-24 px-4 md:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            className="glass-panel rounded-3xl p-12 text-center relative overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Success animation */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            <motion.div
              className="relative z-10"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* Success icon */}
              <motion.div
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-primary/20 flex items-center justify-center relative"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                <CheckCircle className="w-12 h-12 text-primary" />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary"
                  animate={{ scale: [1, 1.5, 1.5], opacity: [0.8, 0, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary"
                  animate={{ scale: [1, 1.5, 1.5], opacity: [0.8, 0, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="font-mono text-primary text-sm">SYNC COMPLETE</span>
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                
                <h3 className="font-display text-3xl md:text-4xl font-bold neon-text mb-4">
                  Activation Successful
                </h3>
                
                <p className="font-body text-lg text-foreground/80 mb-6">
                  Your application has been submitted successfully!
                </p>
                
                <div className="px-6 py-3 rounded-full bg-primary/10 border border-primary/30 inline-block">
                  <p className="font-body text-primary">
                    Our team will contact you soon
                  </p>
                </div>
                {/* WhatsApp join placeholder - update the href with your group URL */}
                <div className="mt-6">
                  <a
                    href="https://chat.whatsapp.com/CQNv4oB339j5LIphyskZff" /* update this with your WhatsApp group URL */
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition-colors"
                    aria-label="Join WhatsApp Group"
                  >
                    Join WhatsApp Group
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="registration" className="relative py-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-kicker mb-4">
            <Send className="w-6 h-6 text-primary" />
            <span className="font-mono text-primary text-sm">// INITIATE.REGISTRATION</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold neon-text mb-4">
            Core Activation Form
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Complete the form below to apply for the GDG On Campus KARE Core Team
          </p>
        </motion.div>

        {/* Form panel */}
        <motion.div
          className="glass-panel rounded-2xl p-6 md:p-10 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative corner elements */}
          <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-primary/30 rounded-tl-2xl" />
          <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-primary/30 rounded-tr-2xl" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-primary/30 rounded-bl-2xl" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-primary/30 rounded-br-2xl" />

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                icon={User}
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                placeholder="Enter your full name"
                error={formErrors.fullName}
                requirements={[
                  'Minimum 3 characters long',
                  'Only letters and spaces allowed',
                  'No numbers or special characters'
                ]}
              />
              <FormField
                icon={Hash}
                label="Register Number"
                name="registerNumber"
                value={formData.registerNumber}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                placeholder="e.g., 992500xxxx"
                error={formErrors.registerNumber}
                requirements={[
                  'Must start with 9925, 9825, or 9',
                  'Between 10 and 15 digits long',
                  'Only numbers allowed'
                ]}
              />
              <FormField
                icon={Mail}
                label="Email ID"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                placeholder="9925000000@klu.ac.in"
                error={formErrors.email}
                requirements={[
                  'Valid email address required',
                  'Use your registration number as the username',
                  'Format: 9925000000@klu.ac.in'
                ]}
              />
              <FormField
                icon={Phone}
                label="Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                placeholder="XXXXXXXXXX"
                error={formErrors.phone}
                requirements={[
                  'Exactly 10 digits',
                  'Only numbers allowed',
                  'No spaces or dashes',
                  'Indian mobile number format'
                ]}
              />
              <FormField
                icon={Building}
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                placeholder="e.g., CSE, ECE, IT"
                error={formErrors.department}
                requirements={[
                  'Your academic department',
                  'Examples: CSE, ECE, IT, ME, EE'
                ]}
              />
              <FormField
                icon={Building}
                label="Section"
                name="section"
                value={formData.section}
                onChange={handleInputChange}
                onBlur={handleBlur}
                required
                placeholder="e.g., S01, S02, S03, S06, A, B, C"
                error={formErrors.section}
                requirements={[
                  'Your class section (optional)',
                  'Examples: S01, S02, A, B, C'
                ]}
              />
            </div>

            {/* Year of Study */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className="font-display font-semibold text-foreground">
                  Year of Study <span className="text-destructive">*</span>
                </label>
                <select
                  name="yearOfStudy"
                  value={formData.yearOfStudy}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground shadow-sm outline-none focus:border-primary"
                >
                  <option value="2nd Year">2nd year</option>
                  <option value="3rd Year">3rd year</option>
                </select>
                {formErrors.yearOfStudy && (
                  <p className="text-sm text-destructive">{formErrors.yearOfStudy}</p>
                )}
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 p-4">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span className="font-body text-foreground">Eligible for 2nd & 3rd year students</span>
              </div>
            </div>

            {/* Domain Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Hexagon className="w-5 h-5 text-primary" />
                <label className="font-display font-semibold text-foreground">
                  Select Domain(s) <span className="text-destructive">*</span>
                </label>
              </div>
              <div className="relative">
                <div className="flex flex-wrap gap-3">
                  {domains.map((domain) => {
                    const isSelected = formData.domains.includes(domain);
                    return (
                      <motion.button
                        key={domain}
                        type="button"
                        onClick={() => toggleDomain(domain)}
                        className={`px-4 py-2 rounded-full font-body text-sm border transition-all ${
                          isSelected
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-muted/30 text-foreground/80 border-muted hover:border-primary/50'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {domain}
                      </motion.button>
                    );
                  })}
                </div>
                {formErrors.domains && (
                  <motion.div
                    className="absolute top-full mt-2 left-0 bg-destructive text-destructive-foreground px-3 py-1.5 rounded-lg text-xs font-body flex items-center gap-1.5 shadow-lg z-50"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <AlertCircle className="w-3 h-3 flex-shrink-0" />
                    <span>{formErrors.domains}</span>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Skills */}
            <FormField
              icon={Wrench}
              label="Skills / Tools Known"
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              required
              onBlur={handleBlur}
              placeholder="e.g., React, Figma, Python, Video Editing..."
              error={formErrors.skills}
              requirements={[
                'List your technical skills',
                'Separate multiple skills with commas',
                'Examples: React, Python, Figma, etc.',
                'Be specific about tools and languages'
              ]}
            />

            {/* Why Join */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <label className="font-display font-semibold text-foreground">
                    Why do you want to join GDG? <span className="text-destructive">*</span>
                  </label>
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  {formData.whyJoin.trim().length}/15-200
                </span>
              </div>
              <div className="relative">
                <textarea
                  name="whyJoin"
                  value={formData.whyJoin}
                  onChange={handleInputChange}
                  required
                  onBlur={handleBlur}
                  placeholder="Tell us about your motivation and what you hope to contribute..."
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl bg-input/50 border transition-all font-body text-foreground placeholder:text-muted-foreground resize-none outline-none ${
                    formErrors.whyJoin
                      ? 'border-destructive focus:ring-1 focus:ring-destructive focus:border-destructive'
                      : 'border-border focus:border-primary focus:ring-1 focus:ring-primary'
                  }`}
                />
                {formErrors.whyJoin && (
                  <motion.div
                    className="absolute top-full mt-1 right-0 bg-destructive text-destructive-foreground px-3 py-1.5 rounded-lg text-xs font-body whitespace-nowrap flex items-center gap-1.5 shadow-lg z-50"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <AlertCircle className="w-3 h-3 flex-shrink-0" />
                    <span>{formErrors.whyJoin}</span>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Portfolio */}
            <FormField
              icon={Link}
              label="Portfolio URL / GitHub URL / Resume Drive Link / LinkedIn URL"
              name="portfolio"
              value={formData.portfolio}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              placeholder="https://example.com/your-portfolio"
              error={formErrors.portfolio}
              requirements={[
                'Any valid URL is accepted',
                'Use a portfolio, GitHub, resume, or LinkedIn link',
                'Examples:',
                '• https://github.com/yourprofile',
                '• https://linkedin.com/in/yourprofile',
                '• https://yourportfolio.com'
              ]}
            />

            {/* Submit Button */}
            <motion.div
              className="pt-4"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                type="submit"
                disabled={isSubmitting || isEmailDuplicate}
                className="glow-button w-full flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Syncing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Sync & Submit</span>
                  </>
                )}
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

interface FormFieldProps {
  icon: React.ElementType;
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  error?: string;
  readOnly?: boolean;
  requirements?: string[];
}

const FormField = ({
  icon: Icon,
  label,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  type = 'text',
  required = false,
  error,
  readOnly = false,
  requirements = [],
}: FormFieldProps) => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-primary" />
        <label className="font-display text-sm font-medium text-foreground">
          {label} {required && <span className="text-destructive">*</span>}
        </label>
      </div>
      <div className="relative">
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          readOnly={readOnly}
          className={`w-full px-4 py-3 rounded-xl bg-input/50 border transition-all font-body text-foreground placeholder:text-muted-foreground outline-none ${
            readOnly ? 'opacity-75 cursor-not-allowed' : ''
          } ${
            error
              ? 'border-destructive focus:ring-1 focus:ring-destructive focus:border-destructive'
              : 'border-border focus:border-primary focus:ring-1 focus:ring-primary'
          }`}
        />
        {error && (
          <motion.div
            className="absolute top-full mt-1 right-0 bg-destructive text-destructive-foreground px-3 py-1.5 rounded-lg text-xs font-body whitespace-nowrap flex items-center gap-1.5 shadow-lg z-50"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <AlertCircle className="w-3 h-3 flex-shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default RegistrationForm;
