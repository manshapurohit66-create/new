// js/data.js

export const APP_DATA = {
  events: [
    {
      id: "ev-01",
      title: "Amoraj Community Marathon 2026",
      category: "upcoming",
      date: "September 15, 2026",
      time: "06:00 AM - 11:00 AM",
      location: "City Central Park, Main Arena",
      description: "Join thousands of runners in our annual community marathon promoting fitness, health, and togetherness. All ages and fitness levels are welcome. Choice of 5K, 10K, and Half Marathon.",
      image: "assets/images/marathon.png",
      fee: "Free (Registration required)",
      capacity: "5,000 participants",
      spotsLeft: 840,
    },
    {
      id: "ev-02",
      title: "Grassroots Football Championship",
      category: "upcoming",
      date: "October 10-12, 2026",
      time: "09:00 AM - 05:00 PM",
      location: "Metro Sports Complex",
      description: "A premier youth football tournament for local schools and clubs. Discovering emerging talent and promoting teamwork, leadership, and competitive spirit.",
      image: "assets/images/football.png",
      fee: "$10 per team",
      capacity: "32 Teams",
      spotsLeft: 6,
    },
    {
      id: "ev-03",
      title: "Amoraj Corporate Basketball Cup",
      category: "upcoming",
      date: "November 5-8, 2026",
      time: "06:00 PM - 09:00 PM",
      location: "Downtown Indoor Arena",
      description: "Connecting local businesses and corporate teams through healthy athletic competition and networking. Promote team building outside the office.",
      image: "assets/images/basketball.png",
      fee: "$250 per team",
      capacity: "16 Teams",
      spotsLeft: 3,
    },
    {
      id: "ev-04",
      title: "Youth Track & Field Championship 2026",
      category: "past",
      date: "May 18, 2026",
      location: "National Athletics Stadium",
      description: "A showcase of speed and endurance for students aged 12-18. Several records were broken in high jump and 100m sprint.",
      image: "assets/images/track_field.png",
      highlights: "Over 500 student athletes participated, representing 24 local schools. 12 medals were awarded to outstanding emerging athletes.",
    },
    {
      id: "ev-05",
      title: "Summer Volleyball Open 2026",
      category: "past",
      date: "June 2-3, 2026",
      location: "Golden Beach Arena",
      description: "The ultimate beach volleyball showdown of the summer. High energy matches, beach vibes, and spectacular team plays.",
      image: "assets/images/volleyball.png",
      highlights: "40 teams competed. Team 'Vortex' clinched the title in a thrilling 3-set finale.",
    }
  ],
  athletes: [
    {
      id: "ath-01",
      name: "Sarah Jenkins",
      sport: "Track & Field (Sprinting)",
      age: 17,
      story: "Sarah started training with Amoraj Sport's Grassroots program at age 14. Initially competing in local school meets, she received specialized coaching and equipment support from our initiatives. This year, Sarah set a new regional record of 11.82 seconds in the 100m Under-18 sprint, earning a full collegiate athletic scholarship.",
      achievements: [
        "Regional 100m U-18 Gold Medalist (2026)",
        "State Athletics Championship Silver Medal (2026)",
        "Amoraj Emerging Talent of the Year (2025)"
      ],
      image: "assets/images/sarah.png",
      featured: true,
      quote: "Amoraj Sport believed in me when I didn't even have shoes to run in. They didn't just build a runner; they built my future."
    },
    {
      id: "ath-02",
      name: "Marcus Chen",
      sport: "Basketball",
      age: 19,
      story: "Marcus joined the Amoraj Community League in 2023. Known for his exceptional court vision and leadership, Marcus was mentored by senior coaches in our program. He recently led the Metro Under-21 team to their first state championship and has been scouted for the national developmental squad.",
      achievements: [
        "State U-21 Tournament MVP (2026)",
        "Most Assists in Regional Cup (2025)",
        "Led team to 18 consecutive wins"
      ],
      image: "assets/images/marcus.png",
      featured: false,
      quote: "Teamwork isn't just a tactic; it's a way of living. Amoraj taught me that on and off the court."
    },
    {
      id: "ath-03",
      name: "Elena Rostova",
      sport: "Swimming",
      age: 16,
      story: "Elena overcame a severe knee injury in 2024 to return to the pool. Guided by Amoraj's athlete rehabilitation support partners, she trained relentlessly to qualify for the national championships, winning bronze in the 200m butterfly.",
      achievements: [
        "National Junior Bronze Medalist - 200m Butterfly (2026)",
        "Regional Comeback Athlete of the Year (2025)"
      ],
      image: "assets/images/elena.png",
      featured: false,
      quote: "The water doesn't know your age, it only knows your effort. I'm grateful for the community that stood by me."
    }
  ],
  gallery: [
    { id: "gal-01", image: "assets/images/gal_marathon_start.png", title: "Marathon Start Line", category: "marathons" },
    { id: "gal-02", image: "assets/images/gal_football_goal.png", title: "Championship Winning Goal", category: "tournaments" },
    { id: "gal-03", image: "assets/images/gal_medal_ceremony.png", title: "U-18 Medal Ceremony", category: "community" },
    { id: "gal-04", image: "assets/images/gal_kids_camp.png", title: "Youth Sports Clinic", category: "community" },
    { id: "gal-05", image: "assets/images/gal_basketball_dunk.png", title: "Final Match Slam Dunk", category: "tournaments" },
    { id: "gal-06", image: "assets/images/gal_warmup.png", title: "Pre-race Group Warmup", category: "marathons" }
  ],
  blog: [
    {
      id: "blog-01",
      title: "Building Champions: The Power of Grassroots Sports Programs",
      category: "Youth Sports",
      date: "June 10, 2026",
      summary: "Grassroots sports are about more than just finding the next superstar. They are crucial for building character, health, and a sense of community in our youth.",
      content: `Grassroots sports programs are the foundation of a healthy sporting culture. While elite-level professional sports capture our attention, the real transformation happens in local parks, community centers, and school fields. At Amoraj Sport, we believe that every child deserves the opportunity to play, fail, learn, and grow through sports.
      
      Participating in sports from a young age develops critical life skills:
      1. **Resilience**: Learning to lose, stand back up, and try again.
      2. **Cooperation**: Understanding that success is a team effort.
      3. **Health**: Formulating active habits that last a lifetime.
      
      Our grassroots initiatives provide free coaching clinics, equipment, and tournament exposure to communities that would otherwise lack access. The results speak for themselves—not just in trophies, but in confident, healthy youths.`,
      author: "Coach Dave Miller",
      readTime: "4 min read"
    },
    {
      id: "blog-02",
      title: "5 Training Tips for Your Next Half Marathon",
      category: "Fitness",
      date: "May 24, 2026",
      summary: "Preparing for the upcoming Amoraj Community Marathon? Our head running coach shares key advice on pacing, nutrition, and mental strength.",
      content: `With the Amoraj Community Marathon approaching this September, runners of all levels are ramping up their mileage. Whether you are running your first 5K or aiming for a personal best in the Half Marathon, preparation is key. Here are five essential tips from our training staff:
      
      1. **Build Mileage Progressively**: Do not increase your weekly mileage by more than 10% per week to avoid overuse injuries.
      2. **Prioritize Active Recovery**: Rest days are when your body repairs and gets stronger. Incorporate stretching, yoga, and foam rolling.
      3. **Simulate Race-day Nutrition**: Train with the gels, hydration mixes, and breakfast you plan to use on race day.
      4. **Master the Long Run**: Make your weekly long run slow and steady. It's about time on your feet, not speed.
      5. **Mental Pacing**: Divide the race into sections. Focus on completing one section at a time rather than thinking of the total distance.`,
      author: "Elena Petrova, Head Athletics Trainer",
      readTime: "5 min read"
    },
    {
      id: "blog-03",
      title: "Sponsorship in Sports: A Partnership for Social Impact",
      category: "Partnerships",
      date: "April 15, 2026",
      summary: "How modern sports sponsorship is shifting from simple brand placement to active community engagement and shared corporate values.",
      content: `Historically, sports sponsorship was transactional: a brand paid money, and their logo went on a jersey. Today, the landscape is shifting towards 'purpose-driven partnership'.
      
      Sponsors want to know how their investment benefits the community. Amoraj Sport offers partner packages that directly tie corporate support to tangible social impact, such as sponsoring a local school's tournament fees or funding athletic equipment for underprivileged youths.
      
      When brands align with our mission of community wellness and sports accessibility, they build authentic relationships with their audience. It's a win-win: businesses achieve their corporate social responsibility (CSR) goals, and our communities gain the resources to thrive.`,
      author: "Arthur Vance, Director of Partnerships",
      readTime: "6 min read"
    }
  ],
  partners: {
    tiers: [
      { name: "Title Sponsor", minCost: 10000, benefits: ["Primary logo positioning on all jerseys and event banners", "Dedicated press release and social media campaign", "Speaking slot at all tournament opening ceremonies", "Complimentary corporate team entry (up to 4 teams)", "Full-page ad in event booklets"] },
      { name: "Gold Partner", minCost: 5000, benefits: ["Secondary logo positioning on event banners and websites", "Mentions in all press releases and social media posts", "Complimentary corporate team entry (up to 2 teams)", "Half-page ad in event booklets", "Product sampling booth at event arenas"] },
      { name: "Silver Partner", minCost: 2500, benefits: ["Logo on event banners and website partner page", "Group social media acknowledgment", "Complimentary corporate team entry (1 team)", "Quarter-page ad in event booklets"] },
      { name: "Community Supporter", minCost: 1000, benefits: ["Logo listed on partner page", "Standard social media thank-you post", "Promotional material placement in athlete event bags"] }
    ],
    list: [
      { name: "Apex Athletics", logoText: "APEX", type: "Corporate" },
      { name: "Metro City Council", logoText: "METRO", type: "Government" },
      { name: "Youth First Foundation", logoText: "YOUTH1ST", type: "Non-profit" },
      { name: "HydraMax Drinks", logoText: "HYDRAMAX", type: "Corporate" },
      { name: "Summit Medical Group", logoText: "SUMMIT", type: "Medical Partner" },
      { name: "Star Sports Academy", logoText: "STAR SPORTS", type: "Educational" }
    ]
  }
};
