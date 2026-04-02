<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Doctor } from '@/types'

const props = defineProps<{
  visible: boolean
  doctor: Doctor | null
}>()

const emit = defineEmits(['save', 'close'])

const form = ref<Doctor>({
  id: null,
  name: '',
  departmentId: 0,
  departmentName: '',
  experience: '',
  email: '',
  education: '',
  availability: '',
  imageUrl: '',
})

watch(
  () => props.doctor,
  (val) => {
    form.value = val
      ? { ...val }
      : {
          id: null,
          name: '',
          departmentId: 0,
          departmentName: '',
          experience: '',
          email: '',
          education: '',
          availability: '',
          imageUrl: '',
        }
  },
  { immediate: true },
)
</script>

<template>
  <ejs-dialog
    :visible="props.visible"
    header="Doctor Details"
    width="450px"
    showCloseIcon="true"
    @close="emit('close')"
  >
    <div class="form">
      <ejs-textbox v-model="form.name" placeholder="Name"></ejs-textbox>
      <ejs-textbox v-model="form.departmentName" placeholder="Department"></ejs-textbox>
      <ejs-textbox v-model="form.experience" placeholder="Experience"></ejs-textbox>
      <ejs-textbox v-model="form.email" placeholder="Email"></ejs-textbox>
      <ejs-textbox v-model="form.education" placeholder="Education"></ejs-textbox>
      <ejs-textbox v-model="form.availability" placeholder="Availability"></ejs-textbox>
    </div>

    <div class="dialog-footer">
      <ejs-button @click="emit('close')">Cancel</ejs-button>
      <ejs-button isPrimary="true" @click="emit('save', form)">Save</ejs-button>
    </div>
  </ejs-dialog>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 10px 0;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 10px;
}
</style>
