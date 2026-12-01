export type Lang = "en" | "ta";
export type T = Record<Lang, string>;
const t = (en: string, ta: string): T => ({ en, ta });

import mr_kaja_photo from '@/assets/kaja_sir.png';
import mr_uvaiz_photo from '@/assets/uvaish_english.png'

import academicTuitionImg from "../assets/academy.jpg";          // 9th image: Cheering students in classroom
import spokenEnglishImg from "../assets/english.jpg";       // 1st image: English doodle circle
import communicationImg from "../assets/communication.jpg";       // 8th image: Young man holding microphone
import homeworkSupportImg from "../assets/home_work.jpg";     // 2nd image: Student with laptop & "Homework Completed!"
import readingPracticeImg from "../assets/reading.jpg";        // 6th image: Boy reading a book
import publicSpeakingImg from "../assets/public_speaking.jpg";        // 5th image: Boy speaking at podium
import handwritingImg from "../assets/hand_writing.jpg";            // Replace with your handwriting image filename
import personalityDevImg from "../assets/personality.jpg";      // 4th image: Wooden arrows hitting red target
import group_discussion from '../assets/gd.jpg';



/** Edit contact details and links here. */
export const site = {
  name: "Stylish English Academy",
  url: "https://stylish-eng-hub.in",
  phone: "+91 95661 80862",
  whatsapp: "+91 93615 74288",
  email: "stylishenglishacademy@gmail.com",
  instagram: "https://www.instagram.com/stylishenglishacademy/",
  /** Paste the real channel link. The YouTube button stays hidden while this is empty. */
  youtube: "",
  /** The staff login lives in the existing app. Empty string hides the link. */
  staffLogin: "https://stylish-eng-hub.in/staff-login",
  developer: "https://genzuv.in/",
};

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

export const nav = [
  { id: "about", label: t("About", "எங்களைப் பற்றி") },
  { id: "programs", label: t("Programs", "பாடத்திட்டங்கள்") },
  { id: "structure", label: t("Timetable", "நேர அட்டவணை") },
  { id: "leadership", label: t("Leadership", "தலைமை") },
  { id: "social_media", label: t("Social Media", "சமூக ஊடகம் ") },
  { id: "gallery", label: t("Gallery", "படத்தொகுப்பு") },
  { id: "contact", label: t("Contact", "தொடர்பு") },
];

export const ui = {
  enquire: t("Enquire now", "விசாரிக்கவும்"),
  menu: t("Menu", "பட்டி"),
  close: t("Close", "மூடு"),
  heroTitle: t("Learn. Speak. Achieve.", "கற்க. பேசுக. சாதிக்க."),
  heroText: t(
    "Academic support, English fluency, reading, public speaking and confidence-building for school students in Melapalayam, Tirunelveli.",
    "மேலப்பாளையம், திருநெல்வேலி பள்ளி மாணவர்களுக்கான கல்வி உதவி, ஆங்கிலச் சரளம், வாசிப்பு, மேடைப் பேச்சு மற்றும் தன்னம்பிக்கைப் பயிற்சி.",
  ),
  explore: t("Explore our programs", "பாடத்திட்டங்களைப் பாருங்கள்"),
  contactUs: t("Contact us", "தொடர்பு கொள்ள"),
  aboutTitle: t("About Stylish English Academy", "ஸ்டைலிஷ் இங்கிலிஷ் அகாடமி பற்றி"),
  aboutText: t(
    "We support students in their school learning while developing English communication, confidence, creativity, discipline and leadership. Practical activities, individual guidance, communication practice and reading development encourage every learner to improve academically and speak with confidence.",
    "மாணவர்களின் பள்ளிப் படிப்புக்கு உதவுவதோடு, ஆங்கிலத் தொடர்புத் திறன், தன்னம்பிக்கை, படைப்பாற்றல், ஒழுக்கம் மற்றும் தலைமைப் பண்புகளை வளர்க்கிறோம். செயல்முறைப் பயிற்சிகள், தனிப்பட்ட வழிகாட்டுதல் மற்றும் வாசிப்புப் பயிற்சி மூலம் ஒவ்வொரு மாணவரும் முன்னேற ஊக்குவிக்கிறோம்.",
  ),
  philosophy: t("Our philosophy is learning by doing.", "செய்து கற்றலே எங்கள் கொள்கை."),
  whyTitle: t("Why students choose us", "மாணவர்கள் எங்களைத் தேர்வு செய்யக் காரணம்"),
  programsTitle: t("Our learning programs", "எங்கள் பாடத்திட்டங்கள்"),
  structureTitle: t("90 minutes, well spent", "பயனுள்ள 90 நிமிடங்கள்"),
  structureText: t("Each class is balanced between speaking, homework and school subjects.", "ஒவ்வொரு வகுப்பும் பேச்சுப் பயிற்சி, வீட்டுப்பாடம், பள்ளிப் பாடங்கள் எனச் சமநிலையில் அமைந்துள்ளது."),
  weekdays: t("Monday to Thursday", "திங்கள் முதல் வியாழன் வரை"),
  weekend: t("Friday and Saturday", "வெள்ளி மற்றும் சனி"),
  min: t("min", "நிமி"),
  leadershipTitle: t("Meet our leadership", "எங்கள் தலைமை"),
  teachersTitle: t("Meet our teaching team", "எங்கள் ஆசிரியர் குழு"),
  qualification: t("Qualification", "கல்வித் தகுதி"),
  experience: t("Experience", "அனுபவம்"),
  galleryTitle: t("Learning in action", "செயலில் கற்றல்"),
  galleryText: t("Tap a photo to see it larger.", "பெரிதாகப் பார்க்க படத்தைத் தொடவும்."),
  photoSoon: t("Photo coming soon", "படம் விரைவில்"),
  contactTitle: t("Start your learning journey today", "உங்கள் கற்றல் பயணத்தை இன்றே தொடங்குங்கள்"),
  call: t("Call now", "அழைக்கவும்"),
  chat: t("Chat on WhatsApp", "வாட்ஸ்அப்பில் பேசவும்"),
  emailUs: t("Send email", "மின்னஞ்சல்"),
  insta: t("Follow on Instagram", "இன்ஸ்டாகிராமில் தொடர"),
  youtube: t("Watch our lessons on YouTube", "யூடியூபில் பாடங்களைப் பாருங்கள்"),
  location: t("Our location", "எங்கள் இடம்"),
  directions: t("Open in Google Maps", "கூகுள் மேப்பில் திற"),
  timings: t("Class timings, Monday to Saturday", "வகுப்பு நேரம், திங்கள் முதல் சனி வரை"),
  shift1: t("Shift 1: 5:30 PM – 7:00 PM", "முதல் வேளை: மாலை 5:30 – 7:00"),
  shift2: t("Shift 2: 7:00 PM – 8:30 PM", "இரண்டாம் வேளை: இரவு 7:00 – 8:30"),
  formTitle: t("Student enquiry", "மாணவர் விசாரணை"),
  formNote: t("Your details open in WhatsApp. Press send there to reach us.", "உங்கள் விவரங்கள் வாட்ஸ்அப்பில் திறக்கும். அங்கே அனுப்பு பொத்தானை அழுத்தவும்."),
  student: t("Student name", "மாணவர் பெயர்"),
  parent: t("Parent or guardian name", "பெற்றோர் / பாதுகாவலர் பெயர்"),
  grade: t("Grade or class", "வகுப்பு"),
  phoneNo: t("Phone number", "தொலைபேசி எண்"),
  program: t("Interested program", "விரும்பும் பாடத்திட்டம்"),
  shift: t("Preferred shift", "விரும்பும் வேளை"),
  message: t("Message", "செய்தி"),
  select: t("Select", "தேர்ந்தெடுக்கவும்"),
  send: t("Send on WhatsApp", "வாட்ஸ்அப்பில் அனுப்பு"),
  required: t("Please fill in this field.", "இந்த விவரத்தை நிரப்பவும்."),
  badPhone: t("Enter a 10-digit mobile number.", "10 இலக்க கைபேசி எண்ணை உள்ளிடவும்."),
  opened: t("WhatsApp is ready with your enquiry.", "உங்கள் விசாரணை வாட்ஸ்அப்பில் தயாராக உள்ளது."),
  openAgain: t("Open WhatsApp again", "வாட்ஸ்அப்பை மீண்டும் திற"),
  motto: t("Learn today, lead tomorrow", "இன்று கற்போம், நாளை வழிநடத்துவோம்"),
  staff: t("Staff login", "பணியாளர் உள்நுழைவு"),
};

export const reasons: T[] = [
  t("Experienced and supportive teachers", "அனுபவமும் அக்கறையும் கொண்ட ஆசிரியர்கள்"),
  t("Practical learning activities", "செயல்முறைக் கற்றல்"),
  t("Individual student attention", "ஒவ்வொரு மாணவருக்கும் தனிக் கவனம்"),
  t("Academic guidance", "கல்வி வழிகாட்டுதல்"),
  t("Spoken English practice", "ஆங்கிலப் பேச்சுப் பயிற்சி"),
  t("Communication skills training", "தொடர்புத் திறன் பயிற்சி"),
  t("Reading and public speaking", "வாசிப்பு மற்றும் மேடைப் பேச்சு"),
  t("Positive learning environment", "நேர்மறையான கற்றல் சூழல்"),
  t("Student motivation", "மாணவர் ஊக்குவிப்பு"),
  t("Personality development", "ஆளுமை வளர்ச்சி"),
];



export const programs = [
  {
    icon: academicTuitionImg,
    title: t("Academic tuition", "பள்ளிப் பாடப் பயிற்சி"),
    text: t(
      "Structured support that helps students understand lessons and improve their academic performance.",
      "பாடங்களைப் புரிந்து படித்து, தேர்ச்சியை உயர்த்த உதவும் முறையான பயிற்சி."
    ),
  },
  {
    icon: spokenEnglishImg,
    title: t("Spoken English training", "ஆங்கிலப் பேச்சுப் பயிற்சி"),
    text: t(
      "Speaking activities that improve fluency, grammar, vocabulary, pronunciation and confidence.",
      "சரளம், இலக்கணம், சொல்வளம், உச்சரிப்பு, தன்னம்பிக்கையை வளர்க்கும் பயிற்சிகள்."
    ),
  },
  {
    icon: communicationImg,
    title: t("Communication skills", "தொடர்புத் திறன்"),
    text: t(
      "Interactive activities that help students express their ideas clearly and confidently.",
      "கருத்துகளைத் தெளிவாகவும் தைரியமாகவும் சொல்ல உதவும் செயல்பாடுகள்."
    ),
  },
  {
    icon: homeworkSupportImg,
    title: t("Homework support", "வீட்டுப்பாட உதவி"),
    text: t(
      "Guided help to finish homework and understand challenging lessons.",
      "வீட்டுப்பாடம் முடிக்கவும் கடினமான பாடங்களைப் புரிந்துகொள்ளவும் வழிகாட்டுதல்."
    ),
  },
  {
    icon: readingPracticeImg,
    title: t("Reading practice", "வாசிப்புப் பயிற்சி"),
    text: t(
      "Regular reading that improves pronunciation, vocabulary, comprehension and fluency.",
      "உச்சரிப்பு, சொல்வளம், புரிதல், சரளத்தை வளர்க்கும் தொடர் வாசிப்பு."
    ),
  },
  {
    icon: publicSpeakingImg,
    title: t("Public speaking", "மேடைப் பேச்சு"),
    text: t(
      "Chances to speak that build stage presence, presentation skills and confidence.",
      "மேடைத் துணிவு, விளக்கக்காட்சித் திறன், தன்னம்பிக்கையை வளர்க்கும் வாய்ப்புகள்."
    ),
  },
  {
    icon: handwritingImg,
    title: t("Handwriting development", "கையெழுத்துப் பயிற்சி"),
    text: t(
      "Regular guidance for neat, clear handwriting in Tamil and English.",
      "தமிழிலும் ஆங்கிலத்திலும் அழகான, தெளிவான கையெழுத்துக்கான பயிற்சி."
    ),
  },
  {
    icon: personalityDevImg,
    title: t("Personality development", "ஆளுமை வளர்ச்சி"),
    text: t(
      "Activities that build confidence, discipline, leadership and positive thinking.",
      "தன்னம்பிக்கை, ஒழுக்கம், தலைமைப் பண்பு, நேர்மறைச் சிந்தனையை வளர்க்கும் செயல்பாடுகள்."
    ),
  },
];


export const weekdayBlocks = [
  { minutes: 20, color: "#f2b34c", title: t("Spoken English practice", "ஆங்கிலப் பேச்சுப் பயிற்சி") },
  { minutes: 30, color: "#8fc6d0", title: t("Homework support", "வீட்டுப்பாட உதவி") },
  { minutes: 40, color: "#f29a94", title: t("Academic learning", "பள்ளிப் பாடக் கற்றல்") },
];

export const weekendItems: T[] = [
  t("Communication skills program", "தொடர்புத் திறன் நிகழ்ச்சி"),
  t("Reading practice", "வாசிப்புப் பயிற்சி"),
  t("Public speaking", "மேடைப் பேச்சு"),
  t("Presentation activities", "விளக்கக்காட்சிச் செயல்பாடுகள்"),
  t("Confidence-building activities", "தன்னம்பிக்கைச் செயல்பாடுகள்"),
  t("Personality development", "ஆளுமை வளர்ச்சி"),
];

export const leaders = [
  {
    name: "S.M. Khaja Mohideen", photo: "khaja",
    role: t("Founder and lead English trainer", "நிறுவனர் மற்றும் தலைமை ஆங்கிலப் பயிற்றுநர்"),
    qualification: "M.Com., M.A. (English), PGDSE, B.Ed., D.A.T.",
    experience: t("15+ years", "15+ ஆண்டுகள்"),
    bio: t("An English fluency guide with over 15 years of teaching. He helps students improve fluency, grammar, pronunciation, vocabulary and communication through simple, activity-based methods.", "15 ஆண்டுகளுக்கும் மேலான கற்பித்தல் அனுபவம் கொண்ட ஆங்கிலச் சரள வழிகாட்டி. எளிய, செயல்பாடு சார்ந்த முறைகளில் பயிற்சி அளிக்கிறார்."),
    skills: ["Spoken English", "English grammar", "Phonetics", "Reading and pronunciation", "Vocabulary", "Activity-based learning"],
    image:[mr_kaja_photo],
  },
  {
    name: "R. Mohamed Uvaiz", photo: "uvaiz",
    role: t("Chief student coordinator", "தலைமை மாணவர் ஒருங்கிணைப்பாளர்"),
    qualification: "B.Com., MBA",
    experience: null,
    bio: t("Supports students through guidance, communication coaching, motivation, public speaking and personality development. He also leads the academy's social media and marketing.", "வழிகாட்டுதல், தொடர்புத் திறன் பயிற்சி, ஊக்குவிப்பு, மேடைப் பேச்சு, ஆளுமை வளர்ச்சி மூலம் மாணவர்களுக்கு உதவுகிறார். அகாடமியின் சமூக ஊடகப் பணிகளையும் கவனிக்கிறார்."),
    skills: ["Student support", "Communication coach", "Public speaker", "Motivational speaker", "Personality trainer", "Social media", "Performance marketing", "Event coordination"],
    image:[mr_uvaiz_photo],
  },
];

export const teachers = [
  { name: "Ms. Zulfa Nisa", photo: "zulfa", qualification: "M.Com.", experience: t("1 year", "1 ஆண்டு"), subjects: ["Social Science", "Tamil", "Handwriting", "Reading"], bio: t("Social Science tutor and dual-language educator focused on Tamil literacy and English and Tamil handwriting.", "தமிழ் எழுத்தறிவு மற்றும் இருமொழிக் கையெழுத்தில் கவனம் செலுத்தும் சமூக அறிவியல் ஆசிரியர்.") },
  { name: "Ms. S. Jannathul Thasnim", photo: "thasnim", qualification: "BCA", experience: t("1 year", "1 ஆண்டு"), subjects: ["Elementary Maths", "Science", "Tamil", "Handwriting", "Reading"], bio: t("Primary educator who makes Maths and Science simple while building Tamil literacy and handwriting.", "கணிதம், அறிவியலை எளிமையாகக் கற்பிக்கும் தொடக்கநிலை ஆசிரியர்.") },
  { name: "Ms. Ramalan Athika", photo: "athika", qualification: null, experience: t("½ year", "½ ஆண்டு"), subjects: ["Mathematics", "Problem solving", "Calculation", "Logical thinking"], bio: t("Mathematics educator who simplifies hard ideas through step-by-step guidance and structured practice.", "படிப்படியான வழிகாட்டுதலால் கடினமான கணிதக் கருத்துகளை எளிதாக்குகிறார்.") },
  { name: "Mrs. Ahamed Sireen N", photo: "sireen", qualification: "B.Sc. Chemistry, B.Ed.", experience: null, subjects: ["English", "Maths", "English through Tamil", "Basic grammar", "Spoken English", "History"], bio: t("Bilingual educator who explains English and History through Tamil while building grammar and speaking confidence.", "ஆங்கிலம், வரலாற்றைத் தமிழ் வழியாக விளக்கும் இருமொழி ஆசிரியர்.") },
];

export const galleryFilters = [
  { key: "all", label: t("All", "அனைத்தும்") },
  { key: "classroom", label: t("Classroom", "வகுப்பறை") },
  { key: "spoken", label: t("Spoken English", "ஆங்கிலப் பேச்சு") },
  { key: "reading", label: t("Reading", "வாசிப்பு") },
  { key: "speaking", label: t("Public speaking", "மேடைப் பேச்சு") },
  { key: "presentation", label: t("Presentations", "விளக்கக்காட்சி") },
  { key: "events", label: t("Events", "நிகழ்வுகள்") },
  { key: "group", label: t("Group discussion", "குழு விவாதம்") },
];

export const gallery = [
  { photo: "classroom", image: academicTuitionImg.src, cat: "classroom", icon: "book", title: t("Classroom learning", "வகுப்பறைக் கற்றல்") },
  { photo: "spoken", image: spokenEnglishImg.src, cat: "spoken", icon: "speech", title: t("Spoken English practice", "ஆங்கிலப் பேச்சுப் பயிற்சி") },
  { photo: "reading", image: readingPracticeImg.src, cat: "reading", icon: "glasses", title: t("Reading activity", "வாசிப்புச் செயல்பாடு") },
  { photo: "speaking", image: publicSpeakingImg.src, cat: "speaking", icon: "mic", title: t("Public speaking session", "மேடைப் பேச்சு அமர்வு") },
  { photo: "presentation", image: communicationImg.src, cat: "presentation", icon: "chat", title: t("Student presentation", "மாணவர் விளக்கக்காட்சி") },
  { photo: "event", image: personalityDevImg.src, cat: "events", icon: "star", title: t("Academy event", "அகாடமி நிகழ்வு") },
  { photo: "handwriting", image: handwritingImg.src, cat: "classroom", icon: "pen", title: t("Handwriting practice", "கையெழுத்துப் பயிற்சி") },
  { photo: "discussion", image: group_discussion.src, cat: "group", icon: "chat", title: t("Group discussion", "குழு விவாதம்") },
];

export const grades = ["LKG", "UKG", ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)];
