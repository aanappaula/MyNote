<script setup>
import { ref } from 'vue'
import { useTaskManager } from '@/composables/useTaskManager'

const emit = defineEmits(['group-added'])

const { addGroup, groups } = useTaskManager()

const groupName = ref('')
const errorMessage = ref('')

function handleAddGroup() {
  errorMessage.value = ''
  const result = addGroup(groupName.value)
  if (!result.success) {
    errorMessage.value = result.error
    return
  }
  const newGroup = groups.value[groups.value.length - 1]
  emit('group-added', newGroup)
  groupName.value = ''
}
</script>

<template>
  <div class="mb-4">
    <div class="input-group">
      <input
        v-model="groupName"
        type="text"
        class="form-control"
        :class="{ 'is-invalid': errorMessage }"
        placeholder="Nome do novo grupo"
        @keyup.enter="handleAddGroup"
      />
      <button class="btn btn-pink" type="button" @click="handleAddGroup">Criar Grupo</button>
    </div>
    <div v-if="errorMessage" class="text-danger mt-1 small">{{ errorMessage }}</div>
  </div>
</template>


