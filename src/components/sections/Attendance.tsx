'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

type AttendanceStatus = 'Present' | 'Absent';

interface ClassAttendance {
  subject: string;
  time: string;
  status: AttendanceStatus;
}

const subjects = [
  'Data Structures & Algo.',
  'Operating Systems',
  'Database Management',
  'Computer Networks',
  'Software Engineering',
  'Artificial Intelligence',
  'Web Technologies',
];

const classTimes = [
  '09:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '12:00 - 13:00',
  '14:00 - 15:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
];

// Function to generate mock attendance data for a given day
const generateMockAttendance = (date: Date): ClassAttendance[] => {
  // Use a seed based on the date so the data is consistent for the same day
  const seed = date.getDate() + date.getMonth() + date.getFullYear();
  let pseudoRandom = Math.sin(seed) * 10000;
  
  return subjects.map((subject, index) => {
    pseudoRandom = Math.sin(pseudoRandom) * 10000;
    const status: AttendanceStatus = pseudoRandom - Math.floor(pseudoRandom) > 0.2 ? 'Present' : 'Absent';
    return {
      subject,
      time: classTimes[index],
      status,
    };
  });
};

export default function Attendance() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const attendanceData = useMemo(() => {
    return selectedDate ? generateMockAttendance(selectedDate) : [];
  }, [selectedDate]);

  const summary = useMemo(() => {
    const totalPresent = attendanceData.filter(c => c.status === 'Present').length;
    const totalAbsent = attendanceData.length - totalPresent;
    return { totalPresent, totalAbsent };
  }, [attendanceData]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1 flex justify-center">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          className="rounded-md border"
        />
      </div>
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Attendance</CardTitle>
            <CardDescription>
              Showing attendance for {selectedDate ? format(selectedDate, 'PPP') : 'N/A'}.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-around mb-6 text-center">
              <div>
                <p className="text-3xl font-bold text-green-500">{summary.totalPresent}</p>
                <p className="text-sm text-muted-foreground">Total Present</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-red-500">{summary.totalAbsent}</p>
                <p className="text-sm text-muted-foreground">Total Absent</p>
              </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceData.map((classInfo, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{classInfo.subject}</TableCell>
                    <TableCell>{classInfo.time}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={classInfo.status === 'Present' ? 'default' : 'destructive'}
                       className={classInfo.status === 'Present' ? 'bg-green-500/20 text-green-700 border-green-400' : 'bg-red-500/20 text-red-700 border-red-400'}>
                        {classInfo.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
