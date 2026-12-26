const completedDays = 19;
const isAvailableForHire = true;

if (completedDays >= 75) {
    console.log("Stage: Interview & Portfolio Polish");
} else if (completedDays >= 46) {
    console.log("Stage BuildingReact.Js Applications");
} else if (completedDays >= 16) {
    console.log("Stage: Core JavaScript Logic");
} else {
    console.log("Stage: HTML & CSS Foundtions");
}

const hirestatus =isAvailableForHire ? "Open to Frontend Roles" : "Currently Busy";
console.log("Status:", hirestatus);