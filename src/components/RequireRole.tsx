import React from "react";
import { Navigate } from "react-router-dom";
import { getAuthUser } from "../utils/authLocal";

interface RequireRoleProps {
  role: string;
  children: React.ReactNode;
}

export default function RequireRole({ role, children }: RequireRoleProps) {
  const user = getAuthUser();
  if (!user || user.role !== role) return <Navigate to="/" replace />;
  return children;
}