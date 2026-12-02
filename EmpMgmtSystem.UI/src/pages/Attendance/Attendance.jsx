import "./Attendance.css";

export default function Attendance() {
  // the below data needs to be changes with the one brought by the backend api calls
  const rawAttendanceRecords = [
    {
      date: "2026-11-19",
      checkIn: "2026-11-19T09:02:00",
      checkOut: "2026-11-19T19:10:00",
    },
    {
      date: "2026-11-18",
      checkIn: "2026-11-18T09:15:00",
      checkOut: "2026-11-18T17:45:00",
    },
    {
      date: "2026-11-17",
      checkIn: "",
      checkOut: "",
    },
    {
      date: "2026-11-16",
      checkIn: "2026-11-16T10:05:00",
      checkOut: "2026-11-16T20:08:00",
    },
  ];

  const attendanceRecords = rawAttendanceRecords.map((item) => {
    const hoursWorked =
      item.checkOut !== "" || item.checkIn !== ""
        ? (new Date(item.checkOut) - new Date(item.checkIn)) / (1000 * 60 * 60)
        : 0;
    // since Date1 - Date2 returns the diff in milliseconds we need to divide by 1000(secs), 60(mins), 60(hours) - to get the exact hours diff
    // also slice(11,16) on an ISO date give us the time.

    return {
      ...item,
      hours: hoursWorked.toFixed(2),
      status: hoursWorked >= "8" ? "Present" : "Absent",
    };
  });

  const totalPresent = attendanceRecords.reduce((acc, item) => {
    return item.status === "Present" ? acc + 1 : acc;
  }, 0);

  const totalAbsent = attendanceRecords.reduce((acc, item) => {
    return item.status === "Absent" ? acc + 1 : acc;
  }, 0);

  const avgHoursWorked = (
    attendanceRecords.reduce((acc, item) => {
      return acc + Number(item.hours);
    }, 0) / attendanceRecords.length
  ).toFixed(2);

  return (
    <div className="attendance-page">
      <header className="attendance-header">
        <div className="attendance-heading">
          <p className="attendance-eyebrow">Operations</p>
          <h1>Attendance</h1>
          <p className="attendance-summary">
            <span>My attendance</span>
            <span className="attendance-summary-divider" aria-hidden="true">
              ·
            </span>
            <span>November 2026</span>
          </p>
        </div>
      </header>

      <main className="attendance-content">
        <section
          className="attendance-metrics"
          aria-label="Monthly attendance summary"
        >
          <article className="attendance-metric attendance-metric--present">
            <div className="attendance-metric-label">Present</div>
            <div className="attendance-metric-value">{totalPresent}</div>
            <div className="attendance-metric-note">Days this month</div>
          </article>
          <article className="attendance-metric attendance-metric--absent">
            <div className="attendance-metric-label">Absent</div>
            <div className="attendance-metric-value">{totalAbsent}</div>
            <div className="attendance-metric-note">Day this month</div>
          </article>
          <article className="attendance-metric attendance-metric--hours">
            <div className="attendance-metric-label">Average hours</div>
            <div className="attendance-metric-value">{avgHoursWorked}</div>
            <div className="attendance-metric-note">Hours per workday</div>
          </article>
        </section>

        <section
          className="attendance-card"
          aria-label="Daily attendance records"
        >
          <header className="attendance-card-header">
            <div>
              <h2>Daily records</h2>
              <p>Clock-in, clock-out, and hours by day</p>
            </div>
            <span className="attendance-period">November 2026</span>
          </header>

          <div className="attendance-table-scroll">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Check in</th>
                  <th scope="col">Check out</th>
                  <th scope="col">Hours worked</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.map((item) => (
                  <tr key={item.date}>
                    <td>
                      <time dateTime={item.date}>
                        {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                          "en-US",
                          { month: "short", day: "numeric", year: "numeric" },
                        )}
                      </time>
                    </td>
                    <td>
                      <time dateTime={item.checkIn}>
                        {item.checkIn !== "" ? item.checkIn.slice(11, 16) : "-"}
                      </time>
                    </td>
                    <td>
                      <time dateTime={item.checkOut}>
                        {item.checkOut !== ""
                          ? item.checkOut.slice(11, 16)
                          : "-"}
                      </time>
                    </td>
                    <td>{!isNaN(item.hours) ? `${item.hours} hrs` : "-"} </td>
                    <td>
                      <span
                        className={`attendance-status attendance-status--${item.status.toLowerCase()}`}
                      >
                        {item.status !== undefined || NaN ? item.status : "-"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
