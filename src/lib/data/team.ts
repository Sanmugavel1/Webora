export interface TeamMember {
  name: string;
  /** Oversized word set behind the portrait. */
  display: string;
  owns: string[];
  role: string;
  quote: string;
  bio: string;
  /** Personal site, shown as a button on the team profile. */
  portfolio?: string;
  /** Set once a real headshot is available — see TeamCard for the placeholder it falls back to. */
  photo?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Sanmugavel B",
    display: "SANMUGAVEL",
    owns: ["Architecture, end to end", "A fast, reliable build", "Sites that keep working after launch"],
    role: "Co-Founder / Tech Lead",
    quote:
      "“We don’t just ship code, we build the engine your business runs on.”",
    bio: "Owns the architecture end to end — from a fast, reliable build to a site that keeps working long after launch.",
    photo: "/team/sanmugavel.jpg",
    portfolio: "https://sanmugavelportfolio.vercel.app",
  },
  {
    name: "Naveen",
    display: "NAVEEN",
    owns: ["The first conversation", "Understanding your business", "Making sure the build fits it"],
    role: "Co-Founder / Outreach & Engagement",
    quote:
      "“The best websites start with listening — understand the business first, then build.”",
    bio: "The first conversation with every client, making sure what we build actually fits how their business works.",
    photo: "/team/naveen.jpg",
  },
];
