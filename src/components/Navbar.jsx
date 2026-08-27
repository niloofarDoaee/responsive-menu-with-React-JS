import logo from '../assets/logo.png'
import { FaBars,FaX  } from "react-icons/fa6";
import {links} from '../data';
import { FaBehance,FaFacebook,FaLinkedinIn,FaSquareXTwitter} from "react-icons/fa6";
import { useEffect, useRef, useState } from 'react';

const Navbar= ()=> {


    const [showLink,setShowLink]=useState(false);
    const linksContainerRef=useRef(null);
    const linksRef=useRef(null);

    useEffect(()=>{
      const linksHeight=linksRef.current.getBoundingClientRect().height;
      if(showLink){
        linksContainerRef.current.style.height= `${linksHeight}px`;
      }else{
        linksContainerRef.current.style.height= "0px";
      }
      
    },[showLink])


  return (
    <nav>
        <div className="container">
            <div className="nav-logo">
                <button className='nav-toggle' onClick={()=> setShowLink(!showLink)}>
                    {
                        showLink ? <FaX/> : <FaBars/>
                    }
                </button>
                <img src={logo} alt="" />
            </div>

            <div className="nav-links" ref={linksContainerRef}>
                <ul className="list" ref={linksRef}>
                    {
                        links.map((link)=>{
                            const {id,text,url}=link;

                            return (
                                <li key={id}>
                                <a href={url}>{text}</a>
                                </li>
                            )
                          
                        })
                    }
                </ul>
            </div>
            

            <ul className="nav-social">
                <li><a href="">
                    <FaSquareXTwitter/></a>
                </li>
                <li><a href="">
                    <FaBehance/></a>
                </li>
                <li><a href="">
                    <FaLinkedinIn/></a>
                </li>
                <li><a href="">
                    <FaFacebook /></a>
                </li>
                
            </ul>

        </div>
    </nav>
  )
}

export default Navbar