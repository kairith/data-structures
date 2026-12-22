import ActivityFeedPage from "./pages/ActivityFeedPage";
import BrowserHistoryPage from "./pages/BrowserHistoryPage";
import InfiniteImageScrollingPage from "./pages/InfiniteImageScrollingPage";
import LRUCachePage from "./pages/LRUCachePage";

export default function App() {
  return (
    <main>
      <h1>List Assignment</h1>
      <BrowserHistoryPage />
      <InfiniteImageScrollingPage />
      <LRUCachePage />
      <ActivityFeedPage />
    </main>
  );
}
