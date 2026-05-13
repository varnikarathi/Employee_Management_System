import { Employee, DEPARTMENTS, DESIGNATIONS } from "./types";

// In-memory data store (simulates H2 database)
let employees: Employee[] = [];

// Generate sample data
function generateSampleData(): Employee[] {
  const firstNames = [
    "James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda",
    "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica",
    "Thomas", "Sarah", "Charles", "Karen", "Christopher", "Lisa", "Daniel", "Nancy",
    "Matthew", "Betty", "Anthony", "Margaret", "Mark", "Sandra", "Donald", "Ashley"
  ];

  const lastNames = [
    "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
    "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson",
    "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson",
    "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker"
  ];

  const statuses: ("ACTIVE" | "INACTIVE" | "ON_LEAVE")[] = ["ACTIVE", "ACTIVE", "ACTIVE", "ACTIVE", "INACTIVE", "ON_LEAVE"];

  const sampleEmployees: Employee[] = [];

  for (let i = 0; i < 50; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const department = DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)];
    const designation = DESIGNATIONS[Math.floor(Math.random() * DESIGNATIONS.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    // Generate salary based on designation
    const baseSalary: Record<string, number> = {
      "Intern": 30000,
      "Junior": 50000,
      "Associate": 65000,
      "Senior": 85000,
      "Lead": 110000,
      "Manager": 130000,
      "Senior Manager": 150000,
      "Director": 180000,
      "VP": 220000,
      "C-Level": 300000,
    };

    const salary = baseSalary[designation] + Math.floor(Math.random() * 20000);

    // Generate random joining date within last 5 years
    const now = new Date();
    const fiveYearsAgo = new Date(now.getFullYear() - 5, now.getMonth(), now.getDate());
    const randomDate = new Date(
      fiveYearsAgo.getTime() + Math.random() * (now.getTime() - fiveYearsAgo.getTime())
    );

    const createdAt = new Date().toISOString();

    sampleEmployees.push({
      id: `emp-${String(i + 1).padStart(4, "0")}`,
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@company.com`,
      phoneNumber: `+1-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
      department,
      designation,
      salary,
      joiningDate: randomDate.toISOString().split("T")[0],
      status,
      createdAt,
      updatedAt: createdAt,
    });
  }

  return sampleEmployees;
}

// Initialize with sample data
employees = generateSampleData();

export function getAllEmployees(): Employee[] {
  return [...employees];
}

export function getEmployeeById(id: string): Employee | undefined {
  return employees.find((emp) => emp.id === id);
}

export function createEmployee(data: Omit<Employee, "id" | "createdAt" | "updatedAt">): Employee {
  const now = new Date().toISOString();
  const newEmployee: Employee = {
    ...data,
    id: `emp-${String(employees.length + 1).padStart(4, "0")}-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };
  employees.push(newEmployee);
  return newEmployee;
}

export function updateEmployee(id: string, data: Partial<Omit<Employee, "id" | "createdAt" | "updatedAt">>): Employee | null {
  const index = employees.findIndex((emp) => emp.id === id);
  if (index === -1) return null;

  employees[index] = {
    ...employees[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return employees[index];
}

export function deleteEmployee(id: string): boolean {
  const index = employees.findIndex((emp) => emp.id === id);
  if (index === -1) return false;

  employees.splice(index, 1);
  return true;
}

export function searchEmployees(query: string): Employee[] {
  const lowerQuery = query.toLowerCase();
  return employees.filter(
    (emp) =>
      emp.firstName.toLowerCase().includes(lowerQuery) ||
      emp.lastName.toLowerCase().includes(lowerQuery) ||
      emp.email.toLowerCase().includes(lowerQuery) ||
      emp.department.toLowerCase().includes(lowerQuery) ||
      emp.designation.toLowerCase().includes(lowerQuery)
  );
}

export function getEmployeesByDepartment(department: string): Employee[] {
  return employees.filter((emp) => emp.department === department);
}

export function getDashboardStats() {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.status === "ACTIVE").length;
  const inactiveEmployees = employees.filter((e) => e.status === "INACTIVE").length;
  const onLeaveEmployees = employees.filter((e) => e.status === "ON_LEAVE").length;

  // Department distribution
  const deptCount: Record<string, number> = {};
  employees.forEach((emp) => {
    deptCount[emp.department] = (deptCount[emp.department] || 0) + 1;
  });
  const departmentDistribution = Object.entries(deptCount).map(([department, count]) => ({
    department,
    count,
  }));

  // Salary distribution
  const salaryRanges = [
    { min: 0, max: 50000, label: "<$50k" },
    { min: 50000, max: 75000, label: "$50k-$75k" },
    { min: 75000, max: 100000, label: "$75k-$100k" },
    { min: 100000, max: 150000, label: "$100k-$150k" },
    { min: 150000, max: Infinity, label: "$150k+" },
  ];

  const salaryDistribution = salaryRanges.map((range) => ({
    range: range.label,
    count: employees.filter((e) => e.salary >= range.min && e.salary < range.max).length,
  }));

  // Recent hires (last 30 days - for demo, we'll show the 5 most recently joined)
  const recentHires = [...employees]
    .sort((a, b) => new Date(b.joiningDate).getTime() - new Date(a.joiningDate).getTime())
    .slice(0, 5);

  return {
    totalEmployees,
    activeEmployees,
    inactiveEmployees,
    onLeaveEmployees,
    departmentDistribution,
    salaryDistribution,
    recentHires,
  };
}
