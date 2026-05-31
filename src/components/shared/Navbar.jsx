import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png'
import Image from 'next/image';
import Navlink from './Navlink';


const Navbar = () => {
    return (
        <div className='flex justify-between container mx-auto mt-6'>
            <div></div>
            <div></div>
             <ul className='flex justify-between items-center gap-3 text-gray-700 '>
                <li className='btn '><Navlink href={"/"}>Home</Navlink></li>
                <li className='btn '><Navlink href={"/about-us "}>About</Navlink></li>
                <li className='btn '><Navlink href={"/career"}>Career</Navlink></li>
            </ul>

            <div className='flex gap-2 px-20'>
                <Image src={userAvatar} alt="User avatar" />
                <button className='btn bg-[#403F3F] font-bold text-white'><Link href={"/login"}>Login</Link></button>


            </div>
        </div>
    );
};

export default Navbar;Navbar