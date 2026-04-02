<template>
  <div class="planner-container">
    <!-- Left Column: Calendar + Tasks -->
    <div class="left-panel">
      <h2 class="section-title">Calendar</h2>
      <ejs-calendar v-model="selectedDate"></ejs-calendar>

      <h2 class="section-title">Tasks</h2>
      <div class="task-input">
        <input
          v-model="newTask"
          type="text"
          placeholder="Add a new task..."
          @keyup.enter="addTask"
        />
        <button @click="addTask">Add</button>
      </div>

      <ejs-listview
        :dataSource="tasks"
        :fields="{ text: 'text' }"
        cssClass="task-list"
      ></ejs-listview>
    </div>

    <!-- Right Column: Schedule -->
    <div class="right-panel">
      <h2 class="section-title">Daily Planner</h2>
      <ejs-schedule
        height="650px"
        :selectedDate="selectedDate"
        :eventSettings="{ dataSource: events }"
      ></ejs-schedule>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Syncfusion Components
import {
  CalendarComponent as EjsCalendar
} from '@syncfusion/ej2-vue-calendars'

import {
  ScheduleComponent as EjsSchedule,
  Day,
  Week,
  WorkWeek,
  Month,
  Agenda
} from '@syncfusion/ej2-vue-schedule'

import {
  ListViewComponent as EjsListview
} from '@syncfusion/ej2-vue-lists'

// Syncfusion CSS (Material Theme)
import '@syncfusion/ej2-base/styles/material.css'
import '@syncfusion/ej2-buttons/styles/material.css'
import '@syncfusion/ej2-calendars/styles/material.css'
import '@syncfusion/ej2-inputs/styles/material.css'
import '@syncfusion/ej2-lists/styles/material.css'
import '@syncfusion/ej2-popups/styles/material.css'
import '@syncfusion/ej2-schedule/styles/material.css'

// Register Schedule Views
const scheduleViews = [Day, Week, WorkWeek, Month, Agenda]

// Reactive State
const selectedDate = ref(new Date())
const newTask = ref('')
const tasks = ref([])

const events = ref([
  {
    Id: 1,
    Subject: 'Morning Planning',
    StartTime: new Date(new Date().setHours(9, 0)),
    EndTime: new Date(new Date().setHours(10, 0))
  }
])

// Add Task
function addTask() {
  if (!newTask.value.trim()) return
  tasks.value.push({ text: newTask.value })
  newTask.value = ''
}
</script>

<style scoped>
.planner-container {
  display: flex;
  gap: 24px;
  padding: 24px;
}

.left-panel {
  width: 30%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.right-panel {
  width: 70%;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.task-input {
  display: flex;
  gap: 8px;
}

.task-input input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.task-input button {
  padding: 8px 12px;
  background-color: #3f51b5;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.task-input button:hover {
  background-color: #303f9f;
}

.task-list {
  margin-top: 10px;
}
</style>