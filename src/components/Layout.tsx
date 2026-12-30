import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Routers from "../routes/Routers";

export default function Layout() {
  const { pathname, state } = useLocation();
  const provider = typeof state?.provider === "string" ? state.provider : "";

  useEffect(() => {
    const section = pathname === "/provider" ? provider || "Provider" : "Explore APIs";
    document.title = section + " | API Vault";
  }, [pathname, provider]);

  return <Routers />;
}
