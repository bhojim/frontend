<script setup lang="ts">
import { ref, onMounted } from 'vue'
import DoctorsGrid from '../components/DoctorsGrid.vue'
import DoctorDialog from '../components/DoctorDialog.vue'
import doctorsService from '../services/doctorsService'
import type { Doctor } from '@/types'

const doctors = ref<Doctor[]>([])
const dialogVisible = ref(false)
const selectedDoctor = ref<Doctor | null>(null)

async function loadDoctors() {
  doctors.value = await doctorsService.getDoctors()
}

function addDoctor() {
  selectedDoctor.value = null
  dialogVisible.value = true
}

function editDoctor(doctor: Doctor) {
  selectedDoctor.value = { ...doctor }
  dialogVisible.value = true
}

async function saveDoctor(doctor: Doctor) {
  if (doctor.id) await doctorsService.updateDoctor(doctor)
  else await doctorsService.addDoctor(doctor)

  dialogVisible.value = false
  loadDoctors()
}

async function deleteDoctor(id: number) {
  await doctorsService.deleteDoctor(id)
  loadDoctors()
}

onMounted(loadDoctors)
</script>

<template>
  <div class="doctors-page">
    doctor's page
    <DoctorsGrid :doctors="doctors" @add="addDoctor" @edit="editDoctor" @delete="deleteDoctor" />

    <DoctorDialog
      :visible="dialogVisible"
      :doctor="selectedDoctor"
      @save="saveDoctor"
      @close="dialogVisible = false"
    />
  </div>
</template>

<style scoped>
.doctors-page {
  padding: 20px;
}
</style>
