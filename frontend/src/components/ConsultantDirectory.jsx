import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ConsultantDirectory() {
  const [consultants, setConsultants] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/consultants')
      .then(res => setConsultants(res.data));
  }, []);

  return (
    <div>
      <h2>Our Doctors</h2>
      {consultants.map(c => (
        <p key={c._id}>{c.name} - {c.specialty} ({c.schedule})</p>
      ))}
    </div>
  );
}