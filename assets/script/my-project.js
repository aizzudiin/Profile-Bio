function getProjects() {
  return JSON.parse(localStorage.getItem("projects")) || []
}

function saveProjects(projects) {
  localStorage.setItem("projects", JSON.stringify(projects))
}

// ID GENERATOR 
function getNextId(projects) {
  if (projects.length === 0) return 1
  return projects[projects.length - 1].id + 1
}

// SUBMIT PROJECT
function addProject(event) {
  event.preventDefault()

  const title = document.getElementById("projectName").value
  const startDate = document.getElementById("startDate").value
  const endDate = document.getElementById("endDate").value
  const description = document.getElementById("description").value
  const imageInput = document.getElementById("image")
  const techInputs = document.querySelectorAll(".tech-checkbox input:checked")

  const technologies = Array.from(techInputs).map(t => t.value)

  if (!imageInput.files.length) {
    alert("Please upload image")
    return
  }

  const image = URL.createObjectURL(imageInput.files[0])

  let projects = getProjects()

  const newProject = {
    id: getNextId(projects),
    title,
    startDate,
    endDate,
    description,
    technologies,
    image
  }

  projects.push(newProject)
  saveProjects(projects)

  withProjects(outputProjects)
  event.target.reset()
}

// CALLBACK 
function withProjects(callback) {
  const projects = getProjects()
  callback(projects)
}

// RENDER PROJECTS (.map)
function outputProjects(projects) {
  const container = document.getElementById("projectContainer")

  if (projects.length === 0) {
    container.innerHTML = "<p>No project available</p>"
    return
  }

  container.innerHTML = projects
    .map(project => {
      const duration = calculateDuration(
        project.startDate,
        project.endDate
      )

      return `
        <div class="project-card">
          <img src="${project.image}" alt="${project.title}">

          <div class="project-card-body">
            <h3>${project.title}</h3>

            <!-- tambahan sesuai contoh -->
            <span class="project-duration">
              durasi : ${duration}
            </span>

            <p>${project.description}</p>

            <!-- optional: technologies -->
            <div class="project-tech">
              ${project.technologies.join(", ")}
            </div>

            <div class="project-actions">
              <a href="detail-project.html?id=${project.id}" class="btn-detail">
                Detail
              </a>
              <button onclick="deleteProject(${project.id})" class="btn-delete">
                Delete
              </button>
            </div>
          </div>
        </div>
      `
    })
    .join("")
}

// DURATION CALCULATION
function calculateDuration(startDate, endDate) {
  const start = new Date(startDate)
  const end = new Date(endDate)

  const diffTime = end - start
  const diffMonth = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30))

  return `${diffMonth} bulan`
}

// DELETE PROJECT
function deleteProject(id) {
  let projects = getProjects()
  projects = projects.filter(project => project.id !== id)
  saveProjects(projects)
  withProjects(outputProjects)
}

// FILTER PROJECTS
function filterProjects() {
  const tech = document.getElementById("filterTech").value

  withProjects(function (projects) {
    if (tech === "all") {
      outputProjects(projects)
      return
    }

    const filtered = projects.filter(project =>
      project.technologies.some(
        t => t.toLowerCase() === tech.toLowerCase()
      )
    )

    outputProjects(filtered)
  })
}

document.addEventListener("DOMContentLoaded", function () {
  withProjects(outputProjects)
})
