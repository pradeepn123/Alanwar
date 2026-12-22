export type PolicySection = {
  heading: string;
  text?: string;
  items?: { term: string; text: string }[];
};

export type Policy = {
  slug: string;
  icon: string;
  navLabel: string;
  title: string;
  updated: string;
  sections: PolicySection[];
};

export const policies: Policy[] = [
  {
    slug: 'terms',
    icon: 'file-contract',
    navLabel: 'Terms & Conditions',
    title: 'Terms & Conditions',
    updated: '15 December 2026',
    sections: [
      {
        heading: '1. Introduction',
        text: 'Welcome to ALANWAR AL SHMALYT TRAVEL. These Terms and Conditions govern your use of our website and the travel services offered through our booking platform. By accessing our website, requesting a quotation or making a booking, you agree to comply with these Terms and Conditions.',
      },
      {
        heading: '2. Our Services',
        text: 'ALANWAR may provide or arrange: Domestic and international flight reservations, hotel and accommodation bookings, holiday packages and tour arrangements, airport transfers and ground transportation, visa application assistance, and travel insurance arrangements where available.',
      },
      {
        heading: '3. Booking Information & Confirmation',
        text: 'Customers are responsible for providing accurate passenger names matching travel documents, passport details, travel dates, and contact information. A booking is confirmed only when the relevant service provider confirms availability, required payment is processed, and ALANWAR issues a booking confirmation.',
      },
      {
        heading: '4. Prices, Visas & Third-Party Providers',
        text: 'All displayed prices are subject to availability and may change before final confirmation. ALANWAR may provide visa assistance but cannot guarantee visa approval. Flights, hotels, and transfers supplied by independent third parties are subject to their own terms and fare rules.',
      },
      {
        heading: '5. Governing Law',
        text: 'These Terms and Conditions are governed by the applicable laws of the Sultanate of Oman. Disputes shall be handled by the competent courts of Oman.',
      },
    ],
  },
  {
    slug: 'cancellation',
    icon: 'rotate-left',
    navLabel: 'Cancellation & Refund',
    title: 'Cancellation & Refund Policy',
    updated: '15 December 2026',
    sections: [
      {
        heading: '1. Introduction',
        text: 'ALANWAR AL SHMALYT TRAVEL understands that travel plans may change. This policy explains the procedures and conditions for cancellations, amendments and refunds relating to services booked through ALANWAR. Refund eligibility depends on the service purchased and the applicable terms of the airline, hotel, or tour operator.',
      },
      {
        heading: '2. Cancellation Requests',
        text: 'Customers wishing to cancel a booking must contact ALANWAR via Email (info@alanwartour.com) or WhatsApp (+968 97181801) with their full name, booking reference number, and travel service details.',
      },
      {
        heading: '3. Flights, Hotels & Holiday Packages',
        items: [
          { term: 'Flight Tickets', text: "Governed by the airline's fare conditions; cancellation penalties or non-refundable rules may apply." },
          { term: 'Hotel Reservations', text: "Subject to the specific property's booking conditions and cancellation deadlines." },
          { term: 'Holiday Packages', text: "Each component (flights, hotels, transfers, tours) is subject to its respective supplier's cancellation conditions." },
          { term: 'Visa Services', text: 'Visa application and processing fees may be non-refundable once submitted.' },
        ],
      },
      {
        heading: '4. Refund Processing & No-Show Policy',
        text: 'Approved refunds are processed through the original payment method where possible. If a customer fails to attend a flight, hotel check-in, or tour without prior cancellation, it may be treated as a no-show and refunds may not be available.',
      },
    ],
  },
  {
    slug: 'cookies',
    icon: 'cookie-bite',
    navLabel: 'Cookie Policy',
    title: 'Cookie Policy',
    updated: '15 December 2026',
    sections: [
      {
        heading: '1. Introduction',
        text: 'This Cookie Policy explains how ALANWAR AL SHMALYT TRAVEL uses cookies and similar technologies on our website to operate properly, remember customer preferences, improve browsing experiences, and understand website performance.',
      },
      {
        heading: '2. Types of Cookies We May Use',
        items: [
          { term: 'Essential Cookies', text: 'Necessary for website security, login sessions, booking forms, and checkout processes.' },
          { term: 'Functional Cookies', text: 'Remember preferred website language, currency (OMR/USD), and regional settings.' },
          { term: 'Analytics Cookies', text: 'Help us understand visitor counts, popular pages, and website performance.' },
          { term: 'Marketing Cookies', text: 'Measure advertising performance and provide relevant travel offers.' },
        ],
      },
      {
        heading: '3. Managing Cookies & Consent',
        text: 'Where required by applicable law, we request your consent before placing non-essential cookies. You can manage or delete cookies at any time through your browser settings.',
      },
    ],
  },
  {
    slug: 'privacy',
    icon: 'shield-halved',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy',
    updated: '15 December 2026',
    sections: [
      {
        heading: '1. Introduction',
        text: 'ALANWAR AL SHMALYT TRAVEL respects your privacy and handles personal information in accordance with applicable laws, including the Personal Data Protection Law of the Sultanate of Oman (Royal Decree 6/2022) and its Executive Regulations.',
      },
      {
        heading: '2. Information We Collect',
        items: [
          { term: 'Personal Information', text: 'Full name, email address, telephone/WhatsApp number, nationality, and country of residence.' },
          { term: 'Travel Information', text: 'Passport details, date of birth, flight dates, hotel preferences, and visa details where required.' },
          { term: 'Payment Information', text: 'Payment transaction references and billing status (complete card details are handled by external payment providers).' },
        ],
      },
      {
        heading: '3. How We Use & Share Your Information',
        text: 'We use your information to process bookings, arrange travel packages, assist with visas, and communicate travel updates. We share only necessary details with airlines, hotels, tour operators, payment gateways, and authorities where legally required.',
      },
      {
        heading: '4. Your Privacy Rights',
        text: 'Subject to applicable law, you may request access to, correction of, or deletion of your personal information, or withdraw consent by contacting info@alanwartour.com.',
      },
    ],
  },
];
