import React,{useState} from "react";
import { Link } from "react-router-dom";
import { MapPin, Search } from "lucide-react";
import { useCatalog } from "../firebase/catalog";
const CampusesPage=()=>{
 const [search,setSearch]=useState("");
 const {items:campuses,loading,error}=useCatalog("campuses");
 const filtered=campuses.filter(c=>(c.name+" "+c.address).toLowerCase().includes(search.trim().toLowerCase()));
 return <div className="pt-20 pb-16 bg-gray-50 dark:bg-gray-900 min-h-screen"><section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16"><div className="container-custom text-center"><h1 className="text-4xl font-bold mb-4">Sample Campuses</h1><p className="text-lg">Fictional learning lab locations for demonstrating catalog navigation. Not real campuses.</p></div></section>
 <section className="section-padding"><div className="container-custom"><label className="flex gap-4 items-center rounded-xl bg-white dark:bg-gray-800 border p-4 mb-8"><Search/><input type="search" aria-label="Search sample campuses" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by campus or area name…" className="w-full bg-transparent"/></label>
 {loading?<p>Loading campuses…</p>:<>{error&&<p role="alert" className="bg-yellow-100 text-yellow-900 p-4 mb-4 rounded-lg">{error}</p>}<div className="grid lg:grid-cols-2 gap-8">{filtered.map(c=><article key={c.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg"><div className="h-36 bg-gradient-to-br from-blue-600 to-purple-700 text-white flex items-center justify-center"><MapPin size={48}/></div><div className="p-6"><h2 className="text-xl font-bold mb-2">{c.name}</h2><p className="text-gray-600 dark:text-gray-300 mb-4">{c.address}</p><div className="flex flex-wrap gap-2">{(c.facilities||[]).map((v,i)=><span key={i} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs">{v}</span>)}</div><Link to="/courses" className="mt-4 inline-block text-blue-600 dark:text-blue-400 font-semibold">Browse sample courses →</Link></div></article>)}</div>{!filtered.length&&<p className="text-center py-8">No sample campuses found. <button className="text-blue-600 dark:text-blue-400 underline" onClick={()=>setSearch("")}>Clear search</button></p>}</>}
 </div></section></div>;
};
export default CampusesPage;
