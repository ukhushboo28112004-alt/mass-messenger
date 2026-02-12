// // // import React, { useState } from 'react'; // Import React and useState for memory
// // // import "./themes.css";

// // // function Recipients(props) { // Create function
// // //   const [name, setName] = useState(""); // Variable to store what we type in the name box

// // //   function save() { // Function to save the name
// // //     if (name !== "") { // Check if name is not empty
// // //       props.onAdd(name); // Send name to the Master List in App.js
// // //       setName(""); // Clear the input box
// // //     }
// // //   }

// // //   return ( // Start UI
// // //     <div style={{ padding: '20px' }}> {/* Container */}
// // //       <h2>Manage People</h2> {/* Heading */}
// // //       <input 
// // //         value={name} // Link input to 'name' variable
// // //         onChange={(e) => setName(e.target.value)} // Update 'name' as we type
// // //         placeholder="Enter Name" // Hint text
// // //       />
// // //       <button onClick={save}>Add Contact</button> {/* Click to save */}
      
// // //       <h3>Contact List:</h3> {/* List heading */}
// // //       <ul> {/* Start bullet list */}
// // //         {props.data.map((item, index) => ( // Loop through contacts from App.js
// // //           <li key={index}>{item}</li> // Show each contact as a bullet point
// // //         ))}
// // //       </ul> {/* End list */}
// // //     </div>
// // //   );
// // // }

// // // export default Recipients; // Export for App.js

// // import { useState } from "react";
// // import "./themes.css";
// // //import "./Recipients.css";

// // export default function Recipients() {

// //   const [recipients, setRecipients] = useState([]);
// //   const [search, setSearch] = useState("");
// //   const addRecipient = () => {
// //     const newRecipient = {
// //       name: "Demo User",
// //       email: "demo@example.com",
// //     };
// //     setRecipients([...recipients, newRecipient]);
// //   };
// //   const deleteRecipient = (index) => {
// //     const updated = recipients.filter((_, i) => i !== index);
// //     setRecipients(updated);
// //   };
// //   const filteredRecipients = recipients.filter(
// //     (r) =>r.name.toLowerCase().includes(search.toLowerCase()) ||
// //       r.email.toLowerCase().includes(search.toLowerCase())
// //   );

// //   return (
// //     <div className="recipients-container bg-cyber bg-grid">
// //       <header className="page-header">
// //         <div>
// //           <h1 className="page-title">Message Recipients 📬</h1>
// //           <p className="page-subtitle">
// //             Manage Your Contact List For Mass Messaging
// //           </p>
// //         </div>
// //         <div className="header-actions">
// //           <span className="count-badge">{recipients.length} recipients</span>
// //           <button className="primary-btn" onClick={addRecipient}>
// //             + Add Recipient
// //           </button>
// //         </div>
// //       </header>
// //       <br /><br />
// //       <div className="filter-box">
// //         <input type="text" placeholder="Search by name or email..." value={search}
// //           onChange={(e) => setSearch(e.target.value)}/>
// //       </div>{filteredRecipients.length === 0 ? (
// //         <div className="empty-state">
// //           <div className="emoji">📬</div>
// //           <h3>No Recipients Yet</h3>
// //           <br />
// //           <p>Add Your First Recipient to get Started</p>
// //           <br />
// //           <button className="primary-btn" onClick={addRecipient}>+ Add Your First Recipient
// //           </button>
// //         </div>
// //       ) : (
// //         <div className="recipient-list">
// //           {filteredRecipients.map((r, index) => (
// //             <div className="recipient-row" key={index}>
// //               <div>
// //                 <h4>{r.name}</h4>
// //                 <p>{r.email}</p>
// //               </div>
// //               <button className="danger-btn"
// //                 onClick={() => deleteRecipient(index)}>Delete</button>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// import React, { useState } from "react";
// import "./themes.css";
// // import "./Recipients.css"; // Ensure this CSS file exists

// export default function Recipients({ data, onAdd, onDelete }) {
//   const [search, setSearch] = useState("");

//   // Function to handle adding a new person
//   const handleAdd = () => {
//     // You can replace this with a prompt or a form later
//     const name = prompt("Enter Name:");
//     const email = prompt("Enter Email:");
    
//     if (name && email) {
//       onAdd(name, email);
//     }
//   };

//   const filteredRecipients = data.filter(
//     (r) =>
//       r.name.toLowerCase().includes(search.toLowerCase()) ||
//       r.email.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="recipients-container bg-cyber bg-grid">
//       <header className="page-header">
//         <div>
//           <h1 className="page-title">Message Recipients 📬</h1>
//           <p className="page-subtitle">
//             Manage Your Contact List For Mass Messaging
//           </p>
//         </div>
//         <div className="header-actions">
//           <span className="count-badge">{data.length} recipients</span>
//           <button className="primary-btn" onClick={handleAdd}>
//             + Add Recipient
//           </button>
//         </div>
//       </header>
      
//       <br /><br />
      
//       <div className="filter-box">
//         <input 
//           type="text" 
//           placeholder="Search by name or email..." 
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {filteredRecipients.length === 0 ? (
//         <div className="empty-state">
//           <div className="emoji">📬</div>
//           <h3>No Recipients Found</h3>
//           <br />
//           <p>Add a contact to start sending mass messages.</p>
//           <br />
//           <button className="primary-btn" onClick={handleAdd}>
//             + Add Your First Recipient
//           </button>
//         </div>
//       ) : (
//         <div className="recipient-list">
//           {filteredRecipients.map((r, index) => (
//             <div className="recipient-row" key={index}>
//               <div>
//                 <h4>{r.name}</h4>
//                 <p>{r.email}</p>
//               </div>
//               <button 
//                 className="danger-btn"
//                 onClick={() => onDelete(index)}
//               >
//                 Delete
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState } from "react";
import "./themes.css";
import "./Recepients.css";

export default function Recipients({ data, onAdd, onDelete }) {
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (newName && newEmail) {
      onAdd(newName, newEmail);
      setNewName("");
      setNewEmail("");
    }
  };

  const filtered = data.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) || 
    r.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="recipients-container bg-cyber bg-grid" style={{padding: '20px'}}>
      <h1 className="page-title">Manage People 📬</h1><br />
      
      {/* INLINE ADD FORM (Replacing the Prompt) */}
      <form className="card" onSubmit={handleAdd} style={{padding: '15px', marginBottom: '20px', display: 'flex', gap: '10px'}}>
        <input type="text" placeholder="Name" value={newName} onChange={e => setNewName(e.target.value)} />
        <input type="email" placeholder="Email" value={newEmail} onChange={e => setNewEmail(e.target.value)} />
        <button type="submit" className="primary-btn">+ Add</button>
      </form><br />

      <div className="filter-box">
        <input type="text" placeholder="Search people..." onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="recipient-list">
        {filtered.map((r, index) => (
          <div key={index} className="recipient-row" style={{display: 'flex', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', margin: '10px 0'}}>
            <div><strong>{r.name}</strong> <br /> <small>{r.email}</small></div>
            <button className="danger-btn" onClick={() => onDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}