import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const coverStyles =
    project?.surfaceVariant === 'sand'
      ? 'bg-[#b9a88b] text-[#171716]'
      : project?.surfaceVariant === 'oat'
        ? 'bg-[#d5c7ad] text-[#171716]'
        : 'bg-[#242321] text-[#e9dfca]';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-[#171716] text-[#e9dfca] border border-[#3a3731] rounded-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#2e2d29]">
              <div className="flex items-center gap-3 text-xs text-[#a99d89] tabular-nums">
                <span>{project.number}</span>
                <span aria-hidden="true">·</span>
                <span>{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#e9dfca] hover:bg-[#242321] transition-colors focus-visible:outline-2 focus-visible:outline-[#e9dfca]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className={`px-8 py-10 flex items-center justify-between ${coverStyles}`}>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] opacity-75 mb-2">
                  Selected Project
                </p>
                <h3
                  id="project-modal-title"
                  className="text-3xl sm:text-4xl font-bold tracking-tight"
                >
                  {project.title}
                </h3>
              </div>
              <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tighter opacity-25 tabular-nums select-none">
                {project.number}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-[#2e2d29] text-sm">
                <div>
                  <p className="text-xs text-[#a99d89] mb-1">Role</p>
                  <p className="text-[#e9dfca] font-medium">{project.role}</p>
                </div>
                <div>
                  <p className="text-xs text-[#a99d89] mb-1">Focus &amp; Stack</p>
                  <p className="text-[#e9dfca]">{project.stack}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#e9dfca] mb-2">Overview</h4>
                <p className="text-[15px] leading-relaxed text-[#cfc6b4]">{project.overview}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#e9dfca] mb-3">Key Deliverables</h4>
                <ul className="space-y-2.5 text-sm text-[#cfc6b4]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-[#b9a88b] mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#2e2d29] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-[#cfc6b4] hover:text-[#e9dfca] transition-colors whitespace-nowrap shrink-0"
                >
                  Close
                </button>

                <a
                  href={project.actionHref}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#e9dfca] text-[#171716] rounded-lg hover:bg-[#d5c7ad] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{project.actionLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
