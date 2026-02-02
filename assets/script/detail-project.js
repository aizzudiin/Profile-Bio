const params = new URLSearchParams(window.location.search)
const projectId = parseInt(params.get("id"))

const projects = JSON.parse(localStorage.getItem("projects")) || []
const project = projects.find(p => p.id === projectId)

if (!project) {
  document.body.innerHTML = "<h2>Project not found</h2>"
} else {
  document.getElementById("projectTitle").innerText = project.title
  document.getElementById("projectImage").src = project.image
  document.getElementById("projectDesc").innerText = project.description

  document.getElementById("projectDate").innerText =
    `${project.startDate} - ${project.endDate}`

  document.getElementById("projectDuration").innerText =
    calculateDuration(project.startDate, project.endDate)

  document.getElementById("projectTech").innerHTML = project.technologies
    .map(tech => `<li>${tech}</li>`)
    .join("")
}

function calculateDuration(start, end) {
  const startDate = new Date(start)
  const endDate = new Date(end)

  const diffTime = endDate - startDate
  const diffMonth = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30))

  return `${diffMonth} Month(s)`
}
