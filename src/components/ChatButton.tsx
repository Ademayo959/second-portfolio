import { FaMessage } from "react-icons/fa6";
import { profile } from "@/data/portfolio";

/** Floating chat bubble in the bottom-right corner. */
export default function ChatButton() {
  return (
    <a
      href={profile.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with me on WhatsApp"
      className="fixed right-8 bottom-8 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-night text-white shadow-[0_8px_24px_rgba(12,14,21,0.3)] transition-transform hover:scale-105 max-sm:right-5 max-sm:bottom-5 max-sm:h-12 max-sm:w-12"
    >
      <FaMessage size={17} />
    </a>
  );
}
