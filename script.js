const developerName = "Onkar Panchal";
const targetRole = "Frontend Developer";
let completedProjects = 2;
const isAvailableForHire = true;

console.log("Type of developername:", typeof developerName);
console.log("Type of completeprojects", typeof completedProjects);
console.log("Type of isAvailableForHire:",typeof isAvailableForHire);

const introMessage ='Hi, I am ${developerName}.I am preparing to become a${targetRole}and have built ${completedProjects} projectsso far.';
console.log(introMessage);