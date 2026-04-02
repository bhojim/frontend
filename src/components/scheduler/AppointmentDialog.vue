<script setup lang="ts">
// import { defineProps} from 'vue'
import type { Appointment } from '../../models/Appointment'

const props = defineProps<{
  modelValue: boolean
  appointment: Appointment | null
}>()

const emit = defineEmits(['update:modelValue', 'save'])
</script>

<template>
  <div v-if="modelValue" class="dialog">
    <h3>Edit Appointment</h3>

    <!-- form fields here -->

    <button @click="emit('save', appointment)">Save</button>
    <button @click="emit('update:modelValue', false)">Cancel</button>
  </div>
</template>
