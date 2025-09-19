import AddIcon from "@mui/icons-material/Add";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import TuneIcon from "@mui/icons-material/Tune";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Paper,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import ThemeToggle from "../theme/themeToggle";
import { recordFilterUse, runAdaptiveAlgorithm } from "../userBehaviourAlgorithm/useFilterSuggestions";
import TaskItem from "./TaskItem";
import useShortcutManager from "../userBehaviourAlgorithm/useShortcutManager";
import taskslist from './getTasks'
export default function TaskManager() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : taskslist;
  });

  const [newTask, setNewTask] = useState("");
  const [category, setCategory] = useState("General");
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [tab, setTab] = useState("today");

  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterDate, setFilterDate] = useState("All");

  const [autoApplied, setAutoApplied] = useState([]);
  const [openFilter, setOpenFilter] = useState(false);
  const [tempCategory, setTempCategory] = useState("All");
  const [tempStatus, setTempStatus] = useState("All");
  const [tempDate, setTempDate] = useState("All");

  const [openAdd, setOpenAdd] = useState(false);

  const [suggestedCategory, setSuggestedCategory] = useState(null);
  const [showCategoryBulb, setShowCategoryBulb] = useState(false);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Task actions
  const addTask = () => {
    if (newTask.trim() === "") return;
    const task = {
      id: Date.now(),
      text: newTask,
      done: false,
      important: false,
      category,
      date,
      createdAt: new Date().toISOString(),
    };
    console.log("task",task)
    setTasks([task, ...tasks]);
    setNewTask("");
    setCategory("General");
    setDate(dayjs().format("YYYY-MM-DD"));
    setOpenAdd(false);
    setShowCategoryBulb(false);
  };

  const toggleDone = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const removeTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const toggleImportant = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, important: !t.important } : t)));
  const editTask = (id, newText) => setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  const postponeTask = (id, newDate) => setTasks(tasks.map((t) => (t.id === id ? { ...t, date: newDate } : t)));

  const filtersActive = filterCategory !== "All" || filterStatus !== "All" || filterDate !== "All";

  const filteredTasks = tasks.filter((t) => {
    const categoryMatch = filterCategory === "All" || t.category === filterCategory;
    const statusMatch =
      filterStatus === "All" ||
      (filterStatus === "Done" && t.done) ||
      (filterStatus === "Pending" && !t.done);
    const dateMatch =
      filterDate === "All" ||
      (filterDate === "Today" && dayjs(t.date).isSame(dayjs(), "day")) ||
      (filterDate === "Tomorrow" && dayjs(t.date).isSame(dayjs().add(1, "day"), "day")) ||
      (filterDate === "Yesterday" && dayjs(t.date).isSame(dayjs().subtract(1, "day"), "day")) ||
      (filterDate === "Past" && dayjs(t.date).isBefore(dayjs().subtract(1, "day"), "day")) ||
      (filterDate === "Future" && dayjs(t.date).isAfter(dayjs().add(1, "day"), "day"));
    return categoryMatch && statusMatch && dateMatch;
  });

  const getTasksForTab = (tabKey) => {
    const today = dayjs();
    if (tabKey === "today") return tasks.filter((t) => dayjs(t.date).isSame(today, "day"));
    if (tabKey === "tomorrow") return tasks.filter((t) => dayjs(t.date).isSame(today.add(1, "day"), "day"));
    if (tabKey === "yesterday") return tasks.filter((t) => dayjs(t.date).isSame(today.subtract(1, "day"), "day"));
    if (tabKey === "past") return tasks.filter((t) => dayjs(t.date).isBefore(today.subtract(1, "day"), "day"));
    if (tabKey === "future") return tasks.filter((t) => dayjs(t.date).isAfter(today.add(1, "day"), "day"));
    return tasks;
  };

  const handleApplyFilter = () => {
    recordFilterUse("Category", tempCategory);
    recordFilterUse("Status", tempStatus);
    recordFilterUse("Date", tempDate);

    setFilterCategory(tempCategory);
    setFilterStatus(tempStatus);
    setFilterDate(tempDate);
    setOpenFilter(false);
  };

  const clearFilter = (type) => {
    if (type === "category") setFilterCategory("All");
    if (type === "status") setFilterStatus("All");
    if (type === "date") setFilterDate("All");
    setAutoApplied(autoApplied.filter((f) => f !== type));
  };

  const applyAdaptiveFilters = () => {
    const suggestions = runAdaptiveAlgorithm();
    if (suggestions.length > 0) {
      const applied = [];
      suggestions.forEach((s) => {
        if (s.type === "Category") {
          setFilterCategory(s.value);
          applied.push("category");
        }
        if (s.type === "Status") {
          setFilterStatus(s.value);
          applied.push("status");
        }
        if (s.type === "Date") {
          setFilterDate(s.value);
          applied.push("date");
        }
      });
      setAutoApplied(applied);
    }

    const logs = JSON.parse(localStorage.getItem("filterLogs") || "[]");
    const catCount = {};
    logs.forEach((l) => {
      if (l.type === "Category" && l.value !== "All") catCount[l.value] = (catCount[l.value] || 0) + 1;
    });
    const mostUsedCat = Object.keys(catCount).sort((a, b) => catCount[b] - catCount[a])[0];
    if (mostUsedCat) {
      setSuggestedCategory(mostUsedCat);
      setCategory(mostUsedCat);
      setShowCategoryBulb(true);
    }
  };

  // Shortcut manager
  const { customShortcuts, prompt, acceptShortcut, dismissPrompt, recordManualTrigger } = useShortcutManager([
    { id: "AddTask", defaultShortcut: "Alt+N", handler: () => setOpenAdd(true) },
    { id: "Filter", defaultShortcut: "Alt+F", handler: () => setOpenFilter(true) },
  ]);

  const openAddTask = () => {
    recordManualTrigger("AddTask");
    setOpenAdd(true);
  };

  const openFilterPopup = () => {
    recordManualTrigger("Filter");
    setTempCategory(filterCategory);
    setTempStatus(filterStatus);
    setTempDate(filterDate);
    setOpenFilter(true);
  };

  return (
    <Box component={Paper} sx={{ maxWidth: 800, margin: "auto", mt: 5, p: 2, minHeight: 500 }}>
      <ThemeToggle
        pageTitle="Task Manager"
        ExtraItems={<Button variant="outlined" onClick={applyAdaptiveFilters}>Run Adaptive Algorithm</Button>}
      />

      <Box sx={{ display: "flex", gap: 1, mb: 1, flexWrap: "wrap" }}>
        <Tooltip title={`Filter (${customShortcuts.Filter || "Alt+F"})`}>
          <IconButton onClick={openFilterPopup}>
            <TuneIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title={`Add Task (${customShortcuts.AddTask || "Alt+N"})`}>
          <IconButton onClick={openAddTask}>
            <AddIcon />
          </IconButton>
        </Tooltip>

        {filterCategory !== "All" && (
          <Chip
            label={`Category: ${filterCategory}`}
            onDelete={() => clearFilter("category")}
            icon={autoApplied.includes("category") ? <LightbulbIcon sx={{ color: "gold" }} /> : undefined}
          />
        )}
        {filterStatus !== "All" && (
          <Chip
            label={`Status: ${filterStatus}`}
            onDelete={() => clearFilter("status")}
            icon={autoApplied.includes("status") ? <LightbulbIcon sx={{ color: "gold" }} /> : undefined}
          />
        )}
        {filterDate !== "All" && (
          <Chip
            label={`Date: ${filterDate}`}
            onDelete={() => clearFilter("date")}
            icon={autoApplied.includes("date") ? <LightbulbIcon sx={{ color: "gold" }} /> : undefined}
          />
        )}
      </Box>

      {/* Prompt Section */}
      {prompt && (
<Dialog open onClose={dismissPrompt} maxWidth="xs">
          <DialogTitle>Shortcut Suggestion</DialogTitle>
          <DialogContent>
            <Typography>
              You often press <b>{prompt.combo}</b> before <b>{prompt.actionId}</b>. Use it as shortcut?
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() =>  acceptShortcut(prompt.actionId, prompt.combo)}>Yes</Button>
            <Button onClick={dismissPrompt}>No</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Add Task Dialog */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle>Add New Task</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="Task" value={newTask} onChange={(e) => setNewTask(e.target.value)} fullWidth />
          <TextField
            select
            label="Category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setShowCategoryBulb(false);
            }}
            InputProps={{
              startAdornment: showCategoryBulb && suggestedCategory === category ? <LightbulbIcon sx={{ color: "gold", mr: 1 }} /> : null,
            }}
          >
            <MenuItem value="General">General</MenuItem>
            <MenuItem value="Work">Work</MenuItem>
            <MenuItem value="Personal">Personal</MenuItem>
            <MenuItem value="Study">Study</MenuItem>
          </TextField>
          <TextField type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
          <Button onClick={addTask} variant="contained">
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Filter Dialog */}
      <Dialog open={openFilter} onClose={() => setOpenFilter(false)}>
        <DialogTitle>Filter Tasks</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField select label="Category" value={tempCategory} onChange={(e) => setTempCategory(e.target.value)}>
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="General">General</MenuItem>
            <MenuItem value="Work">Work</MenuItem>
            <MenuItem value="Personal">Personal</MenuItem>
            <MenuItem value="Study">Study</MenuItem>
          </TextField>
          <TextField select label="Status" value={tempStatus} onChange={(e) => setTempStatus(e.target.value)}>
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Done">Done</MenuItem>
          </TextField>
          <TextField select label="Date" value={tempDate} onChange={(e) => setTempDate(e.target.value)}>
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Past">Past</MenuItem>
            <MenuItem value="Yesterday">Yesterday</MenuItem>
            <MenuItem value="Today">Today</MenuItem>
            <MenuItem value="Tomorrow">Tomorrow</MenuItem>
            <MenuItem value="Future">Future</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenFilter(false)}>Cancel</Button>
          <Button onClick={handleApplyFilter} variant="contained">
            Apply
          </Button>
        </DialogActions>
      </Dialog>

      {/* Task Rendering */}
      {filtersActive
        ? filteredTasks.length
          ? filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                toggleDone={toggleDone}
                removeTask={removeTask}
                toggleImportant={toggleImportant}
                editTask={editTask}
                postponeTask={postponeTask}
              />
            ))
          : "No tasks found with current filters."
        : (() => {
            const tabTasks = getTasksForTab(tab);
            return (
              <>
                <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ mb: 2 }}>
                  {["past", "yesterday", "today", "tomorrow", "future"].map((key) => (
                    <Tab key={key} value={key} label={key.charAt(0).toUpperCase() + key.slice(1)} />
                  ))}
                </Tabs>
                {tabTasks.length
                  ? tabTasks
                      .sort((a, b) => b.important - a.important)
                      .map((task) => (
                        <TaskItem
                          key={task.id}
                          task={task}
                          toggleDone={toggleDone}
                          removeTask={removeTask}
                          toggleImportant={toggleImportant}
                          editTask={editTask}
                          postponeTask={postponeTask}
                        />
                      ))
                  : "No tasks in this tab."}
              </>
            );
          })()}
    </Box>
  );
}
