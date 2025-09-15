import { useEffect } from "react";

import { useNavigate, useLocation } from "react-router-dom";

import { checkCookies } from "../utils/utils";

function AuthWrapper({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const pathname = location.pathname;

  useEffect(() => {
    const isProtectedRoute = ["/home", "/settings", "/logout"].includes(pathname);
    const isUnProtectedRoute = ["/", "/login", "/register"].includes(pathname);

    checkCookies().then((cookies) => {
      if (!cookies && isProtectedRoute) {
        navigate("/");
      } else if (cookies && isUnProtectedRoute) {
        navigate("/home");
      }
    });
  }, [navigate, pathname]);

  return children;
}

export default AuthWrapper;
