import axios from "axios";

export default function EquipmentTable({ data, refresh, setEditing }) {

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/equipment/${id}`);
    refresh();
  };

  return (
    <div>
      <h3>Equipment List</h3>

      {data.length === 0 ? (
        <p>No equipment available</p>
      ) : (
        <table style={{
         width: "100%",
         borderCollapse: "collapse",
         marginTop: "10px",
         backgroundColor: "#ffffff"
        }}>

          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Name</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Type</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Last Cleaned</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{item.name}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{item.type}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{item.status}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{item.lastCleaned}</td>
                <td>
                  <button onClick={() => setEditing(item)}>Edit</button>
                  <button onClick={() => handleDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
