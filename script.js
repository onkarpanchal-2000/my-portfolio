const htmlProjects = 1;
const cssProjects =2;
const totalProjects = htmlProjects + cssProjects;
const requiredProjects ="3";

console.log("TotalPrrojects:",totalProjects);
console.log("Loose equality (3 == '3'):", totalProjects == requiredProrjects);
console.log("Strict equality(3 == '3'):", totalProjects ===requiredProjects);

const knownHtmlCss = true;
const knownJavaScript = true;
const readyforInterview = knownHtmlCss && knownJavaScript && totalProjects >=3;

console.log("Ready for Frontend Interview:",readyForInterview);