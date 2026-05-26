"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { courses } from "@/lib/site";
import {
  submitEnquiryToGoogleSheet,
  warmGoogleScriptEndpoint,
  type EnquiryPayload,
} from "@/lib/google-sheet";

type AdmissionFormValues = {
  fullName: string;
  phoneNumber: string;
  courseInterested: string;
  location: string;
  message: string;
};

type ToastState = {
  message: string;
  type: "success" | "error";
};

const inputClass =
  "focus-ring w-full rounded-lg border border-outline bg-white/85 px-4 py-3 text-on-surface shadow-sm placeholder:text-on-surface-variant";

export default function AdmissionForm() {
  const [toast, setToast] = useState<ToastState | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionFormValues>({
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      courseInterested: courses[0].title,
      location: "",
      message: "",
    },
  });

  useEffect(() => {
    warmGoogleScriptEndpoint();
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const onSubmit = async (values: AdmissionFormValues) => {
    const payload: EnquiryPayload = {
      leadType: "academic",
      phoneNumber: values.phoneNumber.trim(),
      fullName: values.fullName.trim(),
      courseInterested: values.courseInterested,
      message: values.message.trim(),
      city: values.location.trim() || "Chomu",
      source: "Academic Enquiry Form",
    };

    try {
      await submitEnquiryToGoogleSheet(payload);
      setToast({
        type: "success",
        message: "Enquiry saved successfully. Our counselor will contact you.",
      });
      reset();
    } catch (error) {
      setToast({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Submission failed. Please try again.",
      });
    }
  };

  return (
    <form className="relative space-y-5" onSubmit={handleSubmit(onSubmit)}>
      {toast ? (
        <div
          className={`flex items-start gap-3 rounded-lg border p-4 text-sm font-bold ${toast.type === "success"
            ? "border-[#25D366]/30 bg-[#eafff1] text-[#075E54]"
            : "border-red-200 bg-red-50 text-red-700"
            }`}
          role="status"
          aria-live="polite"
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
          ) : (
            <TriangleAlert className="mt-0.5 shrink-0" size={18} />
          )}
          <span>{toast.message}</span>
        </div>
      ) : null}

      <div>
        <label
          htmlFor="full-name"
          className="mb-2 block text-sm font-extrabold text-primary"
        >
          Full Name
        </label>
        <input
          suppressHydrationWarning
          id="full-name"
          type="text"
          placeholder="Your name"
          className={inputClass}
          aria-invalid={Boolean(errors.fullName)}
          {...register("fullName", {
            required: "Full name is required.",
            minLength: {
              value: 2,
              message: "Please enter at least 2 characters.",
            },
          })}
        />
        {errors.fullName ? (
          <p className="mt-2 text-xs font-bold text-red-600">
            {errors.fullName.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="mobile"
          className="mb-2 block text-sm font-extrabold text-primary"
        >
          Phone Number
        </label>
        <input
          suppressHydrationWarning
          id="mobile"
          type="tel"
          inputMode="numeric"
          placeholder="10 digit mobile number"
          className={inputClass}
          aria-invalid={Boolean(errors.phoneNumber)}
          {...register("phoneNumber", {
            required: "Phone number is required.",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Phone number must be 10 digits.",
            },
          })}
        />
        {errors.phoneNumber ? (
          <p className="mt-2 text-xs font-bold text-red-600">
            {errors.phoneNumber.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="course"
          className="mb-2 block text-sm font-extrabold text-primary"
        >
          Course Interested
        </label>
        <select
          suppressHydrationWarning
          id="course"
          className={inputClass}
          aria-invalid={Boolean(errors.courseInterested)}
          {...register("courseInterested", {
            required: "Please select a course.",
          })}
        >
          {courses.map((course) => (
            <option key={course.slug}>{course.title}</option>
          ))}
        </select>
        {errors.courseInterested ? (
          <p className="mt-2 text-xs font-bold text-red-600">
            {errors.courseInterested.message}
          </p>
        ) : null}
      </div>

      {/* Interest checkboxes removed per request */}

      <div>
        <label
          htmlFor="location"
          className="mb-2 block text-sm font-extrabold text-primary"
        >
          City / Village / Landmark
        </label>
        <input
          suppressHydrationWarning
          id="location"
          type="text"
          placeholder="Enter your city, village, area or nearby landmark"
          className={inputClass}
          aria-invalid={Boolean(errors.location)}
          {...register("location", {
            required: "Location is required.",
          })}
        />
        {errors.location ? (
          <p className="mt-2 text-xs font-bold text-red-600">
            {errors.location.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-extrabold text-primary"
        >
          Message
        </label>
        <textarea
          suppressHydrationWarning
          id="message"
          rows={4}
          placeholder="Fill your course details..."
          className={`${inputClass} resize-none`}
          aria-invalid={Boolean(errors.message)}
          {...register("message", {
            required: "Message is required.",
            minLength: {
              value: 5,
              message: "Please enter at least 5 characters.",
            },
          })}
        />
        {errors.message ? (
          <p className="mt-2 text-xs font-bold text-red-600">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <button
        suppressHydrationWarning
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 font-black text-[#053b27] shadow-lg shadow-[#25D366]/20 transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {isSubmitting ? (
          <Loader2 className="animate-spin" size={19} aria-hidden="true" />
        ) : (
          <WhatsAppIcon size={19} />
        )}
        {isSubmitting ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
