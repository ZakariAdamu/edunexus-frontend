type ApiJsonValue = string | number | boolean | null | ApiJsonValue[] | { [key: string]: ApiJsonValue };

interface DashboardBase {
  recentActivities: string[];
}

export interface AdminDashboardData extends DashboardBase {
  totalStudents: number;
  totalTeachers: number;
  activeExams: number;
  avgAttendance: number;
}

export interface TeacherDashboardData extends DashboardBase {
  myClassesCount: number;
  pendingGradingCount: number;
  nextDuty: {
    class: ApiJsonValue;
    subject: ApiJsonValue[][];
    startTime: ApiJsonValue[][];
    endTime: ApiJsonValue[][];
  } | null;
}

export interface StudentDashboardData extends DashboardBase {
  subjectsCount: number;
  upcomingExams: Array<{
    title: string;
    date: string | null;
    duration: number;
  }>;
  pendingExamsCount: number;
  attendancePercentage: number;
}

export type DashboardData = AdminDashboardData | TeacherDashboardData | StudentDashboardData;
