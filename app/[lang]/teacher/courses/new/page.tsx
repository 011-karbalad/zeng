export default function NewCourse() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-4">Create New Course</h1>

      <div className="space-y-4">
        <input
          className="w-full rounded-md border p-2"
          placeholder="Course title"
        />
        <textarea
          className="w-full rounded-md border p-2"
          placeholder="Description"
        />
        <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
          Create
        </button>
      </div>
    </div>
  )
}
