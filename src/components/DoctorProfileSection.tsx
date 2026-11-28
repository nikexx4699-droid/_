import {Award, CheckCircle2, FileBadge, GraduationCap, UserRound} from 'lucide-react';
import {CLINIC_CONFIG} from '../config/clinicConfig';
import type {AppRoute, NavigateOptions} from '../types/navigation';

interface DoctorProfileSectionProps {
  compact?: boolean;
  onNavigate?: (route: AppRoute, options?: NavigateOptions) => void;
}

export function DoctorProfileSection({
  compact = false,
  onNavigate,
}: DoctorProfileSectionProps) {
  const {doctor} = CLINIC_CONFIG;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
      {/* Doctor Photograph Placeholder Column */}
      <div className="lg:col-span-5 flex flex-col">
        <div className="flex-1 min-h-[340px] lg:min-h-[420px] rounded-2xl border border-[#dce6f0] bg-gradient-to-b from-[#f4f8fc] to-[#e7f0f8] p-8 flex flex-col items-center justify-between text-center">
          <div className="w-full flex items-center justify-between text-xs text-slate-500">
            <span>Lead Physician</span>
            <span className="tabular-nums">MPMC Reg. {doctor.registrationNumber}</span>
          </div>

          <div className="my-6 flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-white border border-[#dce6f0] flex items-center justify-center shadow-sm mb-5">
              <UserRound
                className="w-16 h-16 text-[#0b2545]/75 stroke-[1.5]"
                aria-hidden="true"
              />
            </div>
            <p className="font-display text-lg font-semibold text-[#0b2545]">
              {doctor.name}
            </p>
            <p className="text-sm text-[#0d7377] font-medium mt-0.5">
              {doctor.qualification}
            </p>
          </div>

          <div className="w-full pt-4 border-t border-[#d3e0ee]">
            <p className="text-xs text-slate-500 leading-relaxed">
              Doctor Photograph Placeholder — To be updated with verified clinic portrait.
            </p>
          </div>
        </div>
      </div>

      {/* Doctor Details & Introduction Column */}
      <div className="lg:col-span-7 flex flex-col justify-center">
        <p className="text-sm font-medium text-[#0d7377] mb-2">
          About the Doctor
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b2545] tracking-tight">
          {doctor.name}
        </h2>
        <p className="mt-2 text-base font-medium text-slate-600">
          {doctor.qualification} · Medical Registration No.{' '}
          <span className="tabular-nums text-[#0b2545] font-semibold">
            {doctor.registrationNumber}
          </span>{' '}
          ({doctor.registrationCouncil})
        </p>

        <p className="mt-6 text-base text-slate-600 leading-relaxed max-w-2xl">
          {doctor.introduction}
        </p>

        {/* Key Verified Credentials Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#eff8f8] text-[#0d7377] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Educational Qualification</p>
              <p className="text-sm font-semibold text-[#0b2545] mt-0.5">
                {doctor.qualification}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-lg bg-[#eff8f8] text-[#0d7377] flex items-center justify-center shrink-0">
              <FileBadge className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Medical Registration</p>
              <p className="text-sm font-semibold text-[#0b2545] mt-0.5 tabular-nums">
                No. {doctor.registrationNumber} ({doctor.registrationCouncil})
              </p>
            </div>
          </div>
        </div>

        {/* Consultation Approach */}
        {!compact && (
          <div className="mt-8 pt-7 border-t border-slate-200">
            <h3 className="font-display text-base font-semibold text-[#0b2545] mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#0d7377]" aria-hidden="true" />
              <span>Clinical Consultation Principles</span>
            </h3>
            <ul className="space-y-3">
              {doctor.approachPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0d7377] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        {onNavigate && (
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/book-appointment')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0d7377] rounded-lg hover:bg-[#0a5c5f] transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              Book Consultation
            </button>
            {compact && (
              <button
                type="button"
                onClick={() => onNavigate('/about-doctor')}
                className="px-5 py-2.5 text-sm font-semibold text-[#0b2545] bg-[#f4f8fc] border border-[#dce6f0] rounded-lg hover:bg-[#e7f0f8] transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Full Doctor Profile
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
