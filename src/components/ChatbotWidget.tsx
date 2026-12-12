import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'zapier-interfaces-chatbot-embed': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        'is-popup'?: string;
        'chatbot-id'?: string;
        height?: string;
        width?: string;
      };
    }
  }
}

const CHATBOT_ID = 'cmxk44dpp001ndwb7fnqweze7';

export const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const toggleChat = () => {
    if (!hasOpened) {
      setHasOpened(true);
    }
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Aura Studio Framed Chatbot Drawer */}
      <div
        id="aura-chatbot-panel"
        role="dialog"
        aria-label="Aura Studio Chat Assistant"
        aria-hidden={!isOpen}
        className={`fixed bottom-20 right-4 sm:bottom-22 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] h-[min(560px,calc(100vh-7.5rem))] bg-white border border-[#181d2c]/15 rounded-sm shadow-2xl flex flex-col overflow-hidden transition-all duration-200 origin-bottom-right ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
            : 'opacity-0 translate-y-3 scale-98 pointer-events-none invisible'
        }`}
      >
        {/* Architectural Header Bar */}
        <div className="bg-[#181d2c] text-white px-4 py-3 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#eab340] shrink-0" aria-hidden="true" />
            <div className="leading-tight">
              <div className="font-display text-xs sm:text-sm font-bold tracking-wider uppercase text-white">
                Aura Studio
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#8eb8db] font-medium">
                Studio Concierge
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close Studio Chat"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#ebf1f7] hover:text-white hover:bg-white/10 rounded-sm transition-colors focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#eab340]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Zapier Inline Embed (mounted on first open to preserve exact dimensions & chat history) */}
        <div className="flex-1 w-full bg-white overflow-hidden relative">
          {hasOpened && (
            <zapier-interfaces-chatbot-embed
              is-popup="false"
              chatbot-id={CHATBOT_ID}
              height="100%"
              width="100%"
              className="block w-full h-full"
            />
          )}
        </div>
      </div>

      {/* Bespoke Aura Studio Chatbot Launcher Symbol */}
      <button
        type="button"
        onClick={toggleChat}
        aria-label={isOpen ? 'Close Aura Studio Chat' : 'Open Aura Studio Chat'}
        aria-expanded={isOpen}
        aria-controls="aura-chatbot-panel"
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 min-h-[48px] min-w-[48px] h-12 px-3.5 sm:px-4 rounded-sm flex items-center justify-center gap-2.5 shadow-lg border transition-all duration-200 cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#eab340] focus-visible:ring-offset-2 ${
          isOpen
            ? 'bg-[#181d2c] hover:bg-[#2b5c84] text-white border-[#181d2c]'
            : 'bg-[#522D60] hover:bg-[#3e2049] text-white border-white/15'
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <span className="relative flex items-center justify-center" aria-hidden="true">
            {/* Minimal architectural dialogue mark echoing Aura Studio's sharp geometry & gold dot */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-white"
            >
              <path
                d="M3.5 4.5H20.5V16.5H9.5L4.5 20.5V16.5H3.5V4.5Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="miter"
              />
              <line
                x1="7.5"
                y1="9.25"
                x2="16.5"
                y2="9.25"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <line
                x1="7.5"
                y1="12.75"
                x2="13"
                y2="12.75"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="16.25" cy="12.75" r="1.5" fill="#eab340" />
            </svg>
          </span>
        )}
        <span className="hidden sm:inline font-display text-xs uppercase tracking-widest font-semibold">
          {isOpen ? 'Close' : 'Ask Aura'}
        </span>
      </button>
    </>
  );
};
