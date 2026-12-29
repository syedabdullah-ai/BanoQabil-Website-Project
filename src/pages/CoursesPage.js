import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Clock, CheckCircle, BookOpen } from "lucide-react";
import { useCatalog } from "../firebase/catalog";

const categories=[["all","All Courses"],["web","Web Development"],["mobile","Mobile Development"],["ai","AI & Machine Learning"],["data","Data Science & Analytics"],["design","UI/UX Design"],["programming","Programming"]];
const CoursesPage=()=>{
 const {items:courses,loading,connected,error}=useCatalog("courses");
 const [category,setCategory]=useState("all"), [search,setSearch]=useState("");
 const filtered=courses.filter(c=>(category==="all"||c.category===category)&&(`${c.name} ${c.description||""}`).toLowerCase().includes(search.trim().toLowerCase()));
 return <div className="pt-24 pb-16">
   <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12"><div className="container-custom text-center"><h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Sample Courses</h1><p className="text-xl opacity-90">A demonstration course catalog, not official Bano Qabil offerings.</p></div></section>
   <section className="section-padding"><div className="container-custom">
     {loading && <p role="status" className="text-center py-8">Loading courses…</p>}
     {error && <p role="alert" className="mb-4 bg-yellow-100 text-yellow-900 rounded-lg p-4">{error}</p>}
     {!loading && <>
     <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
       <label className="flex flex-1 items-center gap-3"><Search/><input aria-label="Search courses" value={search} onChange={e=>setSearch(e.target.value)} type="search" placeholder="Search courses..." className="w-full px-4 py-3 rounded-lg border dark:bg-gray-800"/></label>
       <label className="flex items-center gap-3"><Filter/><select aria-label="Course category" value={category} onChange={e=>setCategory(e.target.value)} className="border px-4 py-2 rounded-lg dark:bg-gray-800">{categories.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
     </div>
     <div className="flex flex-wrap gap-2 mb-8">{categories.map(([id,name])=><button type="button" key={id} onClick={()=>setCategory(id)} className={`px-4 py-2 rounded-full font-medium ${category===id?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-800"}`}>{name}</button>)}</div>
     {!filtered.length ? <div className="text-center py-12"><p>No sample courses found.</p><button className="btn-primary mt-4" onClick={()=>{setCategory("all");setSearch("");}}>Clear filters</button></div> :
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{filtered.map((course,index)=>
         <article key={course.id} className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800 card-hover">
           <div className="h-36 bg-gradient-to-br from-blue-600 to-purple-700 text-white flex flex-col items-center justify-center gap-2"><BookOpen className="w-12 h-12"/><span className="font-bold tracking-wide uppercase text-sm">Demo course {index+1}</span></div>
           <div className="p-6"><div className="flex justify-between mb-4 text-sm"><span className="rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-3 py-1 uppercase">{course.category}</span><span>{course.level}</span></div>
            <h2 className="text-xl font-bold mb-2">{course.name}</h2><p className="text-gray-600 dark:text-gray-300 mb-4">{course.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">{(course.features||[]).map((feature,i)=><span key={i} className="flex items-center gap-1 text-xs rounded bg-gray-100 dark:bg-gray-800 px-2 py-1"><CheckCircle className="w-3 h-3 text-green-500"/>{feature}</span>)}</div>
            <div className="flex gap-2 items-center text-sm border-t dark:border-gray-700 pt-4"><Clock className="w-4 h-4"/>{course.duration}</div>
            {connected ? <Link className="block text-center btn-primary w-full mt-4" to={`/register?course=${encodeURIComponent(course.id)}`}>Try Demo Registration</Link> : <button className="btn-primary w-full mt-4 opacity-50" disabled>Preview Only</button>}
           </div>
         </article>)}</div>}
     </>}
   </div></section>
 </div>;
};
export default CoursesPage;
