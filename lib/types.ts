export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  department: string;
  designation: string;
  salary: number;
  joiningDate: string;
  status: "ACTIVE" | "INACTIVE" | "ON_LEAVE";
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeFormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  department: string;
  designation: string;
  salary: number;
  joiningDate: string;
  status: "ACTIVE" | "INACTIVE" | "ON_LEAVE";
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  onLeaveEmployees: number;
  departmentDistribution: { department: string; count: number }[];
  salaryDistribution: { range: string; count: number }[];
  recentHires: Employee[];
}

export const DEPARTMENTS = [
  "Engineering",
  "Product",
  "Design",
  "Marketing",
  "Sales",
  "Human Resources",
  "Finance",
  "Operations",
  "Customer Support",
  "Legal",
] as const;

export const DESIGNATIONS = [
  "Intern",
  "Junior",
  "Associate",
  "Senior",
  "Lead",
  "Manager",
  "Senior Manager",
  "Director",
  "VP",
  "C-Level",
] as const;
