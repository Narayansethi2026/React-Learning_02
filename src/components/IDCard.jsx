import React from 'react';
import './IDCard.css';

// Yahan hum props receive kar rahe hain
export default function IDCard({ name, course, rollNo, batch, bloodGroup, photo }) {
  return (
    <div className="id-card-wrapper">
      
      {/* Header */}
      <div className="card-header">
        <div className="college-logo">BCA</div>
        <div className="college-name">sutex bank of computer application </div>
      </div>

      {/* Body */}
      <div className="card-body">
        {/* Photo props se aa rahi hai */}
        <img src={photo} alt={name} className="student-photo" />
        
        <h2 className="student-name">{name}</h2>
        <p className="student-course">{course}</p>

        <div className="card-details">
          <div className="detail-item">
            <span className="detail-label">Roll No</span>
            <span className="detail-value">{rollNo}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Batch</span>
            <span className="detail-value">{batch}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Blood Grp</span>
            <span className="detail-value">{bloodGroup}</span>
          </div>
        </div>
      </div>

      {/* Footer Fake Barcode */}
      <div className="barcode-section"></div>
    </div>
  );
}