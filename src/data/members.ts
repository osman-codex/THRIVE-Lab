export type MemberRole =
  | 'principal-investigator'
  | 'graduate-student'
  | 'postdoc'
  | 'research-assistant'
  | 'staff'
  | 'affiliate';

export interface LabMember {
  id: string;
  name: string;
  title: string;
  role: MemberRole;
  roleLabel: string;
  bio: string;
  /** Path to the member photo. When omitted, initials are shown instead. */
  imageUrl?: string;
  /** Institutional logo shown instead of a headshot (affiliated organizations). */
  logoUrl?: string;
  /** Never displayed; individual emails are not published on the site. */
  email?: string;
  orcid?: string;
  linkedin?: string;
  website?: string;
}

/** Display order of role groups on the Team page. */
export const ROLE_ORDER: MemberRole[] = [
  'principal-investigator',
  'postdoc',
  'graduate-student',
  'staff',
  'research-assistant',
  'affiliate',
];

export const ROLE_LABELS: Record<MemberRole, string> = {
  'principal-investigator': 'Principal Investigator',
  'postdoc': 'Postdoctoral Fellows',
  'graduate-student': 'Graduate Students',
  'staff': 'Lab Staff',
  'research-assistant': 'Lab Members',
  'affiliate': 'Affiliates & Collaborators',
};

/** A former lab member now listed in the Past Members section. */
export interface PastMember {
  id: string;
  name: string;
  role?: string;
  institution?: string;
  /** Public LinkedIn profile, when the member has made one available. */
  linkedin?: string;
}

/**
 * Past lab members, honored for their time in the lab. All are alumnae/i
 * of the lab's founding home at the University at Buffalo.
 */
export const pastMembers: PastMember[] = [
  {
    id: 'past-mehreen',
    name: 'Dr. Mehreen Arif',
    role: 'Postdoctoral Researcher',
    institution: 'University at Buffalo',
    linkedin: 'https://www.linkedin.com/in/dr-mehreen-arif-phd-mph-631b36139',
  },
  {
    id: 'past-sarah-hassan',
    name: 'Sarah Hassan',
    role: 'PhD Student',
    institution: 'University at Buffalo',
  },
  {
    id: 'past-kento-carrera',
    name: 'Kento Carrera',
    role: 'Undergraduate Research Assistant',
    institution: 'University at Buffalo',
    linkedin: 'https://www.linkedin.com/in/kento-yoshida-carrera-257b69292',
  },
  {
    id: 'past-angela',
    name: 'Angela Ama Kpeli Sam',
    role: 'Research Assistant',
    institution: 'University at Buffalo',
  },
  {
    id: 'past-daniel',
    name: 'Daniel Selase Anyidoho',
    role: 'Research Assistant',
    institution: 'Brigham Young University–Idaho',
    linkedin: 'https://gh.linkedin.com/in/dsanyidoho',
  },
  {
    id: 'past-emmanuel-ekpor',
    name: 'Emmanuel Ekpor',
  },
  {
    id: 'past-benjamin-baah-konadu',
    name: 'Benjamin Baah Konadu',
  },
];

export const members: LabMember[] = [
  {
    id: 'dr-aidoo-frimpong',
    name: 'Dr. Gloria Aidoo-Frimpong',
    title: 'Principal Investigator, Department of Social and Behavioral Sciences, VCU School of Public Health',
    role: 'principal-investigator',
    roleLabel: 'Principal Investigator',
    bio: 'Dr. Gloria Aidoo-Frimpong is the founder and director of The THRIVE Lab. She is an assistant professor in the Department of Social and Behavioral Sciences at the Virginia Commonwealth University School of Public Health. Her research focuses on global HIV prevention and care, immigrant and refugee health, health disparities, and implementation science. She earned her PhD from the University at Buffalo and an MPH and MA from Ohio University, and completed a T32 NIMH postdoctoral fellowship at the Center for Interdisciplinary Research on AIDS at Yale University.',
    imageUrl: '/images/members/dr-aidoo-frimpong.png',
    orcid: '0000-0002-1413-5658',
    linkedin: 'https://www.linkedin.com/in/gloria-aidoo-frimpong-phd-mph-ma-b2a42460',
  },
  {
    id: 'iddrisu',
    name: 'Osman Abdul-Fatawu Iddrisu',
    title: 'Data Scientist, KCCR; Graduate Student, MPhil Public Health (Field Epidemiology and Applied Biostatistics), KNUST',
    role: 'graduate-student',
    roleLabel: 'Graduate Students',
    bio: 'Osman Abdul-Fatawu Iddrisu is a graduate student at The THRIVE Lab reading for an MPhil in Public Health, specializing in Field Epidemiology and Applied Biostatistics at the Kwame Nkrumah University of Science and Technology (KNUST). His thesis uses mathematical modeling to simulate HIV transmission dynamics in Ghana and evaluate testing, treatment, and prevention strategies. He holds a BSc in Actuarial Science from KNUST and works as a Data Scientist at the Kumasi Centre for Collaborative Research in Tropical Medicine (KCCR). His research interests span mathematical modeling, spatial and Bayesian statistics, and statistical machine learning.',
    imageUrl: '/images/members/osman.jpg',
    orcid: '0009-0009-4816-7233',
    linkedin: 'http://www.linkedin.com/in/osman-abdul-fatawu-iddrisu-mphil-msc-bsc-48a81334a',
  },
  {
    id: 'mensa',
    name: 'Winfred Kofi Mensah',
    title:
      'Medical Laboratory Scientist and Head of Laboratory Department, Hawa Memorial Saviour Hospital, Ghana',
    role: 'research-assistant',
    roleLabel: 'Lab Members',
    bio: 'Winfred Kofi Mensah is a medical laboratory scientist and head of the laboratory department at Hawa Memorial Saviour Hospital in Osiem, Ghana. He holds an MPhil in Microbiology from the Kwame Nkrumah University of Science and Technology (KNUST) and a BSc in Medical Laboratory Technology from the University of Cape Coast. With The THRIVE Lab since 2024, he has contributed to scoping review screening and data extraction, supported protocol development and IRB approvals in the United States and Ghana, helped facilitate the Y-FIT GH innovation sprint and bootcamp, and co-authored the lab’s work on HIV and PrEP stigma among African immigrants and the WISE WOMAN study.',
    imageUrl: '/images/members/winfred.jpg',
    orcid: '0009-0004-1184-6973',
    linkedin: 'https://www.linkedin.com/in/winfred-mensah-kofi-645080126',
  },
  {
    id: 'obeng',
    name: 'Yaa Adutwumwaa Obeng',
    title: 'Senior Biostatistics Officer, St. Patrick Catholic Hospital',
    role: 'research-assistant',
    roleLabel: 'Lab Members',
    bio: 'Yaa Adutwumwaa Obeng is a biostatistician and health data specialist from Offinso, Ghana, with over a decade of experience in health data analysis and management. She serves as a Senior Biostatistics Officer at St. Patrick Catholic Hospital in Offinso and is completing an MSc in Health Informatics at KNUST. She holds a BSc in Statistics from the University of Cape Coast and contributes to The THRIVE Lab’s studies on HIV prevention and stigma among Ghanaian immigrant communities, with abstracts presented at USCHA and APHA. Beyond data, she advocates for inclusive health through dyslexia awareness and deaf community empowerment.',
    imageUrl: '/images/members/yaa.jpg',
    orcid: '0009-0002-0465-5816',
    linkedin: 'https://gh.linkedin.com/in/yaaadutwumwaa',
  },
  {
    id: 'abubakar',
    name: 'Abass Tando Abubakar',
    title: 'Biostatistician and Graduate Student, MS Data Science, Tarleton State University',
    role: 'research-assistant',
    roleLabel: 'Lab Members',
    bio: 'Abass Tando Abubakar is an emerging public health researcher working at the intersection of applied statistics, data science, and public health. His research interests span infectious and chronic disease epidemiology, HIV prevention and PrEP, rural health disparities, and implementation science, with a particular emphasis on statistical modeling, predictive analytics, and machine learning in population health research. He is pursuing an MS in Data Science at Tarleton State University and serves the lab from Ghana’s Eastern Region, where he works in medical statistics at Hawa Memorial Saviour Hospital in Osiem, and has co-authored the lab’s studies on stigma among Ghanaian immigrants and youth-led HIV prevention through Y-FIT Ghana.',
    imageUrl: '/images/members/abass.jpg',
    orcid: '0009-0001-5888-0237',
    linkedin: 'https://www.linkedin.com/in/abasabu',
  },
  {
    id: 'biddah',
    name: 'Senam Aku Biddah',
    title: 'Lab Member',
    role: 'research-assistant',
    roleLabel: 'Lab Members',
    bio: 'Senam Aku Biddah contributes to the lab’s youth engagement and communications work on Y-FIT Ghana, including the team’s research on leveraging social media for youth engagement in HIV prevention. Full profile coming soon.',
  },
  {
    id: 'brian',
    name: 'Brian Ankrah',
    title: 'Lab Member',
    role: 'research-assistant',
    roleLabel: 'Lab Members',
    bio: 'Brian Ankrah is a member of The THRIVE Lab. A full profile is coming soon.',
    imageUrl: '/images/members/brian.jpg',
    orcid: '0009-0000-8946-6074',
    linkedin: 'https://www.linkedin.com/in/brian-ankrah-56b861375',
  },
  {
    id: 'dorcas',
    name: 'Dorcas Rama Adom-Odoi',
    title: 'Lab Member',
    role: 'research-assistant',
    roleLabel: 'Lab Members',
    bio: 'Dorcas Rama Adom-Odoi is a doctoral student in Community Health Sciences and Policy at the Louisiana State University Health Sciences Center New Orleans. Her research examines HIV prevention, PrEP use, health disparities, GIS, and LGBTQI+ health, and she contributes to The THRIVE Lab’s HIV prevention research on PrEP decision-making among Ghanaians and the lab’s Ghana PrEP Study and Y-FIT Ghana manuscripts.',
    imageUrl: '/images/members/dorcas.jpg',
    orcid: '0009-0005-8014-0656',
    linkedin: 'https://www.linkedin.com/in/dorcasama/',
  },
  {
    id: 'maame-araba',
    name: 'Maame Araba Oduro',
    title: 'Research Coordinator',
    role: 'research-assistant',
    roleLabel: 'Lab Members',
    bio: 'Maame Araba Oduro, MBChB, MPH, is a Ghana-trained physician with experience across multiple clinical specialties, with a particular emphasis on pediatrics. She holds a Master of Public Health in Global Health from the University of North Carolina at Chapel Hill. Her work with the lab includes research coordination, participant recruitment, data collection, Institutional Review Board submissions, and manuscript development. Her interests include maternal and child health, HIV prevention and care, and community-engaged research to improve health outcomes among underserved populations, including African immigrant communities.',
    imageUrl: '/images/members/maame-araba.png',
    orcid: '0009-0006-6616-6320',
    linkedin: 'https://www.linkedin.com/in/maame-araba-oduro-mbchb-mph-1166a819a/',
  },
  {
    id: 'ensign-global-university',
    name: 'Ensign Global University, Ghana',
    title: '',
    role: 'affiliate',
    roleLabel: 'Affiliates & Collaborators',
    bio: '',
    logoUrl: '/images/partners/ensign-global-university.png',
    website: 'https://ensign.edu.gh/',
  },
];
