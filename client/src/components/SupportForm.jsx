import { useState } from "react";
import axios from "axios";

function SupportForm({ setResponse, setLoading }) {
  const [formData, setFormData] = useState({
    customerId: "",
    name: "",
    request: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.request.trim()) return;

    setLoading(true);
    setResponse(null);

    try {
      const res = await axios.post("http://localhost:5000/api/support", formData);
      setResponse(res.data);
    } catch (err) {
      setResponse({ error: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h2>Submit a Support Request</h2>
      <div className="form">
        <div className="form-group">
          <label>Customer ID</label>
          <input
            type="text"
            name="customerId"
            placeholder="e.g. C001"
            value={formData.customerId}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="e.g. Alice Johnson"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Support Request</label>
          <textarea
            name="request"
            placeholder="Describe your issue or request..."
            value={formData.request}
            onChange={handleChange}
            rows={5}
          />
        </div>

        <button className="submit-btn" onClick={handleSubmit}>
          Submit Request
        </button>
      </div>
    </div>
  );
}

export default SupportForm;