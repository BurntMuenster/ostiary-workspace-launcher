export function fetchActivityList() {
  const activityList = [
    { name: "js", type: "dev", id: "js-dev" },
    { name: "py", type: "dev", id: "py-dev" },
    { name: "steam", type: "gaming", id: "steam-game" },
    { name: "nvidia", type: "gaming", id: "nvidia-game" },
  ];
  return activityList;
}

export function launchActivity(id) {
  console.log("Launching: " + id);
}

