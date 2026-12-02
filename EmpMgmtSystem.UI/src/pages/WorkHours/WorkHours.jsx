import "./WorkHours.css";

export default function WorkHours() {
  const workHours = [
    {
      date: "2026-11-19",
      project: "EMS Portal",
      hours: "8.0",
      status: "Approved",
    },
    {
      date: "2026-11-18",
      project: "Mobile App v2",
      hours: "6.5",
      status: "Pending",
    },
    {
      date: "2026-11-14",
      project: "EMS Portal",
      hours: "8.0",
      status: "Rejected",
    },
  ];
  return (
    <main className="workHours-container">
      <header>
        <h2>Work hours</h2>
        <h3>Log time against a project and track approvals</h3>
      </header>
      <section className="workHours-sections">
        <aside className="workHours-section-logHours">
          <h3>Log hours</h3>
          <div>
            <label>Project</label>
            <select>
              <option>EMS Portal</option>
              <option>Mobile App v2</option>
            </select>
          </div>
          <div>
            <label>Date</label>
            <input placeholder="Enter the date" type="calendar" />
          </div>
          <div>
            <label>Hours</label>
            <input type="text" placeholder="Enter hours worked" />
          </div>
          <div>
            <label>Task Description</label>
            <input type="text" placeholder="Describe the task done" />
          </div>
          <button type="submit">Submit entry</button>
        </aside>
        <aside>
          <h2>Recent entries</h2>
          <table className="workHours-table">
            <thead>
              <th>Date</th>
              <th>Project</th>
              <th>Hours</th>
              <th>Status</th>
            </thead>
            <tbody>
              {workHours.map((item, index) => (
                <tr key={index}>
                  <th>{item.date}</th>
                  <th>{item.project}</th>
                  <th>{item.hours}</th>
                  <th>{item.status}</th>
                </tr>
              ))}
            </tbody>
          </table>
        </aside>
      </section>
    </main>
  );
}
