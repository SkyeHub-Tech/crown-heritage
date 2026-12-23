import ourRegistrationJourneyImage from "@/images/newsletters/our-registration-journey.svg";
import designingBedroomsImage from "@/images/newsletters/designing-bedrooms.svg";
import buildingOurFoundingTeamImage from "@/images/newsletters/building-our-founding-team.svg";
import whyWeChosePaceImage from "@/images/newsletters/why-we-chose-pace.svg";
import linksWithLocalSchoolsClubsServicesImage from "@/images/newsletters/links-with-local-schools-clubs-services.svg";
import trainingBeforeDayOneImage from "@/images/newsletters/training-before-day-one.svg";
import type { NewsletterCategory, NewsletterPost } from "@/types/content";

export const NEWSLETTER_CATEGORIES: readonly NewsletterCategory[] = [
  "Updates",
  "Our home",
  "Our approach",
  "Careers",
  "Community",
  "Team",
] as const;

/** Newest first. The first post is shown as the featured story. */
export const NEWSLETTER_POSTS: readonly NewsletterPost[] = [
  {
    slug: "our-registration-journey",
    category: "Updates",
    date: "12 December 2026",
    readTime: "4 min read",
    title: "Our registration journey: where we are and what comes next",
    excerpt:
      "An honest look at the steps to registration with Ofsted, what we have done so far and what still lies ahead.",
    photoLabel: "Illustration: paperwork and a cup of tea on a desk",
    image: ourRegistrationJourneyImage,
    author: "[author name or team]",
    caption: "Image caption goes here. Illustrative image.",
    body: [
      {
        type: "p",
        text: "When we started Crowned Heritage, we promised ourselves we would be open about every step. Registration with Ofsted is a careful, thorough process, and rightly so. Here is where we are.",
      },
      { type: "h2", text: "What we have done so far" },
      {
        type: "p",
        text: "Crowned Heritage Ltd is formed, our home in [County] is secured, and we have written our Statement of Purpose, safeguarding policies and our model of care. [Update with real milestones.]",
      },
      {
        type: "quote",
        text: "We would rather open well than open fast. Every step is about being ready for the young people who will live here.",
      },
      { type: "h2", text: "What happens next" },
      {
        type: "p",
        text: "Our next step is confirming our Registered Manager and submitting our application. Ofsted will then review our plans, interview our leadership team and visit the home before making a decision.",
      },
      {
        type: "list",
        items: [
          "Confirm our Registered Manager",
          "Submit our application to Ofsted",
          "Fit person interviews and a registration visit",
          "Registration decision",
        ],
      },
      { type: "h2", text: "How you can stay involved" },
      {
        type: "links",
        before:
          "If you are a local authority, a professional or someone who would like to work with us, we would love to hear from you. You can ",
        middle: " or ",
        after: ".",
      },
    ],
  },
  {
    slug: "designing-bedrooms",
    category: "Our home",
    date: "28 November 2026",
    readTime: "3 min read",
    title: "Designing bedrooms young people will want to come home to",
    excerpt:
      "Soft colours, good storage and space to make it their own. How we are planning every room around the young person.",
    photoLabel: "Illustration: a bright, empty bedroom",
    image: designingBedroomsImage,
    author: "[author name or team]",
    caption: "Image caption goes here. Illustrative image.",
    body: [
      {
        type: "p",
        text: "A bedroom is the one place in a home that is entirely yours. We are planning every room so a young person can arrive to a space that already feels welcoming, and then make it their own.",
      },
      { type: "h2", text: "Soft, calm and personal" },
      {
        type: "p",
        text: "We will start with warm, neutral colours and good lighting, then invite each young person to choose bedding, posters and colours that say something about who they are.",
      },
      { type: "h2", text: "Space to keep things safe" },
      {
        type: "p",
        text: "Good storage matters more than people expect. Every bedroom will have somewhere to keep treasured belongings, school things and the small objects that make a place feel like home.",
      },
    ],
  },
  {
    slug: "building-our-founding-team",
    category: "Careers",
    date: "14 November 2026",
    readTime: "3 min read",
    title: "We are building our founding team",
    excerpt:
      "From Registered Manager to residential support workers, here is who we are looking for and why it is a special time to join.",
    photoLabel: "Illustration: team around a table, faces not shown",
    image: buildingOurFoundingTeamImage,
    author: "[author name or team]",
    caption: "Image caption goes here. Illustrative image.",
    body: [
      {
        type: "p",
        text: "We are bringing together a small founding team of warm, skilled people. Start dates will follow registration, but we are talking to people now so the team can grow together before the home opens.",
      },
      { type: "h2", text: "Who we are looking for" },
      {
        type: "list",
        items: [
          "A Registered Manager",
          "Deputy managers",
          "Senior residential support workers",
          "Residential support workers",
        ],
      },
      { type: "h2", text: "Why it is a special time to join" },
      {
        type: "p",
        text: "Founding staff help set the culture, routines and feel of the home. That is a rare chance to shape something from day one.",
      },
    ],
  },
  {
    slug: "why-we-chose-pace",
    category: "Our approach",
    date: "30 October 2026",
    readTime: "4 min read",
    title: "Why we chose PACE as the heart of our care",
    excerpt:
      "Playfulness, acceptance, curiosity and empathy. What these four words will mean in everyday life at Crowned Heritage.",
    photoLabel: "Illustration: two mugs on a kitchen table",
    image: whyWeChosePaceImage,
    author: "[author name or team]",
    caption: "Image caption goes here. Illustrative image.",
    body: [
      {
        type: "p",
        text: "Many children in care have lived through experiences no child should. We will see behaviour as communication, and respond with the four attitudes of PACE, developed by Dr Dan Hughes.",
      },
      { type: "h2", text: "What it looks like day to day" },
      {
        type: "list",
        items: [
          "Playfulness: lightness and fun that help a child feel relaxed",
          "Acceptance: accepting feelings, while still setting boundaries",
          "Curiosity: wondering together about what sits behind behaviour",
          "Empathy: showing a child they are never alone with hard emotions",
        ],
      },
    ],
  },
  {
    slug: "links-with-local-schools-clubs-services",
    category: "Community",
    date: "16 October 2026",
    readTime: "3 min read",
    title: "Building links with local schools, clubs and services",
    excerpt:
      "Good care reaches beyond the front door. Meet some of the local partners we are getting to know.",
    photoLabel: "Illustration: a local park or sports field",
    image: linksWithLocalSchoolsClubsServicesImage,
    author: "[author name or team]",
    caption: "Image caption goes here. Illustrative image.",
    body: [
      {
        type: "p",
        text: "Good care reaches beyond the front door. We want young people to feel part of the neighbourhood, with clubs, sport, music and friendships close by.",
      },
      { type: "h2", text: "Who we are getting to know" },
      {
        type: "p",
        text: "We are introducing ourselves to local schools, leisure providers and health services in [County]. [Add partner names once agreed.]",
      },
    ],
  },
  {
    slug: "training-before-day-one",
    category: "Team",
    date: "2 October 2026",
    readTime: "3 min read",
    title: "Training before day one: how we will prepare our staff",
    excerpt:
      "Safeguarding, therapeutic care and first aid. The training every member of our team will complete before they start.",
    photoLabel: "Illustration: training notes and a laptop",
    image: trainingBeforeDayOneImage,
    author: "[author name or team]",
    caption: "Image caption goes here. Illustrative image.",
    body: [
      {
        type: "p",
        text: "Every member of staff will complete safeguarding training before starting, alongside therapeutic care and first aid.",
      },
      { type: "h2", text: "What the programme covers" },
      {
        type: "list",
        items: [
          "Safeguarding and safer working practice",
          "PACE and trauma-informed care",
          "First aid and medication awareness",
          "Reflective practice and supervision",
        ],
      },
    ],
  },
] as const;

export const getNewsletterBySlug = (slug: string): NewsletterPost | undefined =>
  NEWSLETTER_POSTS.find((post) => post.slug === slug);
