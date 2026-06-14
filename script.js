const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSezjEZM3mDav5Zr1rGK3yOPuY3YTnMg3xWGFZ1PRcn3BZmd7q9xGZcF6MBdYgN26pKESNq6q3soTnI/pub?gid=0&single=true&output=csv";

fetch(sheetURL)
.then(response => response.text())
.then(data => {

const rows = data.split("\n").slice(1);

const container = document.getElementById("projects-container");

rows.forEach(row => {

const columns = row.split(",");

const name = columns[0];
const description = columns[1];
const tools = columns[2];
const link = columns[3];

const card = document.createElement("div");

card.className = "card";

card.innerHTML = `
<h3>${name}</h3>
<p>${description}</p>
<p><b>Tools:</b> ${tools}</p>
<a href="${link}" target="_blank">View Project</a>
`;

container.appendChild(card);

});

});
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

counter.innerText = "0";

const updateCounter = () => {

const target = +counter.getAttribute("data-target");

const c = +counter.innerText;

const increment = target / 100;

if(c < target){

counter.innerText = Math.ceil(c + increment);

setTimeout(updateCounter, 20);

}

else{

counter.innerText = target;

}

};

updateCounter();

});
const text = "Hello, I'm Amisha - Data Analyst";

let index = 0;

function typing(){

const element = document.getElementById("typing");

if(!element) return;

element.innerHTML += text.charAt(index);

index++;

if(index < text.length){

setTimeout(typing,100);

}

}

typing();


const username = "meshramamisha91-blip";

fetch(`https://api.github.com/users/${username}/repos`)

.then(res => res.json())

.then(data => {

const container = document.getElementById("github-projects");

data.slice(0,6).forEach(repo => {

const card = document.createElement("div");

card.className = "card";

card.innerHTML = `

<h3>${repo.name}</h3>

<p>${repo.description || "No description"}</p>

<a href="${repo.html_url}" target="_blank">View Repo</a>

`;

container.appendChild(card);

});

});
