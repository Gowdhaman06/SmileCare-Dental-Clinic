import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Appointment } from '@/types';

const appointmentsFilePath = path.join(process.cwd(), 'src', 'utils', 'appointments.json');

// Helper to read appointments from file
function readAppointments(): Appointment[] {
  try {
    if (!fs.existsSync(appointmentsFilePath)) {
      return [];
    }
    const fileData = fs.readFileSync(appointmentsFilePath, 'utf8');
    return JSON.parse(fileData) as Appointment[];
  } catch (error) {
    console.error('Error reading appointments file:', error);
    return [];
  }
}

// Helper to write appointments to file
function writeAppointments(appointments: Appointment[]): boolean {
  try {
    // Ensure parent directory exists
    const dir = path.dirname(appointmentsFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(appointmentsFilePath, JSON.stringify(appointments, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing appointments file:', error);
    return false;
  }
}

export async function GET() {
  const appointments = readAppointments();
  return NextResponse.json(appointments);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { patientName, email, phone, doctorId, treatment, appointmentDate, appointmentTime, notes } = body;

    // Validate request inputs
    if (!patientName || !email || !phone || !doctorId || !treatment || !appointmentDate || !appointmentTime) {
      return NextResponse.json({ error: 'Missing required appointment fields.' }, { status: 400 });
    }

    const currentAppointments = readAppointments();

    // Check for double booking clash (same doctor, same date, same time)
    const hasConflict = currentAppointments.some(
      (appt) =>
        appt.doctorId === doctorId &&
        appt.appointmentDate === appointmentDate &&
        appt.appointmentTime === appointmentTime &&
        appt.status !== 'cancelled'
    );

    if (hasConflict) {
      return NextResponse.json(
        { error: 'Conflict: This doctor is already booked for the selected date and time.' },
        { status: 409 }
      );
    }

    // Create new appointment
    const newAppointment: Appointment = {
      id: `appt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      patientName,
      email,
      phone,
      doctorId,
      treatment,
      appointmentDate,
      appointmentTime,
      notes: notes || '',
      status: 'confirmed'
    };

    currentAppointments.push(newAppointment);
    const success = writeAppointments(currentAppointments);

    if (!success) {
      return NextResponse.json({ error: 'Internal server error saving appointment.' }, { status: 500 });
    }

    return NextResponse.json(newAppointment, { status: 201 });
  } catch (error) {
    console.error('Error creating appointment:', error);
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
