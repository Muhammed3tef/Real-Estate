import React, { useState } from 'react'
// import  toast  from 'react-hot-toast'
import { motion } from "motion/react"

const Contact = () => {
      const [result, setResult] = useState("");
      const notyf = new Notyf({
        position:{
            x: 'right',
            y: 'top'
        }
      });

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "4f5e78a8-7f90-4e4f-908c-cadbb4d99631");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      notyf.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      notyf.error(data.message);
      setResult("");
    }
  };
  return (
    <motion.div
      initial={{opacity: 0, x:-200}} 
      transition={{duration: 1}} 
      whileInView={{opacity: 1, x:0}}
      viewport={{once: true}}
    className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contact'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Contact <span className='underline underline-offset-4 decoration-1 font-light'>With Us</span></h1>
        <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>Ready to Make a Move? Let's Build Your Future Together</p>
        <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>
            <div className='flex flex-wrap'>
                <div className='w-full md:w-1/2 text-left md:pl-4'>
                    Your Name
                    <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2' name='Name' type="text" placeholder='Your Name' required />
                </div>
                <div className='w-full md:w-1/2 text-left md:pl-4'>
                    Your Email
                    <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2' name='Email' type="email" placeholder='Your Email' required />
                </div>
            </div>
            <div className='my-6 text-left'>
                Message
                <textarea className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none' name="Message" placeholder='Message' required></textarea>
            </div>
            <button className='cursor-pointer bg-blue-600 text-white py-2 px-12 mb-10 rounded'>{result ? result : "Send Message"}</button>
        </form>
    </motion.div>
  )
}

export default Contact