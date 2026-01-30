// let projects = []
let projects = JSON.parse(localStorage.getItem("projects")) || []

// let projectId = localStorage.getItem("projectId")
//     ? parseInt(localStorage.getItem("projectId"))
//     : 1

let projectId = 1

if (projects.length > 0) {
    let lastProject = projects[projects.length - 1]
    projectId = lastProject.id + 1
}


function addProject(event) {
    event.preventDefault()

    let name = document.getElementById("projectName").value
    let startDate = document.getElementById("startDate").value
    let endDate = document.getElementById("endDate").value
    let description = document.getElementById("description").value
    let imageFile = document.getElementById("image").files[0]

    let techInputs = document.querySelectorAll(".tech-checkbox input:checked")
    let techList = []

    for (let i = 0; i < techInputs.length; i++) {
        techList.push(techInputs[i].value)
    }

    let reader = new FileReader()

    reader.onload = function () {
        let project = {
            id: projectId,
            name,
            startDate,
            endDate,
            description,
            technologies: techList,
            image: reader.result
        }

        projects.push(project)
        projectId++

        localStorage.setItem("projects", JSON.stringify(projects))
        // localStorage.setItem("projectId", projectId)

        outputProject()
        event.target.reset()
    }

    reader.readAsDataURL(imageFile)
}

function getDuration(start, end) {
    let startDate = new Date(start)
    let endDate = new Date(end)
    let diff = endDate - startDate
    let month = Math.floor(diff / (1000 * 60 * 60 * 24 * 30))
    return month + " month"
}


function outputProject() {
    let container = document.getElementById("projectContainer")
    container.innerHTML = ""

    for (let i = 0; i < projects.length; i++) {
        container.innerHTML += `
        <div class="project-card">
            <img src="${projects[i].image}">
            <div class="project-card-body">
                <h3>${projects[i].name}</h3>
                <span class="project-duration">
                    duration : ${getDuration(projects[i].startDate, projects[i].endDate)}
                </span>
                <p>${projects[i].description}</p>

                <small>${projects[i].technologies.join(", ")}</small>

                <div class="project-actions">
                    <button class="btn-edit">edit</button>                  
                    <button class="btn-detail" onclick="goToDetail(${projects[i].id})">
                        detail
                    </button>
                    <button class="btn-delete" onclick="deleteProject(${i})">
                        delete
                    </button>
                </div>
            </div>
        </div>
        `
    }
}
function goToDetail(id) {
    window.location.href = `detail-project.html?id=${id}`
}

function deleteProject(index) {
    projects.splice(index, 1)

    localStorage.setItem("projects", JSON.stringify(projects))

    outputProject()
}
outputProject()
