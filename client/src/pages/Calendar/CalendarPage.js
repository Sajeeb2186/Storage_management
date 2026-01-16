import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './CalendarPage.css';

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [scheduledFiles] = useState([]);

  return (
    <div className="calendar-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Calendar</h1>
          <p className="page-subtitle">View scheduled files</p>
        </div>
      </div>

      <div className="calendar-container">
        <div className="calendar-wrapper">
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            className="custom-calendar"
          />
        </div>

        <div className="scheduled-files">
          <h3>Files for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</h3>
          {scheduledFiles.length === 0 ? (
            <div className="empty-files">
              <p>No files scheduled for this date</p>
            </div>
          ) : (
            <div className="files-list">
              {scheduledFiles.map((file) => (
                <div key={file._id} className="file-item">
                  <div className="file-info">
                    <h4>{file.name}</h4>
                    <p>{file.size} bytes</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
