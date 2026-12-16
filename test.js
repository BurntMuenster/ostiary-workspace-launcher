import * as ostiary from "./api/api.js";

const activityList = ostiary.fetchActivityList();
console.log(activityList);
let actId; 
let actName = 'steam';
let found = false;
for (const act of activityList) {
  if ( act.name === actName ) {
    actId = act.id;
    found = true;
    break
  } 
}
if ( found ) {
  ostiary.launchActivity(actId);
} else {
  console.log( actName + " not found.")
}
