let employees = JSON.parse(localStorage.getItem('employees')) || [];

const empName = document.getElementById('empName');
const empId = document.getElementById('empId');
const dept = document.getElementById('department');
const addEmployeeBtn = document.getElementById('addEmployeeBtn');
const empTable = document.getElementById('empTable');
const filterDept = document.getElementById('filterDept');
const filterStatus = document.getElementById('filterStatus');
const sortOption = document.getElementById('sortOption');
const applyFilterBtn = document.getElementById('applyFilterBtn');

function displayEmployees(list = employees) {
    empTable.innerHTML = "";
    list.forEach((emp, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${emp.name}</td>
          <td>${emp.id}</td>
          <td>${emp.department}</td>
          <td>${emp.status}</td>
          <td>${emp.attendanceCount}</td>
          <td class="actions">
            <button class="present" onclick="markPresent(${index})">Present</button>
             <button class="absent" onclick="markAbsent(${index})">Absent</button>
          </td>
        `;
        empTable.appendChild(row);
    });
    localStorage.setItem('employees', JSON.stringify(employees));
}
addEmployeeBtn.addEventListener('click', () => {
    const name = empName.value.trim();
    const id = empId.value.trim();
    const department = dept.value;

    if (!name || !id) {
        alert("Please enter valid employee details.");
        return;
    }

    const newEmployee = {
        name,
        id,
        department,
        status: "Absent",
        attendanceCount: 0
    };
    employees.push(newEmployee);
    empName.value = "";
    empId.value = "";
    dept.value = "HR";

    displayEmployees();
});
function markPresent(index) {
    employees[index].status = "Present";
    employees[index].attendanceCount++;
    displayEmployees();
}

function markAbsent(index) {
    employees[index].status = "Absent";
    displayEmployees();
}
applyFilterBtn.addEventListener('click', () => {
    let filtered = [...employees];
    if (filterDept.value !== "All") {
        filtered = filtered.filter(emp => emp.department === filterDept.value);
    }
    if (filterStatus.value !== "All") {
        filtered = filtered.filter(emp => emp.status === filterStatus.value);
    }
    if (sortOption.value === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption.value === "attendance") {
        filtered.sort((a, b) => b.attendanceCount - a.attendanceCount);
    }

    displayEmployees(filtered);
});
displayEmployees();