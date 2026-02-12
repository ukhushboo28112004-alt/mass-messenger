// // // // import React, { useEffect, useState } from "react";
// // // // import "./Logs.css"; // Ensure you create this CSS file
// // // // import "./themes.css";

// // // // const Logs = () => {
// // // //   const [logs, setLogs] = useState([]);
// // // //   const [loading, setLoading] = useState(true);

// // // //   // This function fetches the history from your server.js
// // // //   const fetchLogs = async () => {
// // // //     try {
// // // //       const response = await fetch("http://localhost:5000/api/logs");
// // // //       const data = await response.json();
// // // //       setLogs(data);
// // // //       setLoading(false);
// // // //     } catch (error) {
// // // //       console.error("Error fetching logs:", error);
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   // Run this when the page opens
// // // //   useEffect(() => {
// // // //     fetchLogs();
// // // //   }, []);

// // // //   return (
// // // //     <div className="page">
// // // //       <div className="card">
// // // //         <div className="card-header">
// // // //           <h2>Message History</h2>
// // // //           <button onClick={fetchLogs} className="refresh-button">🔄 Refresh</button>
// // // //         </div>

// // // //         {loading ? (
// // // //           <p>Loading logs...</p>
// // // //         ) : logs.length === 0 ? (
// // // //           <p>No messages sent yet. Start by sending one from the 'Send' tab!</p>
// // // //         ) : (
// // // //           <table className="logs-table">
// // // //             <thead>
// // // //               <tr>
// // // //                 <th>Date</th>
// // // //                 <th>Channel</th>
// // // //                 <th>Recipients</th>
// // // //                 <th>Message Snippet</th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody>
// // // //               {logs.map((log) => (
// // // //                 <tr key={log.id}>
// // // //                   <td>{log.date}</td>
// // // //                   <td>
// // // //                     <span className={`badge ${log.platform}`}>
// // // //                       {log.platform.toUpperCase()}
// // // //                     </span>
// // // //                   </td>
// // // //                   <td>{log.count} People</td>
// // // //                   <td className="msg-text">{log.message.substring(0, 30)}...</td>
// // // //                 </tr>
// // // //               ))}
// // // //             </tbody>
// // // //           </table>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Logs;

// // // import React,{useEffect,useState} from "react"; 
// // // import "./themes.css";
// // // import "./Logs.css";


// // // const ITEMS_PER_PAGE=5;

// // // export default function Logs(){
// // //   const [logs,setLogs]=useState([]); 
// // //   const [search,setSearch]=useState("");
// // //   const [status,setStatus]=useState("");
// // //   const [page,setPage]=useState(1);

// // //   useEffect(()=>{
// // //    fetch("/api/logs")
// // //    .then(res=>res.json())
// // //    .then(data=>setLogs(data));
// // //   },[]);
// // //   const filteredLogs=logs.filter(log=>{
// // //     const matchText=log.recipient?.toLowerCase().includes(search.toLowerCase()) || log.email?.toLowerCase().includes(search.toLowerCase()) ||log.message?.toLowerCase().includes(search.toLowerCase());
// // //     const matchStatus=!status || log.status === status;
// // //     return matchText && matchStatus;
// // //   });
// // //   const start=(page-1)*ITEMS_PER_PAGE;
// // //   const paginated=filteredLogs.slice(start,start+ITEMS_PER_PAGE);
// // //   const totalPages=Math.ceil(filteredLogs.length/ITEMS_PER_PAGE);
// // //   return(
// // //     <div className="logs-container bg-cyber bg-grid">
// // //       <div className="logs-wrapper">
// // //         <div className="header">
// // //           <h1 className="page-title">Message Logs</h1>
// // //           <p className="page-subtitle">View Delivery History</p>
// // //         </div>
// // //         <div className="filters">
// // //           <input className="filter-input" placeholder="Search recipient..." onChange={e=>{setSearch(e.target.value); setPage(1);}}/>
// // //           <select className="filter-input" onChange={e=>{setStatus(e.target.value);setPage(1);}}>
// // //             <option value="">All Status</option>
// // //             <option>Delivered</option>
// // //             <option>Pending</option>
// // //             <option>Failed</option>
// // //           </select>
// // //         </div>
// // //         <div className="table-container">
// // //           <table className="table">
// // //             <thead>
// // //               <tr>
// // //                 <th>Timestamp</th>
// // //                 <th>Recipient</th>
// // //                 <th>Email</th>
// // //                 <th>Message</th>
// // //                 <th>Status</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {paginated.length===0?(
// // //                 <tr>
// // //                   <td colSpan="5" className="empty">No Logs Found</td>
// // //                 </tr>
// // //               ):(
// // //                 paginated.map((log,i)=>(
// // //                 <tr key={i}>
// // //                   <td className="timestamp">{log.timestamp}</td>
// // //                   <td className="recipient">{log.recipient}</td>
// // //                   <td>{log.email}</td>
// // //                   <td>{log.message}</td>
// // //                   <td className={`status ${log.status.toLowerCase()}`}>● {log.status}</td>
// // //                 </tr>
// // //               ))
// // //               )}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //         {totalPages>1 && (
// // //           <div className="pagination">
// // //             {[...Array(totalPages)].map((_,i)=>(
// // //               <button key={i} className={page===i +1 ? "active":""} onClick={()=>setPage(i+1)}>{i+1}</button>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import React, { useEffect, useState } from "react"; 
// // import "./themes.css";
// // import "./Logs.css";

// // const ITEMS_PER_PAGE = 5;

// // export default function Logs() {
// //   const [logs, setLogs] = useState([]); 
// //   const [search, setSearch] = useState("");
// //   const [status, setStatus] = useState("");
// //   const [page, setPage] = useState(1);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     // Added the full backend URL
// //     fetch("http://localhost:5000/api/logs")
// //       .then((res) => res.json())
// //       .then((data) => {
// //         setLogs(data);
// //         setLoading(false);
// //       })
// //       .catch((err) => {
// //         console.error("Failed to fetch logs:", err);
// //         setLoading(false);
// //       });
// //   }, []);

// //   const filteredLogs = logs.filter((log) => {
// //     const matchText = 
// //       log.recipient?.toLowerCase().includes(search.toLowerCase()) || 
// //       log.email?.toLowerCase().includes(search.toLowerCase()) || 
// //       log.message?.toLowerCase().includes(search.toLowerCase());
// //     const matchStatus = !status || log.status === status;
// //     return matchText && matchStatus;
// //   });

// //   const start = (page - 1) * ITEMS_PER_PAGE;
// //   const paginated = filteredLogs.slice(start, start + ITEMS_PER_PAGE);
// //   const totalPages = Math.ceil(filteredLogs.length / ITEMS_PER_PAGE);

// //   if (loading) return <div className="logs-container bg-cyber bg-grid"><h1>Loading History...</h1></div>;

// //   return (
// //     <div className="logs-container bg-cyber bg-grid">
// //       <div className="logs-wrapper">
// //         <div className="header">
// //           <h1 className="page-title">Message Logs</h1>
// //           <p className="page-subtitle">View Delivery History from Server</p>
// //         </div>

// //         <div className="filters">
// //           <input 
// //             className="filter-input" 
// //             placeholder="Search logs..." 
// //             onChange={(e) => { setSearch(e.target.value); setPage(1); }}
// //           />
// //           <select className="filter-input" onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
// //             <option value="">All Status</option>
// //             <option>Delivered</option>
// //             <option>Pending</option>
// //             <option>Failed</option>
// //           </select>
// //         </div>

// //         <div className="table-container">
// //           <table className="table" border="1">
// //             <thead>
// //               <tr>
// //                 <th>Timestamp</th>
// //                 <th>Recipient</th>
// //                 <th>Channel</th>
// //                 <th>Message</th>
// //                 <th>Status</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {paginated.length === 0 ? (
// //                 <tr>
// //                   <td colSpan="5" className="empty">No History Found on Server</td>
// //                 </tr>
// //               ) : (
// //                 paginated.map((log, i) => (
// //                   <tr key={i}>
// //                     <td className="timestamp">{new Date(log.timestamp).toLocaleString()}</td>
// //                     <td className="recipient">{log.recipient || "Group"}</td>
// //                     <td>{log.platform?.toUpperCase()}</td>
// //                     <td>{log.message}</td>
// //                     <td className={`status ${(log.status || 'pending').toLowerCase()}`}>
// //                       ● {log.status || 'Sent'}
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </div>

// //         {totalPages > 1 && (
// //           <div className="pagination">
// //             {[...Array(totalPages)].map((_, i) => (
// //               <button 
// //                 key={i} 
// //                 className={page === i + 1 ? "active" : ""} 
// //                 onClick={() => setPage(i + 1)}
// //               >
// //                 {i + 1}
// //               </button>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// import React, { useEffect, useState } from "react"; 
// import "./Logs.css"; // IMPORTANT: Ensure this matches your filename!
// import "./themes.css";

// export default function Logs() {
//   const [logs, setLogs] = useState([]); 
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/logs")
//       .then((res) => res.json())
//       .then((data) => {
//         setLogs(data);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, []);

//   return (
//     <div className="logs-full-page bg-cyber bg-grid">
//       <div className="logs-header-section">
//         <h1 className="glow-text">Message History</h1>
//         {/* <button className="refresh-button" onClick={() => window.location.reload()}> */}
//           {/* 🔄 SYSTEM REFRESH */}
//         {/* </button> */}
//       </div>

//       {/* This wrapper is the key to making it look like a large 'box' */}
//       <div className="table-wrapper">
//         <table className="enlarged-table">
//           <thead>
//             <tr>
//               <th>Timestamp</th>
//               <th>Method</th>
//               <th>Recipient Count</th>
//               <th>Message Preview</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {logs.map((log, i) => (
//               <tr key={i} className="interactive-row">
//                 <td className="time-cell">{log.date}</td>
//                 <td><span className={`badge ${log.platform}`}>{log.platform}</span></td>
//                 <td>{log.count} Users</td>
//                 <td className="message-preview">{log.message}</td>
//                 <td className="status-success">● Delivered</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react"; 
import "./Logs.css"; 
import "./themes.css";

export default function Logs() {
  const [logs, setLogs] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    // Fetch logs from your Node.js backend
    fetch("http://localhost:5000/api/logs")
      .then((res) => res.json())
      .then((data) => {
        setLogs(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter Logic
  const filteredLogs = logs.filter((log) => {
    if (filterStatus === "All") return true;
    // Matches the log status (e.g., "Delivered") with the dropdown value
    return (log.status || "Delivered") === filterStatus;
  });

  return (
    <div className="logs-full-page bg-cyber bg-grid">
      <div className="logs-header-section">
        <div className="header-left">
          <h1 className="glow-text">Message History</h1><br />
          
          <div className="filter-wrapper">
            <span className="filter-label">FILTER BY:</span>
            <select 
              className="status-dropdown" 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Messages</option>
              <option value="Delivered">Delivered</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="enlarged-table">
          <thead><br />
            <tr>
              <th>Timestamp</th>
              <th>Method</th>
              <th>Recipient Count</th>
              <th>Message Preview</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log, i) => (
                <tr key={i} className="interactive-row">
                  <td className="time-cell">{log.date}</td>
                  <td>
                    <span className={`badge ${log.platform}`}>
                      {log.platform}
                    </span>
                  </td>
                  <td>{log.count} Users</td>
                  <td className="message-preview">{log.message}</td>
                  <td className={`status-${(log.status || "Delivered").toLowerCase()}`}>
                    ● {log.status || "Delivered"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-message">
                  No data found for filter: {filterStatus}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}