import { useState } from "react";
import ActivityFeed from "../components/FeedSystem";

const ActivityFeedPage = () => {
  const [feed] = useState(() => new ActivityFeed()); // create once
  const [text, setText] = useState("");
  const [activities, setActivities] = useState<string[]>([]);

  const refresh = () => setActivities(feed.showActivities());

  const handleAdd = () => {
    if (!text) return;
    feed.addActivity(text);
    setText("");
    refresh();
  };

  const handleDelete = (index: number) => {
    feed.deleteActivity(index);
    refresh();
  };

  return (
    <div style={{ padding: 40, fontFamily: "system-ui, sans-serif" }}>
      <h2>Activity Feed</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input placeholder="What's new?" value={text} onChange={(e) => setText(e.target.value)} />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul>
        {activities.map((a, i) => (
          <li key={i}>
            {a} <button onClick={() => handleDelete(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityFeedPage;
