// Índice circular dos cards de curso; length <= 1 sempre devolve 0.
function nextIndex(current, length, dir) {
  if (length <= 1) return 0;
  return (current + dir + length) % length;
}
if (typeof module !== 'undefined') module.exports = { nextIndex };
