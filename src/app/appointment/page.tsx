'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { FaCheckCircle, FaExclamationTriangle, FaCalendarAlt, FaUser, FaEnvelope, FaPhone, FaUserMd, FaCommentAlt } from 'react-icons/fa';
import { doctorsData, servicesData } from '@/utils/mockData';
import { useAppointments } from '@/hooks/useAppointments';
import { Appointment } from '@/types';

// Clinic hours: 9 AM - 6 PM weekdays, 9 AM - 2 PM Saturday
const CLINIC_OPEN = 9;
const CLINIC_CLOSE_WEEKDAY = 18;
const CLINIC_CLOSE_SATURDAY = 14;

const appointmentSchema = z.object({
  patientName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\+?[\d\s\-().]{7,20}$/, 'Please enter a valid phone number'),
  doctorId: z.string().min(1, 'Please select a doctor'),
  treatment: z.string().min(1, 'Please select a treatment type'),
  appointmentDate: z.string().min(1, 'Please select an appointment date').refine((val) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selected = new Date(val);
    return selected >= today;
  }, 'Appointment date cannot be in the past').refine((val) => {
    const selected = new Date(val);
    return selected.getDay() !== 0; // 0 = Sunday
  }, 'We are closed on Sundays. Please choose another day.'),
  appointmentTime: z.string().min(1, 'Please select an appointment time'),
  notes: z.string().optional(),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

export default function AppointmentPage() {
  const [successData, setSuccessData] = useState<Appointment | null>(null);
  const [conflictError, setConflictError] = useState<string | null>(null);
  const { isLoading, submitAppointment, checkConflict, saveDraft, loadDraft } = useAppointments();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const watchedDate = watch('appointmentDate');

  // Load saved draft on mount
  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      Object.entries(draft).forEach(([key, val]) => {
        setValue(key as keyof AppointmentFormData, val);
      });
    }
  }, [loadDraft, setValue]);

  // Auto-save draft on form changes
  const watchAll = watch();
  useEffect(() => {
    const timeout = setTimeout(() => {
      const hasData = Object.values(watchAll).some((v) => v && String(v).length > 0);
      if (hasData) {
        const draft: Record<string, string> = {};
        Object.entries(watchAll).forEach(([k, v]) => { if (v) draft[k] = String(v); });
        saveDraft(draft);
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [watchAll, saveDraft]);

  // Generate time slots based on selected date
  const getTimeSlots = () => {
    if (!watchedDate) return [];
    const dayOfWeek = new Date(watchedDate).getDay();
    const closeHour = dayOfWeek === 6 ? CLINIC_CLOSE_SATURDAY : CLINIC_CLOSE_WEEKDAY;
    const slots: string[] = [];
    for (let h = CLINIC_OPEN; h < closeHour; h++) {
      slots.push(`${String(h).padStart(2, '0')}:00`);
      if (h < closeHour - 1) slots.push(`${String(h).padStart(2, '0')}:30`);
    }
    return slots;
  };

  const onSubmit = async (data: AppointmentFormData) => {
    setConflictError(null);

    // Client-side conflict check
    if (checkConflict(data.doctorId, data.appointmentDate, data.appointmentTime)) {
      setConflictError('This doctor is already booked at the selected date and time. Please choose a different slot.');
      return;
    }

    try {
      const result = await submitAppointment({
        patientName: data.patientName,
        email: data.email,
        phone: data.phone,
        doctorId: data.doctorId,
        treatment: data.treatment,
        appointmentDate: data.appointmentDate,
        appointmentTime: data.appointmentTime,
        notes: data.notes || '',
      });
      setSuccessData(result);
      reset();
    } catch (err: unknown) {
      if (err instanceof Error && err.message.includes('Conflict')) {
        setConflictError(err.message);
      }
    }
  };

  // Success screen
  if (successData) {
    const doctor = doctorsData.find((d) => d.id === successData.doctorId);
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '520px', width: '100%', background: 'var(--background)', borderRadius: 'var(--border-radius-lg)', padding: '3rem', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)', textAlign: 'center' }}>
          <FaCheckCircle style={{ fontSize: '4rem', color: 'var(--accent)', marginBottom: '1.5rem' }} />
          <h1 style={{ fontSize: '1.75rem', color: 'var(--secondary)', fontWeight: 800 }}>Appointment Confirmed!</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Your appointment has been successfully booked. Please check your email for the confirmation details.
          </p>

          <div style={{ background: 'var(--background-alt)', borderRadius: 'var(--border-radius)', padding: '1.5rem', marginTop: '2rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Booking ID</span>
              <strong style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{successData.id}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Patient</span>
              <strong>{successData.patientName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Doctor</span>
              <strong>{doctor?.name ?? successData.doctorId}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Date</span>
              <strong>{new Date(successData.appointmentDate + 'T00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Time</span>
              <strong>{successData.appointmentTime}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setSuccessData(null)}
              style={{ flex: 1, background: 'var(--primary)', color: 'white', padding: '0.85rem', borderRadius: 'var(--border-radius-sm)', fontWeight: 600, border: 'none', cursor: 'pointer' }}
            >
              Book Another
            </button>
            <Link href="/" style={{ flex: 1, background: 'var(--background-alt)', color: 'var(--secondary)', padding: '0.85rem', borderRadius: 'var(--border-radius-sm)', fontWeight: 600, border: '1px solid var(--border)', textAlign: 'center' }}>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const inputStyle = {
    width: '100%',
    padding: '0.875rem 1rem 0.875rem 2.75rem',
    fontFamily: 'inherit',
    fontSize: '1rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--border-radius-sm)',
    background: 'var(--background)',
    color: 'var(--foreground)',
    outline: 'none',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: 'var(--secondary)',
    marginBottom: '0.5rem',
  };

  const fieldWrapStyle: React.CSSProperties = {
    position: 'relative' as const,
  };

  const iconStyle: React.CSSProperties = {
    position: 'absolute',
    left: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--primary)',
    fontSize: '0.9rem',
    pointerEvents: 'none',
  };

  const errorStyle = { color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.35rem' };

  const timeSlots = getTimeSlots();

  return (
    <>
      {/* Page Header */}
      <section
        style={{ background: 'linear-gradient(to right, #0F4C81, #1E88E5)', padding: '4rem 0', textAlign: 'center' }}
        aria-label="Appointment Page Header"
      >
        <div className="container">
          <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 800 }}>Book an Appointment</h1>
          <p style={{ color: '#E2E8F0', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Secure your slot with a SmileCare specialist in minutes
          </p>
        </div>
      </section>

      <section className="section-padding" aria-label="Appointment Booking Form">
        <div className="container" style={{ maxWidth: '850px', margin: '0 auto' }}>

          {/* Conflict Error Banner */}
          {conflictError && (
            <div role="alert" style={{ background: 'var(--danger-light)', border: '1px solid var(--danger)', borderRadius: 'var(--border-radius-sm)', padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--danger)' }}>
              <FaExclamationTriangle style={{ flexShrink: 0, marginTop: '0.2rem' }} />
              <div>
                <strong>Time Slot Unavailable</strong>
                <p style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>{conflictError}</p>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-label="Appointment Booking Form"
            style={{
              background: 'var(--background)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--border-radius-lg)',
              padding: '2.5rem',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.75rem',
            }}
          >
            {/* Two column grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {/* Full Name */}
              <div>
                <label htmlFor="patientName" style={labelStyle}>Full Name *</label>
                <div style={fieldWrapStyle}>
                  <FaUser style={iconStyle} aria-hidden="true" />
                  <input id="patientName" type="text" style={inputStyle} placeholder="e.g. John Doe" aria-required="true" aria-invalid={!!errors.patientName} aria-describedby={errors.patientName ? 'err-name' : undefined} {...register('patientName')} />
                </div>
                {errors.patientName && <p id="err-name" role="alert" style={errorStyle}>{errors.patientName.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" style={labelStyle}>Email Address *</label>
                <div style={fieldWrapStyle}>
                  <FaEnvelope style={iconStyle} aria-hidden="true" />
                  <input id="email" type="email" style={inputStyle} placeholder="you@email.com" aria-required="true" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} {...register('email')} />
                </div>
                {errors.email && <p id="err-email" role="alert" style={errorStyle}>{errors.email.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" style={labelStyle}>Phone Number *</label>
                <div style={fieldWrapStyle}>
                  <FaPhone style={iconStyle} aria-hidden="true" />
                  <input id="phone" type="tel" style={inputStyle} placeholder="+91 44 2345 6789" aria-required="true" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined} {...register('phone')} />
                </div>
                {errors.phone && <p id="err-phone" role="alert" style={errorStyle}>{errors.phone.message}</p>}
              </div>

              {/* Preferred Doctor */}
              <div>
                <label htmlFor="doctorId" style={labelStyle}>Preferred Doctor *</label>
                <div style={fieldWrapStyle}>
                  <FaUserMd style={iconStyle} aria-hidden="true" />
                  <select id="doctorId" style={{ ...inputStyle, appearance: 'none' }} aria-required="true" aria-invalid={!!errors.doctorId} aria-describedby={errors.doctorId ? 'err-doctor' : undefined} {...register('doctorId')}>
                    <option value="">Select a doctor...</option>
                    {doctorsData.map((doc) => (
                      <option key={doc.id} value={doc.id}>{doc.name} — {doc.specialty}</option>
                    ))}
                  </select>
                </div>
                {errors.doctorId && <p id="err-doctor" role="alert" style={errorStyle}>{errors.doctorId.message}</p>}
              </div>

              {/* Treatment Type */}
              <div>
                <label htmlFor="treatment" style={labelStyle}>Treatment Type *</label>
                <div style={fieldWrapStyle}>
                  <FaCalendarAlt style={iconStyle} aria-hidden="true" />
                  <select id="treatment" style={{ ...inputStyle, appearance: 'none' }} aria-required="true" aria-invalid={!!errors.treatment} aria-describedby={errors.treatment ? 'err-treatment' : undefined} {...register('treatment')}>
                    <option value="">Select treatment...</option>
                    {servicesData.map((svc) => (
                      <option key={svc.id} value={svc.id}>{svc.name}</option>
                    ))}
                  </select>
                </div>
                {errors.treatment && <p id="err-treatment" role="alert" style={errorStyle}>{errors.treatment.message}</p>}
              </div>

              {/* Date */}
              <div>
                <label htmlFor="appointmentDate" style={labelStyle}>Appointment Date *</label>
                <div style={fieldWrapStyle}>
                  <FaCalendarAlt style={iconStyle} aria-hidden="true" />
                  <input
                    id="appointmentDate"
                    type="date"
                    style={inputStyle}
                    min={new Date().toISOString().split('T')[0]}
                    aria-required="true"
                    aria-invalid={!!errors.appointmentDate}
                    aria-describedby={errors.appointmentDate ? 'err-date' : undefined}
                    {...register('appointmentDate')}
                  />
                </div>
                {errors.appointmentDate && <p id="err-date" role="alert" style={errorStyle}>{errors.appointmentDate.message}</p>}
              </div>

              {/* Time */}
              <div>
                <label htmlFor="appointmentTime" style={labelStyle}>Appointment Time *</label>
                <div style={fieldWrapStyle}>
                  <FaCalendarAlt style={iconStyle} aria-hidden="true" />
                  <select id="appointmentTime" style={{ ...inputStyle, appearance: 'none' }} aria-required="true" aria-invalid={!!errors.appointmentTime} aria-describedby={errors.appointmentTime ? 'err-time' : undefined} disabled={!watchedDate} {...register('appointmentTime')}>
                    <option value="">{watchedDate ? 'Select time...' : 'Select a date first'}</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
                {errors.appointmentTime && <p id="err-time" role="alert" style={errorStyle}>{errors.appointmentTime.message}</p>}
              </div>
            </div>

            {/* Message/Notes */}
            <div>
              <label htmlFor="notes" style={labelStyle}>Additional Notes (Optional)</label>
              <div style={fieldWrapStyle}>
                <FaCommentAlt style={{ ...iconStyle, top: '1.25rem', transform: 'none' }} aria-hidden="true" />
                <textarea
                  id="notes"
                  rows={4}
                  style={{ ...inputStyle, paddingTop: '1rem', paddingBottom: '1rem', resize: 'vertical' as const }}
                  placeholder="Any allergies, current medications, or special requests..."
                  aria-describedby="notes-hint"
                  {...register('notes')}
                />
              </div>
              <p id="notes-hint" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                This is optional. Include any relevant dental history or concerns.
              </p>
            </div>

            {/* Hours Notice */}
            <div style={{ background: 'var(--primary-light)', border: '1px solid rgba(30,136,229,0.2)', borderRadius: 'var(--border-radius-sm)', padding: '1rem 1.25rem', fontSize: '0.875rem', color: 'var(--secondary)' }}>
              <strong>Clinic Hours:</strong> Monday–Friday 9:00 AM–6:00 PM &nbsp;|&nbsp; Saturday 9:00 AM–2:00 PM &nbsp;|&nbsp; Sunday Closed
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting || isLoading}
              style={{
                background: isSubmitting || isLoading ? '#93C5FD' : 'var(--primary)',
                color: 'white',
                padding: '1.1rem',
                borderRadius: 'var(--border-radius-sm)',
                fontWeight: 700,
                fontSize: '1.05rem',
                border: 'none',
                cursor: isSubmitting || isLoading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                transition: 'background 0.2s ease',
              }}
              aria-busy={isSubmitting || isLoading}
            >
              {isSubmitting || isLoading ? (
                <>
                  <span style={{ width: '20px', height: '20px', border: '3px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} aria-hidden="true" />
                  Confirming your appointment...
                </>
              ) : (
                <>
                  <FaCalendarAlt aria-hidden="true" /> Confirm Appointment
                </>
              )}
            </button>
          </form>

          {/* Clinic info sidebar */}
          <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '📞', title: 'Phone', detail: '+91 44 2345 6789', hint: 'Call us Mon–Sat 9 AM to 5 PM' },
              { icon: '📍', title: 'Address', detail: '42 Anna Salai, T. Nagar, Chennai, Tamil Nadu 600017', hint: 'Free parking available' },
              { icon: '⏰', title: 'Emergency', detail: '24/7 Emergency Line', hint: 'Same-day emergency slots available' },
            ].map(({ icon, title, detail, hint }) => (
              <div key={title} style={{ background: 'var(--background-alt)', borderRadius: 'var(--border-radius)', padding: '1.5rem', border: '1px solid var(--border)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.5rem' }}>{icon}</span>
                <div>
                  <h3 style={{ fontSize: '1rem', color: 'var(--secondary)', fontWeight: 700 }}>{title}</h3>
                  <p style={{ color: 'var(--foreground)', fontSize: '0.9rem', marginTop: '0.2rem' }}>{detail}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.15rem' }}>{hint}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input:focus, select:focus, textarea:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 3px var(--primary-light) !important;
        }
      `}</style>
    </>
  );
}
