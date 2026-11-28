import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {type FormEvent, useEffect, useState} from 'react';
import {buildWhatsAppUrl, CLINIC_CONFIG} from '../config/clinicConfig';
import {CLINIC_SERVICES} from '../data/servicesData';

interface AppointmentFormProps {
  preselectedService?: string;
}

interface FormState {
  patientName: string;
  phoneNumber: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: string;
  message: string;
}

interface FormErrors {
  patientName?: string;
  phoneNumber?: string;
  preferredDate?: string;
  preferredTime?: string;
  consultationType?: string;
}

const TIME_SLOTS = [
  'Morning (10:00 AM – 1:00 PM) · Subject to confirmation',
  'Afternoon (1:00 PM – 4:00 PM) · Subject to confirmation',
  'Evening (5:00 PM – 8:00 PM) · Subject to confirmation',
  'Flexible / Call to Confirm Slot',
];

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentForm({preselectedService}: AppointmentFormProps) {
  const consultationOptions = [
    ...CLINIC_SERVICES.map((s) => s.title),
    'General Men’s Health Inquiry',
  ];

  const [formData, setFormData] = useState<FormState>({
    patientName: '',
    phoneNumber: '',
    preferredDate: '',
    preferredTime: TIME_SLOTS[0],
    consultationType: preselectedService || consultationOptions[0],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        consultationType: preselectedService,
      }));
    }
  }, [preselectedService]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = data.patientName.trim();
    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.patientName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = data.phoneNumber.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phoneNumber =
        'Please enter a valid 10-digit phone number (with or without country code).';
    }

    const today = getTodayIsoDate();
    if (!data.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred consultation date.';
    } else if (data.preferredDate < today) {
      nextErrors.preferredDate = 'Please select today or an upcoming date.';
    }

    if (!data.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time window.';
    }

    if (!data.consultationType) {
      nextErrors.consultationType = 'Please choose a consultation type.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedRecord({...formData});
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    const updated = {...formData, [field]: value};
    setFormData(updated);
    if (submitAttempted) {
      setErrors(validate(updated));
    }
  };

  const buildAppointmentWhatsAppUrl = (record: FormState): string => {
    const lines = [
      'Hello Dr. Kumar Clinic, I would like to request a confidential appointment:',
      `• Patient Name: ${record.patientName.trim()}`,
      `• Phone: ${record.phoneNumber.trim()}`,
      `• Preferred Date: ${record.preferredDate}`,
      `• Preferred Time: ${record.preferredTime}`,
      `• Consultation Type: ${record.consultationType}`,
    ];
    if (record.message.trim()) {
      lines.push(`• Note: ${record.message.trim()}`);
    }
    lines.push('Please confirm my consultation slot.');
    return buildWhatsAppUrl(lines.join('\n'));
  };

  if (submittedRecord) {
    const whatsappHref = buildAppointmentWhatsAppUrl(submittedRecord);

    return (
      <div
        className="rounded-2xl border border-[#cce4e4] bg-white p-6 sm:p-8 shadow-sm"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#eff8f8] text-[#0d7377] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#0d7377]">
              Request Ready · Pending Clinic Confirmation
            </p>
            <h3 className="font-display text-2xl font-bold text-[#0b2545] mt-1">
              Continue via WhatsApp to Send Your Request
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Your appointment request details are ready. Please note that your slot is{' '}
              <span className="font-semibold text-[#0b2545]">
                not confirmed until the clinic confirms availability
              </span>{' '}
              with you via WhatsApp or phone call.
            </p>
          </div>
        </div>

        {/* Summary Card */}
        <dl className="mt-6 rounded-xl bg-[#f4f8fc] border border-[#dce6f0] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-slate-500">Patient Name</dt>
            <dd className="font-semibold text-[#0b2545] mt-0.5">
              {submittedRecord.patientName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Phone Number</dt>
            <dd className="font-semibold text-[#0b2545] mt-0.5 tabular-nums">
              {submittedRecord.phoneNumber}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Preferred Date</dt>
            <dd className="font-semibold text-[#0b2545] mt-0.5 tabular-nums">
              {submittedRecord.preferredDate}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Preferred Time</dt>
            <dd className="font-semibold text-[#0b2545] mt-0.5">
              {submittedRecord.preferredTime}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-slate-500">Consultation Type</dt>
            <dd className="font-semibold text-[#0b2545] mt-0.5">
              {submittedRecord.consultationType}
            </dd>
          </div>
          {submittedRecord.message.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-slate-500">Additional Note</dt>
              <dd className="text-slate-700 mt-0.5">{submittedRecord.message}</dd>
            </div>
          )}
        </dl>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0d7377] text-white text-sm font-semibold hover:bg-[#0a5c5f] transition-colors duration-150 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Request on WhatsApp ({CLINIC_CONFIG.whatsapp.display})</span>
          </a>

          <a
            href={CLINIC_CONFIG.phones[0].href}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#f4f8fc] border border-[#dce6f0] text-[#0b2545] text-sm font-semibold hover:bg-[#e7f0f8] transition-colors duration-150 whitespace-nowrap"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call Clinic</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmittedRecord(null);
              setSubmitAttempted(false);
            }}
            className="sm:ml-auto text-sm font-medium text-slate-600 hover:text-[#0b2545] underline underline-offset-4 py-2 px-2 cursor-pointer"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  const hasValidationErrors = Object.keys(errors).length > 0;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-display text-xl font-bold text-[#0b2545]">
            Request a Confidential Appointment
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Submit your preferred schedule below and continue via WhatsApp to confirm with the clinic.
          </p>
        </div>
        <Lock className="w-5 h-5 text-[#0d7377] shrink-0 mt-1" aria-hidden="true" />
      </div>

      {hasValidationErrors && submitAttempted && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>Please review the highlighted fields below before submitting.</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Patient Name */}
        <div>
          <label
            htmlFor="patientName"
            className="block text-sm font-medium text-[#0b2545] mb-1.5"
          >
            Patient Name <span className="text-red-600">*</span>
          </label>
          <input
            id="patientName"
            name="patientName"
            type="text"
            autoComplete="name"
            required
            value={formData.patientName}
            onChange={(e) => handleFieldChange('patientName', e.target.value)}
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={errors.patientName ? 'patientName-error' : undefined}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0b2545] placeholder:text-slate-400 bg-white transition-colors duration-150 ${
              errors.patientName
                ? 'border-red-500 focus:outline-red-600'
                : 'border-slate-300 focus:border-[#0d7377]'
            }`}
          />
          {errors.patientName && (
            <p
              id="patientName-error"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.patientName}</span>
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phoneNumber"
            className="block text-sm font-medium text-[#0b2545] mb-1.5"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            required
            value={formData.phoneNumber}
            onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
            placeholder="e.g., +91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0b2545] placeholder:text-slate-400 bg-white tabular-nums transition-colors duration-150 ${
              errors.phoneNumber
                ? 'border-red-500 focus:outline-red-600'
                : 'border-slate-300 focus:border-[#0d7377]'
            }`}
          />
          {errors.phoneNumber && (
            <p
              id="phoneNumber-error"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phoneNumber}</span>
            </p>
          )}
        </div>

        {/* Preferred Date */}
        <div>
          <label
            htmlFor="preferredDate"
            className="block text-sm font-medium text-[#0b2545] mb-1.5"
          >
            Preferred Consultation Date <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              min={getTodayIsoDate()}
              required
              value={formData.preferredDate}
              onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0b2545] bg-white tabular-nums transition-colors duration-150 ${
                errors.preferredDate
                  ? 'border-red-500 focus:outline-red-600'
                  : 'border-slate-300 focus:border-[#0d7377]'
              }`}
            />
          </div>
          {errors.preferredDate && (
            <p
              id="preferredDate-error"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredDate}</span>
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label
            htmlFor="preferredTime"
            className="block text-sm font-medium text-[#0b2545] mb-1.5"
          >
            Preferred Time <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <select
              id="preferredTime"
              name="preferredTime"
              required
              value={formData.preferredTime}
              onChange={(e) => handleFieldChange('preferredTime', e.target.value)}
              aria-invalid={Boolean(errors.preferredTime)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2545] bg-white focus:border-[#0d7377]"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Consultation Type */}
      <div>
        <label
          htmlFor="consultationType"
          className="block text-sm font-medium text-[#0b2545] mb-1.5"
        >
          Consultation Type <span className="text-red-600">*</span>
        </label>
        <select
          id="consultationType"
          name="consultationType"
          required
          value={formData.consultationType}
          onChange={(e) => handleFieldChange('consultationType', e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2545] bg-white focus:border-[#0d7377]"
        >
          {consultationOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Optional Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-[#0b2545] mb-1.5"
        >
          Optional Message <span className="text-xs font-normal text-slate-500">(Optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={formData.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          placeholder="Briefly share any preference or questions you would like the clinic to know..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b2545] placeholder:text-slate-400 bg-white focus:border-[#0d7377]"
        />
      </div>

      {/* Privacy & Confirmation Notice */}
      <div className="rounded-xl bg-[#f4f8fc] border border-[#dce6f0] px-4 py-3 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
        <Clock className="w-4 h-4 text-[#0d7377] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Submitting this form prepares your appointment request for WhatsApp confirmation. Appointments are confirmed only after clinic verification of slot availability.
        </p>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0d7377] text-white text-sm font-semibold hover:bg-[#0a5c5f] transition-colors duration-150 cursor-pointer"
      >
        <Calendar className="w-4 h-4" aria-hidden="true" />
        <span>Prepare Appointment Request</span>
      </button>
    </form>
  );
}
