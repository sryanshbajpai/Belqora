let current = 0;
const listeners = new Set();

export function publishHeroSlide(index) {
  current = index;
  listeners.forEach((fn) => fn(index));
}

export function subscribeHeroSlide(fn) {
  listeners.add(fn);
  fn(current);
  return () => listeners.delete(fn);
}
