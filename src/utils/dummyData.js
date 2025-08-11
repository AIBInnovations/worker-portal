export const dummyWorker = {
  id: 1,
  name: 'Rajesh Kumar',
  email: 'rajesh@example.com',
  mobile: '+91 9876543210',
  aadhaar: 'XXXX-XXXX-4567',
  address: '123, Main Street',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001',
  education: 'High School',
  skills: ['Electrician', 'Plumbing', 'Carpentry'],
  experience: 5,
  profileComplete: 75,
  status: 'active',
  joinedDate: '2024-01-15',
  documents: [
    { id: 1, name: 'Aadhaar Card', status: 'verified', uploadDate: '2024-01-15' },
    { id: 2, name: 'Education Certificate', status: 'pending', uploadDate: '2024-01-16' },
  ],
  trainings: [
    { id: 1, name: 'Basic Electrical Safety', status: 'completed', progress: 100, certificate: true },
    { id: 2, name: 'Advanced Plumbing', status: 'in-progress', progress: 60, certificate: false },
  ],
  applications: [
    { id: 1, jobTitle: 'Senior Electrician', company: 'ABC Corp', status: 'pending', appliedDate: '2024-02-01' },
    { id: 2, jobTitle: 'Maintenance Staff', company: 'XYZ Ltd', status: 'shortlisted', appliedDate: '2024-01-28' },
  ]
}

export const dummyJobs = [
  {
    id: 1,
    title: 'Senior Electrician',
    company: 'ABC Corporation',
    location: 'Mumbai, Maharashtra',
    salary: '₹25,000 - ₹35,000',
    type: 'Full Time',
    experience: '3-5 years',
    skills: ['Electrical Work', 'Wiring', 'Safety Protocols'],
    description: 'We are looking for an experienced electrician to join our team...',
    postedDate: '2024-02-15',
    urgency: 'high',
    openings: 5
  },
  {
    id: 2,
    title: 'Plumber',
    company: 'Home Services Ltd',
    location: 'Delhi, NCR',
    salary: '₹20,000 - ₹28,000',
    type: 'Full Time',
    experience: '2-4 years',
    skills: ['Plumbing', 'Pipe Fitting', 'Maintenance'],
    description: 'Experienced plumber needed for residential projects...',
    postedDate: '2024-02-14',
    urgency: 'medium',
    openings: 3
  },
  {
    id: 3,
    title: 'Carpenter',
    company: 'Furniture World',
    location: 'Bangalore, Karnataka',
    salary: '₹18,000 - ₹25,000',
    type: 'Contract',
    experience: '1-3 years',
    skills: ['Woodworking', 'Furniture Making', 'Finishing'],
    description: 'Skilled carpenter required for custom furniture projects...',
    postedDate: '2024-02-13',
    urgency: 'low',
    openings: 2
  },
]

export const dummyTrainings = [
  {
    id: 1,
    title: 'Basic Electrical Safety',
    provider: 'National Skill Development Corporation',
    duration: '30 hours',
    mode: 'Online',
    price: 'Free',
    startDate: '2024-03-01',
    endDate: '2024-03-15',
    enrolled: 45,
    capacity: 50,
    skills: ['Electrical Safety', 'Basic Wiring', 'Tool Handling'],
    certification: true
  },
  {
    id: 2,
    title: 'Advanced Plumbing Techniques',
    provider: 'Technical Training Institute',
    duration: '45 hours',
    mode: 'Hybrid',
    price: '₹2,500',
    startDate: '2024-03-10',
    endDate: '2024-04-10',
    enrolled: 28,
    capacity: 30,
    skills: ['Advanced Plumbing', 'Water Systems', 'Troubleshooting'],
    certification: true
  },
]