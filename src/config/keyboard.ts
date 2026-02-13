export interface KeyInfo {
  code: string;
  label: string;
  subLabel?: string;
  row: number;
  width?: number; // relative width, 1 is standard
  color?: "default" | "red" | "dark";
  gap?: boolean; // add a gap after this key
}

export const KEYBOARD_LAYOUT: KeyInfo[][] = [
  // Row 0 (Function Row)
  [
    { code: "Escape", label: "Esc", row: 0, color: "red", width: 1, gap: true },
    { code: "F1", label: "F1", row: 0 },
    { code: "F2", label: "F2", row: 0 },
    { code: "F3", label: "F3", row: 0 },
    { code: "F4", label: "F4", row: 0, gap: true },
    { code: "F5", label: "F5", row: 0, color: "dark" },
    { code: "F6", label: "F6", row: 0, color: "dark" },
    { code: "F7", label: "F7", row: 0, color: "dark" },
    { code: "F8", label: "F8", row: 0, color: "dark", gap: true },
    { code: "F9", label: "F9", row: 0 },
    { code: "F10", label: "F10", row: 0 },
    { code: "F11", label: "F11", row: 0 },
    { code: "F12", label: "F12", row: 0 },
  ],
  // Row 1 (Numbers)
  [
    { code: "Backquote", label: "~", subLabel: "`", row: 1 },
    { code: "Digit1", label: "1", subLabel: "!", row: 1 },
    { code: "Digit2", label: "2", subLabel: "@", row: 1 },
    { code: "Digit3", label: "3", subLabel: "#", row: 1 },
    { code: "Digit4", label: "4", subLabel: "$", row: 1 },
    { code: "Digit5", label: "5", subLabel: "%", row: 1 },
    { code: "Digit6", label: "6", subLabel: "^", row: 1 },
    { code: "Digit7", label: "7", subLabel: "&", row: 1 },
    { code: "Digit8", label: "8", subLabel: "*", row: 1 },
    { code: "Digit9", label: "9", subLabel: "(", row: 1 },
    { code: "Digit0", label: "0", subLabel: ")", row: 1 },
    { code: "Minus", label: "-", subLabel: "_", row: 1 },
    { code: "Equal", label: "=", subLabel: "+", row: 1 },
    { code: "Backspace", label: "Backspace", row: 1, width: 2, color: "dark" },
  ],
  // Row 2 (Q-P)
  [
    { code: "Tab", label: "Tab", row: 2, width: 1.6, color: "dark" },
    { code: "KeyQ", label: "Q", row: 2 },
    { code: "KeyW", label: "W", row: 2 },
    { code: "KeyE", label: "E", row: 2 },
    { code: "KeyR", label: "R", row: 2 },
    { code: "KeyT", label: "T", row: 2 },
    { code: "KeyY", label: "Y", row: 2 },
    { code: "KeyU", label: "U", row: 2 },
    { code: "KeyI", label: "I", row: 2 },
    { code: "KeyO", label: "O", row: 2 },
    { code: "KeyP", label: "P", row: 2 },
    { code: "BracketLeft", label: "[", subLabel: "{", row: 2 },
    { code: "BracketRight", label: "]", subLabel: "}", row: 2 },
    { code: "Backslash", label: "\\", subLabel: "|", row: 2, width: 1.5 },
  ],
  // Row 3 (A-L)
  [
    { code: "CapsLock", label: "CapsLock", row: 3, width: 1.8, color: "dark" },
    { code: "KeyA", label: "A", row: 3 },
    { code: "KeyS", label: "S", row: 3 },
    { code: "KeyD", label: "D", row: 3 },
    { code: "KeyF", label: "F", row: 3 },
    { code: "KeyG", label: "G", row: 3 },
    { code: "KeyH", label: "H", row: 3 },
    { code: "KeyJ", label: "J", row: 3 },
    { code: "KeyK", label: "K", row: 3 },
    { code: "KeyL", label: "L", row: 3 },
    { code: "Semicolon", label: ";", subLabel: ":", row: 3 },
    { code: "Quote", label: "'", subLabel: "\"", row: 3 },
    { code: "Enter", label: "Enter", row: 3, width: 2.25, color: "red" },
  ],
  // Row 4 (Z-M)
  [
    { code: "ShiftLeft", label: "Shift", row: 4, width: 2.25, color: "dark" },
    { code: "KeyZ", label: "Z", row: 4 },
    { code: "KeyX", label: "X", row: 4 },
    { code: "KeyC", label: "C", row: 4 },
    { code: "KeyV", label: "V", row: 4 },
    { code: "KeyB", label: "B", row: 4 },
    { code: "KeyN", label: "N", row: 4 },
    { code: "KeyM", label: "M", row: 4 },
    { code: "Comma", label: ",", subLabel: "<", row: 4 },
    { code: "Period", label: ".", subLabel: ">", row: 4 },
    { code: "Slash", label: "/", subLabel: "?", row: 4 },
    { code: "ShiftRight", label: "Shift", row: 4, width: 1.75, color: "dark", gap: true },
    { code: "ArrowUp", label: "↑", row: 4, color: "dark" },
  ],
  // Row 5 (Bottom)
  [
    { code: "ControlLeft", label: "Ctrl", row: 5, width: 1.33, color: "dark" },
    { code: "MetaLeft", label: "System", row: 5, width: 1.33, color: "dark" },
    { code: "AltLeft", label: "Alt", row: 5, width: 1.33, color: "dark" },
    { code: "Space", label: "Space", row: 5, width: 6.5, color: "red" },
    { code: "AltRight", label: "Alt", row: 5, width: 1, color: "dark" },
    { code: "Fn", label: "Fn", row: 5, width: 1, color: "dark" },
    { code: "ControlRight", label: "Ctrl", row: 5, width: 1, color: "dark", gap: true },
    { code: "ArrowLeft", label: "←", row: 5, color: "dark" },
    { code: "ArrowDown", label: "↓", row: 5, color: "dark" },
  ],
];

export const SEPARATOR_COLUMN: KeyInfo[] = [
  { code: "Delete", label: "Delete", row: 0, color: "dark" },
  { code: "PageUp", label: "PgUp", row: 1, color: "dark" },
  { code: "PageDown", label: "PgDn", row: 2, color: "dark" },
  { code: "ArrowRight", label: "→", row: 5, color: "dark" },
];

export const NUMPAD_ROWS: KeyInfo[][] = [
  // Row 0
  [
    { code: "ScrollLock", label: "Scroll", row: 0, color: "dark" },
    { code: "Insert", label: "Lock", row: 0, color: "dark" },
  ],
  // Row 1
  [
    { code: "NumLock", label: "Num", row: 1, color: "dark" },
    { code: "NumpadDivide", label: "/", row: 1, color: "dark" },
    { code: "NumpadMultiply", label: "*", row: 1, color: "dark" },
    { code: "NumpadSubtract", label: "-", row: 1, color: "dark" },
  ],
  // Row 2
  [
    { code: "Numpad7", label: "7", row: 2 },
    { code: "Numpad8", label: "8", row: 2 },
    { code: "Numpad9", label: "9", row: 2 },
    { code: "NumpadAdd", label: "+", row: 2, color: "dark" },
  ],
  // Row 3
  [
    { code: "Numpad4", label: "4", row: 3 },
    { code: "Numpad5", label: "5", row: 3 },
    { code: "Numpad6", label: "6", row: 3 },
  ],
  // Row 4
  [
    { code: "Numpad1", label: "1", row: 4 },
    { code: "Numpad2", label: "2", row: 4 },
    { code: "Numpad3", label: "3", row: 4 },
    { code: "NumpadEnter", label: "Enter", row: 4, color: "red" },
  ],
  // Row 5
  [
    { code: "Numpad0", label: "0", row: 5, width: 2 },
    { code: "NumpadDecimal", label: ".", row: 5 },
  ],
];

export type KeyRange = "all" | "letters" | "numbers" | "numpad" | "symbols";

export const KEY_RANGES: Record<KeyRange, string[]> = {
  all: [], // Special case: includes everything
  letters: [
    "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP",
    "KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL",
    "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM"
  ],
  numbers: [
    "Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9", "Digit0"
  ],
  numpad: [
    "Numpad1", "Numpad2", "Numpad3", "Numpad4", "Numpad5", "Numpad6", "Numpad7", "Numpad8", "Numpad9", "Numpad0"
  ],
  symbols: [
    "Backquote", "Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "Semicolon", "Quote", "Comma", "Period", "Slash"
  ]
};

export function getKeysByRange(range: KeyRange): KeyInfo[] {
  const allKeys = [...KEYBOARD_LAYOUT.flat(), ...SEPARATOR_COLUMN, ...NUMPAD_ROWS.flat()];

  if (range === "all") {
    // Return all typable keys (exclude Control, Shift, etc. for practice)
    const typableCodes = [
      ...KEY_RANGES.letters,
      ...KEY_RANGES.numbers,
      ...KEY_RANGES.numpad,
      ...KEY_RANGES.symbols
    ];
    return allKeys.filter(k => typableCodes.includes(k.code));
  }

  const targetCodes = KEY_RANGES[range];
  return allKeys.filter(k => targetCodes.includes(k.code));
}
