import { RendererType, UPDATE_PRIORITY, type Application, type Ticker } from 'pixi.js';

interface PerformanceMemory {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
}

interface PerformanceWithMemory extends Performance {
  memory?: PerformanceMemory;
}

type WebGLContext = WebGLRenderingContext | WebGL2RenderingContext;

interface RendererWithGL {
  type: RendererType;
  gl?: WebGLContext;
}

/**
 * Lightweight DOM telemetry overlay for PixiJS v8.
 * Renders via HTML outside the WebGL/WebGPU canvas so it adds zero GPU draw calls.
 */
export class StatsHUD {
  private readonly app: Application;
  private readonly root: HTMLDivElement;
  private readonly fpsValueEl: HTMLSpanElement;
  private readonly frameTimeValueEl: HTMLSpanElement;
  private readonly drawCallsValueEl: HTMLSpanElement;
  private readonly heapValueEl: HTMLSpanElement;

  private readonly rendererLabel: string;
  private readonly supportsDrawCallCount: boolean;

  // Pre-allocated scalar accumulators to avoid allocations inside the ticker loop
  private frameDrawCalls = 0;
  private lastSampleDrawCalls = 0;
  private sampleFrames = 0;
  private sampleElapsedMs = 0;
  private lastDomUpdateMs = 0;
  private destroyed = false;

  private restoreGL: (() => void) | null = null;

  constructor(app: Application, mount: HTMLElement = document.body) {
    this.app = app;

    const renderer = app.renderer as unknown as RendererWithGL;
    this.rendererLabel = this.detectRendererLabel(renderer);
    this.supportsDrawCallCount = this.hookWebGLDrawCalls(renderer.gl);

    this.root = document.createElement('div');
    this.root.id = 'pixi-stats-hud';
    Object.assign(this.root.style, {
      position: 'fixed',
      top: '14px',
      left: '14px',
      zIndex: '1000',
      minWidth: '220px',
      padding: '10px 12px',
      borderRadius: '8px',
      background: 'rgba(15, 23, 42, 0.84)',
      border: '1px solid rgba(148, 163, 184, 0.25)',
      backdropFilter: 'blur(6px)',
      color: '#e2e8f0',
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace",
      fontSize: '12px',
      lineHeight: '1.55',
      pointerEvents: 'none',
      userSelect: 'none',
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
    });

    const header = document.createElement('div');
    header.textContent = 'PIXI v8 TELEMETRY';
    Object.assign(header.style, {
      fontSize: '10px',
      fontWeight: '700',
      letterSpacing: '0.08em',
      color: '#38bdf8',
      marginBottom: '6px',
      borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
      paddingBottom: '4px',
    });
    this.root.appendChild(header);

    this.createMetricRow('Renderer', this.rendererLabel);
    this.fpsValueEl = this.createMetricRow('FPS', '--');
    this.frameTimeValueEl = this.createMetricRow('Frame Time', '-- ms');
    this.drawCallsValueEl = this.createMetricRow(
      'Draw Calls',
      this.supportsDrawCallCount ? '0' : 'N/A (WebGPU)'
    );
    this.heapValueEl = this.createMetricRow('JS Heap', 'N/A');

    mount.appendChild(this.root);

    // UTILITY priority runs after PixiJS's render pass (LOW priority), capturing exact frame draw calls
    this.app.ticker.add(this.onTick, this, UPDATE_PRIORITY.UTILITY);
  }

  private createMetricRow(label: string, initialValue: string): HTMLSpanElement {
    const row = document.createElement('div');
    Object.assign(row.style, {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '16px',
    });

    const labelEl = document.createElement('span');
    labelEl.textContent = label;
    labelEl.style.color = '#94a3b8';

    const valueEl = document.createElement('span');
    valueEl.textContent = initialValue;
    valueEl.style.fontWeight = '600';
    valueEl.style.color = '#f8fafc';

    row.appendChild(labelEl);
    row.appendChild(valueEl);
    this.root.appendChild(row);
    return valueEl;
  }

  private detectRendererLabel(renderer: RendererWithGL): string {
    if (renderer.type === RendererType.WEBGPU) {
      return 'WebGPU';
    }
    if (renderer.gl) {
      return typeof WebGL2RenderingContext !== 'undefined' &&
        renderer.gl instanceof WebGL2RenderingContext
        ? 'WebGL2'
        : 'WebGL1';
    }
    if (renderer.type === RendererType.WEBGL) {
      return 'WebGL';
    }
    return 'Canvas';
  }

  private hookWebGLDrawCalls(gl?: WebGLContext): boolean {
    if (!gl) {
      return false;
    }

    const origDrawElements = gl.drawElements.bind(gl);
    const origDrawArrays = gl.drawArrays.bind(gl);

    gl.drawElements = ((
      mode: GLenum,
      count: GLsizei,
      type: GLenum,
      offset: GLintptr
    ): void => {
      this.frameDrawCalls++;
      origDrawElements(mode, count, type, offset);
    }) as WebGLRenderingContext['drawElements'];

    gl.drawArrays = ((mode: GLenum, first: GLint, count: GLsizei): void => {
      this.frameDrawCalls++;
      origDrawArrays(mode, first, count);
    }) as WebGLRenderingContext['drawArrays'];

    let origDrawElementsInstanced: WebGL2RenderingContext['drawElementsInstanced'] | null = null;
    let origDrawArraysInstanced: WebGL2RenderingContext['drawArraysInstanced'] | null = null;

    if ('drawElementsInstanced' in gl) {
      const gl2 = gl as WebGL2RenderingContext;
      origDrawElementsInstanced = gl2.drawElementsInstanced.bind(gl2);
      origDrawArraysInstanced = gl2.drawArraysInstanced.bind(gl2);

      gl2.drawElementsInstanced = ((
        mode: GLenum,
        count: GLsizei,
        type: GLenum,
        offset: GLintptr,
        instanceCount: GLsizei
      ): void => {
        this.frameDrawCalls++;
        origDrawElementsInstanced!(mode, count, type, offset, instanceCount);
      }) as WebGL2RenderingContext['drawElementsInstanced'];

      gl2.drawArraysInstanced = ((
        mode: GLenum,
        first: GLint,
        count: GLsizei,
        instanceCount: GLsizei
      ): void => {
        this.frameDrawCalls++;
        origDrawArraysInstanced!(mode, first, count, instanceCount);
      }) as WebGL2RenderingContext['drawArraysInstanced'];
    }

    this.restoreGL = () => {
      gl.drawElements = origDrawElements;
      gl.drawArrays = origDrawArrays;
      if ('drawElementsInstanced' in gl && origDrawElementsInstanced && origDrawArraysInstanced) {
        const gl2 = gl as WebGL2RenderingContext;
        gl2.drawElementsInstanced = origDrawElementsInstanced;
        gl2.drawArraysInstanced = origDrawArraysInstanced;
      }
    };

    return true;
  }

  private onTick(ticker: Ticker): void {
    if (this.destroyed) {
      return;
    }

    this.lastSampleDrawCalls = this.frameDrawCalls;
    this.frameDrawCalls = 0;

    this.sampleFrames++;
    this.sampleElapsedMs += ticker.deltaMS;

    const now = performance.now();
    if (now - this.lastDomUpdateMs < 200 || this.sampleFrames === 0) {
      return;
    }

    const avgFrameMs = this.sampleElapsedMs / this.sampleFrames;
    const avgFps = avgFrameMs > 0 ? 1000 / avgFrameMs : 0;

    this.fpsValueEl.textContent = `${avgFps.toFixed(1)} (${ticker.FPS.toFixed(0)})`;
    this.frameTimeValueEl.textContent = `${avgFrameMs.toFixed(2)} ms`;

    if (avgFrameMs <= 16.7) {
      this.frameTimeValueEl.style.color = '#4ade80';
      this.fpsValueEl.style.color = '#4ade80';
    } else if (avgFrameMs <= 25.0) {
      this.frameTimeValueEl.style.color = '#facc15';
      this.fpsValueEl.style.color = '#facc15';
    } else {
      this.frameTimeValueEl.style.color = '#f87171';
      this.fpsValueEl.style.color = '#f87171';
    }

    if (this.supportsDrawCallCount) {
      this.drawCallsValueEl.textContent = `${this.lastSampleDrawCalls}`;
    }

    const perf = performance as PerformanceWithMemory;
    if (perf.memory) {
      const usedMb = (perf.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1);
      const totalMb = (perf.memory.totalJSHeapSize / (1024 * 1024)).toFixed(1);
      this.heapValueEl.textContent = `${usedMb} / ${totalMb} MB`;
    }

    this.sampleFrames = 0;
    this.sampleElapsedMs = 0;
    this.lastDomUpdateMs = now;
  }

  public getRendererLabel(): string {
    return this.rendererLabel;
  }

  public destroy(): void {
    if (this.destroyed) {
      return;
    }
    this.destroyed = true;
    this.app.ticker.remove(this.onTick, this);
    this.restoreGL?.();
    this.restoreGL = null;
    this.root.remove();
  }
}
