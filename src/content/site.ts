// All copy and links for the site live here so they can be edited in one place.

export const site = {
  company: 'KAY Engineering',
  legalName: 'KAY Engineering AB',
  orgNumber: '559611-1574',
  // Registered office of the AB (the business itself still markets from Gothenburg).
  seat: 'Mölndal',
  url: 'https://kayengineering.se',
  email: 'konstantin@kayengineering.se',
  description:
    'KAY Engineering is the freelance consultancy of Konstantin Ay, a senior software engineer in Gothenburg, Sweden, specializing in native iOS and Android development and React web frontends.',
  city: 'Gothenburg',
  country: 'Sweden',
  // The person behind the company; their personal site is konstantinay.com.
  // Role and intro follow the summary in the resume (resumes/cv.yaml).
  founder: {
    name: 'Konstantin Ay',
    role: 'senior software engineer',
    url: 'https://www.konstantinay.com',
  },
  intro:
    "Specializing in native iOS and Android development and React web frontends, with 9 years' experience shipping production web, iOS and Android apps across e-commerce, hardware-integrated systems and SaaS.",
  contact: [
    { label: 'Email', href: 'mailto:konstantin@kayengineering.se' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/konstantin-ay/' },
    { label: 'GitHub', href: 'https://github.com/konstantin-ay' },
  ],
} as const
