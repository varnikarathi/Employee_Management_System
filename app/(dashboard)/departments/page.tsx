"use client";

import useSWR from "swr";
import Link from "next/link";
import { Users, ArrowRight } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { DashboardStats } from "@/lib/types";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DepartmentsPage() {
  const { data, isLoading, error } = useSWR<{ success: boolean; data: DashboardStats }>(
    "/api/dashboard",
    fetcher
  );

  const stats = data?.data;
  const totalEmployees = stats?.totalEmployees || 0;

  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Departments" />

      <div className="flex-1 p-6 overflow-auto">
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">All Departments</h2>
            <p className="text-sm text-muted-foreground">
              Overview of employees across all departments
            </p>
          </div>

          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-40 rounded-xl" />
              ))}
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-64">
              <p className="text-muted-foreground">Failed to load departments</p>
            </div>
          ) : stats ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stats.departmentDistribution.map((dept) => {
                const percentage = Math.round((dept.count / totalEmployees) * 100);
                return (
                  <Card key={dept.department} className="bg-card border-border">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-base font-medium">
                        {dept.department}
                      </CardTitle>
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-end gap-1">
                          <span className="text-3xl font-bold text-card-foreground">
                            {dept.count}
                          </span>
                          <span className="text-sm text-muted-foreground mb-1">
                            employees
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Progress value={percentage} className="h-2" />
                          <span className="text-sm text-muted-foreground">
                            {percentage}%
                          </span>
                        </div>
                      </div>

                      <Button variant="ghost" size="sm" asChild className="w-full">
                        <Link
                          href={`/employees?department=${encodeURIComponent(dept.department)}`}
                          className="justify-between"
                        >
                          View Employees
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
