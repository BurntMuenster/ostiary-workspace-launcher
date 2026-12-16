import * as core from "../core/core.js";

/** gets list of activities from the core */
export function fetchActivityList() {
  try { return core.fetchActivityList(); }
  catch (error) { /* --- TODO: Error handling --- */ }
} 

export function launchActivity(activityId) {
  try { return core.launchActivity(activityId); }
  catch (error) { /* --- TODO: Error handling --- */ }
}
