import { useRef, useState } from "react";
import { apiClient } from "../utils/apiClient";

export default function useSidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [apiData, setApiData] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pending = useRef(false);

  const handleSidebarOpen = async () => {
    if (pending.current) return;
    pending.current = true;
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get("/providers.json");
      const names: unknown = response.data?.data;
      if (!Array.isArray(names)) throw new Error("Invalid provider list");
      const clean = names
        .filter((name): name is string => typeof name === "string")
        .map((name) => name.trim())
        .filter(Boolean);
      if (!clean.length) {
        setError("No providers are available. Please try again later.");
        return;
      }
      setApiData([...new Set(clean)]);
      setIsSidebarOpen(true);
    } catch {
      setError("Failed to load providers. Please try again.");
    } finally {
      pending.current = false;
      setLoading(false);
    }
  };

  const handleSidebarClose = () => setIsSidebarOpen(false);
  return { isSidebarOpen, apiData, loading, error, handleSidebarOpen, handleSidebarClose };
}
