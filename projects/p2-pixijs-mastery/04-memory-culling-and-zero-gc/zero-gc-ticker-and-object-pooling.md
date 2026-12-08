# Zero-GC Ticker Loops & Object Pooling

How to eliminate micro-stutters caused by JavaScript Garbage Collection inside `app.ticker` loops. Back to [`README.md`](../README.md).

## Table of Contents

- [1. Why Garbage Collection Causes Frame Stutters](#1-why-garbage-collection-causes-frame-stutters)
- [2. Zero-GC Rules Inside `app.ticker`](#2-zero-gc-rules-inside-appticker)
- [3. Data-Oriented Typed Arrays (`Float32Array`)](#3-data-oriented-typed-arrays-float32array)
- [4. Reusable `ObjectPool<T>` Pattern](#4-reusable-objectpoolt-pattern)
- [Glossary](#glossary)

---

## 1. Why Garbage Collection Causes Frame Stutters

At `60 FPS`, your entire frame budget is **`16.67 ms`**. If your `app.ticker` creates short-lived objects every tick (`new Point()`, `{ x, y }`, temporary arrays, closures), JavaScript's Garbage Collector (GC) eventually pauses execution for `10–40 ms` to sweep dead memory—causing visible reel hitches even when average FPS looks fine!

---

## 2. Zero-GC Rules Inside `app.ticker`

Never do any of these inside per-frame `update(deltaMS)` functions:
- **No `new` allocations:** Never call `new Point()`, `new Matrix()`, `new Sprite()`, or `{ x, y }` literals per tick. Reuse pre-allocated scratch objects declared outside the loop.
- **No array allocations:** Avoid `.map()`, `.filter()`, `.slice()`, `[...spread]`, or `Object.keys()` inside `app.ticker`. Use plain `for (let i = 0; i < len; i++)` loops.
- **No per-frame closures or string formatting:** Avoid creating `() => ...` callbacks or formatting template strings every tick unless a value actually changed.

---

## 3. Data-Oriented Typed Arrays (`Float32Array`)

When updating hundreds or thousands of particles, coins, or nodes, store numeric state in flat **typed arrays** instead of object properties:

```ts
// Pre-allocated ONCE during scene init (zero GC in update loop)
const COUNT = 5000;
const vx = new Float32Array(COUNT);
const vy = new Float32Array(COUNT);

function update(deltaSec: number): void {
  for (let i = 0; i < COUNT; i++) {
    sprites[i].x += vx[i] * deltaSec;
    sprites[i].y += vy[i] * deltaSec;
  }
}
```

Typed arrays sit contiguously in memory, avoid object-header overhead, and let the JS engine's JIT optimize tight loops cleanly.

---

## 4. Reusable `ObjectPool<T>` Pattern

For coin showers, win sparkles, and explosions that spawn and disappear continuously, **recycle** instances instead of calling `new Sprite()` + `.destroy()` repeatedly:

```ts
export class ObjectPool<T> {
  private readonly free: T[] = [];

  constructor(
    private readonly factory: () => T,
    private readonly reset: (item: T) => void,
    initialSize = 0
  ) {
    for (let i = 0; i < initialSize; i++) {
      this.free.push(this.factory());
    }
  }

  public acquire(): T {
    return this.free.pop() ?? this.factory();
  }

  public release(item: T): void {
    this.reset(item);
    this.free.push(item);
  }
}
```

Practical tip for PixiJS sprites: pre-attach pooled particle sprites to a `particleLayer` container once and toggle `sprite.visible = false` on `release()` rather than calling `addChild` / `removeChild` hundreds of times per second!

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **GC (Garbage Collection)** | Automatic JavaScript memory cleanup that can pause rendering for several milliseconds if too many short-lived objects are created. |
| **Object Pool** | A pre-allocated reserve of reusable objects checked out (`acquire`) and returned (`release`) instead of allocated and destroyed per frame. |
| **`Float32Array`** | Fixed-length numeric array storing 32-bit floats continuously in memory with zero per-element object overhead. |
