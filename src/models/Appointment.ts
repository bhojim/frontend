export interface Appointment {
  Id: number
  Subject: string
  StartTime: Date
  EndTime: Date
  IsAllDay?: boolean
  Location?: string
  Description?: string
  CategoryId?: number
  StaffId?: number
}
