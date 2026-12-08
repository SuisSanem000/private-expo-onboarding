import type { Application, Container } from 'pixi.js';

/**
 * Shared contract for every interactive lab scene across Phases 1-5.
 */
export interface LabScene {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly container: Container;
  init(app: Application): Promise<void> | void;
  update(deltaMS: number): void;
  resize?(width: number, height: number): void;
  destroy(): void;
}
