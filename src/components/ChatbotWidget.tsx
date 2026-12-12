import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowRight, Maximize2, Minimize2 } from 'lucide-react';
import { PageRoute, ROUTE_HASHES } from '../types/navigation';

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

interface ChatbotWidgetProps {
  onNavigate?: (page: PageRoute) => void;
}

const CHATBOT_ID = 'cmxk44dpp001ndwb7fnqweze7';

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEmbedReady, setIsEmbedReady] = useState(false);
  const [canvasHeight, setCanvasHeight] = useState<number>(460);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const embedRef = useRef<HTMLElement | null>(null);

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

  // Measure the exact pixel height of the chat canvas so Zapier's embed fills 100% cleanly
  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    const updateHeight = () => {
      const nextHeight = Math.round(container.getBoundingClientRect().height);
      if (nextHeight > 100) {
        setCanvasHeight(nextHeight);
      }
    };

    updateHeight();
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, [isOpen, isExpanded]);

  // Flatten default Zapier iframe border/radius when open Shadow DOM is accessible
  useEffect(() => {
    if (!hasOpened) return;

    const timer = window.setTimeout(() => setIsEmbedReady(true), 900);
    const el = embedRef.current;
    if (!el) return () => window.clearTimeout(timer);

    const applyFlushFrame = () => {
      const root = el.shadowRoot;
      if (!root) return;
      const iframe = root.querySelector('iframe');
      if (iframe) {
        iframe.style.border = '0';
        iframe.style.borderRadius = '0';
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.display = 'block';
        iframe.addEventListener('load', () => setIsEmbedReady(true), { once: true });
      }
    };

    applyFlushFrame();
    const observer = new MutationObserver(applyFlushFrame);
    if (el.shadowRoot) {
      observer.observe(el.shadowRoot, { childList: true, subtree: true });
    }

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [hasOpened]);

  const handleBookCall = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate('contact');
    }
  };

  return (
    <>
      {/* Aura Studio Framed Chatbot Interface */}
      <div
        id="aura-chatbot-panel"
        role="dialog"
        aria-label="Aura Studio Concierge Chat"
        aria-hidden={!isOpen}
        className={`fixed bottom-20 right-4 sm:bottom-22 sm:right-6 z-50 bg-white border border-[#181d2c]/15 rounded-sm shadow-[0_20px_60px_-15px_rgba(24,29,44,0.22)] flex flex-col overflow-hidden transition-all duration-200 origin-bottom-right ${
          isExpanded
            ? 'w-[calc(100vw-2rem)] sm:w-[460px] h-[min(680px,calc(100vh-7rem))]'
            : 'w-[calc(100vw-2rem)] sm:w-[390px] h-[min(560px,calc(100vh-7.5rem))]'
        } ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
            : 'opacity-0 translate-y-3 scale-98 pointer-events-none invisible'
        }`}
      >
        {/* Signature Top Brand Accent Rule */}
        <div
          className="h-0.5 w-full bg-gradient-to-r from-[#522D60] via-[#2b5c84] to-[#eab340] shrink-0"
          aria-hidden="true"
        />

        {/* Editorial Light Header Matching Aura Studio Navbar */}
        <div className="bg-white px-4 py-3.5 flex items-center justify-between border-b border-[#181d2c]/10 shrink-0">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-tight text-[#181d2c] uppercase">
                Aura Studio
              </span>
              <span className="w-2 h-2 rounded-full bg-[#2b5c84] shrink-0" aria-hidden="true" />
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#522D60] font-semibold">
                Concierge
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-label={isExpanded ? 'Restore chat window size' : 'Expand chat window'}
              className="hidden sm:flex min-h-[34px] min-w-[34px] items-center justify-center text-[#626878] hover:text-[#181d2c] hover:bg-[#f6f7fa] rounded-sm transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#2b5c84]"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Studio Chat"
              className="min-h-[34px] min-w-[34px] flex items-center justify-center text-[#3e4452] hover:text-[#522D60] hover:bg-[#f6f2f8] rounded-sm transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#522D60]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chat Canvas Container */}
        <div ref={canvasRef} className="flex-1 min-h-0 w-full bg-white overflow-hidden relative">
          {/* Editorial Loading State */}
          {!isEmbedReady && (
            <div
              className="absolute inset-0 z-10 bg-white flex flex-col items-center justify-center gap-3 px-6 text-center pointer-events-none"
              aria-live="polite"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#522D60] animate-pulse" />
                <span className="w-2 h-2 rounded-full bg-[#2b5c84] animate-pulse [animation-delay:150ms]" />
                <span className="w-2 h-2 rounded-full bg-[#eab340] animate-pulse [animation-delay:300ms]" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#3e4452] font-semibold">
                Connecting to Aura Studio
              </p>
            </div>
          )}

          {/* Zapier Inline Embed (mounted on first open to preserve exact dimensions & chat history) */}
          {hasOpened && (
            <div className="absolute inset-0 w-full h-full">
              <zapier-interfaces-chatbot-embed
                ref={embedRef as React.RefObject<HTMLElement>}
                is-popup="false"
                chatbot-id={CHATBOT_ID}
                height={`${canvasHeight}px`}
                width="100%"
                className="block w-full h-full bg-white"
              />
            </div>
          )}
        </div>

        {/* Studio Conversion Footer Bar */}
        <div className="bg-[#f6f7fa] border-t border-[#181d2c]/10 px-4 py-2.5 flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] text-[#626878] truncate">
            Adelaide · Tarntanya
          </span>
          <a
            href={ROUTE_HASHES.contact}
            onClick={handleBookCall}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[#522D60] hover:text-[#2b5c84] transition-colors shrink-0"
          >
            <span>Book a Discovery Call</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#eab340]" />
          </a>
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
