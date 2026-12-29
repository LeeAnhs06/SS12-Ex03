// So sánh và xếp danh sách việc.

// Hạn sớm trước; cùng hạn thì số việc nhỏ trước.
function compareByDue(a, b) {
  if (!a.due_date && !b.due_date) return a.id - b.id;
  if (!a.due_date) return 1;
  if (!b.due_date) return -1;
  return a.due_date.localeCompare(b.due_date) || a.id - b.id;
}

// "due_date" -> { key: "due_date", desc: false }; "-due_date" -> desc true; "title"; giá trị khác -> null.
function parseSort(value) {
  if (typeof value !== 'string') return null;
  const v = value.trim();
  if (v === 'due_date') return { key: 'due_date', desc: false };
  if (v === '-due_date') return { key: 'due_date', desc: true };
  if (v === 'title') return { key: 'title', desc: false };
  return null;
}

// Tên theo thứ tự chữ cái; cùng tên thì số việc nhỏ trước.
function compareByTitle(a, b) {
  const cmp = a.title.localeCompare(b.title, 'vi');
  if (cmp !== 0) return cmp;
  return a.id - b.id;
}

module.exports = { compareByDue, parseSort, compareByTitle };
