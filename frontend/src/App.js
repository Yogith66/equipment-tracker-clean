import { useEffect, useState } from "react";
import axios from "axios";
import EquipmentForm from "./components/EquipmentForm";
import EquipmentTable from "./components/EquipmentTable";

function App() {
  const [equipment, setEquipment] = useState([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);

  const fetchEquipment = async () => {
    const response = await axios.get("http://localhost:5000/api/equipment");
    setEquipment(response.data);
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Equipment Tracker</h2>
      <input
      placeholder="Search by equipment name"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
       />
      <EquipmentForm
        refresh={fetchEquipment}
        editing={editing}
        setEditing={setEditing}
      />
      <EquipmentTable
        data={equipment.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
        )}

        refresh={fetchEquipment}
        setEditing={setEditing}
      />
    </div>
  );
}

export default App;

