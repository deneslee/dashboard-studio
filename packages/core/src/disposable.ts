/** Something that holds a resource. `dispose()` releases it. Calling it twice is safe. */
export interface Disposable {
  dispose(): void;
}

/** A group of disposables, released together (for example when a plugin deactivates). */
export interface DisposableStore extends Disposable {
  add<T extends Disposable>(item: T): T;
}

/** A disposable from a cleanup function. */
export function toDisposable(dispose: () => void): Disposable {
  let done = false;
  return {
    dispose() {
      if (done) return;
      done = true;
      dispose();
    },
  };
}
