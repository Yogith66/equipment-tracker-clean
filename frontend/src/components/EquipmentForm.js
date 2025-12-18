import { useEffect, useState } from "react";
import axios from "axios";

const emptyForm = {
  name: "",
  type: "",
  status: "",
  lastCleaned: ""
};

export default function EquipmentForm({ refresh, editing, setEditing }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editing) {
      setForm(editing);
    }
  }, [editing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.type || !form.status) {
      alert("Please fill all required fields");
      return;
    }

    if (editing) {
      await axios.put(
        `http://localhost:5000/api/equipment/${editing.id}`,
        form
      );
    } else {
      await axios.post("http://localhost:5000/api/equipment", form);
    }

    setForm(emptyForm);
    setEditing(null);
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{editing ? "Edit Equipment" : "Add Equipment"}</h3>

      <input
        name="name"
        placeholder="Equipment Name"
        value={form.name}
        onChange={handleChange}
      />

      <select name="type" value={form.type} onChange={handleChange}>
        <option value="">Select Type</option>
        <option>Machine</option>
        <option>Vessel</option>
        <option>Tank</option>
        <option>Mixer</option>
      </select>

      <select name="status" value={form.status} onChange={handleChange}>
        <option value="">Select Status</option>
        <option>Active</option>
        <option>Inactive</option>
        <option>Under Maintenance</option>
      </select>

      <input
        type="date"
        name="lastCleaned"
        value={form.lastCleaned}
        onChange={handleChange}
      />

      <button type="submit">
        {editing ? "Update" : "Add"}
      </button>
    </form>
  );
}
