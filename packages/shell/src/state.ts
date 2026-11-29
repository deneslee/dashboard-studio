/**
 * Shell layout state. The shell keeps it in a pure reducer (`reduceShell`, M2) wrapped by a
 * Zustand store, and saves it per user (localStorage first, Convex user settings later).
 */
export type BarSize = 'expanded' | 'compact' | 'hidden';

/** `docked`: inline with the content, which moves. `overlay`: over the content. */
export type BarPlacement = 'docked' | 'overlay';

export interface SidebarState {
  size: BarSize;
  placement: BarPlacement;
  /** Valid only when `size` is `compact` or `hidden`. Hidden + hover: the burger opens it on hover. */
  revealOnHover: boolean;
  /** Pixels. Used only when `size` is `expanded`. Clamped to `SIDEBAR_WIDTH`. */
  width: number;
}

export interface ContextbarState {
  size: BarSize;
  placement: BarPlacement;
  width: number;
  /** v1: tabs. Later: a shell setting can switch this to header dropdowns. */
  presentation: 'tabs';
  /** Contribution key of the open panel, or `null`. */
  activePanel: string | null;
}

export interface ShellState {
  sidebar: SidebarState;
  contextbar: ContextbarState;
}

export const SIDEBAR_WIDTH = { min: 200, default: 260, max: 420 } as const;
export const CONTEXTBAR_WIDTH = { min: 280, default: 360, max: 640 } as const;

export type ShellAction =
  | { type: 'sidebar.setSize'; size: BarSize }
  | { type: 'sidebar.setPlacement'; placement: BarPlacement }
  | { type: 'sidebar.setRevealOnHover'; value: boolean }
  | { type: 'sidebar.resize'; width: number }
  | { type: 'sidebar.toggle' }
  | { type: 'contextbar.setSize'; size: BarSize }
  | { type: 'contextbar.setPlacement'; placement: BarPlacement }
  | { type: 'contextbar.resize'; width: number }
  | { type: 'contextbar.open'; panel: string }
  | { type: 'contextbar.close' }
  /** On small screens both bars become overlay drawers, whatever the saved placement. */
  | { type: 'viewport.change'; isMobile: boolean };

export type ShellReducer = (state: ShellState, action: ShellAction) => ShellState;
