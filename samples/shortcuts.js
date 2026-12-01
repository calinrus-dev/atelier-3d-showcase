// Adapted from the Atelier 3D product module. Labels translated to English.
export const commands = [
  ["save", "Save", "Project", "Ctrl+S"],
  ["undo", "Undo", "Project", "Ctrl+Z"],
  ["redo", "Redo", "Project", "Ctrl+Y"],
  ["duplicate", "Duplicate selection", "Edit", "Ctrl+D"],
  ["delete", "Delete selection", "Edit", "Delete"],
  ["rename", "Rename selection", "Edit", "F2"],
  ["select", "Select", "Edit", "Q"],
  ["move", "Move item", "Edit", "M"],
  ["rotate", "Rotate item", "Edit", "R"],
  ["scale", "Scale item", "Edit", "E"],
  ["frame", "Frame selection", "Camera", "F"],
  ["fit", "Frame all", "Camera", "0"],
  ["zoomIn", "Zoom in", "Camera", "+"],
  ["zoomOut", "Zoom out", "Camera", "-"],
  ["top", "Top view", "Camera", "7"],
  ["front", "Front view", "Camera", "1"],
  ["perspective", "Perspective", "Camera", "3"],
  ["walk", "Toggle walk mode", "Camera", "V"],
  ["library", "Show library", "Interface", "B"],
  ["focus", "Focus mode", "Interface", "Shift+F"],
  ["help", "Help and shortcuts", "Interface", "F1"],
  ["palette", "Search actions", "Interface", "Ctrl+K"],
  [
    "hierarchy",
    "Toggle hierarchy",
    "Interface",
    "Ctrl+B",
  ],
]         ;

export const defaultBindings = Object.fromEntries(
  commands.map(([id, , , chord]) => [id, chord]),
)            ;

export function keyChord(e          ) {
  if (["Control", "Meta", "Alt", "Shift", "AltGraph"].includes(e.key))
    return "";
  let key = e.key.length === 1 ? e.key.toUpperCase() : e.key;
  if (e.code === "NumpadAdd" || key === "=") key = "+";
  if (e.code === "NumpadSubtract" || key === "_") key = "-";
  return [
    e.ctrlKey || e.metaKey ? "Ctrl" : "",
    e.altKey ? "Alt" : "",
    e.shiftKey && !["+", "-", "?"].includes(key) ? "Shift" : "",
    key,
  ]
    .filter(Boolean)
    .join("+");
}
export function matches(e          , id           , bindings          ) {
  const chord = keyChord(e);
  if (chord === bindings[id]) return true;
  if (bindings[id] !== defaultBindings[id]) return false;
  return (
    (id === "redo" && chord === "Ctrl+Shift+Z") ||
    (id === "delete" && chord === "Backspace") ||
    (id === "fit" && chord === "Home") ||
    (id === "help" && chord === "?")
  );
}
export function bindingError(
  id           ,
  chord        ,
  bindings          ,
)                {
  if (!chord) return "Press a key with its modifiers.";
  if (
    [
      "Escape",
      " ",
      "Space",
      "W",
      "A",
      "S",
      "D",
      "[",
      "]",
      "{",
      "}",
      "Home",
      "Backspace",
      "?",
      "Ctrl+Shift+Z",
    ].includes(chord) ||
    /Arrow|PageUp|PageDown|Tab/.test(chord)
  )
    return "Reserved for navigation, text input or cancel.";
  if (
    [
      "Alt+F4",
      "Ctrl+W",
      "Ctrl+R",
      "Ctrl+L",
      "Ctrl+T",
      "Ctrl+N",
      "Ctrl+Shift+W",
      "Ctrl+Shift+R",
      "F5",
      "F11",
      "F12",
    ].includes(chord)
  )
    return "Owned by the OS or the browser.";
  const conflict = commands.find(
    ([other]) => other !== id && bindings[other] === chord,
  );
  return conflict ? `Already used by "${conflict[1]}".` : null;
}
