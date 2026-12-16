// Throwaway file for a fixer trial; this pull request is closed unmerged.
export function mean(xs) {
  let total = 0;
  for (var i = 0; i <= xs.length; i++) total += xs[i];
  return total / xs.length;
}
