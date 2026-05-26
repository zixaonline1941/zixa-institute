"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import AdmissionForm from "@/components/AdmissionForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";


export default function EnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosedByUser, setIsClosedByUser] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsClosedByUser(false);
    };
    window.addEventListener("openEnquiryModal", handleOpen);
    return () => window.removeEventListener("openEnquiryModal", handleOpen);
  }, []);

  // Auto-open after 30 seconds on page load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isClosedByUser) {
        setIsOpen(true);
      }
    }, 30000); // 30 seconds

    return () => clearTimeout(timer);
  }, [isClosedByUser]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen || isClosedByUser) return null;

  const closeModal = () => {
    setIsClosedByUser(true);
    setIsOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-90 flex items-start justify-center overflow-y-auto bg-primary/78 px-3 py-3 backdrop-blur-sm sm:items-center sm:px-4 sm:py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-enquiry-title"
    >
      <div className="relative max-h-[calc(100dvh-24px)] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-4 shadow-2xl sm:max-h-[calc(100dvh-48px)] sm:max-w-xl sm:p-5 md:p-7">
        <button
          type="button"
          onClick={closeModal}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-primary transition-colors hover:bg-outline-variant"
          aria-label="Close enquiry form"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="pr-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#eafff1] px-3 py-2 text-xs font-black uppercase text-[#075E54]">
            <WhatsAppIcon size={18} />
            Free Counseling
          </div>
          <h2
            id="course-enquiry-title"
            className="text-2xl font-black leading-tight text-primary md:text-3xl"
          >
            Fill your course details
          </h2>
          <p className="mt-3 text-sm font-semibold leading-6 text-on-surface-variant">
            Apni details fill karein. ZIXA team aapko Tally, GST,
            Accounting, Excel, Payroll ya Digital Marketing course ke liye
            counseling de degi.
          </p>
        </div>

        <div className="mt-6">
          <AdmissionForm />
        </div>
      </div>
    </div>
  );
}
