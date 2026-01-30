let params = new URLSearchParams(window.location.search)
let id = parseInt(params.get("id"))

let projects = JSON.parse(localStorage.getItem("projects")) || []

let project = projects.find(item => item.id === id)

document.getElementById("projectTitle").innerText = project.name
document.getElementById("projectImage").src = project.image

document.getElementById("projectDate").innerText =
    `${project.startDate} - ${project.endDate}`

let startDate = new Date(project.startDate)
let endDate = new Date(project.endDate)
let diff = endDate - startDate
let month = Math.floor(diff / (1000 * 60 * 60 * 24 * 30))

document.getElementById("projectDuration").innerText =
    month + " month"

let techList = document.getElementById("projectTech")
techList.innerHTML = ""

project.technologies.forEach(tech => {
    let li = document.createElement("li")
    li.innerText = tech
    techList.appendChild(li)
})

document.getElementById("projectDesc").innerText = project.description


