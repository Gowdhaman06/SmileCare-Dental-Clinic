'use client';

import { useState, useEffect, useCallback } from 'react';
import { Appointment } from '@/types';

const DRAFT_KEY = 'smilecare_appointment_draft';

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all appointments from the API
  const fetchAppointments = useCallback(async () => {
    try {
      const res = await fetch('/api/appointments');
      if (!res.ok) throw new Error('Failed to fetch appointments');
      const data = await res.json();
      setAppointments(data);
    } catch (err) {
      console.error('Error fetching appointments:', err);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // Check if a given doctor/date/time combination is already taken
  const checkConflict = useCallback(
    (doctorId: string, date: string, time: string): boolean => {
      return appointments.some(
        (appt) =>
          appt.doctorId === doctorId &&
          appt.appointmentDate === date &&
          appt.appointmentTime === time &&
          appt.status !== 'cancelled'
      );
    },
    [appointments]
  );

  // Save a draft to localStorage
  const saveDraft = useCallback((formData: Record<string, string>) => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
    } catch {
      // silently fail if localStorage is unavailable
    }
  }, []);

  // Load a draft from localStorage
  const loadDraft = useCallback((): Record<string, string> | null => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  // Clear saved draft
  const clearDraft = useCallback(() => {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // silently fail
    }
  }, []);

  // Submit an appointment
  const submitAppointment = useCallback(
    async (formData: Omit<Appointment, 'id' | 'status'>): Promise<Appointment> => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/appointments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || 'Failed to book appointment');
        }

        setAppointments((prev) => [...prev, data]);
        clearDraft();
        return data as Appointment;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'An unexpected error occurred';
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [clearDraft]
  );

  return {
    appointments,
    isLoading,
    error,
    checkConflict,
    submitAppointment,
    saveDraft,
    loadDraft,
    clearDraft,
    refetch: fetchAppointments,
  };
}
