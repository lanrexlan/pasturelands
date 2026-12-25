/** Plots of land seen from above, in the shape of a P. The gaps are see-through. */
const plots = [
  ["wall", "M18 5L47.10 5L42.49 28.80L18 24.48Z"],
  ["sun", "M46.32 29L50.97 5L52 5A30 30 0 0 1 81.04 27.49Z"],
  ["clay", "M46.20 32.81L81.77 31.26A30 30 0 0 1 52 65L51.15 65Z"],
  ["field", "M18 28.34L42.33 32.63L47.31 65L18 57.97Z"],
  ["wall", "M18 61.87L42 67.63L42 95L18 95Z"],
] as const;

const palette = {
  dark: { wall: "#16302A", sun: "#E3B04B", clay: "#A7481F", field: "#2F5D4E" },
  light: { wall: "#F3EDE2", sun: "#E3B04B", clay: "#C4562A", field: "#6E9A84" },
};

/**
 * The logo symbol. Use tone "light" on dark backgrounds and "dark" on light ones.
 * Colours are plain hex values because the Open Graph images can't read CSS variables.
 */
export function LogoMark({ tone = "dark", height, className }: { tone?: "dark" | "light"; height: number; className?: string }) {
  return (
    <svg viewBox="18 5 64 90" width={(height * 64) / 90} height={height} className={className} aria-hidden="true">
      {plots.map(([colour, d]) => (
        <path key={d} d={d} fill={palette[tone][colour]} />
      ))}
    </svg>
  );
}
