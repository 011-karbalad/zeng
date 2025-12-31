import Link from "next/link"

export default function TeacherCourses() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Your Courses</h1>

        <Link
          href="courses/new"
          className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
        >
          New Course
        </Link>
      </div>

      <div className="grid gap-4">
        <div className="rounded-lg border p-4">Basic English</div>
        <div className="rounded-lg border p-4">IELTS Prep</div>
      </div>
    </div>
  )
}
