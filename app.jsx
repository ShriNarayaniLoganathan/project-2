import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    rating: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: "", phone: "", email: "", message: "", rating: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Feedback Form</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br/><br/>
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} /><br/><br/>
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br/><br/>
        
        <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange}></textarea><br/><br/>

        <select name="rating" value={form.rating} onChange={handleChange}>
          <option value="">Rating</option>
          <option value="1">1 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="5">5 ⭐</option>
        </select><br/><br/>

        <button type="submit">Submit</button>
      </form>

      {success && <p style={{ color: "green" }}>✅ Feedback submitted successfully!</p>}
    </div>
  );
}

export default App;