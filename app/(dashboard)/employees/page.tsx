"use client";

import { useState } from "react";
import useSWR from "swr";
import { AppHeader } from "@/components/app-header";
import { EmployeeTable } from "@/components/employees/employee-table";
import { EmployeeFilters } from "@/components/employees/employee-filters";
import { Skeleton } from "@/components/ui/skeleton";
import { PaginatedResponse, Employee } from "@/lib/types";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const queryParams = new URLSearchParams({
    page: page.toString(),
    pageSize: pageSize.toString(),
    sortBy,
    sortOrder,
    ...(search && { search }),
    ...(department !== "all" && { department }),
  });

  const { data, isLoading, error, mutate } = useSWR<{
    success: boolean;
    data: PaginatedResponse<Employee>;
  }>(`/api/employees?${queryParams}`, fetcher);

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
    setPage(1);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleDepartmentChange = (value: string) => {
    setDepartment(value);
    setPage(1);
  };

  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Employees" />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        <EmployeeFilters
          search={search}
          onSearchChange={handleSearch}
          department={department}
          onDepartmentChange={handleDepartmentChange}
        />

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-12 w-full rounded-lg" />
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Failed to load employees</p>
          </div>
        ) : data?.data ? (
          <EmployeeTable
            employees={data.data.content}
            totalPages={data.data.totalPages}
            currentPage={data.data.currentPage}
            pageSize={pageSize}
            totalElements={data.data.totalElements}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
            onRefresh={mutate}
          />
        ) : null}
      </div>
    </div>
  );
}
