import { useCallback } from "react";

/**
 * useSpotlight
 * ------------
 * Returns an onMouseMove handler that writes the cursor position (as a
 * percentage of the element) into the `--mx` / `--my` CSS variables of
 * whatever element the event fired on.
 *
 * Pair it with the `.spotlight` class in App.css:
 *   const spotlight = useSpotlight();
 *   <div className="spotlight" onMouseMove={spotlight}>...</div>
 *
 * Why a hook?  It's reusable across ANY element without wrapping the DOM in an
 * extra component, and it never triggers a React re-render (we mutate style
 * directly), so it's cheap even on rapid mouse movement.
 */
export const useSpotlight = <T extends HTMLElement = HTMLElement>() => {
  return useCallback((e: React.MouseEvent<T>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${mx}%`);
    el.style.setProperty("--my", `${my}%`);
  }, []);
};

export default useSpotlight;
