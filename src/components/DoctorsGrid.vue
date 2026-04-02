<script setup lang="ts">
// import { defineProps, defineEmits } from 'vue'
import type { Doctor } from '@/types'

const props = defineProps<{
  doctors: Doctor[]
}>()

const emit = defineEmits(['add', 'edit', 'delete'])
</script>

<template>
  <ejs-grid :dataSource="props.doctors" height="500" :allowPaging="true">
    <e-columns>
      <e-column field="name" headerText="Name" width="150"></e-column>
      <e-column field="department" headerText="Department" width="150"></e-column>
      <e-column field="experience" headerText="Experience" width="120"></e-column>
      <e-column field="email" headerText="Email" width="200"></e-column>

      <e-column headerText="Actions" width="150" :template="actionTemplate"></e-column>
    </e-columns>

    <ejs-toolbar>
      <e-items>
        <e-item text="Add Doctor" prefixIcon="e-add" id="add" @click="emit('add')" />
      </e-items>
    </ejs-toolbar>
  </ejs-grid>
</template>

<script lang="ts">
export default {
  methods: {
    actionTemplate(data: any) {
      return `
        <button class="e-btn e-small e-primary" onclick="window.__editDoctor(${data.id})">Edit</button>
        <button class="e-btn e-small e-danger" onclick="window.__deleteDoctor(${data.id})">Delete</button>
      `
    },
  },
  mounted() {
    // Bridge DOM → Vue events
    window.__editDoctor = (id: number) => {
      const doctor = this.$props.doctors.find((d: any) => d.id === id)
      this.$emit('edit', doctor)
    }

    window.__deleteDoctor = (id: number) => {
      this.$emit('delete', id)
    }
  },
}
</script>
