<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  editingTask: {
    type: Object,
    default: null,
  },
  groups: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['submit', 'cancel'])

const title = ref('')
const description = ref('')
const groupId = ref('')
const titleError = ref('')

watch(
  () => props.editingTask,
  (task) => {
    if (task) {
      title.value = task.title
      description.value = task.description || ''
      groupId.value = task.groupId
    } else {
      resetFields()
    }
    titleError.value = ''
  },
)

function resetFields() {
  title.value = ''
  description.value = ''
  groupId.value = props.groups.length > 0 ? props.groups[0].id : ''
}

function handleSubmit() {
  if (!title.value || !title.value.trim()) {
    titleError.value = 'O título é obrigatório.'
    return
  }

  titleError.value = ''

  const payload = {
    title: title.value.trim(),
    description: description.value,
    groupId: groupId.value,
  }

  if (props.editingTask) {
    payload.taskId = props.editingTask.id
  }

  emit('submit', payload)
  resetFields()
}

function handleCancel() {
  titleError.value = ''
  resetFields()
  emit('cancel')
}
</script>

<template>
  <div class="card border-pink mb-4">
    <div class="card-body">
      <h5 class="card-title text-pink mb-3">
        {{ editingTask ? 'Editar Tarefa' : 'Nova Tarefa' }}
      </h5>

      <div class="mb-3">
        <label class="form-label">Título <span class="text-danger">*</span></label>
        <input
          v-model="title"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': titleError }"
          placeholder="Título da tarefa"
        />
        <div v-if="titleError" class="text-danger small mt-1">{{ titleError }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label">Descrição</label>
        <textarea
          v-model="description"
          class="form-control"
          rows="2"
          placeholder="Descrição (opcional)"
        ></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">Grupo</label>
        <select v-model="groupId" class="form-select">
          <option v-if="groups.length === 0" value="" disabled>Nenhum grupo disponível</option>
          <option v-for="group in groups" :key="group.id" :value="group.id">
            {{ group.name }}
          </option>
        </select>
      </div>

      <div class="d-flex gap-2">
        <button class="btn btn-pink" type="button" @click="handleSubmit">
          {{ editingTask ? 'Salvar' : 'Adicionar Tarefa' }}
        </button>
        <button v-if="editingTask" class="btn btn-outline-secondary" type="button" @click="handleCancel">
          Cancelar
        </button>
      </div>
    </div>
  </div>
</template>


