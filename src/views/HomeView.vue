<script setup>
import { ref } from 'vue'
import { useTaskManager } from '@/composables/useTaskManager'
import GroupManager from '@/components/home/GroupManager.vue'
import TaskForm from '@/components/home/TaskForm.vue'
import TaskList from '@/components/home/TaskList.vue'

const { groups, tasks, addTask, updateTask, deleteTask, updateTaskStatus, getTasksByGroup } =
  useTaskManager()

const editingTask = ref(null)

function handleFormSubmit({ title, description, groupId, taskId }) {
  if (editingTask.value) {
    updateTask(taskId, title, description)
  } else {
    addTask(title, description, groupId)
  }
  editingTask.value = null
}

function handleEdit(task) {
  editingTask.value = task
}

function handleDelete(taskId) {
  deleteTask(taskId)
}

function handleStatusChange(taskId, newStatus) {
  updateTaskStatus(taskId, newStatus)
}
</script>

<template>
  <main class="container py-4">
    <div class="row justify-content-center">
      <div class="col-12 col-lg-8">

        <h2 class="fw-bold mb-4" style="color: #f7559a;">MyNote</h2>

        <GroupManager />

        <TaskForm
          :editing-task="editingTask"
          :groups="groups"
          @submit="handleFormSubmit"
          @cancel="editingTask = null"
        />

        <div v-if="groups.length === 0" class="text-muted fst-italic mt-3">
          Nenhum grupo criado ainda. Crie um grupo para começar.
        </div>

        <TaskList
          v-for="group in groups"
          :key="group.id"
          :group="group"
          :tasks="getTasksByGroup(group.id)"
          @edit="handleEdit"
          @delete="handleDelete"
          @status-change="handleStatusChange"
        />

      </div>
    </div>
  </main>
</template>
