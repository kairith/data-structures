import AIMessageQueueChat from "./components/chat/Aimessage";
import DownloadManage from "./components/Download/DownloadManage";

export default function Home() {
  return (
   <main className="min-h-screen bg-gray-100 p-6">
      <AIMessageQueueChat />
      <DownloadManage />
    </main>
  );
}
