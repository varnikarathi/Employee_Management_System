"use client";

import { use } from "react";
import useSWR from "swr";
import { AppHeader } from "@/components/app-header";
import { EmployeeForm } from "@/components/employees/employee-form";
import { Skeleton } from "@/components/ui/skeleton";
import { Employee } from "@/lib/types";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, isLoading, error } = useSWR<{ success: boolean; data: Employee }>(
    `/api/employees/${id}`,
    fetcher
  );

  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Edit Employee" />

      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-3xl">
          {isLoading ? (
            <Skeleton className="h-[600px] w-full rounded-xl" />
          ) : error || !data?.data ? (
            <div className="flex items-center justify-center h-64">
              <p className="text-muted-foreground">Employee not found</p>
            </div>
          ) : (
            <EmployeeForm employee={data.data} mode="edit" />
          )}
        </div>
      </div>
    </div>
  );
}
