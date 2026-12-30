import axios from "axios";

// Vite exposes this value to browsers. Only public directory URLs belong here.
const baseURL = import.meta.env.VITE_API_BASE_URL?.trim() || "https://api.apis.guru/v2";

export default axios.create({ baseURL, timeout: 15000 });
