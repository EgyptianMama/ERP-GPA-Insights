'use client';

import { useMemo } from 'react';
import type { User as MockUser } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Pie, PieChart } from 'recharts';

export default function Performance({ userData }: { userData: MockUser | null }) {
  const overallPercentage = useMemo(() => {
    if (!userData?.marks || userData.marks.length === 0) return 0;
    const totalPossibleMarks = userData.marks.length * 50;
    const totalScoredMarks = userData.marks.reduce((acc, mark) => acc + mark.total, 0);
    return Math.round((totalScoredMarks / totalPossibleMarks) * 100);
  }, [userData]);

  const chartConfig = useMemo(() => {
    const config: any = {};
    if (userData?.marks) {
        userData.marks.forEach((mark) => {
        config[mark.subject] = {
            label: mark.subject,
            color: `hsl(var(--chart-${Object.keys(config).length + 1}))`,
        };
        });
    }
    return config;
  }, [userData]);

  const chartData = useMemo(() => {
    return userData?.marks?.map(mark => ({
      subject: mark.subject,
      marks: mark.total,
      fill: `hsl(var(--chart-${Object.keys(chartConfig).indexOf(mark.subject) + 1}))`,
    })) || [];
  }, [userData, chartConfig]);

  if (!userData?.marks) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <p>No performance data available for this student.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Overall Performance</CardTitle>
          <CardDescription>
            Your overall score based on internal assessments this semester.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold">{overallPercentage}%</span>
            <Progress value={overallPercentage} className="w-[60%]" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Internal Assessment Marks</CardTitle>
          <CardDescription>
            Detailed breakdown of your marks in each subject for the current semester.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/2">Subject</TableHead>
                  <TableHead className="text-center">Internal 1 (25)</TableHead>
                  <TableHead className="text-center">Internal 2 (25)</TableHead>
                  <TableHead className="text-right">Total (50)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {userData.marks.map((mark, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{mark.subject}</TableCell>
                    <TableCell className="text-center">{mark.internal1}</TableCell>
                    <TableCell className="text-center">{mark.internal2}</TableCell>
                    <TableCell className="text-right font-semibold">{mark.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex flex-col items-center justify-center">
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full max-w-[300px]">
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel nameKey="marks" />}
                />
                <Pie
                  data={chartData}
                  dataKey="marks"
                  nameKey="subject"
                  innerRadius={50}
                  strokeWidth={5}
                />
                <ChartLegend
                  content={<ChartLegendContent nameKey="subject" />}
                  className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                />
              </PieChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
