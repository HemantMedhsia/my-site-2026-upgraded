import { useEffect, useState } from "react";
import { cn } from "../lib";

/**
 * RoleRotator
 * -----------
 * A self-contained typewriter that types a word, pauses, deletes it, then
 * moves to the next. Pure React state + timeouts — no library needed.
 *
 * Learning notes:
 *  - We store the current phrase index, the number of visible characters,
 *    and whether we are currently deleting.
 *  - A single effect re-schedules itself with different delays depending on
 *    the phase (typing is slower than deleting, and we pause when a word is
 *    fully typed). This "state machine in a timeout" pattern is very handy.
 */

interface RoleRotatorProps {
  roles: string[];
  className?: string;
}

const RoleRotator: React.FC<RoleRotatorProps> = ({ roles, className }) => {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = roles[index % roles.length];

    // Decide what to do next based on the current phase.
    let delay = deleting ? 45 : 90;
    if (!deleting && count === word.length) {
      delay = 1400; // fully typed -> hold
    } else if (deleting && count === 0) {
      delay = 350; // fully deleted -> next word
    }

    const id = setTimeout(() => {
      if (!deleting && count === word.length) {
        setDeleting(true);
      } else if (deleting && count === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setCount((c) => c + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(id);
  }, [count, deleting, index, roles]);

  const word = roles[index % roles.length];
  const visible = word.slice(0, count);

  return (
    <span className={className}>
      <span className="animated-gradient-text font-semibold">{visible}</span>
      <span className={cn("caret h-[1em] align-middle bg-cyan-300")} />
    </span>
  );
};

export default RoleRotator;
