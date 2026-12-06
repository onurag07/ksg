export default function SetupPage() {
  return (
    <section>
      <h1>Interview Setup</h1>
      <form action="/interview" method="get">
        <label htmlFor="role">Role</label>
        <input id="role" name="role" defaultValue="Frontend Engineer" />
        <label htmlFor="level">Level</label>
        <select id="level" name="level" defaultValue="senior">
          <option value="junior">Junior</option>
          <option value="mid">Mid</option>
          <option value="senior">Senior</option>
        </select>
        <label htmlFor="stack">Stack</label>
        <input id="stack" name="stack" defaultValue="Next.js, TypeScript" />
        <button type="submit">Begin Interview</button>
      </form>
    </section>
  );
}
