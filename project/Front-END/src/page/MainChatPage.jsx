import LeftSidePart from "./main_chat/LeftSidePart";
import MiddleSidePart from "./main_chat/MiddeSidePart";

export default function MainChatPage() {
  return (
    <div className="flex" dir="ltr">
      <LeftSidePart />
      <MiddleSidePart />
    </div>
  );
}