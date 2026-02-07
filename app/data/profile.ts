export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface ProfileData {
  profileImage: string
  name: string
  title: string
  status: {
    label: string
    company: string
    active: boolean
  }
  bio: string
  socials: SocialLink[]
  topSkills: string[]
  currentlyWorkingOn: string
}

export const profile: ProfileData = {
  profileImage: '/images/profile.jpg',
  name: 'Emmanuel Justin Koh',
  title: 'AI/ML Engineer',
  status: {
    label: 'Currently at',
    company: 'CPF Board',
    active: true,
  },
  bio: 'Information Systems @ SMU with a specialization in Business Analytics. Passionate about GenAI and building applications that bring value to people.',
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/Etherea7',
      icon: 'ph:github-logo',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/emmanueljkoh',
      icon: 'ph:linkedin-logo',
    },
    {
      name: 'Email',
      url: 'mailto:ejkoh2001@gmail.com',
      icon: 'ph:envelope',
    },
  ],
  topSkills: ['Python', 'Vue 3', 'LangChain', 'Docker', 'Next.js'],
  currentlyWorkingOn: 'Building AI-powered document parsing systems',
}
