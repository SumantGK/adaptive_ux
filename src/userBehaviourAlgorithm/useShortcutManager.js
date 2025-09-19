import { useEffect, useRef, useState } from "react";

/**
 * useShortcutManager(actions, namespace)
 * actions: [ { id: "ActionId", defaultShortcut: "Ctrl+F", handler: ()=>{} } ]
 * namespace: string used to persist shortcuts/habitLog in localStorage (per-app)
 */
export default function useShortcutManager(actions = [], namespace = "global") {
  const storageKey = (k) => `${k}-${namespace}`;

  // load custom shortcuts (per-namespace)
  const [customShortcuts, setCustomShortcuts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey("customShortcuts")) || "{}");
    } catch {
      return {};
    }
  });

  const [prompt, setPrompt] = useState(null); // { actionId, combo }
  const lastUnrecognized = useRef(null); // { combo, time }

  // Normalize helpers: produce canonical 'ctrl+shift+a' style strings
  const normalizeFromEvent = (e) => {
    const parts = [];
    if (e.ctrlKey) parts.push("ctrl");
    if (e.metaKey) parts.push("meta");
    if (e.altKey) parts.push("alt");
    if (e.shiftKey) parts.push("shift");
    parts.push(String(e.key).toLowerCase());
    return parts.join("+");
  };

  const normalizeString = (s) =>
    String(s || "")
      .split("+")
      .map((p) => p.trim().toLowerCase())
      .filter(Boolean)
      .join("+");

  // persist customShortcuts whenever changed
  useEffect(() => {
    localStorage.setItem(storageKey("customShortcuts"), JSON.stringify(customShortcuts));
  }, [customShortcuts]);

  // listen for keydown and match actions
  useEffect(() => {
    const handler = (e) => {
      const pressed = normalizeFromEvent(e);

      // find matching action
      for (const action of actions) {
        const effective = normalizeString(customShortcuts[action.id] || action.defaultShortcut);
        if (effective && effective === pressed) {
          e.preventDefault();
          try {
            action.handler && action.handler();
          } catch (err) {
            console.error("shortcut handler error", err);
          }
          return;
        }
      }

      // not matched -> record as "unrecognized" (candidate habit)
      lastUnrecognized.current = { combo: pressed, time: Date.now() };
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [actions, customShortcuts]);

  // Called by UI when a user triggers an action manually (click)
  const recordManualTrigger = (actionId) => {
    if (!lastUnrecognized.current) return;

    const { combo, time } = lastUnrecognized.current;
    if (Date.now() - time > 5000) {
      lastUnrecognized.current = null;
      return;
    }

    // habitLog is per-namespace
    const habitKey = storageKey("habitLog");
    const raw = localStorage.getItem(habitKey) || "{}";
    const habitLog = JSON.parse(raw);

    habitLog[combo] = habitLog[combo] || {};
    habitLog[combo][actionId] = (habitLog[combo][actionId] || 0) + 1;
    localStorage.setItem(habitKey, JSON.stringify(habitLog));

    // if repeated often (3+), suggest mapping, only if not already mapped
    if ((habitLog[combo][actionId] || 0) >= 3 && (!customShortcuts[actionId] || customShortcuts[actionId] !== combo)) {
      // show prompt
      setPrompt({ actionId, combo });
    }

    lastUnrecognized.current = null; // reset
  };

  const acceptShortcut = (actionId, combo) => {
    const normalized = normalizeString(combo);
    const updated = { ...customShortcuts, [actionId]: normalized };
    setCustomShortcuts(updated);
    setPrompt(null);
  };

  const dismissPrompt = () => setPrompt(null);

  return {
    customShortcuts, // mapping actionId -> normalized combo (string)
    prompt, // null or { actionId, combo }
    acceptShortcut,
    dismissPrompt,
    recordManualTrigger,
  };
}
