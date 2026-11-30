import "./WorkHours.css";

export default function WorkHours() {
  return (
    <main>
      <header>
        <h2>Work hours</h2>
        <h3>Log time against a project and track approvals</h3>
      </header>
      <aside>
        <h3>Log hours</h3>
        <div>
          <label>Project</label>
          <select>
            <option>EMS Portal</option>
            <option>Mobile App v2</option>
          </select>
        </div>
        <div></div>
      </aside>
    </main>
  );
}
