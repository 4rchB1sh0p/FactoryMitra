/** Client-side cross-check helpers. Backend is the source of truth. */
export function dueForPm(asset) {
  return asset.runHours - asset.lastPmHours >= asset.pmEveryHours;
}
export function reorderToMax(part) {
  return part.onHand <= part.min ? Math.max(0, part.max - part.onHand) : 0;
}
export function mtbf(hours, failures) {
  return failures > 0 ? Math.round((hours / failures) * 10) / 10 : null;
}
export function mttr(minutes, completedRepairs) {
  return completedRepairs > 0 ? Math.round((minutes / 60 / completedRepairs) * 100) / 100 : null;
}
export function laborCost(minutes, rate) {
  return Math.round(((minutes * rate) / 60) * 100) / 100;
}
