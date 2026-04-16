<template>
  <div class="mb-4">
    <h4 class="fw-bold mb-3" style="color: #f7559a;">{{ group.name }}</h4>

    <p v-if="tasks.length === 0" class="text-muted fst-italic">
      Nenhuma tarefa neste grupo.
    </p>

    <TaskCard
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @edit="$emit('edit', $event)"
      @delete="$emit('delete', $event)"
      @status-change="(taskId, newStatus) => $emit('status-change', taskId, newStatus)"
    />
  </div>
</template>

<script setup>
import TaskCard from '@/components/cards/TaskCard.vue'

defineProps({
  group: {
    type: Object,
    required: true
  },
  tasks: {
    type: Array,
    required: true
  }
})

defineEmits(['edit', 'delete', 'status-change'])
</script>
