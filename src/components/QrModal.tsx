import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, QrCode, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface QrModalProps {
  open: boolean;
  qrFailed: boolean;
  onQrError: () => void;
  onClose: () => void;
}

export function QrModal({ open, qrFailed, onQrError, onClose }: QrModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md bg-[#e9dfca] text-[#171716] rounded-2xl overflow-hidden border border-[#b9a88b]/40"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#171716]/12">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#5f594e]">
                GitHub · {PROFILE.githubHandle}
              </p>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close QR code viewer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#171716] hover:bg-[#171716]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#171716]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 flex flex-col items-center text-center">
              <h3 id="qr-modal-title" className="font-display text-2xl font-semibold tracking-tight">
                {PROFILE.fullName}
              </h3>
              <p className="text-sm text-[#5f594e] mt-1 mb-7">
                Point your phone camera here to open GitHub
              </p>

              <div className="relative p-4">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#171716]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#171716]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#171716]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#171716]"
                />

                <div className="w-56 h-56 sm:w-64 sm:h-64 bg-white p-4 rounded-xl flex items-center justify-center">
                  {!qrFailed ? (
                    <img
                      src={PROFILE.githubQrPath}
                      alt="Large QR code linking to Biniyam's GitHub profile"
                      referrerPolicy="no-referrer"
                      onError={onQrError}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-[#171716]">
                      <QrCode className="w-16 h-16 mb-2" />
                      <span className="text-sm font-medium">{PROFILE.githubHandle}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 w-full flex flex-wrap items-center justify-center gap-3">
                <a
                  href={PROFILE.githubQrPath}
                  download="biniyam-github-qr.png"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#171716]/25 rounded-lg text-[#171716] hover:bg-[#171716]/8 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Save QR Image</span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#171716] text-[#e9dfca] rounded-lg hover:bg-[#2a2926] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open github.com/bini739</span>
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
