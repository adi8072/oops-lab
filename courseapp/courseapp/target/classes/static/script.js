const apiUrl = "http://localhost:8081/courses";

window.onload = loadCourses;

function loadCourses() {
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("courseTable");
            table.innerHTML = "";

            data.forEach(course => {
                table.innerHTML += `
                    <tr>
                        <td>${course.id}</td>
                        <td>${course.courseCode}</td>
                        <td>${course.courseName}</td>
                        <td>
                            <button onclick="editCourse(${course.id}, '${course.courseCode}', '${course.courseName}')">
                                Edit
                            </button>
                            <button onclick="deleteCourse(${course.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

function addCourse() {
    const code = document.getElementById("courseCode").value;
    const name = document.getElementById("courseName").value;

    if (!code || !name) {
        alert("Fill all fields");
        return;
    }

    fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseCode: code, courseName: name })
    }).then(() => {
        loadCourses();
        clearForm();
    });
}

function editCourse(id, code, name) {
    document.getElementById("courseId").value = id;
    document.getElementById("courseCode").value = code;
    document.getElementById("courseName").value = name;
}

function updateCourse() {
    const id = document.getElementById("courseId").value;

    if (!id) {
        alert("Please select a course to update");
        return;
    }

    const course = {
        courseCode: document.getElementById("courseCode").value,
        courseName: document.getElementById("courseName").value
    };

    fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(course)
    }).then(() => {
        loadCourses();
        clearForm();
    });
}

function deleteCourse(id) {
    if (confirm("Delete this course?")) {
        fetch(`${apiUrl}/${id}`, { method: "DELETE" })
            .then(() => loadCourses());
    }
}

function clearForm() {
    document.getElementById("courseId").value = "";
    document.getElementById("courseCode").value = "";
    document.getElementById("courseName").value = "";
}
