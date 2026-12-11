
// Get today's date
const today = new Date().toLocaleDateString();
document.getElementById("today").textContent = today;

// Load saved students
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// Reset daily attendance when date changes
let savedDate = localStorage.getItem("attendanceDate");

if (savedDate !== today) {
    students.forEach(student => {
        student.status = "Not Marked";
    });
    localStorage.setItem("attendanceDate", today);
    saveData();
}

// Save data in browser
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Add a new input row
function addRow() {
    const tbody = document.getElementById("inputRows");
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td><input type="text" placeholder="Student Name" class="name"></td>
        <td><input type="number" placeholder="Roll No" class="roll"></td>
        <td><input type="text" placeholder="Class" class="class"></td>
        <td>
            <select class="gender">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
            </select>
        </td>
        <td>
            <button class="delete" onclick="this.closest('tr').remove()">
                Remove
            </button>
        </td>
    `;

    tbody.appendChild(tr);
}

// Save multiple students
function saveStudents() {
    const rows = document.querySelectorAll("#inputRows tr");

    if (rows.length === 0) {
        alert("Please add student rows first!");
        return;
    }

    let newStudents = [];

    for (let row of rows) {
        const name = row.querySelector(".name").value.trim();
        const roll = row.querySelector(".roll").value.trim();
        const className = row.querySelector(".class").value.trim();
        const gender = row.querySelector(".gender").value;

        if (!name || !roll || !className) {
            alert("Please fill all student details!");
            return;
        }

        if (
            students.some(s => s.roll === roll) ||
            newStudents.some(s => s.roll === roll)
        ) {
            alert("Duplicate roll number: " + roll);
            return;
        }

        newStudents.push({
            id: Date.now() + Math.random(),
            name: name,
            roll: roll,
            className: className,
            gender: gender,
            status: "Not Marked"
        });
    }

    students.push(...newStudents);

    saveData();

    document.getElementById("inputRows").innerHTML = "";

    displayStudents();

    alert(newStudents.length + " Students Added Successfully!");
}

// Display student records
function displayStudents() {
    const list = document.getElementById("studentList");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(search) ||
        student.roll.toLowerCase().includes(search)
    );

    filtered.forEach(student => {
        const tr = document.createElement("tr");

        function cell(value) {
            const td = document.createElement("td");
            td.textContent = value;
            return td;
        }

        tr.appendChild(cell(student.roll));
        tr.appendChild(cell(student.name));
        tr.appendChild(cell(student.className));
        tr.appendChild(cell(student.gender));

        const statusCell = document.createElement("td");
        statusCell.className = "status";
        statusCell.textContent = student.status;
        tr.appendChild(statusCell);

        const actionCell = document.createElement("td");

        const presentBtn = document.createElement("button");
        presentBtn.textContent = "Present";
        presentBtn.className = "present-btn";
        presentBtn.onclick = () => markAttendance(student.id, "Present");

        const absentBtn = document.createElement("button");
        absentBtn.textContent = "Absent";
        absentBtn.className = "absent-btn";
        absentBtn.onclick = () => markAttendance(student.id, "Absent");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteStudent(student.id);

        actionCell.append(presentBtn, absentBtn, deleteBtn);
        tr.appendChild(actionCell);

        list.appendChild(tr);
    });

    updateDashboard();
}

// Mark attendance
function markAttendance(id, status) {
    const student = students.find(s => s.id === id);

    if (student) {
        student.status = status;
        saveData();
        displayStudents();
    }
}

// Delete student
function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(s => s.id !== id);
        saveData();
        displayStudents();
    }
}

// Update dashboard cards
function updateDashboard() {
    const total = students.length;
    const present = students.filter(s => s.status === "Present").length;
    const absent = students.filter(s => s.status === "Absent").length;

    const rate = total > 0
        ? Math.round((present / total) * 100)
        : 0;

    document.getElementById("total").textContent = total;
    document.getElementById("present").textContent = present;
    document.getElementById("absent").textContent = absent;
    document.getElementById("rate").textContent = rate + "%";
}

// Initial display
addRow();
displayStudents();
