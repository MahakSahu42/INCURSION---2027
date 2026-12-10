/**
 * CENTRAL MULTIVERSE CONFIGURATION — INCURSION 2027
 * ---------------------------------------------------------------------------
 * Edit event details, character images, dates, guidelines, themes, team
 * members, sponsors, and contact details from this single file.
 */

export const eventConfig = {
  identity: {
    name: 'INCURSION 2027',
    taglineLine1: 'ONE REALITY.',
    taglineLine2: 'INFINITE POSSIBILITIES.',
    eventType: 'NATIONAL LEVEL HACKATHON',
    clubName: 'INNOVATION AND DIY CLUB',
    institution: 'MADHAV INSTITUTE OF TECHNOLOGY & SCIENCE (MITS), GWALIOR',
    institutionShort: 'MITS GWALIOR',
    copyright: '© 2027 INCURSION. ALL RIGHTS RESERVED.',
  },

  images: {
    doomThrone: '/images/doom-throne.jpg',
    doomCharacter: '/images/doom-character.jpg',
    doomEyes: '/images/doom-eyes.jpg',
    doomRunes: '/images/doom-runes.jpg',
    nickFury: '/images/nick-fury.jpg',
    spidermanHardware: '/images/spiderman-hardware.jpg',
    vision: '/images/vision-software.jpg',
    captainAmerica: '/images/captain-america.jpg',
    doctorStrange: '/images/doctor-strange.jpg',
    avengersAssemble: '/images/avengers-assemble-team.jpg',
    blackPanther: '/images/black-panther.jpg',
    blackWidow: '/images/black-widow.jpg',
    spiderman: '/images/spiderman.jpg',
  },

  backgrounds: {
    lightning: '/images/bg-lightning.jpg',
    portal: '/images/bg-portal.jpg',
    nebula: '/images/bg-nebula.jpg',
    energyWave: '/images/bg-energy-wave.jpg',
    wormhole: '/images/bg-wormhole.jpg',
  },

  countdown: {
    targetDateISO: '2027-02-20T09:00:00+05:30',
    dateLabel: 'MULTIVERSE CONVERGENCE WINDOW — DATE TO BE ANNOUNCED',
  },

  links: {
    registrationUrl: '',
    guidelinesPdfUrl: '',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
  },

  navItems: [
    { id: 'home', label: 'HOME', path: '/home' },
    { id: 'about', label: 'ABOUT', path: '/about' },
    { id: 'themes', label: 'THEMES', path: '/themes' },
    { id: 'guidelines', label: 'GUIDELINES', path: '/guidelines' },
    { id: 'timeline', label: 'TIMELINE', path: '/timeline' },
    { id: 'team', label: 'TEAM', path: '/team' },
    { id: 'sponsors', label: 'SPONSORS', path: '/sponsors' },
    { id: 'contact', label: 'CONTACT', path: '/contact' },
  ],

  about: {
    heading: 'THE INITIATIVE BEGINS HERE.',
    paragraphs: [
      'Welcome to INCURSION 2027, a national-level hackathon organised by the Innovation and DIY Club of MITS Gwalior.',
      'Bringing together innovators, developers, designers and technology enthusiasts from across the country, INCURSION provides a platform to transform ambitious ideas into meaningful solutions.',
      'Different minds. Different dimensions. One mission.',
    ],
    cards: [
      {
        id: 'innovate',
        title: 'INNOVATE',
        code: 'DIR-01',
        description: 'Break conventional boundaries and engineer solutions built for emerging realities.',
      },
      {
        id: 'collaborate',
        title: 'COLLABORATE',
        code: 'DIR-02',
        description: 'Unite brilliant minds across disciplines and institutions into one cohesive squad.',
      },
      {
        id: 'create',
        title: 'CREATE',
        code: 'DIR-03',
        description: 'Turn bold prototypes into functional, high-impact software and hardware.',
      },
    ],
  },

  themes: {
    hardware: {
      id: 'hardware',
      trackLabel: 'HARDWARE TRACK // SPIDER-MAN',
      character: 'SPIDER-MAN',
      heading: 'BUILD THE IMPOSSIBLE.',
      description:
        'Step into the forge of physical engineering. Design intelligent machines, autonomous hardware, and next-generation devices powered by precision circuitry.',
      domains: [
        'Robotics and Automation',
        'Internet of Things',
        'Embedded Systems',
        'Smart Devices',
        'Renewable Energy',
        'Hardware Innovation',
      ],
    },
    software: {
      id: 'software',
      trackLabel: 'SOFTWARE TRACK // SYNTHETIC INTELLIGENCE',
      character: 'VISION',
      heading: 'INTELLIGENCE BEYOND LIMITS.',
      description:
        'Architect intelligent software, resilient digital networks, and scalable platforms that elevate human capability across every dimension.',
      domains: [
        'Artificial Intelligence and Machine Learning',
        'Web Development',
        'App Development',
        'Cybersecurity',
        'Blockchain',
        'Data Science',
        'FinTech',
        'Open Innovation',
      ],
    },
  },

  guidelines: {
    heading: 'THE AVENGERS PROTOCOL.',
    subheading:
      'Official directives will be updated here prior to registration. Expand each protocol card below to review current placeholders.',
    categories: [
      {
        id: 'eligibility',
        code: 'PROT-01',
        title: 'Eligibility',
        items: [
          'Official eligibility criteria (academic level, institutional verification, and participant requirements) will be published here once finalised.',
          'Participants must carry a valid institutional ID card if shortlisted for the on-campus round.',
        ],
      },
      {
        id: 'team-formation',
        code: 'PROT-02',
        title: 'Team Formation',
        items: [
          'Official minimum and maximum team size limits will be announced here prior to registration opening.',
          'Interdisciplinary and cross-institutional collaboration rules will be specified in the official rulebook.',
        ],
      },
      {
        id: 'registration-rules',
        code: 'PROT-03',
        title: 'Registration Rules',
        items: [
          'Teams must complete registration through the official INCURSION 2027 portal before the announced deadline.',
          'Each participant may only be part of a single registered team.',
        ],
      },
      {
        id: 'project-development',
        code: 'PROT-04',
        title: 'Project Development',
        items: [
          'Projects must be built during the official hackathon window unless explicitly permitted by track rules.',
          'All third-party APIs, open-source libraries, and hardware kits must be transparently declared.',
        ],
      },
      {
        id: 'submission-guidelines',
        code: 'PROT-05',
        title: 'Submission Guidelines',
        items: [
          'Repository links, demo videos, and presentation deck requirements will be shared with registered teams.',
          'All submissions must be uploaded before the official submission cutoff.',
        ],
      },
      {
        id: 'judging-criteria',
        code: 'PROT-06',
        title: 'Judging Criteria',
        items: [
          'Official evaluation rubrics across innovation, technical complexity, feasibility, and presentation will be published here.',
          'Decisions of the judging panel are final and binding.',
        ],
      },
      {
        id: 'code-of-conduct',
        code: 'PROT-07',
        title: 'Code of Conduct',
        items: [
          'All participants must uphold professionalism, mutual respect, and ethical engineering practices.',
          'Plagiarism, harassment, or rule violations will result in immediate disqualification.',
        ],
      },
      {
        id: 'general-rules',
        code: 'PROT-08',
        title: 'General Rules',
        items: [
          'Official announcements will be communicated through registered email and official Innovation & DIY Club channels.',
          'Organisers reserve the right to update logistics and schedules as required.',
        ],
      },
    ],
  },

  timeline: {
    heading: 'EVERY SECOND SHAPES A REALITY.',
    subheading:
      'The Sacred Timeline of INCURSION 2027. Dates and times below are editable placeholders until the official schedule is finalised.',
    milestones: [
      {
        phase: '01',
        name: 'Registration Opens',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Multiverse portal opens for national team registrations.',
      },
      {
        phase: '02',
        name: 'Registration Closes',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Final deadline to submit team profiles and initial track proposals.',
      },
      {
        phase: '03',
        name: 'Shortlisting',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Selected squads across Hardware and Software tracks are announced.',
      },
      {
        phase: '04',
        name: 'Opening Ceremony',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Official welcome and mission briefing at MITS Gwalior.',
      },
      {
        phase: '05',
        name: 'Hacking Begins',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'The build clock activates across all dimensions.',
      },
      {
        phase: '06',
        name: 'Mentorship Sessions',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Technical reviews and guidance with domain mentors.',
      },
      {
        phase: '07',
        name: 'Project Submission',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Final code freeze and prototype submission deadline.',
      },
      {
        phase: '08',
        name: 'Evaluation',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Jury inspection and live demonstrations of working builds.',
      },
      {
        phase: '09',
        name: 'Final Presentation',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Top finalists present their solutions on the main stage.',
      },
      {
        phase: '10',
        name: 'Closing Ceremony',
        date: 'Date TBA (Placeholder)',
        time: 'Time TBA',
        description: 'Recognition of winners and conclusion of INCURSION 2027.',
      },
    ],
  },

  team: {
    heading: "EARTH'S MIGHTIEST INNOVATORS.",
    subheading:
      'Editable team roster for INCURSION 2027. Replace placeholder entries in eventConfig.js with verified member names, photos, and LinkedIn profiles.',
    categories: [
      {
        id: 'faculty',
        label: 'Faculty Coordinators',
        members: [
          {
            name: 'Faculty Coordinator [Placeholder]',
            designation: 'Faculty Advisor — Innovation & DIY Club',
            image: '',
            linkedin: 'https://linkedin.com',
          },
          {
            name: 'Faculty Coordinator [Placeholder]',
            designation: 'Faculty Co-Coordinator — MITS Gwalior',
            image: '',
            linkedin: 'https://linkedin.com',
          },
        ],
      },
      {
        id: 'club',
        label: 'Club Coordinators',
        members: [
          {
            name: 'Club Coordinator [Placeholder]',
            designation: 'President — Innovation & DIY Club',
            image: '',
            linkedin: 'https://linkedin.com',
          },
          {
            name: 'Club Coordinator [Placeholder]',
            designation: 'Vice President — Innovation & DIY Club',
            image: '',
            linkedin: 'https://linkedin.com',
          },
        ],
      },
      {
        id: 'core',
        label: 'Core Organising Team',
        members: [
          {
            name: 'Core Organiser [Placeholder]',
            designation: 'Lead Organiser — INCURSION 2027',
            image: '',
            linkedin: 'https://linkedin.com',
          },
          {
            name: 'Core Organiser [Placeholder]',
            designation: 'Operations & Logistics Lead',
            image: '',
            linkedin: 'https://linkedin.com',
          },
          {
            name: 'Core Organiser [Placeholder]',
            designation: 'Track & Jury Coordinator',
            image: '',
            linkedin: 'https://linkedin.com',
          },
        ],
      },
      {
        id: 'technical',
        label: 'Technical Team',
        members: [
          {
            name: 'Technical Lead [Placeholder]',
            designation: 'Web & Systems Architect',
            image: '',
            linkedin: 'https://linkedin.com',
          },
          {
            name: 'Technical Member [Placeholder]',
            designation: 'Hardware & Lab Support',
            image: '',
            linkedin: 'https://linkedin.com',
          },
        ],
      },
      {
        id: 'marketing',
        label: 'Marketing and Outreach Team',
        members: [
          {
            name: 'Outreach Lead [Placeholder]',
            designation: 'Sponsorship & Partnerships Lead',
            image: '',
            linkedin: 'https://linkedin.com',
          },
          {
            name: 'Outreach Member [Placeholder]',
            designation: 'National Campus Outreach',
            image: '',
            linkedin: 'https://linkedin.com',
          },
        ],
      },
      {
        id: 'design',
        label: 'Design Team',
        members: [
          {
            name: 'Design Lead [Placeholder]',
            designation: 'Visual Identity & UI/UX Lead',
            image: '',
            linkedin: 'https://linkedin.com',
          },
          {
            name: 'Design Member [Placeholder]',
            designation: 'Motion & Media Designer',
            image: '',
            linkedin: 'https://linkedin.com',
          },
        ],
      },
      {
        id: 'management',
        label: 'Event Management Team',
        members: [
          {
            name: 'Event Lead [Placeholder]',
            designation: 'Stage & Hospitality Coordinator',
            image: '',
            linkedin: 'https://linkedin.com',
          },
          {
            name: 'Event Member [Placeholder]',
            designation: 'Participant Experience Lead',
            image: '',
            linkedin: 'https://linkedin.com',
          },
        ],
      },
    ],
  },

  sponsors: {
    heading: 'POWERED BY THE FUTURE.',
    subheading:
      'Editable sponsor showcase. Replace placeholder slots in eventConfig.js with official sponsor logos and links.',
    tiers: [
      {
        id: 'title',
        tierName: 'Title Sponsor',
        size: 'lg',
        slots: [{ label: 'Title Sponsor Logo Placeholder', logoUrl: '', websiteUrl: '' }],
      },
      {
        id: 'powered-by',
        tierName: 'Powered By Sponsor',
        size: 'md',
        slots: [
          { label: 'Powered By Slot 01', logoUrl: '', websiteUrl: '' },
          { label: 'Powered By Slot 02', logoUrl: '', websiteUrl: '' },
        ],
      },
      {
        id: 'gold',
        tierName: 'Gold Sponsor',
        size: 'md',
        slots: [
          { label: 'Gold Sponsor Slot 01', logoUrl: '', websiteUrl: '' },
          { label: 'Gold Sponsor Slot 02', logoUrl: '', websiteUrl: '' },
          { label: 'Gold Sponsor Slot 03', logoUrl: '', websiteUrl: '' },
        ],
      },
      {
        id: 'silver',
        tierName: 'Silver Sponsor',
        size: 'sm',
        slots: [
          { label: 'Silver Sponsor Slot 01', logoUrl: '', websiteUrl: '' },
          { label: 'Silver Sponsor Slot 02', logoUrl: '', websiteUrl: '' },
          { label: 'Silver Sponsor Slot 03', logoUrl: '', websiteUrl: '' },
          { label: 'Silver Sponsor Slot 04', logoUrl: '', websiteUrl: '' },
        ],
      },
      {
        id: 'associate',
        tierName: 'Associate Sponsors',
        size: 'sm',
        slots: [
          { label: 'Associate Sponsor 01', logoUrl: '', websiteUrl: '' },
          { label: 'Associate Sponsor 02', logoUrl: '', websiteUrl: '' },
          { label: 'Associate Sponsor 03', logoUrl: '', websiteUrl: '' },
        ],
      },
      {
        id: 'community',
        tierName: 'Community Partners',
        size: 'sm',
        slots: [
          { label: 'Community Partner 01', logoUrl: '', websiteUrl: '' },
          { label: 'Community Partner 02', logoUrl: '', websiteUrl: '' },
          { label: 'Community Partner 03', logoUrl: '', websiteUrl: '' },
          { label: 'Community Partner 04', logoUrl: '', websiteUrl: '' },
        ],
      },
    ],
  },

  contact: {
    heading: 'ESTABLISH CONNECTION.',
    subheading:
      'Classified communication channel to the INCURSION 2027 organising desk at MITS Gwalior.',
    email: 'incursion@mitsgwalior.in (Placeholder)',
    phones: [
      { label: 'Coordinator 01 (Placeholder)', number: '+91 00000 00000 (Placeholder)' },
      { label: 'Coordinator 02 (Placeholder)', number: '+91 00000 00000 (Placeholder)' },
    ],
    address:
      'Madhav Institute of Technology & Science (MITS), Race Course Road, Gole Ka Mandir, Gwalior, Madhya Pradesh — 474005',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Madhav%20Institute%20of%20Technology%20%26%20Science%2C%20Gwalior&t=&z=15&ie=UTF8&iwloc=&output=embed',
    formEndpoint: '',
  },
};
