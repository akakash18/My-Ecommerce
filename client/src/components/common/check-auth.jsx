import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();
  const publicShoppingRoutes = ["/shop/home", "/shop/listing", "/shop/search"];
  const protectedShoppingRoutes = [
    "/shop/account",
    "/shop/orders",
    "/shop/checkout",
    "/shop/payment-success",
  ];

  console.log(location.pathname, isAuthenticated);

  if (location.pathname === "/") {
    if (isAuthenticated && user?.role === "admin") {
      return <Navigate to="/admin/dashboard" />;
    }

    return <Navigate to="/shop/home" replace />;
  }

  if (
    !isAuthenticated &&
    protectedShoppingRoutes.some((route) => location.pathname.startsWith(route))
  ) {
    return (
      <Navigate
        to="/auth/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (!isAuthenticated && location.pathname.includes("admin")) {
    return (
      <Navigate
        to="/auth/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (
    isAuthenticated &&
    (location.pathname.includes("/login") ||
      location.pathname.includes("/register"))
  ) {
    if (user?.role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    } else {
      return <Navigate to="/shop/home" replace />;
    }
  }

  if (
    isAuthenticated &&
    user?.role !== "admin" &&
    location.pathname.includes("admin")
  ) {
    return <Navigate to="/unauth-page" replace />;
  }

  if (
    isAuthenticated &&
    user?.role === "admin" &&
    publicShoppingRoutes.some((route) => location.pathname.startsWith(route))
  ) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <>{children}</>;
}

export default CheckAuth;
