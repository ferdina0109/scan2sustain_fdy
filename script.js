const urlParams = new URLSearchParams(window.location.search);

const locationName = urlParams.get("loc");
const locationType = urlParams.get("type");

document.getElementById("location").innerText =
"Location: " + locationName;

const issueSelect = document.getElementById("issueOptions");

let issues = [];

if(locationType === "washroom"){
issues = [
"Water leakage in toilet taps",
"Smelly restroom",
"Unclean floor",
"Overflowing dustbin"
];
}

if(locationType === "corridor"){
issues = [
"Overflowing dustbin",
"Litter on the floor",
"Unclean corridor area",
"Bad smell in corridor"
];
}

issues.forEach(function(issue){
let option = document.createElement("option");
option.value = issue;
option.text = issue;
issueSelect.appendChild(option);
});