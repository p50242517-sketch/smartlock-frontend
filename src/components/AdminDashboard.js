import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/requests")
      .then((res) => res.json())
      .then((data) => setRequests(data));
  }, []);

  const approveRequest = async (id) => {
    const res = await fetch(`http://localhost:5000/api/approve/${id}`, {
      method: "POST",
    });
    const data = await res.json();
    alert(`✅ ${data.message}\nOTP: ${data.otp}`);
    window.location.reload();
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {requests.map((req) => (
        <div key={req._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <p><strong>Type:</strong> {req.type}</p>
          <p><strong>Description:</strong> {req.description}</p>
          <img src={`http://localhost:5000/uploads/${req.image}`} alt="Request" width={200} />
          <button
            onClick={() => approveRequest(req._id)}
            disabled={req.approved}
          >
            {req.approved ? "Approved ✅" : "Approve"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
