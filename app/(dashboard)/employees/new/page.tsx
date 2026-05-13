"use client";

import { AppHeader } from "@/components/app-header";
import { EmployeeForm } from "@/components/employees/employee-form";

export default function NewEmployeePage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Add Employee" />

      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-3xl">
          <EmployeeForm mode="create" />
        </div>
      </div>
    </div>
  );
}
