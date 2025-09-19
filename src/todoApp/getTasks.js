import dayjs from "dayjs";

const today = dayjs();

const tasks = [
  { id: 1, text: "Finish Math homework", done: false, important: false, category: "Study", date: today.subtract(2, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 2, text: "Prepare presentation for work meeting", done: false, important: true, category: "Work", date: today.subtract(2, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 3, text: "Call mom", done: false, important: false, category: "Personal", date: today.subtract(2, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 4, text: "Organize bookshelf", done: false, important: true, category: "General", date: today.subtract(2, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 5, text: "Read history chapter", done: false, important: true, category: "Study", date: today.subtract(1, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 6, text: "Finish client report", done: false, important: false, category: "Work", date: today.subtract(1, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 7, text: "Buy groceries", done: false, important: true, category: "Personal", date: today.subtract(1, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 8, text: "Clean desk", done: false, important: false, category: "General", date: today.subtract(1, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 9, text: "Practice coding problems", done: false, important: false, category: "Study", date: today.format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 10, text: "Team meeting at 10 AM", done: false, important: true, category: "Work", date: today.format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 11, text: "Water the plants", done: false, important: false, category: "Personal", date: today.format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 12, text: "Pay electricity bill", done: false, important: true, category: "General", date: today.format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 13, text: "Study Physics formulas", done: false, important: true, category: "Study", date: today.add(1, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 14, text: "Finish project proposal", done: false, important: false, category: "Work", date: today.add(1, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 15, text: "Meet a friend for coffee", done: false, important: true, category: "Personal", date: today.add(1, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 16, text: "Organize wardrobe", done: false, important: false, category: "General", date: today.add(1, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 17, text: "Review chemistry notes", done: false, important: false, category: "Study", date: today.add(3, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 18, text: "Prepare monthly report", done: false, important: true, category: "Work", date: today.add(3, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 19, text: "Plan weekend trip", done: false, important: false, category: "Personal", date: today.add(3, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
  { id: 20, text: "Clean garage", done: false, important: true, category: "General", date: today.add(3, "day").format("YYYY-MM-DD"), createdAt: new Date().toISOString() },
];

export default tasks;
