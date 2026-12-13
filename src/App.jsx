import React from 'react';
import IDCard from './components/IDCard';

export default function App() {
  return (
    // Dark background taaki glass effect chamke
    <div style={{
      backgroundColor: '#0f172a', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      gap: '30px',
      padding: '40px'
    }}>
      
      <h1 style={{ color: 'white', marginBottom: '20px' }}>College ID Cards</h1>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
        
        {/* Pehla Student (Props Pass Ho Rahe Hain) */}
        <IDCard 
          name="Rahul Sharma"
          course="BCA - 4th Semester"
          rollNo="21BCA045"
          batch="2023-2026"
          bloodGroup="O+"
          photo="https://randomuser.me/api/portraits/men/32.jpg"
        />

        {/* Doosra Student (Same Component, Naya Data) */}
        <IDCard 
          name="Narayan Sethi"
          course="BCA - 4th Semester"
          rollNo="21BCA012"
          batch="2023-2026"
          bloodGroup="B+"
          photo="https://randomuser.me/api/portraits/men/44.jpg"
        />

      </div>
    </div>
  );
}