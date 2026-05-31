import LeftSideBar from '@/components/homepage/news/LeftSideBar';
import NewsCard from '@/components/homepage/news/NewsCard';
import RightSidebar from '@/components/homepage/news/RightSidebar';
import { getCategories, getNewsByCategoryId } from '@/lib/data';
import React from 'react';





const NewsCategoryPage = async({params}) => {


    const {id} = await params;
    console.log(id, "id");


    const categories = await getCategories();

  const news = await getNewsByCategoryId(id);
  

    return (
        <div className="container px-20 grid grid-cols-12 gap-4 my-[60px]">
        
               <div className="col-span-3 ">
              <LeftSideBar categories={categories} activeId={id} />
               </div>
               <div className="col-span-6 ">
               <h2 className='text-lg  font-bold'> News by category</h2>
                <div className="space-y-4 mt-6">
        
               {news.length > 0 ? (
                 news.map((n) => {
                return (
                  <NewsCard key={n._id} news={n}>
                    
                  </NewsCard>
                );
              })
            ) : (
              <h2 className='font-bold text-4xl text-center my-7'>No news found!</h2>
           )} 
                </div>
        
               </div>
               <div className="col-span-3">
                <RightSidebar/>
        
               </div>
            </div>
    );
};

export default NewsCategoryPage;