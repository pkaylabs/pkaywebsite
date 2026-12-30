import gimpa from "./assets/work/gimpa.webp";
import acdi from "./assets/work/acdi.webp";
import afripharmacy from "./assets/work/afripharmacy.webp";
import manu from "./assets/work/manu.webp";
import aiko from "./assets/work/aiko.webp";
import iccasa from "./assets/work/iccasa.webp";
import utag from "./assets/work/utag.webp";
import research from "./assets/work/research.webp";
import padlupp from "./assets/work/padlupp.webp";

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  url?: string;
  linkLabel?: string;
}

export const featured: Project[] = [
  {
    id: "gimpa",
    name: "GIMPA Admissions Management System",
    category: "University admissions",
    description: "Applicants can check requirements, start an application and return to complete it. Admissions staff manage submissions in the same system.",
    image: gimpa,
    alt: "GIMPA’s application guide above a photograph of students studying together.",
    url: "https://apply.gimpa.edu.gh/start",
    linkLabel: "Visit admissions portal",
  },
  {
    id: "acdi",
    name: "ACDI ERP",
    category: "Enterprise operations",
    description: "Staff at the African Centre for Development Impact can track tasks, submit requests and approve work from the office or the field.",
    image: acdi,
    alt: "ACDI ERP on two phones showing the staff home screen and the queue of requests awaiting approval.",
    url: "https://erp.acdi-africa.org/app/",
    linkLabel: "Visit ERP workspace",
  },
  {
    id: "afripharmacy",
    name: "AfriPharmacy",
    category: "Pharmacy management",
    description: "Pharmacy teams can record sales, check stock levels and spot changes in revenue across their branches.",
    image: afripharmacy,
    alt: "AfriPharmacy’s demo dashboard with sales trends, revenue by category and a stock alert.",
    url: "https://afripharmacy.afrilearntech.com/",
  },
  {
    id: "manu",
    name: "Manu Homecare CMS",
    category: "Community nursing",
    description: "Manu’s team can update service and eligibility information so veterans and their families can find care at home.",
    image: manu,
    alt: "Manu Home Care’s homepage with a nurse visiting a patient and links to services and DVA eligibility.",
    url: "https://manuhomecare.com/",
  },
  {
    id: "aiko",
    name: "The Aiko Adade Foundation CMS",
    category: "Animal welfare",
    description: "A publishing hub for the foundation’s rabies prevention campaigns, community events and animal care stories in Ghana.",
    image: aiko,
    alt: "The foundation’s homepage pairs a photograph of a dog with links to its work and volunteer programme.",
    url: "https://theaikoadadefoundation.org/",
  },
  {
    id: "iccasa",
    name: "ICCASA M&E Portal",
    category: "Monitoring & evaluation",
    description: "Climate programme teams collect field evidence, compare outcomes with targets and prepare reports in a private workspace.",
    image: iccasa,
    alt: "The ICCASA platform introduction and an example chart showing progress against indicators.",
  },
  {
    id: "utag",
    name: "UG UTAG Website and CMS",
    category: "Member communications",
    description: "The University of Ghana branch of UTAG publishes news, events and leadership updates for its teaching and research staff.",
    image: utag,
    alt: "The UG UTAG homepage featuring the branch’s academic mission and a meeting of its members.",
    url: "https://utag.ug.edu.gh/",
  },
  {
    id: "research",
    name: "UG Research Dashboard",
    category: "Research analytics",
    description: "University of Ghana researchers can explore publication trends, compare subject areas and track citations across the university.",
    image: research,
    alt: "A bar chart of University of Ghana publications across eight subject areas, with health sciences and social sciences leading.",
    url: "https://ugresearch.ug.edu.gh/",
    linkLabel: "Visit dashboard",
  },
  {
    id: "padlupp",
    name: "Padlupp",
    category: "Social productivity",
    description: "Friends turn group chats into shared goals, break them into tasks and check in with each other as they make progress.",
    image: padlupp,
    alt: "Padlupp’s interactive comparison between a group conversation and a shared goal with progress tracking.",
    url: "https://padlupp.com/",
  },
];

export const otherProjects = [
  ["Nano ERP", "Enterprise resource planning"],
  ["AfriCare OS", "Care operations"],
  ["CourtOS", "Court operations"],
  ["Admitra", "Applications"],
  ["ToAba", "Digital platform"],
  ["PKay M&E System", "Monitoring & evaluation"],
  ["BirthNon", "E-commerce", "https://www.birthnon.com/"],
] as const;
