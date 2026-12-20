let students = [
  { id: "1", name: "Sambath", age: 21, gender: "Male" },
  { id: "2", name: "Votey", age: 20, gender: "Female" }
];

let editIndex = null;

const form = document.getElementById("studentForm");
const idInput = document.getElementById("studentId");
const nameInput = document.getElementById("studentName");
const ageInput = document.getElementById("studentAge");
const genderInput = document.getElementById("studentGender");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tableBody = document.getElementById("studentTableBody");

function renderTable() {
  tableBody.innerHTML = "";
  students.forEach((student, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapeHtml(student.id)}</td>
      <td>${escapeHtml(student.name)}</td>
      <td>${escapeHtml(String(student.age))}</td>
      <td>${escapeHtml(student.gender)}</td>
      <td>
        <button type="button" class="btn-edit" onclick="editStudent(${index})" title="Edit">✎</button>
        <button type="button" class="btn-delete" onclick="deleteStudent(${index})" title="Delete">🗑</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function resetForm() {
  form.reset();
  editIndex = null;
  idInput.disabled = false;
  submitBtn.textContent = "Add Student";
  cancelBtn.style.display = "none";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newStudent = {
    id: idInput.value.trim(),
    name: nameInput.value.trim(),
    age: Number(ageInput.value),
    gender: genderInput.value
  };

  if (editIndex === null) {
    const duplicate = students.some((s) => s.id === newStudent.id);
    if (duplicate) {
      alert("Student ID already exists!");
      return;
    }
    students.push(newStudent);
  } else {
    students[editIndex] = newStudent;
  }

  renderTable();
  resetForm();
});

window.editStudent = function (index) {
  const student = students[index];
  editIndex = index;

  idInput.value = student.id;
  nameInput.value = student.name;
  ageInput.value = student.age;
  genderInput.value = student.gender;

  idInput.disabled = true; // រក្សា ID កុំឱ្យប្តូរច្រឡំពេល Update
  submitBtn.textContent = "Update Student";
  cancelBtn.style.display = "inline-block";
};

window.deleteStudent = function (index) {
  if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    if (editIndex === index) {
      resetForm();
    }
    renderTable();
  }
};

cancelBtn.addEventListener("click", resetForm);

renderTable();