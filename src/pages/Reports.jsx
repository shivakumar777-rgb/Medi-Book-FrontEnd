import React, { useEffect, useState } from "react";
import { getMyReports, uploadReport, downloadReport } from "../services/api";

const Reports = ({ userId }) => {
  const [reports, setReports] = useState([]);
  const [file, setFile] = useState(null);
  const [details, setDetails] = useState({
    testName: "",
    patientName: "",
    gender: "",
    age: "",
    bloodGroup: "",
    bookingDate: ""
  });
  const [message, setMessage] = useState("");

  // Fetch user-specific reports
  const fetchReports = async () => {
    const data = await getMyReports(userId);
    setReports(data);
  };

  const handleDownload = (fileName) => downloadReport(fileName);

  const handleUpload = async () => {
    if (!file) return setMessage("Please select a file");
    const res = await uploadReport(file, details);
    setMessage(res.message);
    if (res.success) fetchReports();
  };

  useEffect(() => {
    if (userId) fetchReports();
  }, [userId]);

  return (
    <div>
      <h2>My Reports</h2>

      <h3>Upload New Report</h3>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <input type="text" placeholder="Test Name" onChange={(e) => setDetails({ ...details, testName: e.target.value })} />
      <input type="text" placeholder="Patient Name" onChange={(e) => setDetails({ ...details, patientName: e.target.value })} />
      <input type="text" placeholder="Gender" onChange={(e) => setDetails({ ...details, gender: e.target.value })} />
      <input type="number" placeholder="Age" onChange={(e) => setDetails({ ...details, age: e.target.value })} />
      <input type="text" placeholder="Blood Group" onChange={(e) => setDetails({ ...details, bloodGroup: e.target.value })} />
      <input type="date" onChange={(e) => setDetails({ ...details, bookingDate: e.target.value })} />
      <button onClick={handleUpload}>Upload</button>
      <p>{message}</p>

      <h3>All My Reports</h3>
      {reports.length === 0 ? (
        <p>No reports available</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Test Name</th>
              <th>Patient</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Blood Group</th>
              <th>Booking Date</th>
              <th>File</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id}>
                <td>{r.testName}</td>
                <td>{r.patientName}</td>
                <td>{r.gender}</td>
                <td>{r.age}</td>
                <td>{r.bloodGroup}</td>
                <td>{r.bookingDate}</td>
                <td><button onClick={() => handleDownload(r.fileName)}>Download</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Reports;
