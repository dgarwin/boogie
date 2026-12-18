/* =====================================================================
   BOOGIE IN BETHESDA — SITE DATA
   ---------------------------------------------------------------------
   This is the only file you need to edit each month.
   - Add a new entry to MONTHS for each month's beginner series.
   - Add one entry to WEEKS per Tuesday. Unknown lineups can be left
     with `tba: true` and they'll show as "Lineup coming soon".
   Times are 24h "HH:MM". Rooms: "Main Ballroom" or "Solarium Room".
   ===================================================================== */

window.BOOGIE = {
  info: {
    name: "Boogie in Bethesda",
    tagline: "West Coast Swing Tuesday Nights",
    years: "Over 24 years of West Coast Swing social dance fun.",
    blurb:
      "A place with a great learning atmosphere and social vibe where new friendships are made!",
    venue: "Woman's Club of Bethesda",
    address: "5500 Sonoma Rd., Bethesda, MD 20817",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Woman%27s+Club+of+Bethesda+5500+Sonoma+Rd+Bethesda+MD+20817",
    mapsEmbed:
      "https://www.google.com/maps?q=5500+Sonoma+Rd,+Bethesda,+MD+20817&output=embed",
    directions:
      "About 1 mile off Exit 36 of the 495 Beltway, heading towards Bethesda on Old Georgetown Road. We're at the corner of Old Georgetown Road and Sonoma Road — directly across the street from NIH.",
    contactName: "Ken Roesel",
    contactTitle: "Fearless Leader of the Boogie in Bethesda WCS Tuesdays",
    email: "BoogieinBethesda@gmail.com",
    phone: "(703) 282-4187",
    phoneHref: "sms:+17032824187",
    facebook: "https://www.facebook.com/boogie.bethesda/",
    wsdc: "https://www.worldsdc.com/",
  },

  /* A short notice shown in a banner at the top of the site. Set to null to hide. */
  announcement: {
    title: "Price adjustment for 2027",
    short:
      "Starting Tue Jan 5, 2027: $20 workshops & dance · $15 dance only. Student & beginner-series discounts stay.",
    body:
      "We have not had a price increase for 10 years. Unfortunately, due to the growing operational costs in recent years we need to adjust our prices in order to maintain the operation of our event. Our new price structure starting Tuesday Jan 5th, 2027 will be $20 Workshops & Dance and $15 for Dance only. Full-time H.S./Undergrad Student and Beginner Westie Series discounts will still be available. Thanks to all for your support over the years — we at the Boogie hope that you all will continue to do so in the years to come.",
    signoff: "— Ken Roesel, Fearless Leader of the Boogie in Bethesda WCS Tuesdays",
  },

  /* The typical night. Shown in the "How a Tuesday works" strip. */
  typicalNight: [
    { time: "7:30", label: "Lessons begin", detail: "Level 1 series (Solarium) · Level 2 drop-in (Main Ballroom)" },
    { time: "8:15", label: "Second lessons", detail: "L-2 practice session (Solarium) · L-3/4 drop-in (Main Ballroom)" },
    { time: "9:00", label: "Dance social", detail: "Mainline DJ + Power Hour DJ · snacks" },
    { time: "11:30", label: "Last dance", detail: "Thanks for dancing!" },
  ],

  pricing: {
    current: [
      { label: "Regular admission", price: "$15", note: "7:30pm to close — lessons + dance" },
      { label: "H.S. & full-time undergrad students", price: "$10", note: "with student ID" },
      { label: "Beginner monthly series", price: "$40", note: "4-week Level 1 series · buy in week 1 or 2" },
      { label: "1st-time beginners, week 1", price: "FREE", note: "5 leader + 5 follower spots · pre-register" },
    ],
    from2027: {
      starts: "2027-01-05",
      items: [
        { label: "Workshops & dance", price: "$20" },
        { label: "Dance only", price: "$15" },
        { label: "Student & beginner-series discounts", price: "still available" },
      ],
    },
    payment: ["Cash", "Check (payable to DEEP LLC)", "PayPal", "Venmo", "Apple Pay", "Credit cards"],
  },

  levels: [
    {
      id: "L1",
      name: "Level 1 — “Essential Basics”",
      kind: "Monthly progressive series · 1.5 hrs",
      prereq: "None — open to all levels",
      body:
        "Intro to 6-beat basic structures and techniques of WCS: left side pass & under, right side pass & under, push, starter step — plus general concepts and techniques of partner dancing.",
      note:
        "Brand-new dancers can join the series only in weeks 1 & 2. Experienced Level 1 dancers are welcome any time.",
    },
    {
      id: "L2",
      name: "Level 2 — “Beyond Basics”",
      kind: "Weekly drop-in · 7:30–8:10pm",
      prereq:
        "Can execute everyday WCS basics: starter step, left side pass, left side under, right side pass to open/closed, right side under, push.",
      body:
        "6-beat foundational movement variations, intro to 8-beat movement structures, and next-level lead/follow and connection technique for better dancing.",
    },
    {
      id: "L2P",
      name: "L-2 Continued Development & Practice",
      kind: "Weekly drop-in · 8:15–9pm",
      prereq: "Level 2",
      body:
        "Work on the material from the 7:30 L-2 class plus new concepts in a smaller group. Deeper dives into WCS basic concepts, foundational movements and drill work — instructional info, Q&A, music practice, and personal critiques and adjustments.",
    },
    {
      id: "L3",
      name: "Level 3/4 — “Diverse Expressions”",
      kind: "Weekly drop-in · 8:15–9pm",
      prereq:
        "Everything in Level 2 plus the standard whip, some basic variations, and basic rotational movement.",
      body: "Next-level movement, timing variations, and technique development.",
    },
  ],
  levelsDisclaimer:
    "Instructor levels listed (Novice → Champion) are based on accumulated World Swing Dance Council points and are only a partial reflection of an instructor's depth of skills and knowledge. Our class guidelines are not associated with WSDC competitive guidelines and are subject to updates.",

  volunteer: {
    perks: ["Free admission", "Flexible scheduling", "Training provided before you start"],
    roles: [
      { role: "Sound & lighting set-up", time: "6:45–7:30pm", detail: "Light technical skills; consistency in execution is important." },
      { role: "Door check-in", time: "8–9pm & 10–11pm", detail: "Customer service and light computer skills." },
      { role: "Kitchen clean-up", time: "11–11:40pm", detail: "Detailed clean-up skills and system." },
      { role: "Closers — pack up & clean up", time: "11:30pm–12am", detail: "We work focused and fast. Very limited physical demands." },
    ],
  },

  /* One entry per monthly Level 1 beginner series. */
  months: [
    {
      id: "2026-10",
      label: "October 2026",
      color: "#ff6a3d",
      banner: "assets/img/oct-collage.jpg",
      series: { start: "2026-10-06", end: "2026-10-27" },
      register: {
        leaders: "https://partiful.com/e/fLzPjvIxgaft5QX945zA?c=kFQLaoPh",
        followers: "https://partiful.com/e/BIeCcwuqlnGgF7isLecV?c=m6GvT5us",
      },
    },
    {
      id: "2026-11",
      label: "November 2026",
      color: "#e3263a",
      banner: "assets/img/nov-collage.jpg",
      series: { start: "2026-11-03", end: "2026-11-24" },
      register: {
        leaders: "https://partiful.com/e/IqlyHEUXnYjqhkL3CRIu",
        followers: "https://partiful.com/e/FWlPyhhNMHWabyVyIgvT",
      },
    },
    {
      id: "2026-12",
      label: "December 2026",
      color: "#3fc4d9",
      banner: "assets/img/dec-collage.jpg",
      series: { start: "2026-12-01", end: "2026-12-22" },
      register: null,
    },
    {
      id: "2027-01",
      label: "January 2027",
      color: "#c94bff",
      banner: null,
      series: { start: "2027-01-05", end: "2027-01-26" },
      register: null, // "January links available soon"
    },
  ],

  /* One entry per Tuesday. */
  weeks: [
    /* ---------------- OCTOBER 2026 ---------------- */
    {
      date: "2026-10-06", month: "2026-10", week: 1,
      banner: "assets/img/oct-lineup.jpg",
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics “Progressive Series” — Week 1", teachers: ["Kiona Leah", "Toan Trinh"], creds: "WCS Intermediate", note: "New monthly series starts! FREE for 1st-time beginners (pre-register)." },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "WCS Drop-In Class", teachers: ["Ken Roesel", "Lena Pine"], creds: "WCS Champions & Intermediate" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Ken Roesel", "Lena Pine"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "L-3/4 WCS Drop-In Class", teachers: ["Anthony Audin", "Jeselle Clark"], creds: "WCS All-Star & Advanced" },
      ],
      social: { title: "WCS Dance Party", djs: [
        { slot: "Mainline", dj: "DJ Glitter", name: "Helene Horowitz" },
        { slot: "Power Hour", dj: "DJ Ent", name: "Stef Stratakis" } ] },
    },
    {
      date: "2026-10-13", month: "2026-10", week: 2,
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics Progressive Series — Week 2", teachers: ["Kiona Leah", "Aubrey Jumonville"], creds: "WCS Intermediate", note: "Last week 1st-time newcomers can join the series." },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "WCS Drop-In Class", teachers: ["Jeff Bragg", "Rebecca Menon"], creds: "WCS Advanced" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Jeff Bragg", "Rebecca Menon"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "L-3 WCS Drop-In Class", teachers: ["Steve Wilder", "Mandy Fried"], creds: "Open Champion & Advanced" },
      ],
      social: { title: "WCS Dance Social", djs: [
        { slot: "Mainline", dj: "DJ Turnip", name: "Jeff Bragg" },
        { slot: "Power Hour", dj: "DJ Night Owl", name: "Ian Stalker" } ] },
    },
    {
      date: "2026-10-20", month: "2026-10", week: 3,
      theme: "DJ Tag Team Night",
      highlight: "Special guest DJ from Denver, Colorado — DJ Lene!",
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics Progressive Series — Week 3", teachers: ["Kiona Leah", "Lena Pine"], creds: "WCS Intermediate" },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "WCS Drop-In Class", teachers: ["Anthony Audin", "Jeselle Clark"], creds: "WCS All-Star & Advanced" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Anthony Audin", "Jeselle Clark"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "L-3/4 WCS Drop-In Class", teachers: ["Brandon Julian", "Mara Flores"], creds: "WCS All-Stars" },
      ],
      social: { title: "WCS Dance Social — DJ Tag Team Night", djs: [
        { slot: "Tag Team", dj: "DJ Lene", name: "Jalene Haramia" },
        { slot: "Tag Team", dj: "DJ LOJYK", name: "James Kong" } ] },
    },
    {
      date: "2026-10-27", month: "2026-10", week: 4,
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics — “Final Class Review & Firm Up”", teachers: ["Kiona Leah", "Aubrey Jumonville"], creds: "WCS Intermediate" },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "WCS Drop-In Class", teachers: ["Jeff Bragg", "Rebecca Menon"], creds: "WCS Advanced" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Jeff Bragg", "Rebecca Menon"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "L-3/4 WCS Drop-In Class", teachers: ["Kay Newhouse", "Mandy Fried"], creds: "WCS Champions & Advanced" },
      ],
      social: { title: "WCS Dance Social", djs: [
        { slot: "Mainline", dj: "DJ Mojo", name: "Ken Roesel" },
        { slot: "Power Hour", dj: "DJ 4ier", name: "John Collini" } ] },
    },

    /* ---------------- NOVEMBER 2026 ---------------- */
    { date: "2026-11-03", month: "2026-11", week: 1, tba: true, note: "New Beginner Basics series starts — FREE for 1st-time beginners (pre-register)." },
    { date: "2026-11-10", month: "2026-11", week: 2, tba: true, note: "Last week 1st-time newcomers can join the series." },
    {
      date: "2026-11-17", month: "2026-11", week: 3,
      theme: "Un-Official DCSX Kick-Off Party",
      highlight: "$100 winner-take-all, NO pros, semi-open WCS Jack & Jill contest!",
      link: { label: "DC Swing eXperience weekend", url: "https://dcswingexperience.com/" },
      banner: "assets/img/nov-dcsx.jpg",
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics Progressive Series — Week 3", teachers: ["Aubrey Jumonville", "Toan Trinh"], creds: "WCS Intermediate" },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "WCS Drop-In Class", teachers: ["Anthony Audin", "Jeselle Clark"], creds: "WCS All-Star & Advanced" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Anthony Audin", "Jeselle Clark"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "L-3/4 WCS Drop-In Class", teachers: ["Brandon Julian", "Mara Flores"], creds: "WCS All-Stars" },
      ],
      social: { title: "WCS Dance Social + J&J Contest", djs: [
        { slot: "Mainline", dj: "DJ Glitter", name: "Helene Horowitz" },
        { slot: "Power Hour", dj: "DJ Ent", name: "Stef Stratakis" } ] },
    },
    {
      date: "2026-11-24", month: "2026-11", week: 4,
      theme: "DCSX Recovery Night",
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics — “Final Class Review & Firm Up”", teachers: ["Kiona Leah", "Lena Pine"], creds: "WCS Intermediate" },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "WCS Drop-In Class", teachers: ["Anthony Audin", "Jeselle Clark"], creds: "WCS All-Star & Advanced" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Anthony Audin", "Jeselle Clark"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "L-3/4 WCS Drop-In Class", teachers: ["Steve Wilder", "Mandy Fried"], creds: "Open Champion & Advanced" },
      ],
      social: { title: "WCS Dance Social", djs: [
        { slot: "Mainline", dj: "DJ Night Owl", name: "Ian Stalker" },
        { slot: "Power Hour", dj: "DJ LOJYK", name: "James Kong" } ] },
    },

    /* ---------------- DECEMBER 2026 ---------------- */
    { date: "2026-12-01", month: "2026-12", week: 1, tba: true, note: "New Beginner Basics series starts." },
    { date: "2026-12-08", month: "2026-12", week: 2, tba: true },
    {
      date: "2026-12-15", month: "2026-12", week: 3,
      banner: "assets/img/dec-lineup.jpg",
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics Progressive Series — Week 3", teachers: ["Lena Pine", "Toan Trinh"], creds: "WCS Intermediate" },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "“Start it up! Start it up! You make me feel like dancing!”", teachers: ["Brandon Julian", "Mara Flores"], creds: "WCS All-Stars" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Brandon Julian", "Mara Flores"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "“It's like walking and running, only slower and faster” (Momentum Management & Control)", teachers: ["Anthony Audin", "Jeselle Clark"], creds: "WCS All-Star & Advanced" },
      ],
      social: { title: "WCS Dance Social — DJ Tag Team Night", djs: [
        { slot: "Tag Team", dj: "DJ 4ier", name: "John Collini" },
        { slot: "Tag Team", dj: "DJ LOJYK", name: "James Kong" } ] },
    },
    {
      date: "2026-12-22", month: "2026-12", week: 4,
      theme: "Bad Santa-2 Holiday Party!",
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics — “Final Class Review & Firm Up”", teachers: ["Kiona Leah", "Lena Pine"], creds: "WCS Intermediate" },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "WCS Drop-In Class", teachers: ["Anthony Audin", "Jeselle Clark"], creds: "WCS All-Star & Advanced" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Anthony Audin", "Jeselle Clark"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "L-3/4 WCS Drop-In Class", teachers: ["Greg Rollinscott", "Lemery Rollinscott"], creds: "WCS Champions" },
      ],
      social: { title: "WCS Dance Social — Holiday Party", djs: [
        { slot: "Mainline", dj: "DJ Ent", name: "Stef Stratakis" },
        { slot: "Power Hour", dj: "DJ Bodega", name: "David Garwin" } ] },
    },
    {
      date: "2026-12-29", month: "2026-12", week: 5,
      theme: "2026 Year's End Final Hurrah",
      sessions: [
        { start: "19:30", end: "21:00", room: "Solarium Room", level: "L1", title: "WCS Basics — SPECIAL Workshop", teachers: ["Kiona Leah"], creds: "WCS Intermediate" },
        { start: "19:30", end: "20:10", room: "Main Ballroom", level: "L2", title: "WCS Drop-In Class", teachers: ["Anthony Audin", "Lena Pine"], creds: "WCS All-Star & Intermediate" },
        { start: "20:15", end: "21:00", room: "Solarium Room", level: "L2P", title: "Continued Dance Development & Practice Session", teachers: ["Anthony Audin", "Lena Pine"] },
        { start: "20:15", end: "21:00", room: "Main Ballroom", level: "L3", title: "L-3/4 WCS Drop-In Class", teachers: ["Jeff Bragg", "Rebecca Menon"], creds: "WCS Advanced" },
      ],
      social: { title: "WCS Dance Social", djs: [
        { slot: "Mainline", dj: "DJ Mojo", name: "Ken Roesel" },
        { slot: "Power Hour", dj: "DJ Turnip", name: "Jeff Bragg" } ] },
    },

    /* ---------------- JANUARY 2027 ---------------- */
    { date: "2027-01-05", month: "2027-01", week: 1, tba: true, note: "New year, new Beginner Basics series! New 2027 pricing begins." },
    { date: "2027-01-12", month: "2027-01", week: 2, tba: true },
    { date: "2027-01-19", month: "2027-01", week: 3, tba: true },
    { date: "2027-01-26", month: "2027-01", week: 4, tba: true },
  ],
};
