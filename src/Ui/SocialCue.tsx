import { cn } from "../lib";

/**
 * SocialCue
 * ---------
 * The little "GH / EM / FB / IN" emoji row that was pasted (with tiny
 * variations) into several headers. Data-driven now, so labels live in one
 * place and every instance stays in sync.
 */

interface SocialCueProps {
  items?: { emoji: string; label: string }[];
  className?: string;
}

const DEFAULT_ITEMS = [
  { emoji: "👨‍💻", label: "GH" },
  { emoji: "✉️", label: "EM" },
  { emoji: "🧠", label: "FB" },
  { emoji: "📸", label: "IN" },
];

const SocialCue: React.FC<SocialCueProps> = ({
  items = DEFAULT_ITEMS,
  className,
}) => {
  return (
    <div
      className={cn(
        "hidden md:flex justify-end gap-4 text-xl md:text-sm text-gray-500 mb-1",
        className
      )}
    >
      {items.map((item) => (
        <span
          key={item.label}
          className="hover:text-teal-400 cursor-pointer transition-colors"
        >
          {item.emoji} {item.label}
        </span>
      ))}
    </div>
  );
};

export default SocialCue;
