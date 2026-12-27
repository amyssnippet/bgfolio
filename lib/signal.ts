export const W = 1200;
export const H = 200;

// Height of the trace at x when the response begins at m.
function y(x: number, m: number) {
  const stress = x < m ? 1 : Math.exp(-(x - m) / 70);
  const jagged =
    26 * Math.sin(x / 4.1) * Math.sin(x / 31 + 1) +
    22 * Math.sin(x / 7.3 + 2) +
    16 * Math.sin(x / 2.7) * Math.cos(x / 53);
  const steady = 30 * Math.sin(x / 34);
  return H / 2 - (stress * jagged + (1 - stress) * steady);
}

export function path(from: number, to: number, m: number) {
  let d = "";
  for (let x = from; x < to; x += 2) d += `${d ? "L" : "M"}${x.toFixed(1)} ${y(x, m).toFixed(1)}`;
  return `${d}${d ? "L" : "M"}${to.toFixed(1)} ${y(to, m).toFixed(1)}`;
}
