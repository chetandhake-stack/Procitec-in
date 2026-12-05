type Topic = {
  id?: string;
  title: string;
  text: string;
  link: { label: string; href: string };
};

type Section = {
  slug: string;
  label: string;
  title: string;
  intro: string;
  topics: Topic[];
};

export const sections: Section[] = [
  {
    slug: "about", label: "About", title: "Procitec Solutions Pvt Ltd",
    intro: "Based in Pune, Procitec works with industrial teams on energy monitoring, connected equipment and asset management.",
    topics: [
      { title: "Connecting equipment", text: "Our work brings field devices and software together so teams can see how equipment is operating.", link: { label: "Explore applications", href: "/apps/" } },
      { title: "Supporting plant teams", text: "We work with the people who use the readings, plan maintenance and respond when equipment needs attention.", link: { label: "Discuss your project", href: "/contact/" } },
      { title: "Working with Procitec", text: "Tell us about your operating environment, the equipment involved and what you would like to measure or manage.", link: { label: "Contact our team", href: "/contact/" } },
    ],
  },
];
