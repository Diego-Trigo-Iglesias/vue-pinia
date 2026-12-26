<script setup lang="ts">
import type { Task } from '@/types/Task'
import { computed } from 'vue'
import { useTaskStore } from '@/stores/taskStore'

const props = defineProps<{ task: Task }>()
const taskStore = useTaskStore()

const toggle = () => taskStore.toggleTask(props.task.id)
const remove = () => taskStore.deleteTask(props.task.id)

const formattedDueDate = computed(() => {
    const d = new Date(props.task.dueDate)
    return d.toLocaleString()
})
</script>

<template>
    <li>
        <label :style="{ textDecoration: task.done ? 'line-through' : 'none' }">
            <input type="checkbox" :checked="task.done" @change="toggle" />
            <span>{{ task.text }}</span>
            <small>{{ formattedDueDate }}</small>
        </label>
        <button type="button" :aria-label="`Borrar ${task.text}`" @click="remove">❌</button>
    </li>
</template>

<style scoped>
li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
}

label {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
}
</style>
