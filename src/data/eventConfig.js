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
      'Meet the minds behind INCURSION 2027—a crew of builders, designers, and organizers turning bold ideas into reality.',
    categories: [
      {
        id: 'faculty',
        label: 'Faculty Coordinators',
        members: [
          {
            name: 'DR. DEVESH KUMAR LAL',
            designation: 'Assistant Professor',
            cardLabel: 'Club Faculty Coordinator',
            image: '/Team img/Faculty Coordinators/DR. DEVESH KUMAR LAL SIR.png',
            linkedin: 'https://www.linkedin.com/in/dr-devesh-kumar-lal-aa8ba419/',
          },
        ],
      },
      {
        id: 'core',
        label: 'Organising Team',
        members: [
          {
            cardLabel: 'President',
            name: 'Rishita Chouksey',
            designation: '',
            image: '/Team img/Organising Team/Rishita Chouksey.jpeg',
            linkedin: 'https://www.linkedin.com/in/rishita-chouksey-471293334/',
          },
          {
            cardLabel: 'Vice President',
            name: 'Nitika Jatav',
            designation: '',
            image: '/Team img/Organising Team/Nitika Jatav.jpeg',
            linkedin: 'https://www.linkedin.com/in/nitika-jatav-48b752430/',
          },
          {
            cardLabel: 'Secretary',
            name: 'Disha Chopra',
            designation: '',
            image: '/Team img/Organising Team/Disha Chopra.png',
            linkedin: 'https://www.linkedin.com/in/disha-chopra-1917a6329/',
          },
          {
            cardLabel: 'Treasurer',
            name: 'Rajshi Suryawanshi',
            designation: '',
            image: '/Team img/Organising Team/Rajshi Suryawanshi.jpg',
            linkedin: 'https://www.linkedin.com/in/rajshi-suryawanshi-11ba39333/',
          },
          {
            cardLabel: 'Vice President',
            name: 'Khushi Garg',
            designation: '',
            image: '/Team img/Organising Team/Khushi Garg.jpg',
            linkedin: 'https://www.linkedin.com/in/khushi-garg-55a43832b/',
          },
          {
            cardLabel: 'Secretary',
            name: 'Rudra Pratap Singh Parmar',
            designation: '',
            image: '/Team img/Organising Team/Thakur Rp Singh.jpg',
            linkedin: 'https://www.linkedin.com/in/rpsinghai/',
          },
        ],
      },
      {
        id: 'technical',
        label: 'Technical Team',
        members: [
          {
            cardLabel: 'Lead',
            name: 'Deependra Singh Solanki',
            designation: '',
            image: '/Team img/Technical Department/deependra_singh_solanki.webp',
            linkedin: 'https://www.linkedin.com/in/deependra-singh-solanki-4678a8372/',
          },
          {
            cardLabel: 'CO-LEAD',
            name: 'Divyansh Chaudhary',
            designation: '',
            image: '/Team img/Technical Department/divyansh_chaudhary.webp',
            linkedin: 'https://www.linkedin.com/in/divyansh-chaudhary-667a2026a/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Bhavna Jain',
            designation: '',
            image: '/Team img/Technical Department/bhavna_jain.webp',
            linkedin: 'https://www.linkedin.com/in/bhavna-jain-658687342/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Nisha Sahni',
            designation: '',
            image: '/Team img/Technical Department/nisha_sahni.webp',
            linkedin: 'https://www.linkedin.com/in/nisha-sahni-51a09b35b/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Tanya Jain',
            designation: '',
            image: '/Team img/Technical Department/tanya_jain.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Ankur Shukla',
            designation: '',
            image: '/Team img/Technical Department/ankur_shukla.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Naman Lahariya',
            designation: '',
            image: '/Team img/Technical Department/naman_lahariya.webp',
            linkedin: 'https://www.linkedin.com/in/naman-lahariya/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Vaibhav Bansal',
            designation: '',
            image: '/Team img/Technical Department/vaibhav_bansal.webp',
            linkedin: 'https://www.linkedin.com/in/vaibhavbansal3/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Aanchal Chouhan',
            designation: '',
            image: '',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Sivam',
            designation: '',
            image: '/Team img/Technical Department/sivam.webp',
            linkedin: 'https://www.linkedin.com/in/sivam-5a8a23284/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Abhinav Athnere',
            designation: '',
            image: '/Team img/Technical Department/abhinav_athnere.webp',
            linkedin: 'https://www.linkedin.com/in/abhinav-athnere-b43553434/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Priyansh Kumar Yadav',
            designation: '',
            image: '/Team img/Technical Department/priyansh_kumar_yadav.webp',
            linkedin: 'https://www.linkedin.com/in/priyansh-yadav-3b1801402/',
          },
        ],
      },
      {
        id: 'projects-rnd',
        label: 'Projects & R&D team',
        members: [
          {
            cardLabel: 'LEAD',
            name: 'Vishal Mathe',
            designation: '',
            image: '/Team img/Projects & R&D/vishal_mathe.webp',
            linkedin: 'https://www.linkedin.com/in/vishal-mathe-266a2b415/',
          },
          {
            cardLabel: 'CO-LEAD',
            name: 'Medhavi Agrawal',
            designation: '',
            image: '/Team img/Projects & R&D/medhavi_agrawal.webp',
            linkedin: 'https://www.linkedin.com/in/medhavi-agrawal/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Gaurav Tomar',
            designation: '',
            image: '/Team img/Projects & R&D/gaurav_tomar.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Shreya Goyal',
            designation: '',
            image: '/Team img/Projects & R&D/shreya_goyal.webp',
            linkedin: 'https://www.linkedin.com/in/shreyagoyal276/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Arpit Jain',
            designation: '',
            image: '/Team img/Projects & R&D/Arpit Jain.jpg',
            linkedin: 'https://www.linkedin.com/in/arpit-jain-8a3860359/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Kritika Sharma',
            designation: '',
            image: '/Team img/Projects & R&D/kritika_sharma.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Kushal Thakur',
            designation: '',
            image: '/Team img/Projects & R&D/kushal_thakur.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Pankaj Bharti',
            designation: '',
            image: '/Team img/Projects & R&D/pankaj_bharti.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Vivek Kushwah',
            designation: '',
            image: '/Team img/Projects & R&D/Vivek Kushwah.jpg',
            linkedin: '',
          },
        ],
      },
      {
        id: 'marketing',
        label: 'Marketing, PR and Outreach Team',
        members: [
          {
            cardLabel: 'LEAD',
            name: 'Mahak Sahu',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/mahak_sahu.webp',
            linkedin: 'https://www.linkedin.com/in/mahak-sahu-488b543a1/',
          },
          {
            cardLabel: 'CO-LEAD',
            name: 'Harshvardhan Singh Rathore',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/harshvardhan_singh_rathore.webp',
            linkedin: 'https://www.linkedin.com/in/harshvardhan-singh-rathore-46176542a/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Om Gandhawane',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/om_gandhawane.webp',
            linkedin: 'https://www.linkedin.com/in/om-gandhawane-15o13m/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Ashish Singh Rajput',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/ashish_singh_rajput.webp',
            linkedin: 'https://www.linkedin.com/in/ashish-singh-rajput-bb75073b7/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Himanshi Parashar',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/Himanshi Parashar.jpg',
            linkedin: 'https://www.linkedin.com/in/himanshi-parashar-7212993a2/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Siddh Rao',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/siddh_rao.webp',
            linkedin: 'https://www.linkedin.com/in/siddh-rao-8a403242b/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Sumit Singh Sikarwar',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/sumit_singh_sikarwar.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Laya Pandey',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/laya_pandey.webp',
            linkedin: 'https://www.linkedin.com/in/laya-pandey-0946142a2/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Sahil John',
            designation: '',
            image: '/Team img/Marketing, PR and Outreach Team/sahil_john.webp',
            linkedin: 'https://www.linkedin.com/in/sahil-john-5358ab3a3/',
          },
        ],
      },
      {
        id: 'content-documentation',
        label: 'Content & Documentation Team',
        members: [
          {
            cardLabel: 'LEAD',
            name: 'Shikha Singh Rajawat',
            designation: '',
            image: '/Team img/Content & Documentation/shikha_singh_rajawat.webp',
            linkedin: '',
          },
          {
            cardLabel: 'CO-LEAD',
            name: 'Dristi Kumari',
            designation: '',
            image: '/Team img/Content & Documentation/dristi_kumari.webp',
            linkedin: 'https://www.linkedin.com/in/dristi-kumari-2a596b289/',
          },
        ],
      },
      {
        id: 'media-social',
        label: 'Media & Social Team',
        members: [
          {
            cardLabel: 'LEAD',
            name: 'Samriddhi Mishra',
            designation: '',
            image: '/Team img/Media & Social/samriddhi_mishra.webp',
            linkedin: 'https://www.linkedin.com/in/samriddhi-mishra-ba9208430/',
          },
          {
            cardLabel: 'CO-LEAD',
            name: 'Riya Barmaiya',
            designation: '',
            image: '/Team img/Media & Social/riya_barmaiya.webp',
            linkedin: 'https://www.linkedin.com/in/riya-barmaiya-65159b339/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Anshika Jain',
            designation: '',
            image: '/Team img/Media & Social/anshika_jain.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Prayanshu Tomar',
            designation: '',
            image: '/Team img/Media & Social/priyanshu_tomar.webp',
            linkedin: '',
          },
        ],
      },
      {
        id: 'design',
        label: 'Graphic Design Team',
        members: [
          {
            cardLabel: 'LEAD',
            name: 'Akanksha Sharma',
            designation: '',
            image: '/Team img/Graphic Design/akanksha_sharma.webp',
            linkedin: 'https://www.linkedin.com/in/akanksha-s-07240a33a/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Anupriya Soni',
            designation: '',
            image: '/Team img/Graphic Design/anupriya_soni.webp',
            linkedin: 'https://www.linkedin.com/in/anupriya-soni-72474a393/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Ananya Sahu',
            designation: '',
            image: '/Team img/Graphic Design/ananya_sahu.webp',
            linkedin: 'https://www.linkedin.com/in/ananya-sahu-2876ba41a/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Bhuvan Kumar Singh',
            designation: '',
            image: '/Team img/Graphic Design/bhuvan_kumar_singh.webp',
            linkedin: 'https://www.linkedin.com/in/bhuvan-kumar-singh-b2a388336/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Prateek Gupta',
            designation: '',
            image: '/Team img/Graphic Design/prateek_gupta.webp',
            linkedin: 'https://www.linkedin.com/in/prateek-gupta-91ba30379/',
          },
        ],
      },
      {
        id: 'management',
        label: 'Events & Operations Team',
        members: [
          {
            cardLabel: 'LEAD',
            name: 'Vanshika Wamankar',
            designation: '',
            image: '/Team img/Events & Operations/vanshika_wamankar.webp',
            linkedin: 'https://www.linkedin.com/in/vanshika-wamankar-655182323/',
          },
          {
            cardLabel: 'CO-LEAD',
            name: 'Gopal Harsh Sahu',
            designation: '',
            image: '/Team img/Events & Operations/gopal_harsh_sahu.webp',
            linkedin: 'https://www.linkedin.com/in/gopal-harsh-sahu-86a1a3428/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Sneha Agrawal',
            designation: '',
            image: '/Team img/Events & Operations/sneha_agrawal.webp',
            linkedin: 'https://www.linkedin.com/in/sneha-agrawal-4ba6b837b/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Gurutwa Singh Shakya',
            designation: '',
            image: '/Team img/Events & Operations/gurutwa_singh_shakya.webp',
            linkedin: 'https://www.linkedin.com/in/gurutwa-singh-s-784518389/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Peeyush Thakur',
            designation: '',
            image: '/Team img/Events & Operations/peeyush_thakur.webp',
            linkedin: 'https://www.linkedin.com/in/peeyush-thakur-24962b382/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Stuti Jain',
            designation: '',
            image: '/Team img/Events & Operations/stuti_jain.webp',
            linkedin: 'https://www.linkedin.com/in/stuti-jain-a98663366/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Arpan Sahu',
            designation: '',
            image: '/Team img/Events & Operations/arpan_sahu.webp',
            linkedin: '',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Aditya Sahu',
            designation: '',
            image: '/Team img/Events & Operations/aditya_sahu.webp',
            linkedin: 'https://www.linkedin.com/in/aditya-sahu-5ab3363a3/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Yatharth Sagare',
            designation: '',
            image: '/Team img/Events & Operations/Yatharth Sagare.jpeg',
            linkedin: 'https://www.linkedin.com/in/yatharth-sagare-b71b09336/',
          },
          {
            cardLabel: 'MEMBER',
            name: 'Yug Mittal',
            designation: '',
            image: '/Team img/Events & Operations/yug_mittal.webp',
            linkedin: 'https://www.linkedin.com/in/yug-mittal/',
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
      { name: 'Vanshika Wamankar', number: '+91 79991 85852', position: 'LEAD' },
      { name: 'Gopal Harsh Sahu', number: '+91 93290 49653', position: 'CO-LEAD' },
    ],
    address:
      'Madhav Institute of Technology & Science (MITS), Race Course Road, Gole Ka Mandir, Gwalior, Madhya Pradesh — 474005',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Madhav%20Institute%20of%20Technology%20%26%20Science%2C%20Gwalior&t=&z=15&ie=UTF8&iwloc=&output=embed',
    formEndpoint: '',
  },
};
