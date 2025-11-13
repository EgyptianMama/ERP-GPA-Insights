'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const timeSlots = [
  '09:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '12:00 - 13:00',
  '13:00 - 14:00',
  '14:00 - 15:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
];

const schedule = {
  Monday: [
    'Data Structures & Algo.',
    'Operating Systems',
    'Database Management',
    'LUNCH',
    'Computer Networks',
    'Software Engineering',
    'Library',
    '---',
  ],
  Tuesday: [
    'Operating Systems',
    'Web Technologies',
    'Artificial Intelligence',
    'LUNCH',
    'Data Structures & Algo.',
    'Database Management',
    'Sports',
    'Sports',
  ],
  Wednesday: [
    'Database Management',
    'Computer Networks',
    'Web Technologies',
    'LUNCH',
    'Operating Systems',
    'Data Structures & Algo.',
    '---',
    '---',
  ],
  Thursday: [
    'Software Engineering',
    'Artificial Intelligence',
    'Data Structures & Algo.',
    'LUNCH',
    'Web Technologies',
    'Operating Systems',
    'Lab: DS & Algo',
    'Lab: DS & Algo',
  ],
  Friday: [
    'Computer Networks',
    'Database Management',
    'Software Engineering',
    'LUNCH',
    'Artificial Intelligence',
    'Web Technologies',
    'Lab: Web Tech',
    'Lab: Web Tech',
  ],
  Saturday: [
    '---',
    '---',
    '---',
    'LUNCH',
    '---',
    '---',
    '---',
    '---',
  ],
};


const daysOfWeek = Object.keys(schedule);

export default function TimeTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Time Table</CardTitle>
        <CardDescription>
          Your class schedule for the current semester.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold">Time</TableHead>
              {daysOfWeek.map(day => (
                <TableHead key={day} className="text-center font-bold">{day}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {timeSlots.map((time, timeIndex) => (
              <TableRow key={time}>
                <TableCell className="font-semibold text-muted-foreground">{time}</TableCell>
                {daysOfWeek.map(day => {
                  const classInfo = (schedule as any)[day][timeIndex];
                  return (
                    <TableCell
                      key={`${day}-${time}`}
                      className={`text-center ${classInfo === 'LUNCH' ? 'bg-muted font-semibold' : ''}`}
                    >
                      {classInfo}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
