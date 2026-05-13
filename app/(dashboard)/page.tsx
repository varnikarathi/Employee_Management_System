"use client";

import useSWR from "swr";
import { AppHeader } from "@/components/app-header";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { DepartmentChart } from "@/components/dashboard/department-chart";
import { SalaryChart } from "@/components/dashboard/salary-chart";
import { RecentHires } from "@/components/dashboard/recent-hires";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardStats } from "@/lib/types";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DashboardPage() {
  const { data, isLoading, error } = useSWR<{ success: boolean; data: DashboardStats }>(
    "/api/dashboard",
    fetcher
  );

  const stats = data?.data;

  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Dashboard" />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {isLoading ? (
          <DashboardSkeleton />
        ) : error ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Failed to load dashboard data</p>
          </div>
        ) : stats ? (
          <>
            <StatsCards stats={stats} />

            <div className="grid gap-6 lg:grid-cols-2">
              <DepartmentChart data={stats.departmentDistribution} />
              <SalaryChart data={stats.salaryDistribution} />
            </div>

            <RecentHires employees={stats.recentHires} />
          </>
        ) : null}
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-80 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </>
  );
}
