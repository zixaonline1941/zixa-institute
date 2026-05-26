import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { absoluteUrl, images } from "@/lib/site";

export const metadata: Metadata = {
    title: "Terms & Conditions | ZIXA Accounting Institute",
    description:
        "Read the Terms & Conditions for ZIXA Accounting Institute, including course admissions, fees, conduct, and legal disclaimers for our coaching institute in Chomu Jaipur.",
    alternates: {
        canonical: absoluteUrl("/terms-and-conditions"),
    },
};

export default function TermsAndConditionsPage() {
    return (
        <>
            <PageHero
                eyebrow="Legal Terms for Coaching & Training"
                title="Terms & Conditions"
                description="These terms govern your use of ZIXA Accounting Institute website, courses, services, and communications. Please read carefully before enrolling."
                imageSrc={images.classroom}
                breadcrumbs={[{ label: "Terms & Conditions" }]}
            />

            <section className="section-padding bg-surface text-slate-900">
                <div className="section-shell max-w-4xl space-y-10">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">1. Introduction</h2>
                        <p>
                            ZIXA Accounting Institute is an ISO 9001:2015 Certified & Udyam Registered coaching institute located in Chomu Jaipur. These Terms & Conditions apply to all users of our website, course registration, training services, and related communications.
                        </p>
                        <p>
                            By using our website or enrolling in any course or service, you agree to follow these terms. If you do not agree, please do not use our site or register for our courses.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">2. Course Registration and Admission</h2>
                        <p>
                            Admission to our courses is subject to availability, eligibility criteria, and successful completion of the registration process. ZIXA Accounting Institute reserves the right to accept or reject any registration without assigning a reason.
                        </p>
                        <p>
                            You must provide accurate contact information, educational background, and any required documentation during registration. Misrepresentation of information may result in cancellation of enrollment.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">3. Fee Payment and Refunds</h2>
                        <p>
                            Course fees must be paid according to the published syllabus and fee schedule. Fees are non-refundable once the course has started unless otherwise stated in a separate written agreement.
                        </p>
                        <p>
                            In case of course cancellation by ZIXA Accounting Institute, a refund or course credit may be issued as per our internal refund policy. Any fee refund is subject to administrative verification.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">4. Attendance and Conduct</h2>
                        <p>
                            Students are expected to attend classes, participate actively, and follow the institute's code of conduct. Disruptive behavior, cheating, or failure to comply with class rules may result in suspension or dismissal.
                        </p>
                        <p>
                            ZIXA Accounting Institute maintains a respectful learning environment. Any misuse of institute resources, unauthorized recordings, or inappropriate communication is not permitted.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">5. Intellectual Property</h2>
                        <p>
                            All course materials, presentations, videos, study guides, and training content provided by ZIXA Accounting Institute are the institute’s intellectual property.
                        </p>
                        <p>
                            You may use these materials for personal learning only. Reproduction, distribution, or commercial use without written permission is prohibited.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">6. Limitation of Liability</h2>
                        <p>
                            ZIXA Accounting Institute provides training based on best practices and industry standards. We do not guarantee specific job placement, business results, or legal compliance outcomes.
                        </p>
                        <p>
                            To the fullest extent permitted by law, the institute is not liable for any indirect, incidental, or consequential damages arising from the use of our services or website.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">7. Changes to Terms</h2>
                        <p>
                            ZIXA Accounting Institute may modify these Terms & Conditions from time to time. Updated terms will be posted on this page, and your continued use of our website or services indicates acceptance of the revised terms.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">8. Governing Law</h2>
                        <p>
                            These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Jaipur, Rajasthan.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">9. Contact Information</h2>
                        <p>
                            For questions about these Terms & Conditions, please contact us at zixainstitute@gmail.com or call +91 12345 67890.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
