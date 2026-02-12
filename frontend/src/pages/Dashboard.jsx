// // import React from 'react'; // Import React
// // import "./themes.css";

// // function Dashboard(props) { // Create function with props to show the contact count
// //   return ( // Start UI
// //     <div style={{ padding: '20px' }}> {/* Container with padding */}
// //       <h1>Dashboard</h1> {/* Main title */}
// //       <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '10px' }}> {/* A light gray box */}
// //         <h3>Welcome Back!</h3> {/* Welcome message */}
// //         <p>You currently have <strong>{props.total}</strong> contacts in your list.</p> {/* Show total contacts from App.js */}
// //       </div> {/* End of box */}
// //     </div> // End of container
// //   );
// // }

// // export default Dashboard; // Export for App.js

// import React from 'react'; // Import React
// import "./themes.css";
// import "./Dashboard.css"
// import { useEffect } from 'react';

// export default function Dashboard(){
//   useEffect(()=>{
//     animateCounter("messageSent","12.4k");
//     animateCounter("deliveryRate","94.2%");
//     animateCounter("activeRecipients",8342);
//     animateCounter("openRate","64.8%");
//   },[]);
//   return(
//     <div className="dashboard-container bg-cyber bg-grid">
//       <div className="dashboard-wrapper">
//         <header className="header">
//           <h1 className='dashboard-title'>Dashboard</h1>
//           <p className="dashboard-subtitle">Compaign Management & Analytics</p>
//         </header>
//         <div className="primary-metrics">
//           <Metric icon="📤" label="Message Sent" valueId="messageSent" subtitle="Today's Total" trend="↑ 8.5% from yesterday"/>

//           <Metric icon="✅" label="Delivery Rate" valueId="deliveryRate" subtitle="Success Rate" trend="↑ 2.1% improvement"/>

//           <Metric icon="👥" label="Active Recipients" valueId="activeRecipients" subtitle="Subscribed Users" trend="↑ 12.3% growth"/>

//           <Metric icon="📊" label="Open Rate" valueId="openRate" subtitle="Average Engagement" trend="↑ 4.2% Higher"/>
//         </div>
//       </div>
//     </div>
//   );
// }
// function Metric({icon,label,valueId,subtitle,trend}){
//   return(
//     <div className="metric-card">
//       <div>
//         <span className="metric-icon">{icon}</span>
//         <p className="metric-label">{label}</p>
//         <p className="metric-value" id='{valueId}'>0</p>
//         <p className="metric-subtitle" id='{subtitle}'>0</p>
//         </div>
//         <p className="metric-trend" id='{trend}'>0</p>
      
//     </div>
//   );
// }
// function animateCounter(id,target){
//   const el=document.getElementById(id);
//   if(!el)return;
//   const duration=2000;
//   const startTime=performance.now();
//   function update(time){
//     const progress=Math.min((time-startTime)/duration,1);
//     if(typeof target==="string"){
//       const num=parseFloat(target)*progress;
//       el.textContent=target.includes("%")
//       ?num.toFixed(1)+"%"
//       :num.toFixed(1)+"K";
//     }else{
//       el.textContent=Math.floor(target*progress).toLocaleString();
//     }
//     if (progress<1){
//       requestAnimationFrame(update);
//     }
//   }
//   requestAnimationFrame(update);
// }


import React from 'react'; // Import React
import "./themes.css";
import "./Dashboard.css"
import { useEffect } from 'react';

export default function Dashboard(){
  useEffect(()=>{
    animateCounter("messageSent","12.4k");
    animateCounter("deliveryRate","94.2%");
    animateCounter("activeRecipients",8342);
    animateCounter("openRate","64.8%");
  },[]);
  return(
    <div className="dashboard-container bg-cyber bg-grid">
      <div className="dashboard-wrapper">
        <header className="header">
          <h1 className='dashboard-title'>Dashboard</h1>
          <p className="dashboard-subtitle">Compaign Management & Analytics</p>
        </header>
        <div className="primary-metrics">
          <Metric icon="📤" label="Message Sent" valueId="messageSent" subtitle="Today's Total" trend="↑ 8.5% from yesterday"/>

          <Metric icon="✅" label="Delivery Rate" valueId="deliveryRate" subtitle="Success Rate" trend="↑ 2.1% improvement"/>

          <Metric icon="👥" label="Active Recipients" valueId="activeRecipients" subtitle="Subscribed Users" trend="↑ 12.3% growth"/>

          <Metric icon="📊" label="Open Rate" valueId="openRate" subtitle="Average Engagement" trend="↑ 4.2% Higher"/>
        </div>
      </div>
    </div>
  );
}
function Metric({icon,label,valueId,subtitle,trend}){
  return(
    <div className="metric-card">
      <div>
        <span className="metric-icon">{icon}</span>
        <p className="metric-label">{label}</p>
        <p className="metric-value" id='{valueId}'>0</p>
        <p className="metric-subtitle" id='{subtitle}'>0</p>
        </div>
        <p className="metric-trend" id='{trend}'>0</p>
      
    </div>
  );
}
function animateCounter(id,target){
  const el=document.getElementById(id);
  if(!el)return;
  const duration=2000;
  const startTime=performance.now();
  function update(time){
    const progress=Math.min((time-startTime)/duration,1);
    if(typeof target==="string"){
      const num=parseFloat(target)*progress;
      el.textContent=target.includes("%")
      ?num.toFixed(1)+"%"
      :num.toFixed(1)+"K";
    }else{
      el.textContent=Math.floor(target*progress).toLocaleString();
    }
    if (progress<1){
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}