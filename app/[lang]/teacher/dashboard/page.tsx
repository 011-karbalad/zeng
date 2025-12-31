export default function TeacherDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-muted-foreground mt-2">
        Overview of your teaching activity
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border p-4">Courses: 3</div>
        <div className="rounded-lg border p-4">Students: 42</div>
        <div className="rounded-lg border p-4">Lessons: 18</div>
      </div>
    </div>
  )
}
