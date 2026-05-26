import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { absoluteUrl, images } from "@/lib/site";

export const metadata: Metadata = {
    title: "Privacy Policy | ZIXA Accounting Institute",
    description:
        "Discover how ZIXA Accounting Institute collects, uses, and protects your personal information when you use our website or enroll in coaching courses.",
    alternates: {
        canonical: absoluteUrl("/privacy-policy"),
    },
};

export default function PrivacyPolicyPage() {
    return (
        <>
            <PageHero
                eyebrow="Privacy & Data Protection"
                title="Privacy Policy"
                description="ZIXA Accounting Institute respects your privacy. Learn how we collect, use, and protect your personal information for coaching and training services."
                imageSrc={images.classroom}
                breadcrumbs={[{ label: "Privacy Policy" }]}
            />

            <section className="section-padding bg-surface text-slate-900">
                <div className="section-shell max-w-4xl space-y-10">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">1. Overview</h2>
                        <p>
                            ZIXA Accounting Institute is an ISO 9001:2015 Certified & Udyam Registered coaching institute in Chomu Jaipur. We are committed to protecting the privacy of students, visitors, and clients who interact with our website and services.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">2. Information We Collect</h2>
                        <p>
                            We may collect personal information such as your name, email address, phone number, course preferences, educational background, and payment details when you register for courses or contact us.
                        </p>
                        <p>
                            We also gather non-personal information through website analytics, cookies, and server logs to improve user experience and monitor website performance.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">3. How We Use Your Information</h2>
                        <p>
                            Your information is used to provide course details, respond to inquiries, process registrations, send updates, and manage our coaching services effectively.
                        </p>
                        <p>
                            We may use your contact details to send important announcements, schedule classes, and share promotional offers only with your consent.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">4. Data Sharing</h2>
                        <p>
                            We do not sell your personal data. Personal information may be shared with trusted service providers who support our operations, such as payment processors and email systems, only when necessary.
                        </p>
                        <p>
                            We may also disclose information if required by law or to protect our legal rights and the safety of others.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">5. Cookies and Tracking</h2>
                        <p>
                            Our website uses cookies and similar tracking tools to enhance navigation, remember preferences, and analyze traffic. You can manage cookie preferences through your browser settings.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">6. Security</h2>
                        <p>
                            We follow reasonable administrative, technical, and physical safeguards to protect your personal data from unauthorized access, loss, or misuse.
                        </p>
                        <p>
                            While we strive to secure your information, no online transmission is completely secure. Please use caution when sharing sensitive data.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">7. Your Rights</h2>
                        <p>
                            You may request access to, correction of, or deletion of your personal information. To exercise these rights, contact us using the details below.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">8. Policy Updates</h2>
                        <p>
                            We may update this Privacy Policy as needed. Any changes will be posted on this page with the latest revision date.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">9. Contact Us</h2>
                        <p>
                            For privacy questions, email us at zixainstitute@gmail.com or call +91 12345 67890. We are here to help with your privacy and data protection concerns.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
