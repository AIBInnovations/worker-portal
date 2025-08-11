export const translations = {
  en: {
    // Navigation
    dashboard: 'Dashboard',
    profile: 'Profile',
    jobs: 'Jobs',
    training: 'Training',
    applications: 'Applications',
    documents: 'Documents',
    logout: 'Logout',
    
    // Auth
    login: 'Login',
    signup: 'Sign Up',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot Password?',
    alreadyHaveAccount: 'Already have an account?',
    createNewAccount: 'Create new account',
    
    // Profile
    name: 'Name',
    mobile: 'Mobile Number',
    aadhaar: 'Aadhaar Number',
    address: 'Address',
    city: 'City',
    state: 'State',
    pincode: 'Pin Code',
    education: 'Education',
    skills: 'Skills',
    experience: 'Experience',
    
    // Common
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    search: 'Search',
    filter: 'Filter',
    apply: 'Apply',
    viewDetails: 'View Details',
    submit: 'Submit',
    back: 'Back',
    next: 'Next',
    loading: 'Loading...',
    noDataFound: 'No data found',
    
    // Status
    active: 'Active',
    inactive: 'Inactive',
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    completed: 'Completed',
    inProgress: 'In Progress',
  },
  hi: {
    // Navigation
    dashboard: 'डैशबोर्ड',
    profile: 'प्रोफ़ाइल',
    jobs: 'नौकरियां',
    training: 'प्रशिक्षण',
    applications: 'आवेदन',
    documents: 'दस्तावेज़',
    logout: 'लॉग आउट',
    
    // Auth
    login: 'लॉग इन',
    signup: 'साइन अप',
    email: 'ईमेल',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    forgotPassword: 'पासवर्ड भूल गए?',
    alreadyHaveAccount: 'पहले से खाता है?',
    createNewAccount: 'नया खाता बनाएं',
    
    // Profile
    name: 'नाम',
    mobile: 'मोबाइल नंबर',
    aadhaar: 'आधार नंबर',
    address: 'पता',
    city: 'शहर',
    state: 'राज्य',
    pincode: 'पिन कोड',
    education: 'शिक्षा',
    skills: 'कौशल',
    experience: 'अनुभव',
    
    // Common
    save: 'सहेजें',
    cancel: 'रद्द करें',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    search: 'खोजें',
    filter: 'फ़िल्टर',
    apply: 'आवेदन करें',
    viewDetails: 'विवरण देखें',
    submit: 'जमा करें',
    back: 'वापस',
    next: 'आगे',
    loading: 'लोड हो रहा है...',
    noDataFound: 'कोई डेटा नहीं मिला',
    
    // Status
    active: 'सक्रिय',
    inactive: 'निष्क्रिय',
    pending: 'लंबित',
    approved: 'स्वीकृत',
    rejected: 'अस्वीकृत',
    completed: 'पूर्ण',
    inProgress: 'प्रगति में',
  }
}

export const t = (key, language = 'en') => {
  return translations[language][key] || key
}