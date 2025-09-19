import dayjs from 'dayjs';

export function analyzeUserActions(logs, threshold = 0.7) {
  if (!logs || logs.length === 0) return {};

  let tabCounts = {};
  let filterCounts = {};
  let addTaskCounts = {};
  let shortcutCounts = {};

  let totalTabs = 0;
  let totalFilters = 0;
  let totalAddTasks = 0;
  let totalShortcuts = 0;

  // --- Scan through logs ---
  logs.forEach((log) => {
    const action = log.action;

    // Detect Tab usage
    if (action.startsWith('Switched to tab:')) {
      const tab = action.replace('Switched to tab:', '').trim();
      tabCounts[tab] = (tabCounts[tab] || 0) + 1;
      totalTabs++;
    }

    // Detect Filter usage
    if (action.startsWith('Applied Filter →')) {
      const filters = action.replace('Applied Filter →', '').trim();
      filterCounts[filters] = (filterCounts[filters] || 0) + 1;
      totalFilters++;
    }

    // Detect Add Task usage
    if (action.startsWith('Added Task:')) {
      const match = action.match(/in (.+?) \((.+?)\)/);
      if (match) {
        const category = match[1];
        const date = match[2];
        const key = `${category}|${date}`;
        addTaskCounts[key] = (addTaskCounts[key] || 0) + 1;
        totalAddTasks++;
      }
    }

    // Detect Shortcut usage
    if (action.startsWith('Shortcut:')) {
      const shortcut = action.replace('Shortcut:', '').trim();
      shortcutCounts[shortcut] = (shortcutCounts[shortcut] || 0) + 1;
      totalShortcuts++;
    }
  });

  // --- Helper: Get most used value with confidence ---
  const mostUsedWithConfidence = (obj, total) => {
    const entries = Object.entries(obj);
    if (entries.length === 0) return null;

    const [key, count] = entries.reduce((a, b) => (a[1] > b[1] ? a : b));
    const confidence = count / total;

    return { key, confidence };
  };

  // --- Analyze Patterns ---
  const tabSuggestion = mostUsedWithConfidence(tabCounts, totalTabs);
  const filterSuggestion = mostUsedWithConfidence(filterCounts, totalFilters);
  const addTaskSuggestion = mostUsedWithConfidence(
    addTaskCounts,
    totalAddTasks
  );
  const shortcutSuggestion = mostUsedWithConfidence(
    shortcutCounts,
    totalShortcuts
  );

  // --- Build Suggestions (with marker + confidence) ---
  let suggestions = {};

  if (tabSuggestion) {
    suggestions.defaultTab = {
      value: tabSuggestion.key,
      suggested: tabSuggestion.confidence >= threshold,
      confidence: tabSuggestion.confidence,
    };
  }

  if (filterSuggestion) {
    const [cat, status, date] = filterSuggestion.key.split(',');
    suggestions.defaultFilters = {
      value: {
        category: cat?.replace('Category:', '').trim(),
        status: status?.replace('Status:', '').trim(),
        date: date?.replace('Date:', '').trim(),
      },
      suggested: filterSuggestion.confidence >= threshold,
      confidence: filterSuggestion.confidence,
    };
  }

  if (addTaskSuggestion) {
    const [cat, date] = addTaskSuggestion.key.split('|');
    suggestions.defaultAddTask = {
      value: {
        category: cat,
        date: dayjs(date).isValid() ? date : dayjs().format('YYYY-MM-DD'),
      },
      suggested: addTaskSuggestion.confidence >= threshold,
      confidence: addTaskSuggestion.confidence,
    };
  }

  if (shortcutSuggestion) {
    suggestions.preferredShortcut = {
      value: shortcutSuggestion.key, // e.g. "Ctrl+N"
      suggested: shortcutSuggestion.confidence >= threshold,
      confidence: shortcutSuggestion.confidence,
    };
  }

  return suggestions;
}
