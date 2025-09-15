import { useEffect } from "react";

import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/logout`, {
      method: "GET",
      credentials: "include",
    }).finally(() => navigate("/"));
  }, [navigate]);

  return null;
}

export default Logout;
