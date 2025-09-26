import React, { useState, useRef, useEffect } from "react";
import Webcam from "react-webcam";

function AccessRequestForm() {
  const [type, setType] = useState("visitor");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [requestId, setRequestId] = useState(null);
  const [status, setStatus] = useState("");
  const [otp, setOtp] = useState("");
  const webcamRef = useRef(null);

  const openCamera = () => setShowCamera(true);
  const closeCamera = () => setShowCamera(false);

  const takePhoto = () => {
    const screenshot = webcamRef.current.getScreenshot();
    setImage(screenshot);
    closeCamera();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return;

    const blob = await (await fetch(image)).blob();
    const formData = new FormData();
    formData.append("type", type);
    formData.append("description", description);
    formData.append("image", blob, "capture.jpg");

    const res = await fetch("http://localhost:5000/api/access-request", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setMessage(data.message || "Request submitted");
    setRequestId(data._id);
    setStatus("Pending");
  };

  useEffect(() => {
    if (!requestId) return;
    const interval = setInterval(() => {
      fetch(`http://localhost:5000/api/status/${requestId}`)
        .then((res) => res.json())
        .then((data) => {
          setStatus(data.status);
          if (data.status === "Approved") {
            setOtp(data.otp);
            clearInterval(interval);
          }
        });
    }, 3000);

    return () => clearInterval(interval);
  }, [requestId]);

  return (
    <div>
      <h2>Access Request</h2>
      <form onSubmit={handleSubmit}>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="visitor">Visitor</option>
          <option value="guest">Guest</option>
          <option value="family">Family</option>
        </select>

        {!image && !showCamera && (
          <button type="button" onClick={openCamera}>Capture Image</button>
        )}

        {showCamera && (
          <div>
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              width={300}
            />
            <button type="button" onClick={takePhoto}>Take Photo</button>
            <button type="button" onClick={closeCamera}>Cancel</button>
          </div>
        )}

        {image && (
          <div>
            <img src={image} alt="Captured" width={200} />
            <button type="button" onClick={() => { setImage(null); openCamera(); }}>
              Retake
            </button>
          </div>
        )}

        <textarea
          placeholder="Request description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Submit Request</button>
      </form>

      {message && <p>{message}</p>}
      {status === "Pending" && <p>⏳ Waiting for admin approval...</p>}
      {status === "Approved" && <p>✅ Approved! Your OTP is: <strong>{otp}</strong></p>}
    </div>
  );
}

export default AccessRequestForm;
