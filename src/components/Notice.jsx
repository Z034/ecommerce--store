import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X } from "lucide-react";
import { clearNotice } from "../store/uiSlice";

function Notice({ onSignIn }) {
  const dispatch = useDispatch();
  const notice = useSelector((state) => state.ui.notice);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => dispatch(clearNotice()), 6000);
    return () => clearTimeout(timer);
  }, [notice, dispatch]);

  if (!notice) return null;

  return (
    <div className={`notice ${notice.type}`} role="status">
      <span>{notice.message}</span>
      {notice.action === "signin" && (
        <button
          className="notice-link"
          onClick={() => {
            dispatch(clearNotice());
            onSignIn();
          }}
        >
          Sign in
        </button>
      )}
      <button
        className="icon-btn"
        aria-label="Dismiss"
        onClick={() => dispatch(clearNotice())}
      >
        <X size={16} />
      </button>
    </div>
  );
}

export default Notice;