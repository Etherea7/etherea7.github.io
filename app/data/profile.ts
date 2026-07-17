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
  title: 'Software Engineer',
  status: {
    label: 'Currently at',
    company: 'Dell Technologies',
    active: true,
  },
  bio: 'Software Engineer at Dell Technologies with an Information Systems background from SMU and a second major in Data Science & Analytics. I enjoy building reliable software, AI-enabled products, developer workflows, and data-driven applications.',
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
  currentlyWorkingOn: 'Building reliable software and improving developer workflows',
}
