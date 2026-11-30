import "./Attendance.css";

export default function Attendance() {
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
            <div className="records-row">
              <div>19 Nov</div>
              <div>09:02</div>
              <div>18:10</div>
              <div>9.1</div>
              <div>Present</div>
            </div>
            <div className="records-row">
              <div>20 Nov</div>
              <div>09:15</div>
              <div>17:45</div>
              <div>8.5</div>
              <div>Present</div>
            </div>
            <div className="records-row">
              <div>21 Nov</div>
              <div>-</div>
              <div>-</div>
              <div>-</div>
              <div>Absent</div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
