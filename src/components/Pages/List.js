// // ShowList.js
import React, { useState } from "react";
import DataList from "../DataList";
import AddDataModal from "../AddDataModal";
import UpdateDataModal from "../UpdateDataModal";

const baseURL = "https://6915405a84e8bd126af939de.mockapi.io/user";

function App() {
  const [data, setData] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // Fetch data from the API
  const fetchData = async () => {
    try {
      const response = await fetch(baseURL);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Handle Add Modal open
  const openAddModal = () => setIsAddModalOpen(true);

  // Handle Update Modal open
  const openUpdateModal = (item) => {
    setEditItem(item);
    setIsUpdateModalOpen(true);
  };

  // Close modals
  const closeModal = () => {
    setIsAddModalOpen(false);
    setIsUpdateModalOpen(false);
    setEditItem(null);
  };

  // Handle delete operation
  const handleDeleteData = async (id) => {
    try {
      const response = await fetch(`${baseURL}/${id}`, { method: "DELETE" });
      if (response.ok) {
        alert("데이터가 삭제되었습니다.");
        fetchData(); // Refresh the data list
      } else {
        alert("삭제 실패");
      }
    } catch (error) {
      console.error("Error deleting data:", error);
    }
  };

  return (
    <div className="App">
      <h1>출석체크 CRUD (22200539 이시온)</h1>
      <button onClick={fetchData}>데이터 조회</button>
      <button onClick={openAddModal}>데이터 추가</button>

      {/* Data List */}
      <DataList
        data={data}
        onUpdate={openUpdateModal}
        onDelete={handleDeleteData}  // Pass delete handler
      />

      {/* Add Data Modal */}
      {isAddModalOpen && (
        <AddDataModal onClose={closeModal} onAddData={fetchData} />
      )}

      {/* Update Data Modal */}
      {isUpdateModalOpen && editItem && (
        <UpdateDataModal
          item={editItem}
          onClose={closeModal}
          onUpdateData={fetchData}
        />
      )}
    </div>
  );
}

export default App;



// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// function ShowList() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       const response = await fetch("https://6915405a84e8bd126af939de.mockapi.io/user");
//       const result = await response.json();
//       setData(result);
//     };

//     fetchData();
//   }, []);

//   return (
//     <div>
//       <h2>List Page</h2>
//       <ul>
//         {data.map((item) => (
//           <li key={item.id}>
//             <Link to={`/detail/${item.id}`}>{item.name}</Link> {/* Detail 페이지로 이동 */}
//             <Link to={`/update/${item.id}`}> (수정)</Link> {/* Update 페이지로 이동 */}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default ShowList;
