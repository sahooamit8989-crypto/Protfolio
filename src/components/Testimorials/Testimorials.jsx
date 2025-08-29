import React, { useRef } from 'react';
import './Testimorials.css';
import user_1 from '../../assets/li.png';
import user_2 from '../../assets/git.png';
import user_3 from '../../assets/pro.png';
import user_4 from '../../assets/what.avif';

const Testimorials = () => {
  const slider = useRef(); // ✅ Added this line

  return (
    <div className="testimorials">
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" />
                <a href="https://www.linkedin.com/in/amit-sahoo-191201321">
                  <h1>LinkedIn</h1>
                </a>
              </div>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="" />
                <a href="https://github.com/sahooamit8989-crypto">
                  <h1>GitHub</h1>
                </a>
              </div>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="" />
                <a href="https://education-apps.netlify.app/">
                  <h1>Project</h1>
                </a>
              </div>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="" />
                <a href="https://wa.me/qr/QDXZEPB7LVQ5P1">
                  <h1>WhatsApp</h1>
                </a>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimorials;
