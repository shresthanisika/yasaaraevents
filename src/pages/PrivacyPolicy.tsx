import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-screen">
      <div className="space-y-6">
        <h1 className="serif-heading text-4xl sm:text-5xl font-semibold text-[#4A2B2D] mb-8">
          Privacy Policy
        </h1>
        
        <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">1. Introduction</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            At Ya:saara Events, we value and respect your privacy. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website or services.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">2. Information We Collect</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            We may collect personal information such as your name, email address, phone number, and event details when you contact us, request a consultation, or book our services. We only collect information that is necessary to provide you with the best possible intimate event curation experience.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">3. How We Use Your Information</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            The information we collect is used solely for responding to your inquiries, curating your bespoke event, and sending relevant communication regarding your booking. We do not sell or rent your personal information to third parties.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">4. Media & Photography</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            As a visual design company, we occasionally document our setups and floral arrangements. We will never share recognizable photos of you or your guests without your explicit consent. Any details shared on our portfolio or social media (such as our Instagram page) will maintain the privacy and discretion of our clients.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">5. Contact Us</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            If you have any questions about our privacy practices, please contact us at info@yasaaraevents.com.
          </p>
        </section>
      </div>
    </div>
  );
}
