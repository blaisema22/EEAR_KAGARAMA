const EVENTS = [
  {
    month: "MAR",
    day: "2",
    title: "Sunday Morning Worship",
    time: "9:00 AM – 12:00 PM",
    location: "Main Sanctuary",
    type: "Worship",
    desc: "Join us for our weekly Sunday worship service featuring praise, prayer, and the preaching of God's Word. All are welcome!",
    color: "#8B5E3C",
  },
  {
    month: "MAR",
    day: "5",
    title: "Midweek Bible Study",
    time: "6:30 PM – 8:00 PM",
    location: "Fellowship Hall",
    type: "Study",
    desc: "A deep and engaging study through the Psalms. Bring your Bible and a heart ready to learn.",
    color: "#4A7C59",
  },
  {
    month: "MAR",
    day: "8",
    title: "Youth Outreach Program",
    time: "8:00 AM – 4:00 PM",
    location: "Community Grounds",
    type: "Outreach",
    desc: "Our youth will be serving the local community through various service projects. Volunteers of all ages are welcome to join.",
    color: "#2C5282",
  },
  {
    month: "MAR",
    day: "15",
    title: "Women's Fellowship",
    time: "10:00 AM – 1:00 PM",
    location: "Room 3",
    type: "Fellowship",
    desc: "A time of fellowship, sharing, and encouragement for all the women of our congregation.",
    color: "#744C91",
  },
  {
    month: "MAR",
    day: "16",
    title: "Children's Day Celebration",
    time: "9:00 AM – 1:00 PM",
    location: "Main Sanctuary",
    type: "Special",
    desc: "A joyful celebration honoring our Sunday school children. Expect special performances, activities, and lots of fun!",
    color: "#C05621",
  },
  {
    month: "MAR",
    day: "21",
    title: "Prayer Night",
    time: "7:00 PM – 9:00 PM",
    location: "Main Sanctuary",
    type: "Prayer",
    desc: "Come together for a night of corporate prayer and intercession for our church, families, and nation.",
    color: "#2B7A6F",
  },
  {
    month: "MAR",
    day: "29",
    title: "Easter Sunday Service",
    time: "8:00 AM & 10:30 AM",
    location: "Main Sanctuary",
    type: "Special",
    desc: "Celebrate the resurrection of our Lord Jesus Christ with two special services. Invite a friend!",
    color: "#8B5E3C",
  },
  {
    month: "APR",
    day: "6",
    title: "New Members' Orientation",
    time: "2:00 PM – 4:00 PM",
    location: "Conference Room",
    type: "Membership",
    desc: "Thinking of becoming an official member? Join us for an orientation on church values, structure, and next steps.",
    color: "#4A7C59",
  },
];

const TYPE_COLORS = {
  Worship: "#FFF3E0",
  Study: "#E8F5E9",
  Outreach: "#E3F2FD",
  Fellowship: "#F3E5F5",
  Special: "#FCE4EC",
  Prayer: "#E0F7FA",
  Membership: "#FFF8E1",
};

export default function Events() {
  return (
    <div className="page events-page">
      <div className="page-hero page-hero--deep">
        <div className="page-hero-content">
          <span className="section-tag white">Plan Your Visit</span>
          <h1 className="page-hero-title">Events & Calendar</h1>
          <p className="page-hero-sub">Stay connected with everything happening at EEAR Church.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <span className="section-tag">Coming Up</span>
          <h2 className="section-title">Upcoming Events</h2>
          <div className="events-list">
            {EVENTS.map((e, i) => (
              <div key={i} className="event-card" style={{ "--accent": e.color, "--type-bg": TYPE_COLORS[e.type] || "#FFF" }}>
                <div className="event-date">
                  <span className="event-month">{e.month}</span>
                  <span className="event-day">{e.day}</span>
                </div>
                <div className="event-body">
                  <div className="event-meta">
                    <span className="event-type">{e.type}</span>
                    <span className="event-time">⏰ {e.time}</span>
                    <span className="event-location">📍 {e.location}</span>
                  </div>
                  <h3>{e.title}</h3>
                  <p>{e.desc}</p>
                </div>
                <div className="event-line" style={{ backgroundColor: e.color }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section service-times">
        <div className="container">
          <span className="section-tag">Weekly Schedule</span>
          <h2 className="section-title">Regular Service Times</h2>
          <div className="service-grid">
            {[
              { day: "Sunday", services: ["Sunday School — 8:00 AM", "Morning Worship — 9:00 AM", "Youth Service — 4:00 PM"] },
              { day: "Wednesday", services: ["Bible Study — 6:30 PM"] },
              { day: "Friday", services: ["Prayer Meeting — 6:00 PM"] },
            ].map((s, i) => (
              <div key={i} className="service-card">
                <h3>{s.day}</h3>
                <ul>
                  {s.services.map((srv, j) => (
                    <li key={j}>{srv}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
