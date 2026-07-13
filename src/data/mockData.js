/**
 * Mock Data — Realistic content for the QLine application.
 * Used across landing page, dashboard, and demo flows.
 */

export const testimonials = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    role: 'Medical Director',
    clinic: 'Bay Area Family Medicine',
    quote: 'We reduced our average wait time from 42 minutes to under 8. Patients actually thank us at checkout now — that never happened before.',
    avatar: 'SM',
    rating: 5,
  },
  {
    id: 2,
    name: 'Raj Khatri',
    role: 'Practice Manager',
    clinic: 'Evergreen Dental Group',
    quote: 'The dashboard is incredibly intuitive. Our front desk staff picked it up in 10 minutes. We\'ve eliminated the 3pm bottleneck entirely.',
    avatar: 'RK',
    rating: 5,
  },
  {
    id: 3,
    name: 'Dr. Emily Vasquez',
    role: 'Pediatrician',
    clinic: 'Sunshine Children\'s Clinic',
    quote: 'Parents can wait in the car with their kids instead of a crowded lobby. During flu season, this is a game-changer for infection control.',
    avatar: 'EV',
    rating: 5,
  },
  {
    id: 4,
    name: 'Michael Okonkwo',
    role: 'Operations Lead',
    clinic: 'CityHealth Urgent Care',
    quote: 'We went from 15% no-show rate to under 3%. The real-time notifications keep patients engaged and on time.',
    avatar: 'MO',
    rating: 5,
  },
];

export const features = [
  {
    id: 1,
    icon: 'Smartphone',
    title: 'Digital Queue Join',
    description: 'Patients join your queue from anywhere — no app download required. Just scan, enter details, and they\'re in.',
  },
  {
    id: 2,
    icon: 'Radio',
    title: 'Live Position Tracking',
    description: 'Real-time queue position updates with estimated wait times. Patients know exactly when to arrive.',
  },
  {
    id: 3,
    icon: 'LayoutDashboard',
    title: 'Powerful Dashboard',
    description: 'Manage your entire queue from one screen. Call next, skip, re-order — with complete visibility.',
  },
  {
    id: 4,
    icon: 'BarChart3',
    title: 'Smart Analytics',
    description: 'Understand peak hours, average wait times, and patient flow patterns. Data-driven clinic operations.',
  },
  {
    id: 5,
    icon: 'Bell',
    title: 'Smart Notifications',
    description: 'Automatic SMS and push alerts when a patient\'s turn is approaching. Reduce no-shows by 80%.',
  },
  {
    id: 6,
    icon: 'Shield',
    title: 'HIPAA Compliant',
    description: 'Enterprise-grade security. Patient data is encrypted, access-controlled, and audit-logged.',
  },
];

export const stats = [
  { value: '450+', label: 'Patients Served' },
  { value: '3', label: 'Clinics Active' },
  { value: '37%', label: 'Wait Time Reduced' },
  { value: '4.8/5', label: 'Patient Rating' },
];

export const howItWorks = [
  {
    step: 1,
    title: 'Patient Joins Queue',
    description: 'Patient scans a QR code or visits your clinic\'s QLine link. They enter their name and phone — done in under 10 seconds.',
  },
  {
    step: 2,
    title: 'Track Position Live',
    description: 'A real-time tracker shows their position, estimated wait, and a clear recommendation on when to head to the clinic.',
  },
  {
    step: 3,
    title: 'Arrive On Time',
    description: 'When their turn approaches, they get notified. They walk in, get seen immediately — zero wait in the lobby.',
  },
];

export const benefits = [
  { metric: '37%', label: 'Reduction in physical wait time' },
  { metric: '80%', label: 'Fewer patient no-shows' },
  { metric: '3x', label: 'Faster front-desk throughput' },
  { metric: '96%', label: 'Patient satisfaction score' },
];

export const pricingPlans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: 'forever',
    description: 'Perfect for solo practitioners testing the waters.',
    features: [
      'Up to 20 patients/day',
      'Basic queue management',
      'Patient tracking link',
      'Email support',
    ],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49,
    period: '/month',
    description: 'For growing clinics that need the full toolkit.',
    features: [
      'Unlimited patients',
      'SMS notifications',
      'Analytics dashboard',
      'Custom branding',
      'Multi-staff access',
      'Priority support',
      'API access',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    period: '',
    description: 'For hospital networks and multi-location groups.',
    features: [
      'Everything in Pro',
      'Unlimited locations',
      'EHR integration',
      'SSO & SAML',
      'Custom SLA',
      'Dedicated account manager',
      'On-premise option',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export const faqItems = [
  {
    q: 'Do patients need to download an app?',
    a: 'No. QLine is entirely web-based. Patients simply scan a QR code or click a link — no downloads, no sign-ups, no friction.',
  },
  {
    q: 'How does the queue tracking work?',
    a: 'When a patient joins, they receive a unique token and a live tracking page. This page auto-updates with their queue position, estimated wait time, and a recommendation on when to physically arrive at the clinic.',
  },
  {
    q: 'Is QLine HIPAA compliant?',
    a: 'Yes. We only collect minimal patient data (name and phone number for notifications). All data is encrypted in transit and at rest, with role-based access controls and full audit logging.',
  },
  {
    q: 'Can I use QLine with my existing EHR system?',
    a: 'Our Enterprise plan includes EHR integration via HL7 FHIR and custom APIs. We currently support Epic, Cerner, and Athenahealth, with more integrations planned.',
  },
  {
    q: 'What happens if a patient misses their turn?',
    a: 'Staff can easily re-queue or skip patients from the dashboard. Patients receive a notification and can rejoin with a single tap if they miss their window.',
  },
  {
    q: 'How long does setup take?',
    a: 'Most clinics are fully operational within 15 minutes. There\'s no hardware to install — just log in, configure your queue settings, and share your QR code.',
  },
];

export const socialProofLogos = [
  'Bay Area Family Medicine',
  'Evergreen Health',
  'CityHealth',
  'Sunshine Clinics',
  'Pacific Medical Group',
  'MedFirst Urgent Care',
];
