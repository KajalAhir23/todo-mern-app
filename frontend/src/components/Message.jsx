import { useEffect } from "react";
import { MESSAGE_DURATION_MS } from "../constants/appConstants";

// message: { type, text }
function Message({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, MESSAGE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div className={`message message-${message.type}`} role="alert">
      {message.text}
    </div>
  );
}

export default Message;