'use client';

import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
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
} from '@/components/ui/sidebar';
import {
  Home,
  Users,
  Book,
  ClipboardList,
  CalendarCheck,
  Megaphone,
  UserCircle,
  LogOut,
  GraduationCap,
  BookOpen,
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
import { Skeleton } from '@/components/ui/skeleton';
import { mockUsers } from '@/lib/mock-data';

const navItems = [
  { href: '#', icon: Home, label: 'Dashboard' },
  { href: '#', icon: BookOpen, label: 'Classes' },
  { href: '#', icon: Users, label: 'Students' },
  { href: '#', icon: Book, label: 'Assignments' },
  { href: '#', icon: ClipboardList, label: 'Gradebook' },
  { href: '#', icon: CalendarCheck, label: 'Attendance' },
  { href: '#', icon: Megaphone, label: 'Announcements' },
  { href: '#', icon: UserCircle, label: 'Profile' },
];

const ComingSoon = ({ section }: { section: string }) => (
    <div
      className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm"
    >
      <div className="flex flex-col items-center gap-1 text-center">
        <ClipboardList className="w-16 h-16 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight">
          {section} Coming Soon
        </h3>
        <p className="text-sm text-muted-foreground">
          This section is under construction. Check back later for updates.
        </p>
      </div>
    </div>
);

const TeacherDashboardContent = () => (
     <div
          className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm"
        >
          <div className="flex flex-col items-center gap-1 text-center">
            <Users className="w-16 h-16 text-muted-foreground" />
            <h3 className="text-2xl font-bold tracking-tight">
              Welcome, Teacher!
            </h3>
            <p className="text-sm text-muted-foreground">
              This is your central hub for managing students, assignments, and grades.
            </p>
          </div>
        </div>
)


export default function TeacherDashboardPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('Dashboard');

  const userData = useMemo(() => {
    if (!user) return null;
    return mockUsers.find(u => u.email === user.email) || null;
  }, [user]);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
      return;
    }
    if (!isUserLoading && userData?.role === 'student') {
        router.push('/dashboard');
    }
  }, [user, isUserLoading, userData, router]);

  const handleLogout = () => {
    if (auth) {
      auth.signOut();
    }
  };

  const getInitials = (email: string | null | undefined) => {
    return email ? email.substring(0, 2).toUpperCase() : 'T';
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'Dashboard':
        return <TeacherDashboardContent />;
      default:
        return <ComingSoon section={activeSection} />;
    }
  };
  
  if (isUserLoading || !userData || userData.role !== 'teacher') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
         <SidebarHeader>
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-semibold tracking-tight">Teacher Portal</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
            <SidebarMenu>
                {navItems.map((item) => (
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
               {isUserLoading ? (
                <div className="p-2">
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-3 w-32" />
                </div>
              ) : (
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {userData?.firstName || user?.displayName || 'Teacher'} {userData?.lastName}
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

        <main className="p-6 flex flex-1 flex-col gap-4">
          {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
