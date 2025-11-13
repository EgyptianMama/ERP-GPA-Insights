'use client';

import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSkeleton,
} from '@/components/ui/sidebar';
import {
  Home,
  Book,
  Calendar,
  BarChart,
  Clock,
  FileText,
  ClipboardCheck,
  MessageSquare,
  Wallet,
  AlertCircle,
  BrainCircuit,
  LogOut,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import PredictedScore from '@/components/sections/PredictedScore';
import Attendance from '@/components/sections/Attendance';
import Performance from '@/components/sections/Performance';
import TimeTable from '@/components/sections/TimeTable';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { mockUsers } from '@/lib/mock-data';
import type { User as MockUser } from '@/lib/mock-data';


const navItems = [
  { href: '#', icon: Home, label: 'Dashboard' },
  { href: '#', icon: Book, label: 'Assessments' },
  { href: '#', icon: ClipboardCheck, label: 'Attendance' },
  { href: '#', icon: BarChart, label: 'Performance' },
  { href: '#', icon: BrainCircuit, label: 'Predicted Score' },
  { href: '#', icon: Clock, label: 'Time Table' },
  { href: '#', icon: FileText, label: 'Syllabus' },
  { href: '#', icon: Calendar, label: 'Calendar of Events' },
  { href: '#', icon: Wallet, label: 'Fees' },
  { href: '#', icon: MessageSquare, label: 'Feedback' },
  { href: '#', icon: AlertCircle, label: 'Grievance' },
];

const ComingSoon = ({ section }: { section: string }) => (
  <div className="flex flex-col items-center justify-center h-full text-center">
    <h3 className="text-2xl font-bold">Coming Soon!</h3>
    <p className="text-muted-foreground">The {section} section is under construction.</p>
  </div>
);

const StudentDashboardSkeleton = () => (
    <Card>
        <CardHeader>
            <CardTitle>Student Information</CardTitle>
            <CardDescription>Fetching your data from the database...</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
                <span className="font-semibold text-muted-foreground">Username:</span>
                <Skeleton className="h-7 w-32" />
            </div>
            <div className="flex flex-col gap-2">
                <span className="font-semibold text-muted-foreground">Email:</span>
                <Skeleton className="h-7 w-48" />
            </div>
            <div className="flex flex-col gap-2">
                <span className="font-semibold text-muted-foreground">Role:</span>
                <Skeleton className="h-7 w-20" />
            </div>
             <div className="flex flex-col gap-2">
                <span className="font-semibold text-muted-foreground">Joined:</span>
                <Skeleton className="h-7 w-28" />
            </div>
             <div className="flex flex-col gap-2">
                <span className="font-semibold text-muted-foreground">Department:</span>
                <Skeleton className="h-7 w-36" />
            </div>
             <div className="flex flex-col gap-2">
                <span className="font-semibold text-muted-foreground">Current Semester:</span>
                <Skeleton className="h-7 w-16" />
            </div>
        </CardContent>
    </Card>
)

const StudentDashboard = ({ userData }: { userData: MockUser | null }) => (
    <Card>
        <CardHeader>
            <CardTitle>Student Information</CardTitle>
            <CardDescription>This is your data from the university records.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col">
                <span className="font-semibold text-muted-foreground">Username:</span>
                <span className="text-lg">{userData?.firstName || 'N/A'} {userData?.lastName}</span>
            </div>
            <div className="flex flex-col">
                <span className="font-semibold text-muted-foreground">Email:</span>
                <span className="text-lg">{userData?.email || 'N/A'}</span>
            </div>
            <div className="flex flex-col">
                <span className="font-semibold text-muted-foreground">Role:</span>
                <span className="text-lg capitalize">{userData?.role || 'N/A'}</span>
            </div>
             <div className="flex flex-col">
                <span className="font-semibold text-muted-foreground">Student ID:</span>
                <span className="text-lg">{userData?.id || 'N/A'}</span>
            </div>
             <div className="flex flex-col">
                <span className="font-semibold text-muted-foreground">Department:</span>
                <span className="text-lg">{userData?.department || 'Not Assigned'}</span>
            </div>
             <div className="flex flex-col">
                <span className="font-semibold text-muted-foreground">Current Semester:</span>
                <span className="text-lg">{userData?.currentSemester || 'N/A'}</span>
            </div>
        </CardContent>
    </Card>
);


export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('Dashboard');

  const userData = useMemo(() => {
    if (!user) return null;
    return mockUsers.find(u => u.email === user.email) || null;
  }, [user]);

  const isUserDataLoading = isUserLoading;

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
      return;
    }
    if (userData?.role === 'teacher') {
      router.push('/teacher/dashboard');
    }
  }, [user, isUserLoading, router, userData]);

  if (isUserLoading || !userData || userData.role !== 'student') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  const handleLogout = () => {
    if (auth) {
      auth.signOut();
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'Dashboard':
        return (isUserDataLoading) ? <StudentDashboardSkeleton /> : <StudentDashboard userData={userData} />;
      case 'Predicted Score':
        return <PredictedScore userData={userData} />;
      case 'Attendance':
        return <Attendance />;
      case 'Performance':
        return <Performance userData={userData} />;
      case 'Time Table':
        return <TimeTable />;
      default:
        return <ComingSoon section={activeSection} />;
    }
  };

  const getInitials = (email: string | null | undefined) => {
    return email ? email.substring(0, 2).toUpperCase() : 'U';
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-semibold tracking-tight">GPA Insights</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {isUserLoading ? (
              <>
                <SidebarMenuSkeleton showIcon />
                <SidebarMenuSkeleton showIcon />
                <SidebarMenuSkeleton showIcon />
                <SidebarMenuSkeleton showIcon />
                <SidebarMenuSkeleton showIcon />
              </>
            ) : navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  onClick={() => setActiveSection(item.label)}
                  isActive={activeSection === item.label}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1">
             <h2 className="text-2xl font-semibold">{activeSection}</h2>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                 <Avatar className="h-9 w-9">
                  {(isUserLoading || !user) ? (
                    <Skeleton className="h-9 w-9 rounded-full" />
                  ) : (
                    <>
                      <AvatarImage src={userData?.photoURL || user?.photoURL || ''} alt="User avatar" />
                      <AvatarFallback>{getInitials(user?.email)}</AvatarFallback>
                    </>
                  )}
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
               {isUserDataLoading ? (
                <div className="p-2">
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-3 w-32" />
                </div>
              ) : (
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {userData?.firstName || user?.displayName || 'Student'} {userData?.lastName}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} disabled={isUserLoading}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="p-6">
          {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

const GraduationCap = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z" />
    <path d="M22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </svg>
);

    