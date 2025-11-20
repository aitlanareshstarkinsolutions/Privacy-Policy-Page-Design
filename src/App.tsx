import { useState, useEffect } from "react";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { TermsConditions } from "./components/TermsConditions";
import { RefundPolicy } from "./components/RefundPolicy";

export default function App() {
  const [currentRoute, setCurrentRoute] = useState("");

  useEffect(() => {
    const handleRouteChange = () => {
      const path = window.location.pathname || "/";
      setCurrentRoute(path);
    };

    handleRouteChange();
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  const renderPage = () => {
    switch (currentRoute) {
      case "/privacy":
        return <PrivacyPolicy />;
      case "/terms-conditions":
        return <TermsConditions />;
      case "/refund-cancellation":
        return <RefundPolicy />;
      default:
        return <PrivacyPolicy />;
    }
  };

  return <>{renderPage()}</>;
}
