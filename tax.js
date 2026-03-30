// Default export
export default function calculateTax(salary) {
    let tax = 0;

    if (salary <= 250000) {
        tax = 0;
    } else if (salary <= 500000) {
        tax = salary * 0.05;
    } else if (salary <= 1000000) {
        tax = salary * 0.2;
    } else {
        tax = salary * 0.3;
    }

    return tax;
}