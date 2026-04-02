export interface Doctor {
  id: number | null
  name: string
  departmentId: number
  departmentName?: string
  email: string
  experience: string
  education?: string
  availability?: string
  imageUrl?: string
  color?: string // used by Scheduler
}
