import { redirect } from 'next/navigation';
import { getCurrentUser, homePathForRole } from '@/lib/auth';
import { getCourse, getUserById, listAllCourses, listAllLeaves, listAllTickets } from '@/lib/db';
import AdminDashboard from './admin-dashboard';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect(homePathForRole(user.role));

  const [courses, rawLeaves, tickets] = await Promise.all([
    listAllCourses(),
    listAllLeaves(),
    listAllTickets(),
  ]);

  const courseById = new Map(courses.map((c) => [c.id, c]));
  const leaves = await Promise.all(
    rawLeaves.map(async (l) => {
      const course = courseById.get(l.courseId) || l.course || (await getCourse(l.courseId));
      const student = l.student || (await getUserById(l.studentId));
      return {
        ...l,
        courseName: course ? `${course.code} ${course.name}` : '-',
        studentName: student?.name || '-',
      };
    })
  );

  return (
    <AdminDashboard
      user={user}
      courses={courses}
      leaves={leaves}
      tickets={tickets}
    />
  );
}
