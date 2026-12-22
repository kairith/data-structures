//Exercise 4 OOP concepts: Social Media Activity Feed (Doubly Linked List)
import { useState } from "react";
import {
  Activity,
  CommentActivity,
  LikeActivity,
  PostActivity,
} from "../exercises/activityFeed/activity";
import { ActivityFeed } from "../exercises/activityFeed/activityFeed";

type ActivityKind = "post" | "like" | "comment";

function createActivity(kind: ActivityKind, message: string): Activity {
  switch (kind) {
    case "like":
      return new LikeActivity(message);
    case "comment":
      return new CommentActivity(message);
    default:
      return new PostActivity(message);
  }
}

const ActivityFeedPage = () => {
  const [feed] = useState(() => new ActivityFeed());
  const [kind, setKind] = useState<ActivityKind>("post");
  const [text, setText] = useState("");
  const [activities, setActivities] = useState<readonly Activity[]>([]);

  const refresh = () => setActivities(feed.showActivities());

  const handleAdd = () => {
    if (!text.trim()) return;
    feed.addActivity(createActivity(kind, text));
    setText("");
    refresh();
  };

  const handleDelete = (id: number) => {
    feed.deleteById(id);
    refresh();
  };

  return (
    <div style={{ padding: 40, fontFamily: "system-ui, sans-serif" }}>
      <h2>Activity Feed ({feed.size})</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <select value={kind} onChange={(e) => setKind(e.target.value as ActivityKind)}>
          <option value="post">Post</option>
          <option value="like">Like</option>
          <option value="comment">Comment</option>
        </select>

        <input
          placeholder="What's new?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul>
        {activities.map((a) => (
          <li key={a.id} style={{ marginBottom: 6 }}>
            {a.format()}{" "}
            <small style={{ color: "#666" }}>({a.createdAt.toLocaleTimeString()})</small>{" "}
            <button onClick={() => handleDelete(a.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityFeedPage;