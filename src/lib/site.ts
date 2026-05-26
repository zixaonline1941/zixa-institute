export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://zixaaccounting.com";

export const institute = {
  name: "ZIXA Accounting Institute",
  shortName: "ZIXA Accounting",
  tagline: "For a Better Future!",
  subTagline: "Learn Today, Lead Tomorrow.",
  phonePrimary: "8440841941",
  phoneSecondary: "7239919767",
  whatsappNumber: "918440841941",
  addressLine1: "Orchid Mall ke Samne Wali Gali, Tara Colony",
  addressLine2: "Khadi Bagh, Chomu, Jaipur, Rajasthan - 303702",
  locality: "Chomu",
  region: "Rajasthan",
  postalCode: "303702",
  country: "IN",
  latitude: 27.163804776498473,
  longitude: 75.71879317523364,
  logo: "/logo.png",
};

export const mapEmbedSrc =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.761134599171!2d75.71879317523364!3d27.163804776498473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dab001a62e3b3%3A0xb0c8bcd6824c238b!2sZixa%20Accounting%20Institute!5e0!3m2!1sen!2sin!4v1779175238379!5m2!1sen!2sin";

export const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=Zixa%20Accounting%20Institute%20Khadi%20Bagh%20Chomu%20Rajasthan%20303702";

export const phoneHref = (phone: string) => `tel:+91${phone}`;

export const whatsappHref = (
  message = "Hello ZIXA Accounting Institute, I want course details and free counseling."
) =>
  `https://wa.me/${institute.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

export const socialLinks = {
  facebook: "https://www.facebook.com/profile.php?id=61589900549450",
  instagram: "https://www.instagram.com/zixa_institute?igsh=MThqMjVlcDh3OXV3",
  youtube: "https://www.youtube.com/@zixainstitute",
  whatsapp: whatsappHref(),
};

export const seoKeywords = [
  "Best Accounting Institute in Chomu",
  "Top Tally Institute in Chomu Jaipur",
  "Best GST Course in Chomu",
  "Tally Classes in Chomu",
  "Accounting Classes near me Chomu",
  "Taxation Course Chomu",
  "Advanced Excel Training Chomu",
  "Job Oriented Computer Courses Chomu",
  "IT Courses in Chomu",
  "Best Digital Marketing Course Chomu Jaipur",
  "Learn Tally Prime with GST in Jaipur",
  "Income Tax Return Filing Training Chomu",
  "Computer Coaching Classes in Chomu",
  "Professional Accounting Training Rajasthan",
  "ZIXA Accounting Institute",
];

export const images = {
  hero: "/images/01_hero_accountant.jpg",
  classroom: "/images/02_classroom.jpg",
  lab: "/images/17_facility_computer_lab.jpg",
  mentoring: "/images/08_about_hero.jpg",
  workshop: "/images/18_facility_interactive_studio.jpg",
  certificate: "/images/07_certification.jpg",
  director: "/images/08_about_hero.jpg", // Placeholder
  team1: "/images/02_classroom.jpg", // Placeholder
};

export const instituteStats = {
  students: "1500+",
  placements: "500+",
  clients: "200+",
  experience: "5+ Years",
};

export const courses = [
  {
    slug: "tally-prime",
    href: "/tally-course-chomu",
    icon: "calculator",
    category: "Accounting",
    title: "Tally Prime 7.0 (with GST)",
    shortTitle: "Tally Prime",
    duration: "3 Months",
    level: "Job Ready",
    fees: "Contact for Fees",
    description:
      "Complete Tally Prime training from basics to advanced inventory, GST billing, accounting entries, and payroll management.",
    highlights: [
      "Tally Prime company creation and voucher entries",
      "GST billing, returns, e-way bill, and e-invoicing",
      "Inventory, payroll, banking, and final accounts",
    ],
  },
  {
    slug: "tax-filing",
    href: "/gst-course-chomu",
    icon: "receipt",
    category: "Accounting",
    title: "Direct & Indirect Tax Filing",
    shortTitle: "GST & Tax Filing",
    duration: "2 Months",
    level: "Live Cases",
    fees: "Contact for Fees",
    description:
      "Practical training for ITR, TDS, GST registration, GST returns, compliance workflows, and Indian business taxation.",
    highlights: [
      "GST registration, GSTR filing, and compliance",
      "Income tax return filing and refund basics",
      "TDS concepts, challans, and practical case studies",
    ],
  },
  {
    slug: "inventory",
    href: "/courses",
    icon: "boxes",
    category: "Business",
    title: "Supply Chain & Inventory Management",
    shortTitle: "Inventory Management",
    duration: "45 Days",
    level: "Business Skills",
    fees: "Contact for Fees",
    description:
      "Learn stock control, purchase and sales workflows, batch tracking, godown management, and practical inventory reporting.",
    highlights: [
      "Stock groups, units, batches, and godowns",
      "Purchase, sales, returns, and order processing",
      "Inventory reports used by Chomu and Jaipur businesses",
    ],
  },
  {
    slug: "payroll",
    href: "/courses",
    icon: "users",
    category: "Business",
    title: "Integrated Payroll & HR Finalization",
    shortTitle: "Payroll & HR",
    duration: "45 Days",
    level: "Office Ready",
    fees: "Contact for Fees",
    description:
      "Understand salary processing, attendance, PF/ESI basics, payroll entries, and HR finalization for growing businesses.",
    highlights: [
      "Salary components and monthly payroll flow",
      "PF, ESI, bonus, and attendance concepts",
      "Payroll accounting entries and reports",
    ],
  },
  {
    slug: "registration",
    href: "/accounting-institute-chomu",
    icon: "badge",
    category: "Business",
    title: "Company & MSME Registration",
    shortTitle: "MSME Registration",
    duration: "30 Days",
    level: "Practical",
    fees: "Contact for Fees",
    description:
      "Learn BRN, UDYAM, company documentation, registration workflows, and compliance support used by local businesses.",
    highlights: [
      "UDYAM and BRN registration process",
      "Business documentation and compliance checklist",
      "Client handling for small business services",
    ],
  },
  {
    slug: "advanced-excel",
    href: "/courses",
    icon: "spreadsheet",
    category: "IT",
    title: "Advanced Excel for Business",
    shortTitle: "Advanced Excel",
    duration: "4 Weeks",
    level: "BI & Dashboarding",
    fees: "Contact for Fees",
    description:
      "Master formulas, pivot tables, lookup functions, dashboards, data cleaning, and business reporting for finance roles.",
    highlights: [
      "Lookup, logical, text, and finance formulas",
      "Pivot tables, charts, slicers, and dashboards",
      "Business intelligence reports for accounting teams",
    ],
  },
  {
    slug: "digital-marketing",
    href: "/digital-marketing-course-chomu",
    icon: "megaphone",
    category: "IT",
    title: "Digital Marketing & Social Media",
    shortTitle: "Digital Marketing",
    duration: "6 Months",
    level: "Live Projects",
    fees: "Contact for Fees",
    description:
      "Build practical skills in local SEO, social media, content planning, ads basics, and lead generation for local businesses.",
    highlights: [
      "Local SEO, Google Business Profile, and content basics",
      "Social media strategy, reels, captions, and campaigns",
      "Lead generation and reporting for small businesses",
    ],
  },
  {
    slug: "web-design",
    href: "/courses",
    icon: "monitor",
    category: "IT",
    title: "Web Design Fundamentals",
    shortTitle: "Web Design",
    duration: "2 Months",
    level: "Creative",
    fees: "Contact for Fees",
    description:
      "Learn to design beautiful, responsive websites using modern tools and techniques. Create stunning user interfaces.",
    highlights: [
      "UI/UX Design principles and tools",
      "HTML5, CSS3, and responsive layouts",
      "Figma design and prototyping",
    ],
  },
  {
    slug: "web-development",
    href: "/web-development-course-chomu",
    icon: "code",
    category: "IT",
    title: "Full Stack Web Development",
    shortTitle: "Web Development",
    duration: "6 Months",
    level: "Advanced",
    fees: "Contact for Fees",
    description:
      "Build dynamic, database-driven web applications. Learn frontend and backend technologies for modern web dev.",
    highlights: [
      "JavaScript, React, and modern frontend frameworks",
      "Backend concepts and API integration",
      "Database management and deployment",
    ],
  },
  {
    slug: "graphic-design",
    href: "/courses",
    icon: "palette",
    category: "IT",
    title: "Professional Graphic Design",
    shortTitle: "Graphic Design",
    duration: "2 Months",
    level: "Creative",
    fees: "Contact for Fees",
    description:
      "Master industry-standard design software to create logos, brochures, social media posts, and brand identities.",
    highlights: [
      "Adobe Photoshop and Illustrator mastery",
      "CorelDRAW and Canva for quick designs",
      "Typography, color theory, and layout design",
    ],
  },
  {
    slug: "basic-computer",
    href: "/courses",
    icon: "laptop",
    category: "IT",
    title: "Basic Computer Literacy",
    shortTitle: "Basic Computer",
    duration: "1 Month",
    level: "Beginner",
    fees: "Contact for Fees",
    description:
      "Essential computer skills for daily tasks, office work, and internet usage. Perfect for absolute beginners.",
    highlights: [
      "Windows OS navigation and file management",
      "Internet browsing, email, and online safety",
      "Typing skills and basic hardware knowledge",
    ],
  },
  {
    slug: "microsoft-office",
    href: "/courses",
    icon: "file-text",
    category: "IT",
    title: "Microsoft Office Suite",
    shortTitle: "MS Office",
    duration: "45 Days",
    level: "Office Ready",
    fees: "Contact for Fees",
    description:
      "Comprehensive training on Word, Excel, and PowerPoint for efficient document creation, data management, and presentations.",
    highlights: [
      "MS Word: Document formatting and mail merge",
      "MS Excel: Data entry, formulas, and charts",
      "MS PowerPoint: Creating professional presentations",
    ],
  },
];

export const businessServices = [
  {
    id: "gst-services",
    icon: "receipt",
    title: "GST Services",
    description: "Complete GST registration, monthly/quarterly return filing, and compliance management for your business.",
  },
  {
    id: "itr-filing",
    icon: "file-check",
    title: "ITR Filing",
    description: "Income Tax Return filing for individuals, professionals, and businesses with proper tax planning.",
  },
  {
    id: "msme-registration",
    icon: "badge",
    title: "MSME Registration",
    description: "Udyam registration to avail government benefits and subsidies for micro, small, and medium enterprises.",
  },
  {
    id: "brn-registration",
    icon: "building",
    title: "BRN Registration",
    description: "Business Registration Number services for legal entity recognition in Rajasthan.",
  },
  {
    id: "accounting-work",
    icon: "calculator",
    title: "Accounting Work",
    description: "Regular bookkeeping, ledger maintenance, and financial reporting using Tally Prime.",
  },
  {
    id: "payroll",
    icon: "users",
    title: "Payroll Processing",
    description: "Salary computation, PF/ESI compliance, and HR records management for your employees.",
  },
  {
    id: "finalization",
    icon: "pie-chart",
    title: "Accounts Finalization",
    description: "Year-end finalization of balance sheets, P&L statements, and audit preparation.",
  },
  {
    id: "tax-consultancy",
    icon: "briefcase",
    title: "Tax Consultancy",
    description: "Expert advice on direct and indirect taxation, tax saving investments, and business structuring.",
  },
];

export const testimonials = [
  {
    text: "The practical GST training at ZIXA helped me understand filing, returns, and real accounting work. The faculty explains every concept clearly.",
    name: "Rahul Kumawat",
    role: "Tally Prime with GST Student",
    initials: "RK",
    rating: 5,
  },
  {
    text: "Advanced Excel and Tally practice made my resume stronger. I recommend ZIXA to students looking for accounting classes in Chomu Jaipur.",
    name: "Priya Sharma",
    role: "Finance Executive",
    initials: "PS",
    rating: 5,
  },
  {
    text: "I joined for taxation and GST. The live examples and interview guidance gave me the confidence to apply for office accounting jobs.",
    name: "Amit Saini",
    role: "Tax Filing Learner",
    initials: "AS",
    rating: 5,
  },
  {
    text: "The MS Office and Basic Computer course gave me the skills I needed for my data entry job. Great environment and very helpful teachers.",
    name: "Neha Gupta",
    role: "Data Entry Operator",
    initials: "NG",
    rating: 4,
  },
  {
    text: "ZIXA handles our firm's GST and ITR filing. Their business services are prompt, accurate, and highly professional. Very satisfied.",
    name: "Vikram Singh",
    role: "Local Business Owner",
    initials: "VS",
    rating: 5,
  },
  {
    text: "Digital marketing training here is very practical. I learned how to run Facebook ads and manage social media for local businesses.",
    name: "Deepak Verma",
    role: "Digital Marketer",
    initials: "DV",
    rating: 5,
  },
  {
    text: "The web design course is fantastic! I was able to build my own portfolio website from scratch by the end of the training.",
    name: "Anjali Rathore",
    role: "Web Design Student",
    initials: "AR",
    rating: 5,
  },
  {
    text: "They focus on practical knowledge rather than just theory. The live projects in Tally really prepared me for real-world accounting scenarios.",
    name: "Sunil Yadav",
    role: "Junior Accountant",
    initials: "SY",
    rating: 4,
  },
];

export type GalleryItem = {
  src: string;
  category: string;
  title: string;
  type?: "image" | "video";
  youtubeId?: string;
  localVideo?: string;
  thumbnail?: string;
};

export const galleryItems: GalleryItem[] = [
  // Classroom
  { src: images.lab, category: "Classroom", title: "Modern Computer Lab", type: "image" },
  { src: images.classroom, category: "Classroom", title: "Interactive GST Session", type: "image" },
  { src: images.mentoring, category: "Classroom", title: "One-on-One Mentoring", type: "image" },
  // Students
  { src: images.classroom, category: "Students", title: "Tally Practical Exam", type: "image" },
  { src: images.workshop, category: "Students", title: "Group Project Work", type: "image" },
  { src: images.mentoring, category: "Students", title: "Student Counseling Session", type: "image" },
  // Events
  { src: images.workshop, category: "Events", title: "GST Live Workshop", type: "image" },
  { src: images.lab, category: "Events", title: "Annual Result Day", type: "image" },
  // Certifications
  { src: images.certificate, category: "Certifications", title: "Tally Certificate Distribution", type: "image" },
  { src: images.certificate, category: "Certifications", title: "GST Practitioner Award", type: "image" },
  // Accounting
  { src: images.mentoring, category: "Accounting", title: "Accounting Live Training", type: "image" },
  { src: images.lab, category: "Accounting", title: "Excel Dashboard Project", type: "image" },
  // Business Services
  { src: images.workshop, category: "Business Services", title: "GST Filing Consultation", type: "image" },
  { src: images.mentoring, category: "Business Services", title: "Client Advisory Session", type: "image" },
  // Videos - Local recordings
  {
    src: "/videos/WhatsApp Video 2026-05-22 at 2.57.40 PM.mp4",
    category: "Videos",
    title: "Live Demo Session 1",
    type: "video",
    localVideo: "/videos/WhatsApp Video 2026-05-22 at 2.57.40 PM.mp4",
    thumbnail: images.lab,
  },
  {
    src: "/videos/WhatsApp Video 2026-05-22 at 2.57.41 PM (1).mp4",
    category: "Videos",
    title: "Live Demo Session 2",
    type: "video",
    localVideo: "/videos/WhatsApp Video 2026-05-22 at 2.57.41 PM (1).mp4",
    thumbnail: images.workshop,
  },
  {
    src: "/videos/WhatsApp Video 2026-05-22 at 2.57.41 PM (2).mp4",
    category: "Videos",
    title: "Live Demo Session 3",
    type: "video",
    localVideo: "/videos/WhatsApp Video 2026-05-22 at 2.57.41 PM (2).mp4",
    thumbnail: images.classroom,
  },
];

export const certificationsList = [
  {
    id: "tally-certified",
    title: "Tally Prime Certified Professional",
    issuer: "ZIXA Accounting Institute",
    description: "Validates expertise in Tally Prime, covering inventory, accounting entries, and GST billing.",
    image: images.certificate,
  },
  {
    id: "gst-expert",
    title: "GST Practitioner Certificate",
    issuer: "ZIXA Accounting Institute",
    description: "Demonstrates practical knowledge in GST registration, return filing, and compliance.",
    image: images.certificate,
  },
  {
    id: "advanced-excel",
    title: "Advanced Excel Mastery",
    issuer: "ZIXA Accounting Institute",
    description: "Certifies proficiency in advanced formulas, pivot tables, and dashboard creation for business.",
    image: images.certificate,
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Specialist",
    issuer: "ZIXA Accounting Institute",
    description: "Awarded for completing live projects in SEO, social media management, and online advertising.",
    image: images.certificate,
  },
];

export const instituteCertifications = [
  {
    id: "iso-9001",
    title: "ISO 9001:2015 Certified",
    tagline: "Quality Management System",
    description: "ZIXA Accounting Institute is ISO 9001:2015 certified for delivering high-quality education and training.",
    image: images.certificate, // Placeholder
  },
  {
    id: "gov-reg",
    title: "Government Registered",
    tagline: "Recognized Institute",
    description: "We are a government-registered educational institute providing recognized accounting and IT courses.",
    image: images.certificate, // Placeholder
  }
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    twitter?: string;
  };
};

export const teamMembers: TeamMember[] = [
  {
    name: "Prakash Kumawat",
    role: "Founder & Managing Director",
    bio: "Visionary leader guiding the institute with practical education, professional excellence, discipline, innovation, student success, career-focused training, teamwork, leadership, motivation, and continuous institutional growth.",
    image: "/images/team/prakash.jpg",
    social: { linkedin: "#" }
  },
  {
    name: "Sanjay Pratap Sisodiya",
    role: "Academic Operations Head (Co-Director)",
    bio: "Dedicated academic coordinator managing training quality, student performance, discipline, classroom operations, practical learning, communication, teamwork, educational planning, motivation, and professional development activities.",
    image: "/images/team/sanjay_p.jpg",
    social: { linkedin: "#" }
  },
  {
    name: "Krishan Dagar",
    role: "Training & Development Head (Co-Director)",
    bio: "Professional training expert focused on practical education, software skills, career growth, student confidence, technical development, discipline, workshops, innovation, teamwork, and educational excellence.",
    image: "/images/team/krishan.jpg",
    social: { linkedin: "#" }
  },
  {
    name: "Arjun Kumawat",
    role: "Human Resource & Student Support Manager",
    bio: "Responsible HR professional managing staff coordination, student support, communication, discipline, teamwork, motivation, professional environment, administrative support, and positive workplace culture.",
    image: "/images/team/arjun.jpg",
    social: { linkedin: "#" }
  },
  {
    name: "Sanjay Saini",
    role: "Operations & Administration Manager",
    bio: "Efficient manager handling institute operations, administration, classroom coordination, student guidance, teamwork, discipline, practical learning support, planning, communication, and smooth daily management.",
    image: "/images/team/sanjay_s.jpg",
    social: { linkedin: "#" }
  },
  {
    name: "Sanwar Mal Jat",
    role: "Documentation & Records Manager",
    bio: "Organized documentation specialist managing student records, institute files, administrative paperwork, data handling, office coordination, accuracy, professional record maintenance, and systematic documentation processes.",
    image: "/images/team/sanwar.jpg",
    social: { linkedin: "#" }
  },
  {
    name: "Devraj Kumawat",
    role: "Marketing & Promotion Head",
    bio: "Creative marketing professional managing institute branding, promotions, admissions, social media campaigns, communication, awareness programs, student engagement, advertising strategies, and institutional growth activities.",
    image: "/images/team/devraj.jpg",
    social: { linkedin: "#" }
  },
  {
    name: "Naman Prajapati",
    role: "Student Support & Conveyance Coordinator",
    bio: "Dedicated support coordinator managing transportation assistance, student coordination, communication, discipline, operational support, teamwork, punctuality, convenience, safety, and smooth institute activities.",
    image: "/images/team/naman.jpg",
    social: { linkedin: "#" }
  },
  {
    name: "Janvi Yadav",
    role: "Student Guidance & Career Counsellor",
    bio: "Professional counsellor supporting students with career guidance, admissions, communication, confidence building, course selection, motivation, personality development, problem-solving, student coordination, and educational support for successful professional growth.",
    image: "/images/team/janhvi.jpg",
    social: { linkedin: "#" }
  }
];

export const heroSlides = [
  {
    id: "slide-1",
    title: "Learn Smart, Work Smarter with ZIXA Accounting & IT Courses",
    subtitle: "Leading in Chomu Jaipur",
    description: "Practical Tally, GST, Taxation, Advanced Excel, Payroll, and Digital Marketing courses with job-oriented training.",
    image: images.hero,
  },
  {
    id: "slide-2",
    title: "Expert Business Accounting & Tax Services",
    subtitle: "Professional Solutions",
    description: "Reliable GST registration, ITR filing, MSME registration, and complete accounting solutions for your growing business.",
    image: images.workshop,
  },
  {
    id: "slide-3",
    title: "Master Tally Prime & GST Filing",
    subtitle: "Industry Ready Skills",
    description: "Get hands-on training with real case studies. Learn complete billing, inventory, and taxation workflows.",
    image: images.classroom,
  },
  {
    id: "slide-4",
    title: "Empower Your Career with IT & Web Skills",
    subtitle: "Digital Growth",
    description: "Learn Web Design, Development, and Digital Marketing from industry experts to secure your future.",
    image: images.lab,
  },
  {
    id: "slide-5",
    title: "100% Practical Training with Certification",
    subtitle: "Guaranteed Support",
    description: "Join thousands of successful students who have transformed their careers through our comprehensive programs.",
    image: images.mentoring,
  }
];

export const landingPages = {
  tally: {
    path: "/tally-course-chomu",
    keyword: "Best Tally Institute in Chomu Jaipur",
    title: "Best Tally Course in Chomu Jaipur",
    metaTitle: "Best Tally Institute in Chomu Jaipur | ZIXA Accounting",
    description:
      "Join ZIXA Accounting Institute for practical Tally Prime 7.0 with GST training in Chomu Jaipur. Learn billing, inventory, payroll, GST returns, and accounting reports.",
    courseSlug: "tally-prime",
  },
  gst: {
    path: "/gst-course-chomu",
    keyword: "GST Course in Chomu",
    title: "GST Course in Chomu with Practical Tax Filing",
    metaTitle: "GST Course in Chomu Jaipur | Practical GST Training - ZIXA",
    description:
      "Learn GST registration, GSTR filing, ITR basics, TDS concepts, and practical taxation workflows at ZIXA Accounting Institute in Chomu Jaipur.",
    courseSlug: "tax-filing",
  },
  accounting: {
    path: "/accounting-institute-chomu",
    keyword: "Accounting Institute in Chomu",
    title: "Accounting Institute in Chomu Jaipur",
    metaTitle: "Accounting Institute in Chomu Jaipur | ZIXA Accounting",
    description:
      "ZIXA Accounting Institute in Chomu Jaipur offers job-oriented accounting, taxation, payroll, Advanced Excel, and business registration courses with practical training.",
    courseSlug: "registration",
  },
  digital: {
    path: "/digital-marketing-course-chomu",
    keyword: "Digital Marketing Course Chomu Jaipur",
    title: "Digital Marketing Course in Chomu Jaipur",
    metaTitle:
      "Digital Marketing Course Chomu Jaipur | Social Media Training - ZIXA",
    description:
      "Learn practical digital marketing, social media management, local SEO, content planning, and lead generation at ZIXA Accounting Institute in Chomu Jaipur.",
    courseSlug: "digital-marketing",
  },
  webDevelopment: {
    path: "/web-development-course-chomu",
    keyword: "Web Development Course Chomu Jaipur",
    title: "Web Development Course in Chomu Jaipur",
    metaTitle: "Web Development Course Chomu Jaipur | ZIXA",
    description:
      "Learn full stack web development with practical frontend and backend training at ZIXA Accounting Institute in Chomu Jaipur.",
    courseSlug: "web-development",
  },
} as const;

export const absoluteUrl = (path = "/") => new URL(path, siteUrl).toString();

export const toJsonLd = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c");

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EducationalOrganization"],
  name: institute.name,
  description:
    "Job-oriented accounting and IT coaching institute in Chomu Jaipur offering Tally Prime, GST, Taxation, Advanced Excel, Payroll, and Digital Marketing courses.",
  url: siteUrl,
  telephone: [`+91${institute.phonePrimary}`, `+91${institute.phoneSecondary}`],
  image: absoluteUrl(images.hero),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${institute.addressLine1}, ${institute.addressLine2}`,
    addressLocality: institute.locality,
    addressRegion: institute.region,
    postalCode: institute.postalCode,
    addressCountry: institute.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: institute.latitude,
    longitude: institute.longitude,
  },
  areaServed: ["Chomu", "Jaipur", "Rajasthan"],
  sameAs: [
    directionsUrl,
    socialLinks.facebook,
    socialLinks.instagram,
    socialLinks.youtube
  ],
};
