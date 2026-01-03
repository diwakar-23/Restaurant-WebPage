import React from 'react'
import{HiOutlineArrowNarrowRight} from 'react-icons/hi'
import axios from 'axios'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate} from 'react-router-dom'
import e from 'cors'
import { application } from 'express'

const Reservation = () => {

const [firstName , setFirstName] = useState("");
const [lasttName , setLastName] = useState("");
const [email , setEmail] = useState("");
const [date , setDate] = useState("");
const [time , setTime] = useState("");
const [phone , setPhone] = useState(0);
const navigate = useNavigate();

const handleReservation = async (e) =>{
    e.preventDefault();
    try {
        const data = await axios.post("https://localhost:4000/api/v1/reservation/send",
            { firstName, lasttName, email, date, time},
            {
                    headers:{
                        "Content-Type" : "application/json"
                    },
                    withCredentials: true
            }
        
        );
            toast.success(data.message);
            setFirstName("");
            setLastName("");
            setPhone(0);
            setEmail("");
            setTime("");
            setDate("");
            navigate("/success");


    } catch (error) {
        toast.error("error.response.data.message")
        
    }
};



  return (
    <section className='reservation' id='reservation'>
        <div className="container">
            <div className="banner">
                <img src="/reservation.png" alt="res" />
            </div>
            <div className="banner">
               <div className="reservartion_form_box">
                <h1>MAKE YOUR ENTRY </h1>
                <p>for further question </p>
                <form>
                    <div>
                        <input type='text' placeholder='First Name ' value={firstName} onChange={ (e) => setFirstName(e.target.value)}/>
                         <input type='text' placeholder='Last Name ' value={lasttName} onChange={ (e) => setLastName(e.target.value)}/>
                    </div>
                    <div>
                       <input type='date' placeholder='Date' value={date} onChange={ (e) => setDate(e.target.value)}/>
                       <input type='time' placeholder='Time' value={time} onChange={ (e) => setTime(e.target.value)}/>
                    </div>
                    <div>
                        <input type='email' placeholder='Email' className='email_tag' value={email} onChange={ (e) => setEmail(e.target.value)}/>
                        <input type='number' placeholder='Phone'  value={phone} onChange={ (e) => setPhone(e.target.value)}/>
                        <button type='submit' onClick={handleReservation}>BOOK NOW 
                            <span>
                                <HiOutlineArrowNarrowRight/>
                                </span></button>
                    </div>
                </form>
               </div>

            </div>
        </div>

    </section>
  )
};

export default Reservation