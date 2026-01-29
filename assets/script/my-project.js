let projects = []

function addProject(event) {
    event.preventDefault()

    let name = document.getElementById("projectName").value
    let startDate = document.getElementById("startDate").value
    let endDate = document.getElementById("endDate").value
    let description = document.getElementById("description").value
    let image = document.getElementById("image").files[0]

    let technologies = document.querySelectorAll(".tech-checkbox input:checked")
    let techList = []

    for (let i = 0; i < technologies.length; i++) {
        techList.push(technologies[i].value)
    }

    let project = {
        name,
        startDate,
        endDate,
        description,
        technologies: techList,
        image: URL.createObjectURL(image)
    }

    projects.push(project)
    outputProject()
}

function getDuration(start, end) {
    let startDate = new Date(start)
    let endDate = new Date(end)

    let distance = endDate - startDate
    let month = Math.floor(distance / (1000 * 60 * 60 * 24 * 30))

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
                    <button class="btn-delete" onclick="deleteProject(${i})">
                        delete
                    </button>
                </div>
            </div>
        </div>
        `
    }
}
