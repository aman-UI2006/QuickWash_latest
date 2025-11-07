// src/utils/authLocal.js
export function setAuthUser(obj) {
  const prev = JSON.parse(localStorage.getItem("authUser") || "{}");
  localStorage.setItem("authUser", JSON.stringify({...prev, ...obj}));
}
export function getAuthUser() {
  try {
    return JSON.parse(localStorage.getItem("authUser")) || null;
  } catch (e) { return null; }
}