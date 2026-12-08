import { Container, Graphics, GraphicsContext, Text, type Application } from 'pixi.js';
import type { LabScene } from './Scene';

const NODE_COUNT = 24;

/**
 * Phase 1 Starter Scene:
 * Demonstrates PixiJS v8 async init, shared GraphicsContext reuse across many nodes,
 * zero-allocation ticker updates via typed arrays, and explicit teardown.
 */
export class Phase1IntroScene implements LabScene {
  public readonly id = 'phase-1-intro';
  public readonly title = 'Phase 1: Async Init & Telemetry Sandbox';
  public readonly summary =
    '24 orbiting vector nodes sharing a single GraphicsContext with zero per-frame allocations.';
  public readonly container = new Container();

  private readonly world = new Container();
  private nodeContext: GraphicsContext | null = null;
  private nodes: Graphics[] = [];

  // Pre-allocated typed arrays keep app.ticker completely free of GC allocations
  private readonly angles = new Float32Array(NODE_COUNT);
  private readonly radii = new Float32Array(NODE_COUNT);
  private readonly speeds = new Float32Array(NODE_COUNT);

  public init(app: Application): void {
    this.container.addChild(this.world);

    // Static orbit rings drawn once
    const rings = new Graphics()
      .circle(0, 0, 120)
      .stroke({ width: 1, color: 0x334155, alpha: 0.75 })
      .circle(0, 0, 185)
      .stroke({ width: 1, color: 0x334155, alpha: 0.55 })
      .circle(0, 0, 250)
      .stroke({ width: 1, color: 0x1e293b, alpha: 0.85 });
    this.world.addChild(rings);

    // One shared GraphicsContext reused by all 24 node instances
    this.nodeContext = new GraphicsContext()
      .circle(0, 0, 9)
      .fill({ color: 0x38bdf8, alpha: 0.9 })
      .stroke({ width: 2, color: 0xe0f2fe, alpha: 0.85 });

    for (let i = 0; i < NODE_COUNT; i++) {
      const ringIndex = i % 3;
      const radius = 120 + ringIndex * 65;
      const angle = (i / NODE_COUNT) * Math.PI * 2;
      const speed = (ringIndex % 2 === 0 ? 1 : -1) * (0.00055 + ringIndex * 0.00025);

      this.angles[i] = angle;
      this.radii[i] = radius;
      this.speeds[i] = speed;

      const node = new Graphics(this.nodeContext);
      node.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius);
      node.scale.set(0.8 + ringIndex * 0.15);

      this.nodes.push(node);
      this.world.addChild(node);
    }

    // Static center title (never mutated inside the ticker loop)
    const badge = new Graphics()
      .roundRect(-145, -36, 290, 72, 14)
      .fill({ color: 0x0f172a, alpha: 0.92 })
      .stroke({ width: 1.5, color: 0x38bdf8, alpha: 0.5 });

    const label = new Text({
      text: 'PixiJS v8 Mastery Lab\nPhase 1: Telemetry Ready',
      style: {
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, sans-serif',
        fontSize: 16,
        fontWeight: '600',
        fill: '#f8fafc',
        align: 'center',
        lineHeight: 24,
      },
    });
    label.anchor.set(0.5);

    this.world.addChild(badge, label);
    this.resize(app.screen.width, app.screen.height);
  }

  public update(deltaMS: number): void {
    for (let i = 0; i < NODE_COUNT; i++) {
      const nextAngle = this.angles[i] + this.speeds[i] * deltaMS;
      this.angles[i] = nextAngle;

      const radius = this.radii[i];
      const node = this.nodes[i];
      node.x = Math.cos(nextAngle) * radius;
      node.y = Math.sin(nextAngle) * radius;
    }
  }

  public resize(width: number, height: number): void {
    this.world.position.set(width * 0.5, height * 0.5);
  }

  public destroy(): void {
    this.nodes.length = 0;
    this.container.destroy({ children: true });
    this.nodeContext?.destroy();
    this.nodeContext = null;
  }
}
