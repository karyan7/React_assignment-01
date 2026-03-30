// Named export
export function getEmployeeDetails(id) {
    const employees = [
        { id: 101, name: "Aryan", salary: 300000 },
        { id: 102, name: "Rahul", salary: 600000 },
        { id: 103, name: "Priya", salary: 1200000 }
    ];

    return employees.find(emp => emp.id === id);
}


