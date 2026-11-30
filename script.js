
// Multi-Department Organization Resource Management System

// Load saved data
let employees = JSON.parse(localStorage.getItem("employees")) || [];
let resources = JSON.parse(localStorage.getItem("resources")) || [];
let allocations = JSON.parse(localStorage.getItem("allocations")) || [];

// Save data
function saveData() {
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("resources", JSON.stringify(resources));
    localStorage.setItem("allocations", JSON.stringify(allocations));
}

// Update Dashboard
function updateDashboard() {
    const cards = document.querySelectorAll(".card p");

    if (cards.length >= 4) {
        cards[0].textContent = 5;
        cards[1].textContent = employees.length + 3;
        cards[2].textContent = resources.length + 3;
        cards[3].textContent = allocations.length + 1;
    }
}

// Add Employee
function addEmployee(name, department, designation) {
    const employee = {
        id: "E" + Date.now(),
        name: name,
        department: department,
        designation: designation
    };

    employees.push(employee);
    saveData();
    updateDashboard();

    alert("Employee added successfully!");
}

// Add Resource
function addResource(name, quantity) {
    const resource = {
        id: "R" + Date.now(),
        name: name,
        quantity: quantity
    };

    resources.push(resource);
    saveData();
    updateDashboard();

    alert("Resource added successfully!");
}

// Allocate Resource
const allocationForm = document.getElementById("allocationForm");

if (allocationForm) {
    allocationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const inputs = allocationForm.querySelectorAll("input");
        const employeeName = inputs[0].value.trim();
        const resourceName = inputs[1].value.trim();
        const department = allocationForm.querySelector("select").value;

        const allocation = {
            id: Date.now(),
            employee: employeeName,
            resource: resourceName,
            department: department,
            date: new Date().toLocaleDateString()
        };

        allocations.push(allocation);

        saveData();
        updateDashboard();

        alert("Resource allocated successfully!");

        allocationForm.reset();
    });
}

// Display Employees
function displayEmployees() {
    console.log("Employee Details:", employees);
}

// Display Resources
function displayResources() {
    console.log("Resource Details:", resources);
}

// Display Allocations
function displayAllocations() {
    console.log("Allocation Details:", allocations);
}

// Print Report
function printReport() {
    window.print();
}

// Initialize Website
document.addEventListener("DOMContentLoaded", function() {
    updateDashboard();

    displayEmployees();
    displayResources();
    displayAllocations();

    console.log("Resource Management System Loaded Successfully!");
});
