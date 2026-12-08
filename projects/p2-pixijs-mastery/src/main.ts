import { Application, type Ticker } from 'pixi.js';
import { Phase1IntroScene } from './scenes/Phase1IntroScene';
import type { LabScene } from './scenes/Scene';
import { StatsHUD } from './utils/StatsHUD';

function createSceneBadge(): HTMLDivElement {
  const badge = document.createElement('div');
  badge.id = 'pixi-phase-badge';
  Object.assign(badge.style, {
    position: 'fixed',
    top: '14px',
    right: '14px',
    zIndex: '1000',
    maxWidth: '300px',
    padding: '10px 14px',
    borderRadius: '8px',
    background: 'rgba(15, 23, 42, 0.84)',
    border: '1px solid rgba(148, 163, 184, 0.25)',
    backdropFilter: 'blur(6px)',
    color: '#e2e8f0',
    fontSize: '12px',
    lineHeight: '1.45',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
  });
  document.body.appendChild(badge);
  return badge;
}

async function bootstrap(): Promise<void> {
  const host = document.getElementById('app');
  if (!host) {
    throw new Error('Missing #app mount container.');
  }

  // PixiJS v8 requires asynchronous initialization before accessing app.canvas or app.renderer
  const app = new Application();
  await app.init({
    resizeTo: window,
    backgroundColor: 0x0f172a,
    antialias: true,
    autoDensity: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    preference: 'webgl',
  });

  // In PixiJS v8, app.canvas replaces deprecated v7 app.view
  host.appendChild(app.canvas);

  const hud = new StatsHUD(app);
  const badge = createSceneBadge();

  console.info('[PixiJS v8]', {
    renderer: hud.getRendererLabel(),
    resolution: app.renderer.resolution,
    width: app.screen.width,
    height: app.screen.height,
  });

  let activeScene: LabScene | null = null;

  const loadScene = async (scene: LabScene): Promise<void> => {
    if (activeScene) {
      app.stage.removeChild(activeScene.container);
      activeScene.destroy();
    }
    activeScene = scene;
    await scene.init(app);
    app.stage.addChild(scene.container);
    badge.innerHTML = `<div style="font-weight:700;color:#38bdf8;margin-bottom:2px;">${scene.title}</div><div style="color:#cbd5e1;">${scene.summary}</div>`;
  };

  await loadScene(new Phase1IntroScene());

  app.ticker.add((ticker: Ticker) => {
    activeScene?.update(ticker.deltaMS);
  });

  const handleResize = (): void => {
    activeScene?.resize?.(app.screen.width, app.screen.height);
  };
  window.addEventListener('resize', handleResize);

  // Clean teardown if Vite HMR disposes this module
  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      window.removeEventListener('resize', handleResize);
      activeScene?.destroy();
      hud.destroy();
      badge.remove();
      app.destroy(true, { children: true, texture: true });
    });
  }
}

void bootstrap();
