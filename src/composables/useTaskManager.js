import { ref, watch } from 'vue'

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

let _initialGroups = []
let _initialTasks = []
try {
  const storedGroups = localStorage.getItem('mynote_groups')
  const storedTasks = localStorage.getItem('mynote_tasks')
  if (storedGroups) _initialGroups = JSON.parse(storedGroups)
  if (storedTasks) _initialTasks = JSON.parse(storedTasks)
} catch {
}

const groups = ref(_initialGroups)
const tasks = ref(_initialTasks)

watch(
  groups,
  (val) => {
    try {
      localStorage.setItem('mynote_groups', JSON.stringify(val))
    } catch {
    }
  },
  { deep: true },
)

watch(
  tasks,
  (val) => {
    try {
      localStorage.setItem('mynote_tasks', JSON.stringify(val))
    } catch {
    }
  },
  { deep: true },
)

function groupExists(name) {
  return groups.value.some((g) => g.name === name)
}

function addGroup(name) {
  if (!name || !name.trim()) {
    return { success: false, error: 'O nome do grupo é obrigatório.' }
  }
  if (groupExists(name.trim())) {
    return { success: false, error: 'Este grupo já existe.' }
  }
  groups.value.push({ id: generateId(), name: name.trim() })
  return { success: true }
}

function addTask(title, description, groupId) {
  if (!title || !title.trim()) {
    return { success: false, error: 'O título é obrigatório.' }
  }
  const newTask = {
    id: generateId(),
    title: title.trim(),
    description: description || '',
    groupId,
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
  tasks.value.push(newTask)
  return { success: true, task: newTask }
}

function updateTask(id, title, description) {
  if (!title || !title.trim()) {
    return { success: false, error: 'O título é obrigatório.' }
  }
  const task = tasks.value.find((t) => t.id === id)
  if (!task) {
    return { success: false, error: 'Tarefa não encontrada.' }
  }
  task.title = title.trim()
  task.description = description || ''
  return { success: true }
}

function deleteTask(id) {
  tasks.value = tasks.value.filter((t) => t.id !== id)
}

const VALID_STATUSES = ['pending', 'completed', 'overdue']

function updateTaskStatus(id, status) {
  if (!VALID_STATUSES.includes(status)) {
    return { success: false, error: 'Status inválido' }
  }
  const task = tasks.value.find((t) => t.id === id)
  if (!task) {
    return { success: false, error: 'Tarefa não encontrada.' }
  }
  task.status = status
  return { success: true }
}

function getTasksByGroup(groupId) {
  return tasks.value.filter((t) => t.groupId === groupId)
}

export function useTaskManager() {
  return {
    groups,
    tasks,
    generateId,
    addGroup,
    groupExists,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    getTasksByGroup,
  }
}
