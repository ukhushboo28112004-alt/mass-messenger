// // import React from 'react'; // Import React to build the component

// // function Landing(props) { // Create the Landing function that takes 'props' from App.js
// //   return ( // Start the UI
// //     <div style={{ textAlign: 'center', marginTop: '100px' }}> {/* Center text and add top space */}
// //       <h1>🚀 Welcome to MassTexting</h1> {/* Main project title */}
// //       <p>The simplest way to manage and send messages.</p> {/* Subtitle */}
// //       <button 
// //         style={{ padding: '10px 20px', fontSize: '18px', cursor: 'pointer' }} // Style the button
// //         onClick={() => props.onStart()} // When clicked, tell App.js to change the page to "login"
// //       >
// //         Get Started
// //       </button> {/* End of button */}
// //     </div> // End of container
// //   ); // End of return
// // }

// // export default Landing; // Export so App.js can use it

// import "./Landing.css";
// import { useNavigate } from "react-router-dom";
// import "./themes.css";

// const Landing = ({ onStart}) => {
//     const navigate = useNavigate();
//     return(
//         <div className="page-wrapper">
//             <div className="background-grid"></div>
//             <div className="animated"></div>
//             <div className="grid-overlay"></div>
//             <div className="content">
//                 <header className="header">
//                     <div className="logo">
//                         <span className="icon"></span> &lt;/&gt; CODEVIRUS SECURITY &lt;/&gt;
//                     </div>
//                 </header>
//                 <main>
//                     <section className="hero">
//                         <h1 className="title">Send Messages at Scale</h1>
//                         <p className="subtitle">The Ultimate Mass Messenger Platform for Modern Communication.</p>
//                         <button className="cta-button" onClick={() => onStart()}>Get Started</button>
//                     </section>
//                     <section className="features">
//                         <div className="grid">
//                             <div className="card">
//                                 <div className="icon">⚡</div>
//                                 <h2 className="feature-title">Lightning Fast</h2> <br />
//                                 <p className="desc">Send messages instantly in seconds with our optimized delivery system.</p>
//                             </div>
//                             <div className="card">
//                                 <div className="icon">🔒</div>
//                                 <h2 className="feature-title">Secure & Private</h2> <br />
//                                 <p className="desc">End-to-end encryption ensures your messages stay confidential and secure.</p>
//                             </div>
//                             <div className="card">
//                                 <div className="icon">📊</div>
//                                 <h2 className="feature-title"> Analytics Dashboard</h2> <br />
//                                 <p className="desc">Track delivery rates, campaign performance in real-time.</p>
//                             </div>
//                         </div>
//                     </section>     
//                 </main>
//                 </div>
//         </div>
//     );
// };
// export default Landing;

import React from "react";
import "./Landing.css";
import { useNavigate } from "react-router-dom";
import "./themes.css";

const Landing = () => {
    const navigate = useNavigate();
    return(
        <div className="page-wrapper">
            <div className="background-grid"></div>
            <div className="animated"></div>
            <div className="grid-overlay"></div>
            <div className="content">
                <header className="header">
                    <div className="logo">
                        <span className="icon"></span> &lt;/&gt; CODEVIRUS SECURITY &lt;/&gt;
                    </div>
                </header>
                <main>
                    <section className="hero">
                        <h1 className="title">Send Messages at Scale</h1>
                        <p className="subtitle">The Ultimate Mass Messenger Platform for Modern Communication.</p>
                        <button className="cta-button" onClick={()=>navigate("/auth")}>Get Started</button>
                    </section>
                    <section className="features">
                        <div className="grid">
                            <div className="card">
                                <div className="icon">⚡</div>
                                <h2 className="feature-title">Lightning Fast</h2> <br />
                                <p className="desc">Send messages instantly in seconds with our optimized delivery system.</p>
                            </div>
                            <div className="card">
                                <div className="icon">🔒</div>
                                <h2 className="feature-title">Secure & Private</h2> <br />
                                <p className="desc">End-to-end encryption ensures your messages stay confidential and secure.</p>
                            </div>
                            <div className="card">
                                <div className="icon">📊</div>
                                <h2 className="feature-title"> Analytics Dashboard</h2> <br />
                                <p className="desc">Track delivery rates, campaign performance in real-time.</p>
                            </div>
                        </div>
                    </section>     
                </main>
                </div>
        </div>
    );
};
export default Landing;