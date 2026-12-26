import { beforeEach, expect, test } from 'vitest'
import { nextTick } from 'vue'
import { createPinia, setActivePinia } from 'pinia'
import { useTaskStore } from '../taskStore'

const dueDate = '2030-01-01T10:00'

beforeEach(() => {
  localStorage.clear()
  setActivePinia(createPinia())
})

test('dos tareas creadas seguidas se completan y se borran por separado', () => {
  const store = useTaskStore()
  store.addTask('Primera', dueDate)
  store.addTask('Segunda', dueDate)
  const [first, second] = store.tasks

  expect(first.id).not.toBe(second.id)

  store.toggleTask(second.id)
  expect(store.tasks.map((task) => task.done)).toEqual([false, true])

  store.deleteTask(first.id)
  expect(store.tasks.map((task) => task.text)).toEqual(['Segunda'])
})

test('guarda el texto sin espacios sobrantes', () => {
  const store = useTaskStore()
  store.addTask('  Comprar pan  ', dueDate)

  expect(store.tasks[0].text).toBe('Comprar pan')
})

test('recupera las tareas y su estado al recargar', async () => {
  const store = useTaskStore()
  store.addTask('Persistente', dueDate)
  await nextTick()
  store.toggleTask(store.tasks[0].id)
  await nextTick()

  setActivePinia(createPinia())

  expect(useTaskStore().tasks).toMatchObject([{ text: 'Persistente', done: true, dueDate }])
})

test('arranca vacío si lo guardado está dañado', () => {
  localStorage.setItem('vue-pinia-app:tasks', '{no es json')

  expect(useTaskStore().tasks).toEqual([])
})
