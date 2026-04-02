export interface Appointment {
  id: number | null
  subject: string
  description?: string
  startTime: string // ISO string
  endTime: string // ISO string
  doctorId: number
  patientId?: number
  isAllDay?: boolean
  recurrenceRule?: string
  recurrenceException?: string
}
