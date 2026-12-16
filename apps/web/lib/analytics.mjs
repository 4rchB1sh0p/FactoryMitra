/** Privacy-first page-view counter: path counts only, no IP, no user ID, no cookies. */
const counts = new Map();
let total = 0;

export function isTrackablePath(path) {
  return typeof path === 'string' && /^\/[\w\-/.]{0,149}$/.test(path) && !path.startsWith('/api/');
}

export function record(path) {
  if (!isTrackablePath(path)) return false;
  counts.set(path, (counts.get(path) || 0) + 1);
  total++;
  return true;
}

export function summary() {
  const pages = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([path, views]) => ({ path, views }));
  return { total, pages };
}

export function resetForTests() {
  counts.clear();
  total = 0;
}
