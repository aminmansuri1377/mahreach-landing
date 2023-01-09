import React from "react";
import Vector3 from '../img/Vector3.png';
import Vector4 from '../img/Vector4.png';
import {
    
    FaGlobe,
    FaInstagram,
    FaTelegram,
     
  } from 'react-icons/fa';
import {
    ImLocation,
} from 'react-icons/im';
import {
    BsFillTelephoneFill
} from 'react-icons/bs'
import {
    FiMail
} from 'react-icons/fi'


const Footer = (props) => {

    let Links =[
        {name:"وبلاگ",link:"/"},
        {name:"تماس با ما",link:"/"},
        {name:"درباره ما",link:"/"},
        {name:"سوالات متداول",link:"/"},
        
       
      ];
    return (
        <div className="bg-[#2C2745] ">
            <div className="m-auto p-4">
            <img className="p-4 m-auto" src={Vector3} alt="/" />
            <img className="p-4 m-auto" src={Vector4} alt="/" />
        </div>
             <div className="md:flex text-center gap-2 items-center justify-center p-2 text-white">
             <div className="flex text-center gap-2 items-center justify-center p-2 font-kalamehregular">
                <h1>میدان هروی، خیابان موسوی، کوچه فرید</h1>
                <ImLocation size={20} />

               </div>
                <div className="flex text-center gap-2 items-center justify-center p-2 font-kalamehregular">
                <BsFillTelephoneFill />
               <h1>021-77689545</h1>
               
               </div>
             </div>
             <div className='flex justify-center gap-8 text-white p-4'>
              <FaGlobe size={30} />
              <FaInstagram size={30} />
              <FaTelegram size={30} />
              <FiMail size={30}/>
             
             
             </div>
             <div className='flex text-center gap-2 items-center justify-center p-2'>
           
       {
         Links.map((link)=>(
           <li key={link.name} className='md:text-lg text-sm font-kalamehregular'>
             <a href={link.link} className='text-white hover:text-gray-200 duration-500'>{link.name}</a>
           </li>
         ))
       }   
      
    
             </div>
        </div>
    )

}

export default Footer;