import BrowserNavigation from "./components/BrowserNavigation";
import ModalStack from "./components/ModelStack";
import UndoRedoEditor from "./components/UndoRedoEditor";

export default function Home() {
  return (
    <main className="px-4 pb-10">
      <UndoRedoEditor />
      <BrowserNavigation />
      <ModalStack />
    </main>
  );
}
