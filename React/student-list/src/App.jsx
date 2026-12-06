import { useState } from "react"


export default function App() {
  const [telebe, setTelebe] = useState("");
  const [telebeler, setTelebeler] = useState([])
  function addTelebe() {
    if (telebe.trim() === "") {
      return;
    }
    setTelebeler([...telebeler, telebe]);
    setTelebe('');
  }
  

  function deleteTelebe(index) {
    setTelebeler(telebeler.filter((item, i) => i !== index));
  }
  return (
    <div className="todoContainer">
      <div className="title">
        <h1>Tələbə siyahısı</h1>
        <p>Ümumi tələbə sayı : {telebeler.length}</p>
      </div>

      <div className="addContainer">
        <input
          type="text"
          placeholder="Tələbənin adı"
          value={telebe}
          onChange={(e) => setTelebe(e.target.value)}
        />

        <button onClick={addTelebe}>Əlavə et</button>
      </div>

      <div className="listContainer">
        <ul>
          {telebeler.length === 0 ? (
            <p className="emptyText">Siyahı boşdur</p>
          ) : (
            telebeler.map((item, index) => (
              <li key={index} className="list">
                {index + 1}. {item}
                <button onClick={() => deleteTelebe(index)}>Sil</button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
