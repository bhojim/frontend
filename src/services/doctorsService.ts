// doctorsService.ts

import type { Doctor } from '@/types'

const API_BASE = '/api/doctors'

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || 'API request failed')
  }
  return response.json() as Promise<T>
}

export default {
  async getDoctors(): Promise<Doctor[]> {
    const response = await fetch(API_BASE, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })
    return handleResponse<Doctor[]>(response)
  },

  async getDoctor(id: number): Promise<Doctor> {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })
    return handleResponse<Doctor>(response)
  },

  async addDoctor(doctor: Doctor): Promise<Doctor> {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doctor),
    })
    return handleResponse<Doctor>(response)
  },

  async updateDoctor(doctor: Doctor): Promise<Doctor> {
    if (!doctor.id) {
      throw new Error('Cannot update doctor without an ID')
    }

    const response = await fetch(`${API_BASE}/${doctor.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doctor),
    })
    return handleResponse<Doctor>(response)
  },

  async deleteDoctor(id: number): Promise<void> {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      const message = await response.text()
      throw new Error(message || 'Failed to delete doctor')
    }
  },
}
