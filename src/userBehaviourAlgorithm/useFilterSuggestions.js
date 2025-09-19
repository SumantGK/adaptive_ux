// Store filter usage logs + run adaptive algorithm

// Record every filter usage as logs
export const recordFilterUse = (type, value) => {
  const logs = JSON.parse(localStorage.getItem("filterLogs") || "[]");
  logs.push({ type, value, time: new Date().toISOString() });
  localStorage.setItem("filterLogs", JSON.stringify(logs));
};

// Run adaptive algorithm → returns filters used >= 5 times
export const runAdaptiveAlgorithm = () => {
  const logs = JSON.parse(localStorage.getItem("filterLogs") || "[]");

  const counts = {};
  logs.forEach((log) => {
    const key = `${log.type}:${log.value}`;
    counts[key] = (counts[key] || 0) + 1;
  });

  return Object.entries(counts)
    .filter(([_, count]) => count >= 5)
    .map(([key]) => {
      const [type, value] = key.split(":");
      return { type, value };
    });
};
