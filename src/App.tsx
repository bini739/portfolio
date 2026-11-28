import { useState, type FormEvent } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  Github,
  Mail,
  Maximize2,
  Phone,
  QrCode,
  Send,
  User,
} from 'lucide-react';
import {
  CAPABILITIES,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';
import { ProjectModal } from './components/ProjectModal';
import { QrModal } from './components/QrModal';
import { ProjectCardVisual } from './components/ProjectCardVisual';

const INQUIRY_TOPICS = [
  'Project Inquiry',
  'Collaboration',
  'Web Design',
  'General Hello',
] as const;

const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [activeCapabilityId, setActiveCapabilityId] = useState<string>(CAPABILITIES[0].id);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [selectedTopic, setSelectedTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(
    INQUIRY_TOPICS[0]
  );
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formNotice, setFormNotice] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === projectFilter);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const buildMessagePayload = () => {
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = messageText.trim();
    const subject = `${selectedTopic} — ${trimmedName}`;
    const replyLine = trimmedEmail ? `\nReply to: ${trimmedEmail}` : '';
    const body = `Hi Biniyam,\n\n${trimmedMessage}\n\nBest regards,\n${trimmedName}${replyLine}`;
    return { trimmedName, trimmedMessage, subject, body };
  };

  const handleCopyDraft = async () => {
    const { trimmedName, trimmedMessage, subject, body } = buildMessagePayload();
    if (!trimmedName || !trimmedMessage) {
      setFormNotice({
        type: 'error',
        text: 'Enter your name and message first so the full draft can be copied.',
      });
      return;
    }
    const formatted = `To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`;
    await handleCopy('draft', formatted);
    setFormNotice({
      type: 'success',
      text: 'Formatted message and email address copied to your clipboard.',
    });
  };

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { trimmedName, trimmedMessage, subject, body } = buildMessagePayload();

    if (!trimmedName || !trimmedMessage) {
      setFormNotice({
        type: 'error',
        text: 'Please enter your name and a brief message before opening your email client.',
      });
      return;
    }

    setFormNotice({
      type: 'success',
      text: 'Email draft prepared. If your mail client did not open, use Copy Message to paste into webmail.',
    });
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="home" className="min-h-screen bg-[#171716] text-[#e9dfca]">
        {/* Minimalist Top Bar matching reference */}
        <header className="w-full bg-[#171716] px-[5.5%] py-7 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="text-[22px] font-medium tracking-[-0.04em] text-[#e9dfca] whitespace-nowrap shrink-0"
          >
            {PROFILE.brand}
            <span className="text-[#b9a88b]">.</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-xs tracking-[0.14em] uppercase text-[#a99d89]"
          >
            <a
              href="#about"
              className="hover:text-[#e9dfca] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#skills"
              className="hover:text-[#e9dfca] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              What I Do
            </a>
            <a
              href="#projects"
              className="hover:text-[#e9dfca] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#contact"
              className="hover:text-[#e9dfca] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <a
            href="#about"
            aria-label="Explore portfolio"
            className="group inline-flex items-center gap-2.5 text-[#e9dfca] whitespace-nowrap shrink-0"
          >
            <span className="w-[56px] sm:w-[70px] h-px bg-[#e9dfca] block" aria-hidden="true" />
            <ArrowRight className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-2" />
          </a>
        </header>

        <main>
          {/* Full-Bleed Editorial Hero matching reference screenshot */}
          <section className="relative min-h-[calc(100vh-88px)] min-h-[600px] overflow-hidden flex flex-col justify-between px-[5.5%] pt-6 pb-10 sm:pb-12">
            {/* Hero Top Row */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="relative z-30 flex items-center justify-between gap-4"
            >
              <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#e9dfca]">
                {PROFILE.headlineLead}
              </p>
              <p className="hidden sm:block text-xs tracking-[0.18em] uppercase text-[#e9dfca]">
                {PROFILE.location}
              </p>
            </motion.div>

            {/* Oversized PORTFOLIO Display Wordmark behind portrait */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE_SETTLE }}
              className="pointer-events-none absolute inset-x-0 top-[53%] -translate-y-1/2 z-10 flex justify-center px-2"
            >
              <span className="font-display font-black uppercase text-[#e9dfca] text-center leading-[0.88] tracking-[-0.05em] whitespace-nowrap select-none text-[clamp(62px,15.5vw,230px)]">
                PORTFOLIO
              </span>
            </motion.div>

            {/* Centered Cutout Portrait anchored to bottom */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_SETTLE }}
              className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 z-20 w-[min(92%,650px)] sm:w-[min(58%,650px)] h-[78%] sm:h-[94%] flex items-end justify-center"
            >
              {!portraitFailed ? (
                <img
                  src={PROFILE.portraitPath}
                  alt="Biniyam Birhanu portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-contain object-bottom select-none"
                />
              ) : (
                <div className="w-64 h-80 bg-[#21201e] border border-[#3a3731] rounded-t-2xl flex flex-col items-center justify-center text-center p-6 text-[#a99d89]">
                  <User className="w-12 h-12 mb-3 opacity-60" />
                  <p className="text-base font-medium text-[#e9dfca]">{PROFILE.fullName}</p>
                </div>
              )}
            </motion.div>

            {/* Hero Bottom Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_SETTLE }}
              className="relative z-30 flex items-end justify-between gap-6"
            >
              <div>
                <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#a99d89]">
                  {PROFILE.role}
                </p>
                <h1 className="text-base sm:text-xl font-normal text-[#e9dfca] mt-2">
                  {PROFILE.fullName}
                </h1>
              </div>

              <a
                href="#projects"
                className="group inline-flex items-center gap-3 sm:gap-5 pb-2.5 border-b border-[#e9dfca] text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#e9dfca] hover:text-[#b9a88b] hover:border-[#b9a88b] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Discover My Work</span>
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </section>

          {/* 01. About Me (Warm Parchment Canvas) */}
          <section id="about" className="bg-[#e9dfca] text-[#171716] py-24 sm:py-32 px-[8%]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="max-w-7xl mx-auto"
            >
              <p className="text-xs tracking-[0.22em] uppercase text-[#88775d] mb-8 tabular-nums">
                01 · About Me
              </p>

              <h2
                className="font-display font-medium tracking-[-0.03em] leading-[1.05] max-w-4xl"
                style={{
                  fontSize: 'clamp(2.35rem, 5.5vw, 5rem)',
                  textWrap: 'balance',
                }}
              >
                I build digital experiences with{' '}
                <span className="text-[#88775d]">purpose.</span>
              </h2>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-4xl text-[16px] sm:text-[17px] leading-[1.8] text-[#5f594e]">
                <p>
                  Hello, I&apos;m Biniyam Birhanu, a Computer Science student passionate about
                  technology, web design, programming, and networking.
                </p>
                <p>
                  I enjoy learning new technologies and turning ideas into useful digital
                  experiences. My goal is to become a skilled developer and create solutions that
                  help people.
                </p>
              </div>

              <div className="mt-12">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-4 pb-2.5 border-b border-[#171716] text-xs tracking-[0.18em] uppercase text-[#171716] hover:text-[#766d5e] hover:border-[#766d5e] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore My Projects</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          </section>

          {/* 02. Capabilities (Dark Charcoal Canvas, Interactive Rows) */}
          <section id="skills" className="bg-[#171716] text-[#e9dfca] py-24 sm:py-32 px-[8%]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="max-w-7xl mx-auto"
            >
              <p className="text-xs tracking-[0.22em] uppercase text-[#a99d89] mb-8 tabular-nums">
                02 · What I Do
              </p>

              <h2
                className="font-display font-medium tracking-[-0.03em] leading-[1.05] mb-14"
                style={{
                  fontSize: 'clamp(2.35rem, 5.5vw, 5rem)',
                  textWrap: 'balance',
                }}
              >
                My areas of <span className="text-[#a99d89]">interest.</span>
              </h2>

              <div className="border-t border-[#4a4842]">
                {CAPABILITIES.map((capability) => {
                  const isOpen = activeCapabilityId === capability.id;
                  return (
                    <div key={capability.id} className="border-b border-[#4a4842]">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCapabilityId((prev) =>
                            prev === capability.id ? '' : capability.id
                          )
                        }
                        aria-expanded={isOpen}
                        className="w-full py-7 grid grid-cols-[50px_1fr_36px] sm:grid-cols-[80px_1fr_40px] items-center text-left group focus-visible:outline-2 focus-visible:outline-[#e9dfca]"
                      >
                        <span className="text-[13px] text-[#a99d89] tabular-nums">
                          {capability.number}
                        </span>
                        <span className="font-display text-2xl sm:text-[42px] font-normal tracking-[-0.02em] text-[#e9dfca] group-hover:text-[#b9a88b] group-hover:translate-x-2 transition-all duration-200">
                          {capability.title}
                        </span>
                        <span className="flex justify-end text-[#a99d89] group-hover:text-[#b9a88b]">
                          <ChevronDown
                            className={`w-6 h-6 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#e9dfca]' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: EASE_SETTLE }}
                            className="pb-7 pl-[50px] sm:pl-[80px] pr-4 max-w-3xl space-y-3"
                          >
                            <p className="text-[15px] sm:text-base text-[#cfc6b4] leading-relaxed">
                              {capability.summary}
                            </p>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#a99d89]">
                              {capability.focusAreas.map((area, index) => (
                                <span key={area} className="inline-flex items-center gap-3">
                                  {index > 0 && <span aria-hidden="true">·</span>}
                                  <span>{area}</span>
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </section>

          {/* 03. Selected Work (Warm Parchment Canvas + Filter Tabs + Modal Viewer) */}
          <section id="projects" className="bg-[#e9dfca] text-[#171716] py-24 sm:py-32 px-[8%]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="max-w-7xl mx-auto"
            >
              <p className="text-xs tracking-[0.22em] uppercase text-[#88775d] mb-8 tabular-nums">
                03 · Selected Work
              </p>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <div>
                  <h2
                    className="font-display font-medium tracking-[-0.03em] leading-[1.05]"
                    style={{
                      fontSize: 'clamp(2.35rem, 5.5vw, 5rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Things I&apos;ve <span className="text-[#88775d]">worked on.</span>
                  </h2>
                  <p className="mt-4 text-sm sm:text-base text-[#5f594e] max-w-xl">
                    Selected coursework, web builds, and practical utilities. Click any project to
                    explore its deliverables and technical details.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#d8ccb2] rounded-xl self-start md:self-auto"
                >
                  {(
                    [
                      { id: 'all', label: 'All Work' },
                      { id: 'systems', label: 'Systems' },
                      { id: 'web', label: 'Web Design' },
                      { id: 'networking', label: 'Networking' },
                    ] as const
                  ).map((tab) => {
                    const active = projectFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setProjectFilter(tab.id)}
                        className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'text-[#e9dfca]'
                            : 'text-[#4e4940] hover:text-[#171716]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="project-filter-indicator"
                            transition={{ duration: 0.22, ease: EASE_SETTLE }}
                            className="absolute inset-0 bg-[#171716] rounded-lg"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-7"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => {
                    const isFeatured = projectFilter === 'all' && index === 0;

                    return (
                      <motion.article
                        key={project.id}
                        layout
                        initial={{ opacity: 0, y: 18, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.32, delay: index * 0.05, ease: EASE_SETTLE }}
                        className={`group ${isFeatured ? 'md:col-span-2' : ''}`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="w-full h-full text-left rounded-2xl overflow-hidden border border-[#171716]/15 bg-[#e3d7be] hover:border-[#171716]/35 transition-all duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#171716]"
                        >
                          {isFeatured ? (
                            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                              <div className="lg:col-span-7">
                                <ProjectCardVisual project={project} featured />
                              </div>

                              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                                <div>
                                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#766d5e] mb-2">
                                    Featured Case Study · {project.role}
                                  </p>
                                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#171716]">
                                    {project.title}
                                  </h3>
                                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4e4940]">
                                    {project.overview}
                                  </p>

                                  <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[#4e4940] border-t border-[#171716]/12 pt-4">
                                    {project.highlights.slice(0, 2).map((item) => (
                                      <li key={item} className="flex items-start gap-2.5">
                                        <span className="text-[#88775d]" aria-hidden="true">
                                          —
                                        </span>
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="pt-4 border-t border-[#171716]/12 flex items-center justify-between gap-4">
                                  <span className="text-xs font-semibold tracking-wide text-[#171716]">
                                    Inspect Case Study
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#171716] text-[#e9dfca] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                                  >
                                    <ArrowUpRight className="w-4 h-4" />
                                  </span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col h-full">
                              <ProjectCardVisual project={project} />

                              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                                <div>
                                  <div className="flex items-start justify-between gap-4">
                                    <div>
                                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#171716]">
                                        {project.title}
                                      </h3>
                                      <p className="text-xs font-medium text-[#766d5e] mt-1">
                                        {project.role} · {project.subtitle}
                                      </p>
                                    </div>
                                    <span
                                      aria-hidden="true"
                                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#171716]/20 text-[#171716] group-hover:bg-[#171716] group-hover:text-[#e9dfca] transition-colors shrink-0"
                                    >
                                      <ArrowUpRight className="w-4 h-4" />
                                    </span>
                                  </div>

                                  <p className="mt-3.5 text-sm leading-relaxed text-[#4e4940] line-clamp-2">
                                    {project.overview}
                                  </p>
                                </div>

                                <div className="pt-4 border-t border-[#171716]/12 flex items-center justify-between text-xs font-semibold text-[#171716]">
                                  <span>View Project Details</span>
                                  <span className="text-[#766d5e] font-medium tabular-nums">
                                    {project.highlights.length} Deliverables
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}
                        </button>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </section>

          {/* 04. Contact & Quick Message (Comfortable Two-Column Executive Layout) */}
          <section id="contact" className="bg-[#171716] text-[#e9dfca] py-24 sm:py-32 px-[8%]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="max-w-7xl mx-auto"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                <div>
                  <p className="text-xs tracking-[0.22em] uppercase text-[#a99d89] mb-6 tabular-nums">
                    04 · Get in Touch
                  </p>

                  <h2
                    className="font-display font-medium tracking-[-0.03em] leading-[1.03] max-w-3xl"
                    style={{
                      fontSize: 'clamp(2.6rem, 6vw, 5.25rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Have an idea?
                    <br />
                    Let&apos;s <span className="text-[#a99d89]">connect.</span>
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#a99d89] max-w-md leading-relaxed">
                  Open to web design collaborations, software projects, and computer science
                  opportunities. Choose a direct channel or write a message below.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Column: Direct Channels + GitHub QR Pass */}
                <div className="lg:col-span-5 space-y-8">
                  <div className="border-t border-[#32302b]">
                    {/* Phone */}
                    <div className="py-5 border-b border-[#32302b] flex items-center justify-between gap-4">
                      <a href={PROFILE.phoneHref} className="group flex items-center gap-4 min-w-0">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#21201e] border border-[#32302b] text-[#b9a88b] group-hover:border-[#b9a88b] transition-colors shrink-0">
                          <Phone className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] tracking-[0.16em] uppercase text-[#a99d89]">
                            Phone
                          </p>
                          <p className="text-base sm:text-lg font-medium text-[#e9dfca] group-hover:text-[#b9a88b] transition-colors tabular-nums truncate">
                            {PROFILE.phoneDisplay}
                          </p>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => void handleCopy('phone', PROFILE.phoneDisplay)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#32302b] rounded-lg text-[#cfc6b4] hover:text-[#e9dfca] hover:border-[#b9a88b] transition-colors whitespace-nowrap shrink-0"
                      >
                        {copiedKey === 'phone' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#b9a88b]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* GitHub */}
                    <div className="py-5 border-b border-[#32302b] flex items-center justify-between gap-4">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 min-w-0"
                      >
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#21201e] border border-[#32302b] text-[#b9a88b] group-hover:border-[#b9a88b] transition-colors shrink-0">
                          <Github className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] tracking-[0.16em] uppercase text-[#a99d89]">
                            GitHub
                          </p>
                          <p className="text-base sm:text-lg font-medium text-[#e9dfca] group-hover:text-[#b9a88b] transition-colors truncate">
                            {PROFILE.githubHandle}
                          </p>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => void handleCopy('github', PROFILE.githubUrl)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#32302b] rounded-lg text-[#cfc6b4] hover:text-[#e9dfca] hover:border-[#b9a88b] transition-colors whitespace-nowrap shrink-0"
                      >
                        {copiedKey === 'github' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#b9a88b]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Email */}
                    <div className="py-5 border-b border-[#32302b] flex items-center justify-between gap-4">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="group flex items-center gap-4 min-w-0"
                      >
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#21201e] border border-[#32302b] text-[#b9a88b] group-hover:border-[#b9a88b] transition-colors shrink-0">
                          <Mail className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] tracking-[0.16em] uppercase text-[#a99d89]">
                            Email
                          </p>
                          <p className="text-base sm:text-lg font-medium text-[#e9dfca] group-hover:text-[#b9a88b] transition-colors truncate">
                            {PROFILE.email}
                          </p>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => void handleCopy('email', PROFILE.email)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#32302b] rounded-lg text-[#cfc6b4] hover:text-[#e9dfca] hover:border-[#b9a88b] transition-colors whitespace-nowrap shrink-0"
                      >
                        {copiedKey === 'email' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#b9a88b]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Warm-Parchment GitHub QR Pass Card */}
                  <div className="bg-[#e9dfca] text-[#171716] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#171716]/12">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#766d5e]">
                          Scan to Visit
                        </p>
                        <h3 className="font-display text-xl font-semibold tracking-tight text-[#171716] mt-0.5">
                          My GitHub Profile
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setQrModalOpen(true)}
                        aria-label="Enlarge GitHub QR code"
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#171716] border border-[#171716]/20 rounded-lg hover:bg-[#171716] hover:text-[#e9dfca] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Enlarge</span>
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setQrModalOpen(true)}
                        aria-label="Open enlarged GitHub QR code"
                        className="group relative p-3 shrink-0 focus-visible:outline-2 focus-visible:outline-[#171716] rounded-xl"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#171716] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#171716] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#171716] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#171716] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        />

                        <div className="w-[120px] h-[120px] bg-white p-2 rounded-lg flex items-center justify-center">
                          {!qrFailed ? (
                            <img
                              src={PROFILE.githubQrPath}
                              alt="QR code linking to Biniyam's GitHub profile"
                              referrerPolicy="no-referrer"
                              onError={() => setQrFailed(true)}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-[#171716]">
                              <QrCode className="w-10 h-10 mb-1" />
                              <span className="text-[11px] font-medium">
                                {PROFILE.githubHandle}
                              </span>
                            </div>
                          )}
                        </div>
                      </button>

                      <div className="space-y-1.5 text-center sm:text-left">
                        <p className="text-sm font-semibold text-[#171716]">
                          {PROFILE.fullName} · {PROFILE.githubHandle}
                        </p>
                        <p className="text-xs leading-relaxed text-[#5f594e]">
                          Scan with any camera to explore repositories, code experiments, and updates.
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#171716]/12 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={PROFILE.githubQrPath}
                        download="biniyam-github-qr.png"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4e4940] hover:text-[#171716] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Save QR</span>
                      </a>

                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#171716] text-[#e9dfca] rounded-lg hover:bg-[#2a2926] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>github.com/bini739</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Column: Comfortable, Elevated Quick Message Composer */}
                <form
                  onSubmit={handleInquirySubmit}
                  className="lg:col-span-7 bg-[#1e1d1b] border border-[#32302b] rounded-2xl p-7 sm:p-10 space-y-6"
                >
                  <div className="pb-5 border-b border-[#32302b] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-medium text-[#e9dfca]">
                        Send a Quick Message
                      </h3>
                      <p className="text-xs sm:text-sm text-[#a99d89] mt-1">
                        Delivered directly to {PROFILE.email}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Inquiry Topic Selector */}
                  <div>
                    <p className="text-xs font-medium text-[#a99d89] mb-2.5">What is this about?</p>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TOPICS.map((topic) => {
                        const active = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSelectedTopic(topic)}
                            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-[#e9dfca] text-[#171716] border-[#e9dfca]'
                                : 'bg-[#171716] text-[#cfc6b4] border-[#32302b] hover:border-[#6a655c] hover:text-[#e9dfca]'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="sender-name"
                        className="block text-xs font-medium text-[#cfc6b4] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="sender-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (formNotice) setFormNotice(null);
                        }}
                        placeholder="Alex Abebe"
                        className="w-full px-4 py-3 text-sm bg-[#171716] border border-[#3a3833] rounded-xl text-[#e9dfca] placeholder:text-[#766d5e] focus:outline-none focus:border-[#e9dfca] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="sender-email"
                        className="block text-xs font-medium text-[#cfc6b4] mb-2"
                      >
                        Your Email <span className="text-[#766d5e]">(optional)</span>
                      </label>
                      <input
                        id="sender-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 text-sm bg-[#171716] border border-[#3a3833] rounded-xl text-[#e9dfca] placeholder:text-[#766d5e] focus:outline-none focus:border-[#e9dfca] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="sender-message"
                        className="block text-xs font-medium text-[#cfc6b4]"
                      >
                        Message
                      </label>
                      <span className="text-[11px] text-[#766d5e] tabular-nums">
                        {messageText.length} characters
                      </span>
                    </div>
                    <textarea
                      id="sender-message"
                      rows={5}
                      value={messageText}
                      onChange={(e) => {
                        setMessageText(e.target.value);
                        if (formNotice) setFormNotice(null);
                      }}
                      placeholder="Tell me a little about your project, timeline, or how we can work together..."
                      className="w-full px-4 py-3 text-sm leading-relaxed bg-[#171716] border border-[#3a3833] rounded-xl text-[#e9dfca] placeholder:text-[#766d5e] focus:outline-none focus:border-[#e9dfca] transition-colors resize-y"
                    />
                  </div>

                  <AnimatePresence>
                    {formNotice && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        role="status"
                        className={`text-xs px-4 py-3 rounded-xl border ${
                          formNotice.type === 'error'
                            ? 'text-amber-300 bg-amber-950/30 border-amber-800/50'
                            : 'text-[#e9dfca] bg-[#242321] border-[#4a4842]'
                        }`}
                      >
                        {formNotice.text}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => void handleCopyDraft()}
                      className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border border-[#3a3833] rounded-xl text-[#cfc6b4] hover:text-[#e9dfca] hover:border-[#b9a88b] transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'draft' ? (
                        <>
                          <Check className="w-4 h-4 text-[#b9a88b]" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="inline-flex items-center gap-2.5 px-6 py-3 text-xs sm:text-sm font-semibold bg-[#e9dfca] text-[#171716] rounded-xl hover:bg-[#d5c7ad] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>Open in Mail App</span>
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-[#171716] border-t border-[#32302b] px-[5.5%] py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <a
              href="#home"
              className="text-[22px] font-medium tracking-[-0.04em] text-[#e9dfca]"
            >
              {PROFILE.brand}
              <span className="text-[#b9a88b]">.</span>
            </a>

            <p className="text-xs text-[#a99d89] tabular-nums">© 2026 {PROFILE.fullName}</p>

            <a
              href="#home"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#e9dfca] hover:text-[#b9a88b] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </footer>

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <QrModal
          open={qrModalOpen}
          qrFailed={qrFailed}
          onQrError={() => setQrFailed(true)}
          onClose={() => setQrModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
