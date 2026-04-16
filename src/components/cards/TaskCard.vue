<template>
  <div class="card border border-pink mb-3">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <h5 class="card-title mb-0">{{ task.title }}</h5>
        <span :class="statusBadgeClass">{{ statusLabel }}</span>
      </div>

      <p class="card-text text-muted small">{{ task.description }}</p>

      <div class="d-flex align-items-center gap-2 mt-3 flex-wrap">
        <select
          class="form-select form-select-sm w-auto"
          :value="task.status"
          @change="onStatusChange"
        >
          <option value="pending">Pendente</option>
          <option value="completed">Concluída</option>
          <option value="overdue">Atrasada</option>
        </select>

        <button class="btn btn-sm btn-pink" @click="$emit('edit', task)">Editar</button>
        <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', task.id)">Excluir</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete', 'status-change'])

const statusBadgeClass = computed(() => {
  const map = {
    pending: 'badge bg-warning text-dark',
    completed: 'badge bg-success',
    overdue: 'badge bg-danger'
  }
  return map[props.task.status] ?? 'badge bg-secondary'
})

const statusLabel = computed(() => {
  const map = {
    pending: 'Pendente',
    completed: 'Concluída',
    overdue: 'Atrasada'
  }
  return map[props.task.status] ?? props.task.status
})

function onStatusChange(event) {
  emit('status-change', props.task.id, event.target.value)
}
</script>
