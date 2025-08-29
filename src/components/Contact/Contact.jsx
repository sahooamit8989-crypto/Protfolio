import React from 'react'
import './Contact.css'
import message_icon from '../../assets/edusity_assets/msg-icon.png'
import mail_icon from '../../assets/edusity_assets/mail-icon.png'
import phone_icon from '../../assets/edusity_assets/phone-icon.png'
import location_icon from '../../assets/edusity_assets/location-icon.png'
import white_arrow from '../../assets/edusity_assets/white-arrow.png'

const Contact = () => {


    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "1d48a334-edc2-466a-ad91-f2a7e18c567b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("message Sending Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };




  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us a message <img src={message_icon} alt="" /></h3>
            <p>Feel free to reach out through contact form or find out contact
                information below. Your feedback,questions,and suggestions are 
                important for me.
            </p>

            <ul>
                <li><img src={mail_icon} alt="" />sahooamit8989@gmail.com</li>
                <li><img src={phone_icon} alt="" />+91-6371965076</li>
                <li><img src={location_icon} alt="" />Bhadrak ,odisha</li>
            </ul>
        </div>
        <div className="contact-col">
            <form onSubmit={onSubmit} >
                <label>Your name</label>
                <input type="text" name='name' placeholder='Enter your name' required />
                 <label>Phone number</label>
                <input type="tel" name='phone' placeholder='Enter your phone number' required />
                 <label>Write your message hera</label>
                <textarea name="message"  rows="6 " placeholder='enter your message' required></textarea>
                <button type='submit' className='btn dark-btn' >Submit now <img src={white_arrow} alt="" /></button>
    
            </form>
            <span>{result}</span>
        </div>

    </div>
  )
}

export default Contact