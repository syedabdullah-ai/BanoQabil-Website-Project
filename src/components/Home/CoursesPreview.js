import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { useCatalog } from "../../firebase/catalog";

const CoursesPreview = () => {
  const {items,loading,error}=useCatalog("courses");
  return <section className="section-padding bg-white dark:bg-gray-900">
    <div className="container-custom">
      <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center mb-8"><div><h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Sample Courses</h2><p className="text-gray-600 dark:text-gray-300">Example catalog for this portfolio demo</p></div><Link to="/courses" className="btn-primary inline-flex gap-2 items-center">View All Courses <ArrowRight className="w-5 h-5"/></Link></div>
      {loading ? <p>Loading courses…</p> : <>{error&&<p className="text-sm mb-4">{error}</p>}<div className="grid md:grid-cols-3 gap-8">{items.slice(0,3).map(c=><article key={c.id} className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg"><div className="h-28 bg-gradient-to-br from-blue-600 to-purple-700 text-white flex items-center justify-center"><BookOpen size={42}/></div><div className="p-6"><h3 className="text-xl font-bold mb-2">{c.name}</h3><p className="mb-4 text-gray-600 dark:text-gray-300">{c.description}</p><Link className="text-blue-600 dark:text-blue-400" to="/courses">Browse catalog →</Link></div></article>)}</div>{!items.length&&<p>No sample courses yet.</p>}</>}
    </div>
  </section>;
};
export default CoursesPreview;
