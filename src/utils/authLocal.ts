export function setAuthUser(obj: any): void {
  const prev = JSON.parse(localStorage.getItem("authUser") || "{}");
  localStorage.setItem("authUser", JSON.stringify({...prev, ...obj}));
}

export function getAuthUser(): any { 
  return JSON.parse(localStorage.getItem("authUser") || "null"); 
}