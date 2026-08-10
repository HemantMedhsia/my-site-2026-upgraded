import useSpotlight from "./useSpotlight";

/**
 * SpotlightCard
 * -------------
 * Thin wrapper that applies the `.spotlight` class and wires up the
 * cursor-following glow via the useSpotlight hook.
 */

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = "",
}) => {
  const spotlight = useSpotlight<HTMLDivElement>();
  return (
    <div className={`spotlight ${className}`} onMouseMove={spotlight}>
      {children}
    </div>
  );
};

export default SpotlightCard;
