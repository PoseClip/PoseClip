import { useCallback, useReducer } from 'react';
import {
  CaptionStyle,
  Clip,
  ColorName,
  FilterName,
  FontName,
  Lang,
  OverlayStyle,
  TemplateKey,
  TextBg,
  TextLayer,
  TextSize,
  TextSpan,
  TitlePosition,
  ToolKey,
  Transition,
  DAY_LABELS,
  STEPS,
} from './model';

/**
 * Everything the editor remembers (the design's `this.state`). `push` changes
 * are undoable (last 20); `set` changes are not (tab, selection, typing).
 */
export interface EditorSnapshot {
  tab: ToolKey;
  /** Index of the clip picked in the timeline. */
  sel: number;
  clips: Clip[];
  tpl: TemplateKey;
  /** Outfit of the week: 0 = Mon. */
  day: number;
  strip: boolean;
  steps: Record<string, boolean>;
  timer: boolean;
  prices: boolean;
  dayl: Record<string, boolean>;
  style: OverlayStyle;
  pos: TitlePosition;
  ovFont: FontName;
  texts: TextLayer[];
  draft: string;
  span: TextSpan;
  tf: FontName;
  tsz: TextSize;
  tcol: ColorName;
  tbg: TextBg;
  /** Index into `texts` being restyled, or null. */
  edit: number | null;
  trans: Transition;
  allSpeed: boolean;
  caps: boolean;
  lang: Lang;
  capStyle: CaptionStyle;
  filter: FilterName;
  bri: number;
  con: number;
  warm: number;
  /** Original audio, 0–100 %. */
  orig: number;
  vo: boolean;
}

export interface EditorState extends EditorSnapshot {
  hist: EditorSnapshot[];
}

export type Patch = Partial<EditorSnapshot> | ((prev: EditorSnapshot) => Partial<EditorSnapshot>);

type Action = { type: 'set'; patch: Patch } | { type: 'push'; patch: Patch } | { type: 'undo' };

const HISTORY = 20;

const resolve = (patch: Patch, prev: EditorSnapshot) => (typeof patch === 'function' ? patch(prev) : patch);

function reducer(e: EditorState, a: Action): EditorState {
  switch (a.type) {
    case 'set':
      return { ...e, ...resolve(a.patch, e) };
    case 'push': {
      const { hist, ...snap } = e;
      return {
        ...e,
        ...resolve(a.patch, e),
        hist: [...hist, snap].slice(-HISTORY),
      };
    }
    case 'undo': {
      if (!e.hist.length) return e;
      const last = e.hist[e.hist.length - 1];
      return { ...last, hist: e.hist.slice(0, -1) };
    }
  }
}

/** The design's defaults: Overlays tab, Walk selected, Wed, four GRWM steps ticked, captions on in English. */
export function initialEditor(tpl: TemplateKey, clips: Clip[]): EditorState {
  return {
    tab: 'overlay',
    sel: Math.min(1, Math.max(0, clips.length - 1)),
    clips,
    tpl,
    day: 2,
    strip: true,
    steps: {
      [STEPS[0]]: true,
      [STEPS[1]]: true,
      [STEPS[2]]: true,
      [STEPS[3]]: true,
    },
    timer: true,
    prices: true,
    dayl: { [DAY_LABELS[0]]: true, [DAY_LABELS[2]]: true },
    style: 'Bold',
    pos: 'Top',
    ovFont: 'Classic',
    texts: [],
    draft: '',
    span: 'This clip',
    tf: 'Classic',
    tsz: 'M',
    tcol: 'White',
    tbg: 'Box',
    edit: null,
    trans: 'Slow turn',
    allSpeed: false,
    caps: true,
    lang: 'English',
    capStyle: 'Box',
    filter: 'Natural',
    bri: 0,
    con: 0,
    warm: 0,
    orig: 80,
    vo: false,
    hist: [],
  };
}

export interface Editor {
  s: EditorState;
  /** Change without a history entry. */
  set: (patch: Patch) => void;
  /** Change and remember the previous state for Undo. */
  push: (patch: Patch) => void;
  undo: () => void;
  canUndo: boolean;
}

export function useEditor(init: () => EditorState): Editor {
  const [s, dispatch] = useReducer(reducer, undefined, init);
  const set = useCallback((patch: Patch) => dispatch({ type: 'set', patch }), []);
  const push = useCallback((patch: Patch) => dispatch({ type: 'push', patch }), []);
  const undo = useCallback(() => dispatch({ type: 'undo' }), []);
  return { s, set, push, undo, canUndo: s.hist.length > 0 };
}
