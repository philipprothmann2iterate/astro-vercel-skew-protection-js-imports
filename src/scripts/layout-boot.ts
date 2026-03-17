// Layout boot utility — separate module to prevent script inlining
export function bootLayout(): void {
  const config = {
    name: 'layout-boot',
    version: '1.0.0',
    initialized: false,
    timestamps: [] as number[],
  };

  config.initialized = true;
  config.timestamps.push(Date.now());
  console.log('[layout] boot', JSON.stringify(config));
  document.documentElement.dataset.layoutReady = 'true';

  window.addEventListener('load', () => {
    config.timestamps.push(Date.now());
    console.log('[layout] fully loaded', config.timestamps);
  });
}
