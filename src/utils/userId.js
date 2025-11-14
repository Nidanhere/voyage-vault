export function getUserId() {
  let uid = localStorage.getItem("travelUserId");

  if (!uid) {
    uid = crypto.randomUUID();
    localStorage.setItem("travelUserId", uid);
  }

  return uid;
}
