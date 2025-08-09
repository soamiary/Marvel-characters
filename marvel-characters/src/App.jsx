import { useState } from "react";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [name, setName] = useState("");
  const [universe, setUniverse] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !universe) return;

    if (editId !== null) {
      setCharacters(characters.map(c =>
        c.id === editId ? { ...c, name, universe } : c
      ));
      setEditId(null);
    } else {
      setCharacters([...characters, {
        id: characters.length ? characters[characters.length - 1].id + 1 : 1,
        name,
        universe
      }]);
    }

    setName("");
    setUniverse("");
  };

  const handleDelete = (id) => {
    setCharacters(characters.filter(c => c.id !== id));
  };

  const handleEdit = (char) => {
    setName(char.name);
    setUniverse(char.universe);
    setEditId(char.id);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Marvel Characters</h1>
      <table  border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Universe</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {characters.map((char) => (
            <tr key={char.id}>
              <td>{char.id}</td>
              <td>{char.name}</td>
              <td>{char.universe}</td>
              <td>
                <button onClick={() => handleEdit(char)}>Update</button>
                <button onClick={() => handleDelete(char.id)} style={{ marginLeft: "10px" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer style={{ marginTop: "20px" }}>
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div style={{ marginTop: "10px" }}>
            <input
              type="text"
              placeholder="Universe"
              value={universe}
              onChange={(e) => setUniverse(e.target.value)}
            />
          </div>
          <div style={{ marginTop: "10px" }}>
            <button type="submit">{editId ? "Update" : "Submit"}</button>
          </div>
        </form>
      </footer>
    </div>
  );
}
