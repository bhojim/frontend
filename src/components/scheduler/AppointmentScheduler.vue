<script setup lang="ts">
import { ref } from 'vue'
import { ScheduleComponent, Day, Week, WorkWeek, Month, Agenda } from '@syncfusion/ej2-vue-schedule'

import { appointments } from '../../data/appointments'
import { resources } from '../../data/resources'
s
const eventSettings = ref({
  dataSource: appointments,
})

const group = ref({
  resources: ['Staff'],
})
</script>

<template>
  <ScheduleComponent
    height="650px"
    :selectedDate="new Date()"
    :eventSettings="eventSettings"
    :group="group"
  >
    <Inject services="[Day, Week, WorkWeek, Month, Agenda]" />
  </ScheduleComponent>
</template>
