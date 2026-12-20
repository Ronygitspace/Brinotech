import React from 'react';
import { useSite } from '../context/SiteContext';
import { PageBanner } from '../components/ui/MotionPrimitives';

export function PrivacyPage() {
  const { banners } = useSite();

  return (
    <div>
      <PageBanner
        kicker="Legal"
        title="Privacy Policy"
        breadcrumbLabel="Privacy Policy"
        bannerUrl={banners.legal}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Overview</h2>
            <p>
              This Privacy Policy describes Our policies and procedures on the collection, use, and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Collecting and Using Your Personal Data</h2>
            <p>
              <strong>Personal Data:</strong> While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You, including Email address, First and Last name, Phone number, Address, and Usage Data.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Usage Data &amp; Cookies</h2>
            <p>
              Usage Data is collected automatically when using the Service (such as device type, browser version, visited pages, and diagnostic metrics). We use essential session and browser cookies to maintain core service integrity and security.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Retention &amp; Disclosure</h2>
            <p>
              Brinotech retains Personal Data only as long as necessary to provide requested services, respond to project inquiries, comply with legal obligations, and enforce agreements.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  const { banners } = useSite();

  return (
    <div>
      <PageBanner
        kicker="Legal"
        title="Terms & Conditions"
        breadcrumbLabel="Terms and Conditions"
        bannerUrl={banners.legal}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <p>
            &ldquo;Brinotech&rdquo;, &ldquo;We&rdquo;, or &ldquo;Us&rdquo; is the owner, developer, and provider of software engineering, web and mobile application development, AI agent integration, and managed cloud services (&ldquo;Services&rdquo;) delivered to you, the client (&ldquo;You&rdquo;).
          </p>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Application &amp; Variation</h3>
            <p>
              These terms and conditions govern the provision of Services by Brinotech to You unless superseded by a signed Master Services Agreement (MSA) or Statement of Work (SOW).
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Intellectual Property &amp; Copyright</h3>
            <p>
              Upon full project milestone settlement, custom deliverables created specifically for You are transferred or licensed with 100% client IP ownership in accordance with your signed project agreement.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Provision of Engineering Services</h3>
            <p>
              Brinotech uses commercially reasonable engineering standards to deliver custom software, web engineering platforms, mobile applications, AI voice agents, autonomous workflow automation, and private LLM RAG systems as specified in the agreed scope.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Acceptable Use &amp; Force Majeure</h3>
            <p>
              Neither party will be liable for delays caused by events beyond reasonable control. Standard commercial software and AI integrations are not engineered for fail-safe operation in life-support, aviation, or nuclear facilities unless explicitly certified.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
