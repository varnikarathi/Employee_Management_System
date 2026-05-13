import { NextRequest, NextResponse } from "next/server";
import {
  getAllEmployees,
  createEmployee,
  searchEmployees,
  getEmployeesByDepartment,
} from "@/lib/data-store";
import { EmployeeFormData } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const department = searchParams.get("department");
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    let employees = getAllEmployees();

    // Apply search filter
    if (search) {
      employees = searchEmployees(search);
    }

    // Apply department filter
    if (department && department !== "all") {
      employees = department ? getEmployeesByDepartment(department) : employees;
      if (search) {
        const searchResults = searchEmployees(search);
        employees = employees.filter((e) =>
          searchResults.some((s) => s.id === e.id)
        );
      }
    }

    // Apply sorting
    employees.sort((a, b) => {
      const aValue = a[sortBy as keyof typeof a];
      const bValue = b[sortBy as keyof typeof b];

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

    // Apply pagination
    const totalElements = employees.length;
    const totalPages = Math.ceil(totalElements / pageSize);
    const startIndex = (page - 1) * pageSize;
    const paginatedEmployees = employees.slice(startIndex, startIndex + pageSize);

    return NextResponse.json({
      success: true,
      data: {
        content: paginatedEmployees,
        totalElements,
        totalPages,
        currentPage: page,
        pageSize,
      },
    });
  } catch (error) {
    console.error("Error fetching employees:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch employees" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: EmployeeFormData = await request.json();

    // Validation
    if (!body.firstName || !body.lastName || !body.email) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    const newEmployee = createEmployee(body);

    return NextResponse.json(
      { success: true, data: newEmployee, message: "Employee created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating employee:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create employee" },
      { status: 500 }
    );
  }
}
