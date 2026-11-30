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
      date: "2026-11-16",
      checkIn: "2026-11-16T10:05:00",
      checkOut: "2026-11-16T20:08:00",
    },
  ];

  const attendanceRecords = rawAttendanceRecords.map((item, index) => {
    const hoursWorked =
      (new Date(item.checkOut) - new Date(item.checkIn)) / (1000 * 60 * 60);
    // since Date1 - Date2 returns the diff in milliseconds we need to divide by 1000(secs), 60(mins), 60(hours) - to get the exact hours diff
    // also slice(11,16) on an ISO date give us the time.
    return {
      ...item,
      hours: hoursWorked.toFixed(2),
      status: hoursWorked >= "8" ? "Present" : "Absent",
    };
  });

  return (
    <div className="attendance-container">
      <header className="attendance-header">
        <h2>My attendance</h2>
        <h3>November 2026</h3>
      </header>
      <main>
        <section className="attendance-cards">
          <div>
            <div>Present</div>
            <div>13</div>
          </div>
          <div>
            <div>Absent</div>
            <div>1</div>
          </div>
          <div>
            <div>Avg hours</div>
            <div>8.2</div>
          </div>
        </section>
        <section className="attendance-section">
          <header>
            <div>Date</div>
            <div>Check In</div>
            <div>Check Out</div>
            <div>Hours</div>
            <div>Status</div>
          </header>
          <aside className="attendance-records">
            {attendanceRecords.map((item, index) => (
              <div className="records-row" key={index}>
                <div>{item.date}</div>
                <div>{item.checkIn.slice(11, 16)}</div>
                <div>{item.checkOut.slice(11, 16)}</div>
                <div>{item.hours}</div>
                <div>{item.status}</div>
              </div>
            ))}
          </aside>
        </section>
      </main>
    </div>
  );
}
