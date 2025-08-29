import React from 'react'
import './Programs.css'
import program_1 from '../../assets/edusity_assets/program-1.png'
import program_2 from '../../assets/edusity_assets/program-2.png'
import program_3 from '../../assets/edusity_assets/program-3.png'
import program_icon_1 from '../../assets/edusity_assets/program-icon-1.png'
import program_icon_2 from '../../assets/edusity_assets/program-icon-2.png'
import program_icon_3 from '../../assets/edusity_assets/program-icon-3.png'



const Programs = () => {
  return (



    <div class="project-section">
  <div>
    <h1>📌 SecureAuth – User Authentication System</h1>
    <br />
    <p>A full-stack authentication system that 
      allows users to securely register, log in, and manage sessions. Designed with best practices for 
      security and scalability.</p>
    <br />
    <ul>
      <li>🔐 User Registration & Login (with email & password)</li>
      <li>🔑 JWT Authentication – Secure token-based login system</li>
      <li>🔒 Password Hashing using bcrypt for data protection</li>
      <li>👤 Profile Management – Update user details securely</li>
      <li>🔏 Protected Routes – Only authorized users can access certain pages</li>
      <li>📱 Responsive & User-Friendly UI</li>
    </ul>
    <h3>🛠 Tech Stack: React.js, Node.js, Express.js, MongoDB, JWT, bcrypt,Css</h3>
  </div>

  <div>
    <h1>📌 Responsive College Website (React JS)</h1>
    <br />
    <p>A fully responsive college/university website built with React.js, focusing on clean design, 
      reusability, and smooth navigation across multiple devices.</p>
    <br />
    <ul>
      <li>🏠 Multi-Section Layout – Home, About, Programs, Campus, Contact</li>
      <li>🧩 Component-Based Architecture – Clean, modular & reusable code</li>
      <li>📱 Responsive Design – Optimized for mobile, tablet & desktop</li>
      <li>🔗 Smooth Navigation – Implemented React Router for seamless page transitions</li>
      <li>☁️ Deployment – Hosted online for real-world accessibility</li>
    </ul>
    <h3>🛠 Tech Stack: React.js, React Router,Css</h3>
  </div>
</div>

    

  )
}

export default Programs