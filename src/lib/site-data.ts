import { ROUTES } from "@/lib/routes";
import type {
  ApproachPillar,
  AudienceLink,
  CareerBenefit,
  CareerRoleItem,
  DailyRoutineStep,
  GlanceItem,
  LeadershipProfile,
  NumberedPoint,
  PaceItem,
  PromiseItem,
  RegistrationStep,
  ValueItem,
} from "@/types/content";

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const CORE_VALUES: readonly ValueItem[] = [
  {
    id: "dignity",
    title: "Dignity",
    description:
      "Every young person is treated with respect, listened to and involved in decisions about their life.",
    practice:
      "Weekly house meetings where young people shape menus, activities and house rules.",
    icon: "crown",
  },
  {
    id: "belonging",
    title: "Belonging",
    description:
      "A real home with routines, celebrations and people who stay, not a placement that feels temporary.",
    practice:
      "Birthdays, cultural festivals and achievements marked the way a family would.",
    icon: "crown",
  },
  {
    id: "stability",
    title: "Stability",
    description:
      "Consistent, well-trained carers and clear boundaries, so children can relax and begin to trust.",
    practice: "A small, permanent core team and a key worker for every young person.",
    icon: "crown",
  },
  {
    id: "ambition",
    title: "Ambition",
    description:
      "High hopes for education, hobbies and futures, with the support to reach them.",
    practice:
      "Personal goals reviewed monthly, from swimming lessons to college applications.",
    icon: "crown",
  },
] as const;

/** Edit these as registration moves. Remove the whole strip on registration day. */
export const REGISTRATION_STEPS: readonly RegistrationStep[] = [
  { id: "company", label: "Company formed", status: "complete", statusLabel: "Complete" },
  { id: "home", label: "Home secured", status: "complete", statusLabel: "Complete" },
  { id: "manager", label: "Registered Manager", status: "in-progress", statusLabel: "In progress" },
  { id: "application", label: "Ofsted application", status: "next", statusLabel: "Next" },
  { id: "granted", label: "Registration granted", status: "upcoming", statusLabel: "Coming soon" },
] as const;

export const PROMISES: readonly PromiseItem[] = [
  {
    id: "room",
    lead: "A room of your own,",
    detail: "decorated your way from the day you arrive.",
  },
  {
    id: "adults",
    lead: "Adults who stay,",
    detail: "with a key worker who knows you and a small, steady team.",
  },
  {
    id: "voice",
    lead: "A voice that counts,",
    detail: "in house meetings, your care plan and everyday choices.",
  },
  {
    id: "heritage",
    lead: "Your heritage celebrated,",
    detail: "from food and faith to language and family history.",
  },
  {
    id: "corner",
    lead: "Someone in your corner,",
    detail: "at school, at health appointments and in every review.",
  },
] as const;

export const HOME_APPROACH_POINTS: readonly NumberedPoint[] = [
  {
    id: "trauma",
    title: "Trauma-informed care",
    description:
      "We will use a therapeutic, PACE-based approach that sees behaviour as communication and responds with patience.",
  },
  {
    id: "education",
    title: "Education and health",
    description:
      "Close work with schools, virtual school heads and health services, so every child has a plan and an advocate.",
  },
  {
    id: "family",
    title: "Family and identity",
    description:
      "Supporting safe family contact and celebrating each child's culture, faith and heritage.",
  },
] as const;

export const AUDIENCE_LINKS: readonly AudienceLink[] = [
  {
    id: "authorities",
    eyebrow: "Local authorities",
    title: "Commissioners and placement teams",
    description:
      "Our model of care, the needs we plan to support and where we are in registration.",
    linkLabel: "Talk to us",
    href: ROUTES.CONTACT,
  },
  {
    id: "professionals",
    eyebrow: "Professionals",
    title: "Social workers, schools and therapists",
    description:
      "How we will work with you as partners around each young person.",
    linkLabel: "Our approach",
    href: ROUTES.OUR_APPROACH,
  },
  {
    id: "careers",
    eyebrow: "Careers",
    title: "People who want to make a difference",
    description: "Founding roles, training and a values-led team culture.",
    linkLabel: "See roles",
    href: ROUTES.CAREERS,
  },
] as const;

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const NAME_MEANINGS = [
  {
    id: "crowned",
    title: "Crowned",
    description:
      "Every child has worth. We treat each young person with the dignity, care and high expectations we would want for our own children, and help them see that worth in themselves.",
  },
  {
    id: "heritage",
    title: "Heritage",
    description:
      "Every child has a story. We honour each young person's family, culture, faith and identity, and help them carry their history forward with pride.",
  },
] as const;

export const LEADERSHIP_PROFILES: readonly LeadershipProfile[] = [
  {
    id: "founder",
    name: "[Name]",
    role: "Founder and Responsible Individual",
    photoLabel: "Founder photo",
    bio: "[Two-line bio: background, qualifications, what they bring.]",
  },
  {
    id: "manager",
    name: "[Name]",
    role: "Registered Manager (proposed)",
    photoLabel: "Registered Manager photo",
    bio: "[Level 5 Diploma, years in residential care, approach to leading a team.]",
  },
  {
    id: "adviser",
    name: "[Name]",
    role: "[Director / Clinical adviser]",
    photoLabel: "Director or adviser photo",
    bio: "[Optional third profile. Remove the card if not needed.]",
  },
] as const;

export const HOME_FACTS: readonly GlanceItem[] = [
  { value: "[N]", label: "bedrooms, each a private space" },
  { value: "[8–17]", label: "planned age range" },
  { value: "[x] mins", label: "to local schools and parks" },
  { value: "2026", label: "founded" },
] as const;

/* ------------------------------------------------------------------ */
/* Our approach                                                        */
/* ------------------------------------------------------------------ */

export const PACE_ITEMS: readonly PaceItem[] = [
  {
    id: "playfulness",
    letter: "P",
    title: "Playfulness",
    description:
      "Lightness and fun that help a child feel relaxed, connected and enjoyed.",
  },
  {
    id: "acceptance",
    letter: "A",
    title: "Acceptance",
    description:
      "Accepting a young person's feelings without judgement, even while setting boundaries on behaviour.",
  },
  {
    id: "curiosity",
    letter: "C",
    title: "Curiosity",
    description:
      "Wondering together about what sits behind behaviour, instead of jumping to blame.",
  },
  {
    id: "empathy",
    letter: "E",
    title: "Empathy",
    description:
      "Showing a child we feel with them, so they are never alone with hard emotions.",
  },
] as const;

export const DAILY_ROUTINE_STEPS: readonly DailyRoutineStep[] = [
  {
    id: "morning",
    timeOfDay: "Morning",
    title: "A calm start",
    summary: "Breakfast together, help getting ready and a lift or walk to school.",
  },
  {
    id: "daytime",
    timeOfDay: "Daytime",
    title: "Learning",
    summary:
      "School or tailored education, with staff in close contact with teachers.",
  },
  {
    id: "after-school",
    timeOfDay: "After school",
    title: "Doing what they love",
    summary: "Homework support, clubs, sport, music and time with friends.",
  },
  {
    id: "evening",
    timeOfDay: "Evening",
    title: "Family-style evenings",
    summary: "Cooking and eating together, catch-ups, films and a settled bedtime.",
  },
] as const;

export const APPROACH_PILLARS: readonly ApproachPillar[] = [
  {
    id: "education",
    title: "Education",
    description:
      "We will champion every child's learning, working with schools and the Virtual School to make sure each young person has a Personal Education Plan and someone fighting their corner.",
    tags: [
      "Daily homework time",
      "attendance at parents’ evenings",
      "quiet study space",
      "celebrating every achievement",
    ],
  },
  {
    id: "health",
    title: "Health and wellbeing",
    description:
      "Each young person will be registered with a local GP, dentist and optician, with access to therapeutic support where it is needed.",
    tags: [
      "Health assessments",
      "CAMHS links",
      "healthy meals planned with young people",
      "exercise and outdoor time",
    ],
  },
  {
    id: "identity",
    title: "Family, culture and identity",
    description:
      "Where it is safe and agreed in care plans, we will support contact with family and friends, and celebrate each child's culture, faith and heritage.",
    tags: [
      "Contact arrangements",
      "life story work",
      "cultural food and festivals",
      "faith practice supported",
    ],
  },
] as const;

export const HOME_AT_A_GLANCE: readonly GlanceItem[] = [
  { label: "Home type", value: "[Small group home, e.g. 3 beds]" },
  { label: "Age range", value: "[e.g. 8 to 17 years]" },
  { label: "Gender", value: "[Mixed / single gender]" },
  {
    label: "Needs we plan to meet",
    value: "[Emotional and behavioural difficulties, attachment needs]",
  },
  { label: "Staffing", value: "[Ratio, waking or sleep-in nights]" },
  { label: "Statement of purpose", value: "Published here once registered" },
] as const;

/* ------------------------------------------------------------------ */
/* Careers                                                             */
/* ------------------------------------------------------------------ */

export const CAREER_BENEFITS: readonly CareerBenefit[] = [
  {
    id: "shape",
    title: "Shape it from day one",
    description: "Founding staff help set the culture, routines and feel of the home.",
  },
  {
    id: "qualifications",
    title: "Funded qualifications",
    description:
      "Level 3 Diploma for all care staff, Level 5 pathway for senior team members.",
  },
  {
    id: "training",
    title: "Therapeutic training",
    description: "PACE and trauma-informed practice training before you start.",
  },
  {
    id: "supervision",
    title: "Proper supervision",
    description:
      "Regular one-to-one supervision, reflective practice and an open-door management team.",
  },
  {
    id: "pay",
    title: "Fair pay and rotas",
    description: "[Pay range], paid sleep-ins and rotas planned well in advance.",
  },
  {
    id: "wellbeing",
    title: "Wellbeing that matters",
    description: "[Employee assistance programme, birthday leave, team days].",
  },
] as const;

export const FOUNDING_ROLES: readonly CareerRoleItem[] = [
  {
    id: "registered-manager",
    title: "Registered Manager",
    summary: "Lead the home, the team and our Ofsted registration.",
    requirements:
      "Full time · Level 5 Diploma (or working towards) · 2+ years residential management",
  },
  {
    id: "deputy-manager",
    title: "Deputy Manager",
    summary: "Support the manager and lead shifts with warmth and structure.",
    requirements: "Full time · Level 3 Diploma · residential experience",
  },
  {
    id: "senior-support-worker",
    title: "Senior Residential Support Worker",
    summary: "Guide the shift team and act as key worker.",
    requirements: "Full time · Level 3 Diploma",
  },
  {
    id: "support-worker",
    title: "Residential Support Worker",
    summary: "Be the steady, caring adult a young person needs.",
    requirements: "Full or part time · training provided",
  },
] as const;

export const SAFER_RECRUITMENT_CHECKS: readonly string[] = [
  "Enhanced DBS with barred list check",
  "Two references, including your last employer",
  "Full employment history with gaps explained",
  "Right to work and ID checks",
  "Values-based interview",
  "Verified qualifications",
] as const;
