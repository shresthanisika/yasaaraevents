import React from 'react';

export default function TermsConditions() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-screen">
      <div className="space-y-6">
        <h1 className="serif-heading text-4xl sm:text-5xl font-semibold text-[#4A2B2D] mb-8">
          Terms & Conditions
        </h1>
        
        <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">1. Agreement to Terms</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            By accessing our website or engaging Ya:saara Events for our services, you agree to be bound by these Terms and Conditions. Please read them carefully before finalizing any bookings.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">2. Booking & Payments</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            All event curation services require a signed agreement and a non-refundable retainer fee to secure the date. The remaining balance is typically due a specified number of days prior to the event, as detailed in your customized client contract.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">3. Scope of Service</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            Ya:saara Events provides bespoke decor styling and floral arrangements primarily for intimate gatherings. Any additional requirements requested outside of the initial agreed-upon scope may incur additional fees. We reserve the right to make minor substitutions to floral elements based on seasonal availability while preserving the overall design aesthetic.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">4. Cancellations</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            In the event of a cancellation by the client, the retainer fee is non-refundable. Cancellations made within a short window prior to the event may require partial or full payment of the remaining balance to cover already acquired perishable goods and materials.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">5. Liability</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            Ya:saara Events shall not be held liable for any failure to perform our obligations where such failure is due to circumstances beyond our reasonable control, including but not limited to severe weather, natural disasters, or venue restrictions.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="serif-heading text-2xl font-medium text-[#4A2B2D]">6. Contact Information</h2>
          <p className="text-[#4A2B2D]/80 font-sans font-light leading-relaxed">
            If you have any questions or concerns regarding our Terms & Conditions, you may reach out to us at info@yasaaraevents.com.
          </p>
        </section>
      </div>
    </div>
  );
}
