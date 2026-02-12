// // import React, { useState } from "react";
// // import "./SendMessage.css";
// // import "./themes.css";

// // const SendMessage = ({ contacts }) => {
// //   const [channel, setChannel] = useState("email");
// //   const [message, setMessage] = useState("");
// //   const [title, setTitle] = useState("");
// //   const [status, setStatus] = useState(""); // Tracks "Sending...", "Success", or "Error"

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
    

// //     const validRecipients = contacts.filter(c => c.includes("@") || c.length > 5);

// //   if (validRecipients.length === 0) {
// //     setStatus("❌ Error: No valid recipients found.");
// //     return;
// //   }
    
// //     // 1. Basic Validation
// //     if (!message || !title) {
// //       setStatus("❌ Please fill in both Title and Message.");
// //       return;
// //     }

// //     setStatus("⏳ Sending messages...");

// //     // 2. Prepare the data for the API
// //     const payload = {
// //       platform: channel,      // "email", "sms", or "whatsapp"
// //       recipients: contacts.filter(c => c !== "Admin" && c.trim() !== ""),   // From App.js
// //       subject: title,         // Using 'title' as the subject
// //       message: message
// //     };

// //     try {
// //       // 3. Connect to the Server API
// //       const response = await fetch('http://localhost:5000/api/send', {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //         },
// //         body: JSON.stringify(payload),
// //       });

// //       const data = await response.json();

// //       if (data.success) {
// //         setStatus(`✅ Success! ${channel.toUpperCase()} sent to ${contacts.length} people.`);
// //         setMessage("");
// //         setTitle("");
// //       } else {
// //         setStatus("❌ Failed: " + (data.error || "Unknown error"));
// //       }
// //     } catch (error) {
// //       console.error("Connection Error:", error);
// //       setStatus("❌ Server Error: Is the backend running on port 5000?");
// //     }
// //   };

// //   return (
// //     <div className="page">
// //       <div className="card">
// //         <div className="card-header">
// //           <h2>Send a Message</h2>
// //         </div>
        
// //         {/* Channel Selection Tabs */}
// //         <div className="tabs">
// //           <button className={channel === "email" ? "active" : ""} onClick={() => setChannel("email")}>Email📧</button>
// //           <button className={channel === "sms" ? "active" : ""} onClick={() => setChannel("sms")}>SMS📩</button>
// //           <button className={channel === "whatsapp" ? "active" : ""} onClick={() => setChannel("whatsapp")}>WhatsApp💬</button>
// //         </div>

// //         <div className="form-container">
// //           <label htmlFor="title">Title / Subject:</label>
// //           <input
// //             type="text"
// //             id="title"
// //             value={title}
// //             onChange={(e) => setTitle(e.target.value)}
// //             placeholder={`Enter ${channel.charAt(0).toUpperCase() + channel.slice(1)} Title`}
// //           />

// //           <label htmlFor="message">Message:</label>
// //           <textarea
// //             id="message"
// //             value={message}
// //             onChange={(e) => setMessage(e.target.value)}
// //             placeholder="Enter your message here..."
// //           />

// //           {/* Status Feedback for the CEO */}
// //           {status && <div className="status-box" style={{marginBottom: '10px', fontWeight: 'bold'}}>{status}</div>}

// //           <div className="footer">
// //             <div className="radio-container">
// //               <label className="radio-item"><input type="radio" name="send" defaultChecked/> <span>Send Now </span></label>
// //               <label className="radio-item"><input type="radio" name="send" /> <span>Schedule for later</span></label>
// //             </div>
// //             <div>
// //               <button className="send-button" onClick={handleSubmit}>Send to {contacts.length} Contacts</button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SendMessage;

// import React,{useState} from "react";
// import "./themes.css";
// import "./SendMessage.css";


// const SendMessage = ({ onSend }) => {
//   const[channel, setChannel] = useState("email");
//   const [message, setMessage] = useState("");
//   const [title, setTitle] = useState("");
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (typeof onSend==="function") {
//       onSend({ channel, title, message });
//     }
//     setMessage("");
//     setTitle("");
//   };

//   return (
//    <div className="send-page bg-cyber bg-grid" >
//       <form className="card" onSubmit={handleSubmit}>
//         <div className="card-header">
//           <h2>Send a Message</h2>
//       </div>
//       <div className="tabs">
//         <button type="button" className={channel === "email" ? "active" : ""} onClick={() => setChannel("email")}>Email📧</button>
//         <button type="button" className={channel === "sms" ? "active" : ""} onClick={() => setChannel("sms")}>SMS📩</button>
//         <button type="button" className={channel === "whatsapp" ? "active" : ""} onClick={() => setChannel("whatsapp")}>WhatsApp💬</button>
//       </div>
//       <div className="form-container">
//         <label htmlFor="title">Title:</label>
//         <input type="text"
//         id="title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//         placeholder={`Enter ${channel.charAt(0).toUpperCase() + channel.slice(1)} Title`}
//         />

//         <label htmlFor="message">Message:</label>
//         <textarea
//           id="message"
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Enter your message here..."
//         />
//         <div className="footer">
//           <div className="radio-container">
//             <label className="radio-item"><input type="radio" name="send" defaultChecked/> <span>Send Now </span>    </label>

//             <label className="radio-item"><input type="radio" name="send" /> <span>Schedule for later</span> </label>
//           </div>
//           <div>
//             <button type="submit" className="send-button" >Send Message</button>
//           </div>
//         </div>
//       </div>
//       </form>
//     </div>
//   );
// };

// export default SendMessage;

import axios from 'axios';
import React, { useState } from "react";
import "./themes.css";
import "./SendMessage.css";

const SendMessage = ({ onSend }) => {
  const [channel, setChannel] = useState("email");
  const [message, setMessage] = useState("");
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState({ msg: "", type: "" }); // { msg: "Done", type: "success" }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ msg: "⏳ Sending...", type: "loading" });
    if (!message || !title) {
      setStatus({ msg: "❌ Please fill all fields", type: "error" });
      return;
    }

    setStatus({ msg: "⏳ Sending...", type: "loading" });

    const result = await onSend({ channel, title, message });

    if (result.success) {
      setStatus({ msg: "✅ Message Sent Successfully!", type: "success" });
      setMessage("");
      setTitle("");
    } else {
      setStatus({ msg: `❌ Error: ${result.error}`, type: "error" });
    }
  };

  return (
    <div className="send-page bg-cyber bg-grid">
      <form className="card" onSubmit={handleSubmit}>
        <div className="card-header"><h2>Send a Message</h2></div>
        <div className="tabs">
          <button type="button" className={channel === "email" ? "active" : ""} onClick={() => setChannel("email")}>Email📧</button>
          <button type="button" className={channel === "sms" ? "active" : ""} onClick={() => setChannel("sms")}>SMS📩</button>
          <button type="button" className={channel === "whatsapp" ? "active" : ""} onClick={() => setChannel("whatsapp")}>WhatsApp💬</button>
        </div>
        <div className="form-container">
          <label>Title:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Subject..." />
          <label>Message:</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type here..." />
          
          {/* IN-PAGE STATUS MESSAGE */}
          {status.msg && (
            <div className={`status-banner ${status.type}`} style={{
              padding: '10px', borderRadius: '5px', marginBottom: '10px', textAlign: 'center',
              backgroundColor: status.type === 'success' ? '#065f46' : '#991b1b', color: 'white'
            }}>
              {status.msg}
            </div>
          )}

          <div className="footer">
            <div className="radio-container">
            <label className="radio-item"><input type="radio" name="send" defaultChecked/> <span>Send Now </span>    </label>

            <label className="radio-item"><input type="radio" name="send" /> <span>Schedule for later</span> </label>
          </div>
            <button type="submit" className="send-button">Send Message</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SendMessage;