import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Task } from '@/types/Task'

const STORAGE_KEY = 'vue-pinia-app:tasks'

function loadTasks(): Task[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>(loadTasks())

  watch(tasks, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), { deep: true })

  function addTask(text: string, dueDate: string) {
    tasks.value.push({ id: crypto.randomUUID(), text: text.trim(), done: false, dueDate })
  }

  function toggleTask(id: string) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.done = !task.done
  }

  function deleteTask(id: string) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  return { tasks, addTask, toggleTask, deleteTask }
})
