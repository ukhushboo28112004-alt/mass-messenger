// // import { BrowserRouter } from 'react-router-dom';
// // import './App.css';
// // import React, { useState } from 'react'; // Import tools
// // import Landing from './pages/Landing'; // Import all your files
// // import Login from './pages/Auth';
// // import ControlCenter from "./pages/ControlCenter";
// // import Dashboard from './pages/Dashboard';
// // import Recipients from './pages/Recepients';
// // import SendMessage from './pages/SendMessage';
// // import Logs from './pages/Logs';

// // function App() {
// //   const [page, setPage] = useState("landing"); // Track which page we are on
// //   const [contacts, setContacts] = useState(["yourtestemail@gmail.com"]); // The list of names that stays safe

// //   function addPerson(name) { // Function to add a name to the list
// //     setContacts([...contacts, name]); // Make a new list with the new name
// //   }

// //   return ( // Start UI
// //     <BrowserRouter>
// //     <div>
// //       {/* 1. Show Landing Page if page is "landing" */}
// //       {page === "landing" && <Landing onStart={() => setPage("login")} />}

// //       {/* 2. Show Login Page if page is "login" */}
// //       {page === "login" && <Login onLogin={() => setPage("control-center")} />}

// //       {/* 3. Show Navigation and Content if logged in */}
// //       {page !== "landing" && page !== "login" && (
// //         <div>
// //           <nav style={{ background: '#333', color: 'white', padding: '10px' }}> {/* Navbar */}
// //             <button onClick={() => setPage("controlCenter")}>Control Center</button>
// //             <button onClick={() => setPage("dashboard")}>Dashboard</button>
// //             <button onClick={() => setPage("recipients")}>People</button>
// //             <button onClick={() => setPage("send")}>Send</button>
// //             <button onClick={() => setPage("logs")}>Logs</button>
// //             <button onClick={() => setPage("landing")} style={{float: 'right'}}>Logout</button>
// //           </nav> {/* End Navbar */}

// //           {/* Page Switcher */}
// //           {page === "control-center" && <ControlCenter setPage={setPage} />}
// //           {page === "dashboard" && <Dashboard total={contacts.length} />} 
// //           {page === "recipients" && <Recipients data={contacts} onAdd={addPerson} />}
// //           {page === "send" && <SendMessage contacts={contacts} />}
// //           {page === "logs" && <Logs />}
// //         </div>
// //       )}
// //     </div>
// //     </BrowserRouter>
// //   );
// // }

// // export default App; // Export App

// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Landing from './pages/Landing';
// import Auth from './pages/Auth';
// import SendMessage from './pages/SendMessage';
// import Dashboard from './pages/Dashboard';
// import Logs from './pages/Logs';
// import Recipients from './pages/Recepients';
// import ControlCenter from './pages/ControlCenter';

// function App() {
//   return (
//     <BrowserRouter>
//     <Routes>
//       <Route path="/" element={<Landing/>}></Route>
//       <Route path="/auth" element={<Auth/>}></Route>
//       <Route path='/controlcenter' element={<ControlCenter/>}></Route>
//       <Route path="/sendmessage" element={<SendMessage/>}></Route>
//       <Route path="/dashboard" element={<Dashboard/>}></Route>
//       <Route path="/logs" element={<Logs/>}></Route>
//       <Route path="/recepients" element={<Recipients/>}></Route>
      

//     </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

// import axios from "axios";
// import React, { useState, useEffect } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Landing from './pages/Landing';
// import Auth from './pages/Auth';
// import SendMessage from './pages/SendMessage';
// import Dashboard from './pages/Dashboard';
// import Logs from './pages/Logs';
// import Recipients from './pages/Recepients';
// import ControlCenter from './pages/ControlCenter';

// function App() {
//   const [page,setPage]=useState("landing");
//   // 1. SHARED STATE: This keeps your contacts consistent across all pages
//   const [contacts, setContacts] = useState([]);
// // App.jsx ke andar ye function add karein
// const handleBroadcast = async (data) => {
//   try {
//     // Ye aapke backend server.js ko call karega
//     const response = await axios.post('http://localhost:5000/api/send-msg-all', {
//       channel: data.channel, // email, sms, ya whatsapp
//       title: data.title,
//       message: data.message,
//       recipients: contacts // Jo aapki contacts list hai
//     });
//     return { success: true };
//   } catch (error) {
//     return { success: false, error: error.message };
//   }
// };
// }

// // Return mein jahan SendMessage hai, wahan onSend pass karein
// {page === "send" && <SendMessage onSend={handleBroadcast} />}

//   // 3. CONTACT MANAGEMENT: Logic for the Recipients page
//   const addPerson = (name, email) => {
//     setContacts([...contacts, { name, email }]);
//   };

//   const deletePerson = (index) => {
//     const updated = contacts.filter((_, i) => i !== index);
//     setContacts(updated);
//   };

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Landing />} />
//         <Route path="/auth" element={<Auth />} />
//         <Route path='/controlcenter' element={<ControlCenter />} />
        
//         {/* Pass handleSendMessage to the SendMessage page */}
//         <Route path="/sendmessage" element={<SendMessage onSend={handleBroadcast} />} />
        
//         {/* Pass contact count to the Dashboard */}
//         <Route path="/dashboard" element={<Dashboard total={contacts.length} />} />
        
//         {/* Logs page will fetch data internally from http://localhost:5000/api/logs */}
//         <Route path="/logs" element={<Logs />} />
        
//         {/* Pass shared state and management functions to Recipients page */}
//         <Route path="/recepients" element={
//           <Recipients 
//             data={contacts} 
//             onAdd={addPerson} 
//             onDelete={deletePerson} 
//           />
//         } />
//       </Routes>
//     </BrowserRouter>
//   );

// export default App;


// import axios from "axios";
// import React, { useState } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Landing from './pages/Landing';
// import Auth from './pages/Auth';
// import SendMessage from './pages/SendMessage';
// import Dashboard from './pages/Dashboard';
// import Logs from './pages/Logs';
// import Recipients from './pages/Recepients';
// import ControlCenter from './pages/ControlCenter';

// function App() {
//   // 1. STATE MANAGEMENT
//   const [contacts, setContacts] = useState([]);

//   // 2. BROADCAST LOGIC (API CALL)
//   const handleBroadcast = async (data) => {
//     try {
//       // Backend server ko call karna
//       const response = await axios.post('http://localhost:5000/api/send-msg-all', {
//         channel: data.channel,   // email, sms, ya whatsapp
//         title: data.title,
//         message: data.message,
//         recipients: contacts.map(c => c.email || c) // Emails ki list nikalna
//       });
//       return { success: true };
//     } catch (error) {
//       console.error("Broadcast Error:", error);
//       return { success: false, error: error.message };
//     }
//   };

//   // 3. CONTACT MANAGEMENT LOGIC
//   const addPerson = (name, email) => {
//     setContacts([...contacts, { name, email }]);
//   };

//   const deletePerson = (index) => {
//     const updated = contacts.filter((_, i) => i !== index);
//     setContacts(updated);
//   };

//   // 4. UI RETURN (All logic must be inside here)
//   return (
//     <BrowserRouter>
//     <div className="page bg-cyber bg-grid" style={{ minHeight: '100vh' }}></div>
//       <Routes>
//         <Route path="/" element={<Landing />} />
//         <Route path="/auth" element={<Auth />} />
//         <Route path='/controlcenter' element={<ControlCenter />} />
        
//         {/* Pass handleBroadcast to SendMessage page */}
//         <Route path="/sendmessage" element={<SendMessage onSend={handleBroadcast} />} />
        
//         {/* Pass contact count to Dashboard */}
//         <Route path="/dashboard" element={<Dashboard total={contacts.length} />} />
        
//         {/* Logs page logic */}
//         <Route path="/logs" element={<Logs />} />
        
//         {/* Recipients page logic */}
//         <Route path="/recepients" element={
//           <Recipients 
//             data={contacts} 
//             onAdd={addPerson} 
//             onDelete={deletePerson} 
//           />
//         } />
//       </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }// App function yahan band hoga

// export default App;


import axios from "axios";
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import SendMessage from './pages/SendMessage';
import Dashboard from './pages/Dashboard';
import Logs from './pages/Logs';
import Recipients from './pages/Recepients';
import ControlCenter from './pages/ControlCenter';

// Import CSS files taaki styling wapas aa jaye
import './App.css'; 
import './pages/themes.css';

function App() {
  // 1. States
  const [contacts, setContacts] = useState([]);

  // 2. Functions (Logic)
  const handleBroadcast = async (data) => {
    try {
      const response = await axios.post('http://localhost:5000/api/send-msg-all', {
        channel: data.channel,
        title: data.title,
        message: data.message,
        recipients: contacts.map(c => c.email || c)
      });
      return { success: true };
    } catch (error) {
      console.error("Broadcast Error:", error);
      return { success: false, error: error.message };
    }
  };

  const addPerson = (name, email) => {
    setContacts([...contacts, { name, email }]);
  };

  const deletePerson = (index) => {
    const updated = contacts.filter((_, i) => i !== index);
    setContacts(updated);
  };

  // 3. UI Return
  return (
    <BrowserRouter>
      {/* Ye div aapki cyber styling aur background ko handle karega */}
      <div className="page bg-cyber bg-grid" style={{ minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path='/controlcenter' element={<ControlCenter />} />
          
          <Route path="/sendmessage" element={<SendMessage onSend={handleBroadcast} />} />
          
          <Route path="/dashboard" element={<Dashboard total={contacts.length} />} />
          
          <Route path="/logs" element={<Logs />} />
          
          <Route path="/recepients" element={
            <Recipients 
              data={contacts} 
              onAdd={addPerson} 
              onDelete={deletePerson} 
            />
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
} // App function yahan band ho raha hai

export default App;