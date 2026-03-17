// Footer init utility — separate module to prevent script inlining
export function initFooter(): void {
  const state = {
    name: 'footer-init',
    version: '1.0.0',
    visible: false,
  };

  const footer = document.querySelector('footer');
  if (!footer) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        state.visible = entry.isIntersecting;
        console.log('[footer] visibility:', state.visible);
      }
    },
    { threshold: 0.1 },
  );

  observer.observe(footer);
  console.log('[footer] init', JSON.stringify(state));
}
