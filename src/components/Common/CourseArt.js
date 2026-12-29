import React from "react";
const art = {ai:"Neural network nodes",data:"Data analytics dashboard chart",web:"Web browser and code",mobile:"Mobile app interface",programming:"Programming editor",design:"Wireframes and color palette"};
export default function CourseArt({ category, className="" }) {
 const kind=Object.prototype.hasOwnProperty.call(art,category)?category:"web";
 return <img className={"w-full object-cover "+className} src={`/course-images/${kind}.svg`} alt={art[kind]} loading="lazy" width="720" height="440" />;
}
