"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { Activity, BookOpen, CalendarDays, ClipboardCheck, GraduationCap, Users } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useSession } from "@/features/auth/session-provider";
import { normalizeApiError } from "@/lib/api/api-error";

import { getDashboardData } from "./dashboard.api";
import type { DashboardData } from "./dashboard.types";

export function DashboardHome() {
  const router = useRouter();
  const { user } = useSession();
  const [data, setData] = useState<DashboardData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    if (attempt > 0) setData(null);
    setIsLoading(true);
    setErrorMessage(null);

    void getDashboardData()
      .then((response) => {
        if (active) setData(response.data);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const apiError = normalizeApiError(error);
        setErrorMessage(apiError.message);
        toast.error(apiError.message);
        if (apiError.status === 401) router.replace("/auth/login");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attempt, router]);

  if (isLoading) {
    return (
      <p className="text-muted-foreground" role="status">
        Loading dashboard…
      </p>
    );
  }

  if (errorMessage) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p role="alert">{errorMessage}</p>
        <Button onClick={() => setAttempt((current) => current + 1)}>Retry</Button>
      </div>
    );
  }

  if (!data) return null;

  const metrics = getMetrics(data);

  return (
    <div className="@container/main flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
        <p className="text-muted-foreground mt-1 capitalize">{user?.role} dashboard</p>
      </div>

      <section aria-label="Dashboard metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map(({ label, value, Icon }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <CardTitle className="text-muted-foreground text-sm font-medium">{label}</CardTitle>
              <Icon className="text-muted-foreground size-4" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tabular-nums">{value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {"upcomingExams" in data && data.upcomingExams.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Upcoming exams</CardTitle>
            <CardDescription>Exam dates returned for your account.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {data.upcomingExams.map((exam) => (
              <div key={`${exam.title}-${exam.date}`} className="flex items-start gap-3 border-b pb-3 last:border-0">
                <CalendarDays className="text-muted-foreground mt-0.5 size-4" aria-hidden="true" />
                <div>
                  <p className="font-medium">{exam.title}</p>
                  <p className="text-muted-foreground text-sm">
                    {exam.date ? new Date(exam.date).toLocaleDateString() : "Date unavailable"}
                    {` · ${exam.duration} minutes`}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="size-4" aria-hidden="true" />
            Recent activity
          </CardTitle>
          <CardDescription>Latest activity available to your account.</CardDescription>
        </CardHeader>
        <CardContent>
          {data.recentActivities.length > 0 ? (
            <ul className="divide-y">
              {data.recentActivities.map((activity, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: API activity strings have no stable identifiers.
                <li key={index} className="py-3 first:pt-0 last:pb-0">
                  {activity}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">No recent activity.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function getMetrics(data: DashboardData) {
  if ("totalStudents" in data) {
    return [
      { label: "Students", value: data.totalStudents, Icon: GraduationCap },
      { label: "Teachers", value: data.totalTeachers, Icon: Users },
      { label: "Active exams", value: data.activeExams, Icon: ClipboardCheck },
    ];
  }

  if ("myClassesCount" in data) {
    return [
      { label: "Assigned classes", value: data.myClassesCount, Icon: GraduationCap },
      { label: "Pending grading", value: data.pendingGradingCount, Icon: ClipboardCheck },
    ];
  }

  return [
    { label: "Subjects", value: data.subjectsCount, Icon: BookOpen },
    { label: "Pending exams", value: data.pendingExamsCount, Icon: ClipboardCheck },
  ];
}
