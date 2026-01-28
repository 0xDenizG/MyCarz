import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
const ADMIN_EMAIL = 'Atiqss@gmail.com';
const ADMIN_EMAIL_2 = '0xdenizg@gmail.com';

export interface BookingData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceType: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  appointmentDate: string;
  appointmentTime: string;
}

export async function sendBookingConfirmation(booking: BookingData): Promise<{ success: boolean; error?: string }> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.error('EmailJS credentials not configured');
    return { success: false, error: 'Email service not configured' };
  }

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
      to_email: booking.customerEmail,
      to_name: booking.customerName,
      admin_email: ADMIN_EMAIL,
      admin_email_2: ADMIN_EMAIL_2,
      customer_name: booking.customerName,
      customer_email: booking.customerEmail,
      customer_phone: booking.customerPhone,
      service_type: formatServiceType(booking.serviceType),
      vehicle_make: capitalizeFirst(booking.vehicleMake),
      vehicle_model: booking.vehicleModel,
      vehicle_year: booking.vehicleYear,
      appointment_date: booking.appointmentDate,
      appointment_time: formatTimeSlot(booking.appointmentTime),
      booking_reference: generateBookingRef(),
    }, PUBLIC_KEY);

    return { success: true };
  } catch (error) {
    console.error('Failed to send email:', error);
    return { success: false, error: 'Failed to send confirmation email' };
  }
}

function formatServiceType(service: string): string {
  const serviceMap: Record<string, string> = {
    'oil-change': 'Oil Change',
    'brake-service': 'Brake Service',
    'engine-repair': 'Engine Repair',
    'ac-maintenance': 'AC Maintenance',
    'tire-service': 'Tire Service',
    'diagnostic': 'Diagnostic Scanning',
    'battery': 'Battery Service',
    'detailing': 'Detailing',
  };
  return serviceMap[service] || service;
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatTimeSlot(time: string): string {
  const timeMap: Record<string, string> = {
    '9am': '9:00 AM',
    '11am': '11:00 AM',
    '2pm': '2:00 PM',
    '4pm': '4:00 PM',
  };
  return timeMap[time] || time;
}

function generateBookingRef(): string {
  const date = new Date();
  const prefix = 'MC';
  const timestamp = date.getFullYear().toString().slice(-2) + 
    String(date.getMonth() + 1).padStart(2, '0') + 
    String(date.getDate()).padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}${timestamp}${random}`;
}
