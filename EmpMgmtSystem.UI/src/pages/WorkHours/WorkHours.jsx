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
      <header className="workHours-header">
        <div className="workHours-heading">
          <p className="workHours-eyebrow">Operations</p>
          <h1>Work hours</h1>
          <p>Log time against a project and track approvals</p>
        </div>
      </header>
      <section className="workHours-sections">
        <aside className="workHours-section-logHours">
          <header className="workHours-card-header">
            <h2>Log hours</h2>
            <p>Record time spent on a project</p>
          </header>
          <div>
            <label htmlFor="workHours-project">Project</label>
            <select id="workHours-project">
              <option>EMS Portal</option>
              <option>Mobile App v2</option>
            </select>
          </div>
          <div>
            <label htmlFor="workHours-date">Date</label>
            <input id="workHours-date" type="date" />
          </div>
          <div>
            <label htmlFor="workHours-hours">Hours</label>
            <input
              id="workHours-hours"
              type="number"
              min="0"
              step="0.25"
              placeholder="Enter hours worked"
            />
          </div>
          <div>
            <label htmlFor="workHours-description">Task description</label>
            <textarea
              id="workHours-description"
              placeholder="Describe the task done"
              rows="3"
            />
          </div>
          <button type="button">Submit entry</button>
        </aside>
        <aside className="workHours-section-recent">
          <header className="workHours-card-header">
            <div>
              <h2>Recent entries</h2>
              <p>Your latest submitted work hours</p>
            </div>
          </header>
          <div className="workHours-table-scroll">
            <table className="workHours-table">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Project</th>
                  <th scope="col">Hours</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {workHours.map((item) => (
                  <tr key={`${item.date}-${item.project}`}>
                    <td>
                      <time dateTime={item.date}>{item.date}</time>
                    </td>
                    <td>{item.project}</td>
                    <td>{item.hours} hrs</td>
                    <td>
                      <span
                        className={`workHours-status workHours-status--${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </aside>
      </section>
    </main>
  );
}
