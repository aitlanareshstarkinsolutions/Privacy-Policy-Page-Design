import { ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const sections = [
  { id: "overview", title: "Overview" },
  { id: "refund-policy", title: "Refund Policy" },
  { id: "cancellation-policy", title: "Cancellation Policy" },
  { id: "exceptions", title: "Exceptions" },
  { id: "processing-time", title: "Processing Time" },
  { id: "contact", title: "Contact Us" },
];

export function RefundPolicy() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map((section) =>
        document.getElementById(section.id)
      );
      
      const currentSection = sectionElements.find((element) => {
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#E8F5FF] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <h1 className="text-[#1B6CA8] tracking-wider mb-3 font-semibold">
            REFUND & CANCELLATION POLICY
          </h1>
          <p className="text-[#1A1A1A]">Last Updated: November 20, 2025</p>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Sidebar - Contents */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="lg:sticky lg:top-24 bg-[#F5F8FA] rounded-lg p-6">
              <h2 className="text-[#1A1A1A] mb-5 font-semibold">Contents</h2>
              <nav className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left flex items-start gap-2.5 px-3 py-2.5 rounded-md transition-colors ${
                      activeSection === section.id
                        ? "bg-[#D1E9FF] text-[#1B6CA8]"
                        : "text-[#1A1A1A] hover:bg-gray-100"
                    }`}
                  >
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="text-sm leading-relaxed">{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Right Main Content */}
          <main className="flex-1 max-w-3xl">
            <div className="space-y-8">
              {/* Section 1: Overview */}
              <section id="overview" className="scroll-mt-24">
                <h2 className="text-[#1B6CA8] font-semibold mb-5 pb-3 border-b border-gray-200">
                  1. Overview
                </h2>

                <p className="text-[#1A1A1A] leading-relaxed">
                  HostelCare is a free mobile application designed for hostel and PG management. 
                  This application does not involve any monetary transactions, payments, or subscriptions. 
                  Therefore, this Refund & Cancellation Policy outlines our position on service usage.
                </p>
              </section>

              {/* Section 2: Refund Policy */}
              <section id="refund-policy" className="scroll-mt-24">
                <h2 className="text-[#1B6CA8] font-semibold mb-5 pb-3 border-b border-gray-200">
                  2. Refund Policy
                </h2>

                <div className="space-y-4">
                  <p className="text-[#1A1A1A] leading-relaxed">
                    Since HostelCare is a free application with no paid features, subscriptions, or in-app purchases:
                  </p>

                  <div className="bg-[#F5F8FA] p-5 rounded-lg">
                    <ul className="space-y-3 text-[#1A1A1A] leading-relaxed">
                      <li>✔ There are no fees charged to users</li>
                      <li>✔ There are no payment transactions processed</li>
                      <li>✔ Therefore, no refunds are applicable</li>
                    </ul>
                  </div>

                  <p className="text-[#1A1A1A] leading-relaxed">
                    If the app introduces any paid features in the future, this policy will be updated accordingly.
                  </p>
                </div>
              </section>

              {/* Section 3: Cancellation Policy */}
              <section id="cancellation-policy" className="scroll-mt-24">
                <h2 className="text-[#1B6CA8] font-semibold mb-5 pb-3 border-b border-gray-200">
                  3. Cancellation Policy
                </h2>

                <div className="space-y-5">
                  <div>
                    <h3 className="text-[#1A1A1A] font-semibold mb-3">For Guests:</h3>
                    <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4 leading-relaxed">
                      <li>Guests can stop using the app at any time</li>
                      <li>Guests can exit from their joined hostel anytime</li>
                      <li>No cancellation fees apply</li>
                      <li>Data deletion requests can be made via email</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[#1A1A1A] font-semibold mb-3">For Admin:</h3>
                    <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4 leading-relaxed">
                      <li>Admin can delete hostels at any time</li>
                      <li>Admin can stop using the platform anytime</li>
                      <li>No penalties or charges for discontinuing use</li>
                    </ul>
                  </div>

                  <div className="bg-[#F5F8FA] p-5 rounded-lg">
                    <p className="text-[#1A1A1A] leading-relaxed">
                      <span className="font-semibold">Note:</span> Once you stop using the app and request 
                      data deletion, your complaint data and account information will be permanently removed 
                      from our systems as per your request.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 4: Exceptions */}
              <section id="exceptions" className="scroll-mt-24">
                <h2 className="text-[#1B6CA8] font-semibold mb-5 pb-3 border-b border-gray-200">
                  4. Exceptions
                </h2>

                <div className="space-y-4">
                  <p className="text-[#1A1A1A] leading-relaxed">
                    If HostelCare introduces premium features or paid services in the future:
                  </p>

                  <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4 leading-relaxed">
                    <li>Users will be clearly informed before any charges apply</li>
                    <li>A separate refund and cancellation policy will be provided</li>
                    <li>Users will have the option to opt out before being charged</li>
                    <li>Refund terms will comply with applicable laws</li>
                  </ul>
                </div>
              </section>

              {/* Section 5: Processing Time */}
              <section id="processing-time" className="scroll-mt-24">
                <h2 className="text-[#1B6CA8] font-semibold mb-5 pb-3 border-b border-gray-200">
                  5. Processing Time
                </h2>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-[#1A1A1A] font-semibold mb-3">Account Deletion Requests:</h3>
                    <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4 leading-relaxed">
                      <li>Processed within 7-14 business days</li>
                      <li>Confirmation email will be sent upon completion</li>
                      <li>All personal data will be permanently removed</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[#1A1A1A] font-semibold mb-3">Data Correction Requests:</h3>
                    <ul className="list-disc list-inside space-y-2 text-[#1A1A1A] ml-4 leading-relaxed">
                      <li>Processed within 3-5 business days</li>
                      <li>Users will be notified once changes are made</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Section 6: Contact Us */}
              <section id="contact" className="scroll-mt-24">
                <h2 className="text-[#1B6CA8] font-semibold mb-5 pb-3 border-b border-gray-200">
                  6. Contact Us
                </h2>

                <div className="space-y-4">
                  <p className="text-[#1A1A1A] leading-relaxed">
                    For questions about this Refund & Cancellation Policy, or to request account deletion or data removal:
                  </p>

                  <div className="bg-[#F5F8FA] p-5 rounded-lg space-y-2">
                    <p className="text-[#1A1A1A] leading-relaxed">
                      📧 Email:{" "}
                      <a
                        href="mailto:your-support-email@example.com"
                        className="text-[#1B6CA8] hover:underline"
                      >
                        your-support-email@example.com
                      </a>
                    </p>
                    <p className="text-[#1A1A1A] leading-relaxed">📍 App: HostelCare</p>
                  </div>

                  <p className="text-[#1A1A1A] leading-relaxed text-sm">
                    We aim to respond to all inquiries within 48 hours.
                  </p>
                </div>
              </section>
            </div>

            {/* Footer spacing */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <p className="text-center text-gray-500 text-sm">
                © 2025 HostelCare. All rights reserved.
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
