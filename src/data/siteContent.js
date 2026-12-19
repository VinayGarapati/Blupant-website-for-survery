export const SERVICES = [
  {
    id: 'appointment-booking',
    title: 'Hospital Appointment Booking',
    description:
      'Coordinated scheduling with specialists and clinics so patients arrive prepared with confirmed slots.',
    icon: 'CalendarCheck2',
    accent: 'Booking',
  },
  {
    id: 'personal-companions',
    title: 'Personal Hospital Companions',
    description:
      'Warm, trained non-clinical companions who stay beside the patient from check-in to final exit.',
    icon: 'UserCheck',
    accent: 'Core Care',
  },
  {
    id: 'wheelchair-arrangements',
    title: 'Wheelchair Arrangements',
    description:
      'Pre-arranged mobility support and wheelchair escorting across hospital entrances, wings, and diagnostic labs.',
    icon: 'Accessibility',
    accent: 'Mobility',
  },
  {
    id: 'ambulance-transport',
    title: 'Ambulance & Transport Coordination',
    description:
      'Fast, dependable coordination of non-emergency transfers, cabs, or ambulance partners when needed.',
    icon: 'Ambulance',
    accent: 'Transit',
  },
  {
    id: 'report-collection',
    title: 'Medical Report Collection',
    description:
      'Reliable pickup and organized delivery of lab reports, scans, and prescriptions straight to your family.',
    icon: 'FileText',
    accent: 'Records',
  },
  {
    id: 'medicine-pickup',
    title: 'Medicine Pickup',
    description:
      'Quick pharmacy coordination and doorstep pickup of prescribed medicines without extra hassle.',
    icon: 'Pill',
    accent: 'Pharmacy',
  },
  {
    id: 'pickup-dropoff',
    title: 'Patient Pickup & Drop-off',
    description:
      'Safe home-to-hospital and return travel with attentive assistance at the doorstep and reception.',
    icon: 'CarFront',
    accent: 'Door-to-Door',
  },
]

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Select Your Assistance Service',
    description:
      'Open BlüPant, pick the exact non-clinical support you need — from appointment booking to full-day accompaniment.',
    icon: 'MousePointerClick',
  },
  {
    step: '02',
    title: 'Share Hospital Visit Details',
    description:
      'Add the hospital, department, appointment time, mobility preferences, and family contact details.',
    icon: 'FileSpreadsheet',
  },
  {
    step: '03',
    title: 'Matched with a Verified Assistant',
    description:
      'We assign a background-verified, trained personal assistant or relevant healthcare support professional.',
    icon: 'ShieldCheck',
  },
  {
    step: '04',
    title: 'Assisted Visit & Family Updates',
    description:
      'Your assistant handles non-clinical tasks end-to-end while keeping the family informed at every milestone.',
    icon: 'BellRing',
  },
]

export const AUDIENCE_GROUPS = [
  {
    title: 'Elderly Patients',
    description: 'Dignified mobility support, clear navigation, and patient companionship during long visits.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Patients Needing Extra Support',
    description: 'Calm, structured help with wheelchairs, diagnostics, report collection, and medicine pickup.',
    icon: 'HelpingHand',
  },
  {
    title: 'Working Professionals & Families',
    description: 'Peace of mind and live progress updates when work or distance keeps you away.',
    icon: 'Briefcase',
  },
]

export const HERO_VISIT_TIMELINE = [
  {
    id: 'booked',
    time: '09:15 AM',
    title: 'Appointment & wheelchair ready',
    detail: 'Assistant Priya arrived at Gate 2 with confirmed OPD token.',
    status: 'Completed',
  },
  {
    id: 'escort',
    time: '09:42 AM',
    title: 'Guided check-in & OPD escort',
    detail: 'Patient comfortably escorted to the consultation wing on time.',
    status: 'Completed',
  },
  {
    id: 'reports',
    time: '11:05 AM',
    title: 'Lab reports & medicines collected',
    detail: 'Prescription verified at pharmacy; summary shared with family.',
    status: 'In Progress',
  },
  {
    id: 'drop',
    time: '11:40 AM',
    title: 'Safe drop-off coordinated',
    detail: 'Cab booked for home drop with live ETA notification sent.',
    status: 'Up Next',
  },
]
