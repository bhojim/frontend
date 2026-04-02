import type { Appointment } from '../models/Appointment'

let appointmentData: Appointment[] = []

export const appointmentService = {
  getAll(): Appointment[] {
    return appointmentData
  },
  add(item: Appointment) {
    appointmentData.push(item)
  },
  update(item: Appointment) {
    const index = appointmentData.findIndex((a) => a.Id === item.Id)
    if (index !== -1) appointmentData[index] = item
  },
  remove(id: number) {
    appointmentData = appointmentData.filter((a) => a.Id !== id)
  },
}
