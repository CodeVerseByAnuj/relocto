/**
 * Starter "About Us" page, inserted by `npm run db:seed` when a page with the
 * same slug does not exist yet. After that the admin panel (/admin/about) is
 * the source of truth. The history timeline and logos are left empty on
 * purpose: they need real company facts, added from the admin panel.
 */
export const DEFAULT_ABOUT_PAGES = [
  {
    slug: "our-story",
    title: "Our Story",
    heroDescription:
      "A Delhi-based moving company, started in 2017 by people who had already spent years in the relocation business.",
    introEyebrow: "About Relocato",
    introHeading: "Moving Families and Businesses Since 2017",
    introBody: [
      "Relocato Global opened in Delhi in 2017, but the people behind it were not new to moving. Before starting the company, they had spent years in the relocation industry, packing homes, shifting offices, and seeing first-hand how a move can go wrong: a vague quote that doubles on moving day, a fragile box packed carelessly, a truck that arrives late with no one to call. Together, that adds up to more than 17 years of experience, and we started Relocato to do things differently.",
      "We began with a small crew. Today we are a team of 350+ people, including surveyors, packers, drivers, and move coordinators, and we handle relocations in every part of India. We move households, offices, and vehicles, and help families and employees relocating abroad.",
      "The way we work hasn't changed as we've grown. We visit or video-survey your home before we quote, so the price we give you is the price you pay. Our crews are trained to pack properly, not quickly. And every move has one coordinator who knows your details and answers your calls, from the first visit to the last box.",
    ].join("\n\n"),
    introImageUrl: "/images/service1.png",
    valuesTitle: "Our Mission, Our Drive",
    values: [
      {
        title: "Reliability",
        description:
          "We plan every move in detail and keep to the schedule we commit to.",
      },
      {
        title: "Transparency",
        description:
          "Clear quotes, clear timelines, and honest updates at every stage.",
      },
      {
        title: "Care",
        description:
          "We handle every shipment as if the belongings were our own.",
      },
      {
        title: "Accountability",
        description:
          "One point of contact owns your move from survey to delivery.",
      },
    ],
    vision:
      "To be the relocation partner that families and companies trust first, in India and wherever they move next.",
    mission:
      "To deliver professionally coordinated relocation experiences with maximum peace of mind and minimum disruption.",
    statsTitle: "Our Journey in Numbers",
    stats: [
      { value: "2017", label: "Established" },
      { value: "17+", label: "Years Industry Experience" },
      { value: "350+", label: "Team Members & Experts" },
    ],
    showTestimonials: true,
  },
];
