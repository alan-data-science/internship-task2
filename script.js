const apiUrl = "http://localhost:8080/api/students";
window.onload = function () {
    getStudents();
};
function getStudents() {
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            let rows = "";
            for (let i = 0; i < data.length; i++) {
                rows += `
                <tr>
                    <td>${data[i].id}</td>
                    <td>${data[i].name}</td>
                    <td>${data[i].gradeLevel}</td>
                    <td>${data[i].email}</td>
                    <td>
                        <button onclick="editStudent(${data[i].id},'${data[i].name}','${data[i].gradeLevel}','${data[i].email}')">
                            Edit
                        </button>
                        <button onclick="deleteStudent(${data[i].id})">
                            Delete
                        </button>
                    </td>
                </tr>
                `;
            }
            document.getElementById("studentTable").innerHTML = rows;
        });
}
function saveStudent() {
    let id = document.getElementById("studentId").value;
    let student = {
        name: document.getElementById("name").value,
        gradeLevel: document.getElementById("gradeLevel").value,
        email: document.getElementById("email").value
    };
    if (id === "") {
        fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        })
        .then(() => {
            clearForm();
            getStudents();
        });
    } else {
        fetch(apiUrl + "/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        })
        .then(() => {
            clearForm();
            getStudents();
        });
    }
}
function editStudent(id, name, gradeLevel, email) {
    document.getElementById("studentId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("gradeLevel").value = gradeLevel;
    document.getElementById("email").value = email;
}
function deleteStudent(id) {
    fetch(apiUrl + "/" + id, {
        method: "DELETE"
    })
    .then(() => {
        getStudents();
    });
}
function clearForm() {
    document.getElementById("studentId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("gradeLevel").value = "";
    document.getElementById("email").value = "";
}