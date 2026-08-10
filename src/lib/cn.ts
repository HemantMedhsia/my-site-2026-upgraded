/**
 * cn — tiny className combiner
 * ----------------------------
 * Joins conditional class names and drops any falsy values, so you can write:
 *
 *   cn("btn", isActive && "btn--active", disabled ? "opacity-50" : null)
 *
 * This is the zero-dependency version of the popular `clsx` library. Keeping a
 * single helper (instead of ad-hoc template strings everywhere) means class
 * logic looks the same across the whole codebase.
 */
export type ClassValue = string | number | null | false | undefined;

export const cn = (...classes: ClassValue[]): string =>
  classes.filter(Boolean).join(" ");

export default cn;
