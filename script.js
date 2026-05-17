let apiUrl = "http://localhost:3000/students";
 
let studentForm = document.getElementById("studentForm"); 
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let courseInput = document.getElementById("course");
let studentTableBody = document.getElementById("studentTableBody");
let submitBtn = document.getElementById("submitBtn"); 
let editId = null; 
async function getStudents() {
    let response = await fetch(apiUrl);
    let students = await response.json();
    studentTableBody.innerHTML = "";
    students.forEach(function(student){
        let row = `
        
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
                <button type = "button"
                class="edit-btn"
                onclick="editStudent('${student.id}',
                '${student.name}',
                '${student.email}',
                '${student.course}')">
                Edit
                </button>
                <button type = "button"
                class="delete-btn"
                onclick="deleteStudent('${student.id}')">
                Delete
                </button>
            </td>
        </tr>
        
        `;
        studentTableBody.innerHTML += row;
    });
}
studentForm.addEventListener("submit", async function(e){
    e.preventDefault();
    let studentObj = {
        name : nameInput.value,
        email : emailInput.value,
        course : courseInput.value
    };
    if(editId == null) {
        await fetch(apiUrl, {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(studentObj)
        });
    }
    else {
        await fetch(`${apiUrl}/${editId}`, {
            method : "PUT",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(studentObj)
        });
        editId = null;
        submitBtn.innerHTML = "Add Student";
    }
    studentForm.reset();
    getStudents();
});
function editStudent(id, name, email, course) {
    nameInput.value = name;
    emailInput.value = email;
    courseInput.value = course;
    editId = id;
    submitBtn.innerHTML = "Update Student";
}
async function deleteStudent(id) {
    let confirmDelete = confirm("Are you sure you want to delete the details?");
    if(confirmDelete) {
        await fetch(`${apiUrl}/${id}`, {
            method : "DELETE"
        });
        getStudents();
    }
}
getStudents();