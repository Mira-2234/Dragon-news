import Link from 'next/link';
import React from 'react';

const LeftSideBar = ({categories, activeId}) => {
    return (
        <div>
            <h1 className="font-bold text-lg"> All Categories</h1>
        <ul className="flex flex-col gap-2 mt-5">
{
  categories.news_category.map((category) =>{
    return(
         <li 
         key={category.category_id} className={`
         ${activeId === category.category_id && "bg-slate-500 text-white"}  p-2 rounded-md font-bold text-center text-md `}>

        <Link href={`/category/${category.category_id}`}
        className='block'>
        {" "}
        {category.category_name}

        </Link>
        </li>

    );
  })}
  </ul>
        </div>
    );
};

export default LeftSideBar;