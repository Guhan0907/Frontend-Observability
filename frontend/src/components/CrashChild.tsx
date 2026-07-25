// Mounted only when "React Render Crash" is clicked. Throws during render by
// accessing a property on undefined — caught by the surrounding FaroErrorBoundary,
// which reports it to Faro with full component-stack context.
export function CrashChild() {
  const user = undefined as unknown as { name: string }
  return <div>{user.name}</div>
}
