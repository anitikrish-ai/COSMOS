import { ActionButton, Surface } from "./Surface";

// Placeholder content. Replace with your real data.
const STATS = [
  { label: "Open tasks", value: "12" },
  { label: "Unread messages", value: "3" },
  { label: "Day streak", value: "5" },
];

const RECENT = [
  { title: "Profile updated", detail: "Added a profile photo", time: "2 hours ago" },
  { title: "Report exported", detail: "Q4 summary as PDF", time: "Yesterday" },
  { title: "New sign-in", detail: "From Chrome on Windows", time: "3 days ago" },
];

function greeting(date) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

// "demo@example.com" -> "Demo"
function firstName(email) {
  const local = email.split("@")[0] || "there";
  return local.charAt(0).toUpperCase() + local.slice(1);
}

export default function HomePage({ glass, email, onSignOut }) {
  const now = new Date();
  const today = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="home">
      <header className="home-head">
        <div>
          <p className="eyebrow">{today}</p>
          <h1>
            {greeting(now)}, {firstName(email)}
          </h1>
        </div>
        <ActionButton glass={glass} type="button" onClick={onSignOut}>
          Sign out
        </ActionButton>
      </header>

      <section className="stats" aria-label="Summary">
        {STATS.map((stat) => (
          <Surface key={stat.label} glass={glass} radius={24} className="stat">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </Surface>
        ))}
      </section>

      <section aria-labelledby="recent-title">
        <h2 id="recent-title">Recent activity</h2>
        <Surface glass={glass} radius={28} className="list">
          {RECENT.map((item) => (
            <div className="list-row" key={item.title}>
              <div>
                <p className="row-title">{item.title}</p>
                <p className="row-detail">{item.detail}</p>
              </div>
              <time className="row-time">{item.time}</time>
            </div>
          ))}
        </Surface>
      </section>
    </main>
  );
}
