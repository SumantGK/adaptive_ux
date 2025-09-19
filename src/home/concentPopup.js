// ConsentPopup.tsx
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function ConsentPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = Cookies.get("user_consent");
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleAgree = () => {
    Cookies.set("user_consent", "true", { expires: 7 });
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-96 text-center">
        <h2 className="text-xl font-bold mb-4">Welcome!</h2>
        <p className="mb-6">
          By continuing to use this site, you agree to our terms and conditions.
        </p>
        <button
          onClick={handleAgree}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl shadow-md"
        >
          I Agree
        </button>
      </div>
    </div>
  );
}
