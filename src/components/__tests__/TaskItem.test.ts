import { beforeEach, expect, test } from 'vitest'
import { createApp, nextTick } from 'vue'
import { createPinia, setActivePinia } from 'pinia'
import TaskList from '../TaskList.vue'
import { useTaskStore } from '@/stores/taskStore'

beforeEach(() => localStorage.clear())

test('completa y borra una tarea con controles accesibles', async () => {
  const pinia = createPinia()
  setActivePinia(pinia)
  const store = useTaskStore()
  store.addTask('Comprar pan', '2030-01-01T10:00')
  const root = document.createElement('div')
  document.body.append(root)
  const app = createApp(TaskList).use(pinia)
  app.mount(root)

  const checkbox = root.querySelector<HTMLInputElement>('label input[type="checkbox"]')!
  checkbox.click()
  await nextTick()
  expect(store.tasks[0].done).toBe(true)
  expect(checkbox.checked).toBe(true)

  root.querySelector<HTMLButtonElement>('button[aria-label="Borrar Comprar pan"]')!.click()
  await nextTick()
  expect(store.tasks).toEqual([])

  app.unmount()
  root.remove()
})
