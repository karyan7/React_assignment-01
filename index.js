// Import default export
import calculateTax from './tax.js';

// Import named export
import { getEmployeeDetails } from './employee.js';

const employeeId = 101;

// Get employee
const employee = getEmployeeDetails(employeeId);

if (!employee) {
    console.log("Employee not found");
} else {
    const tax = calculateTax(employee.salary);

    console.log("Employee Details:");
    console.log(`ID: ${employee.id}`);
    console.log(`Name: ${employee.name}`);
    console.log(`Salary: ${employee.salary}`);
    console.log(`Calculated Tax: ${tax}`);
}