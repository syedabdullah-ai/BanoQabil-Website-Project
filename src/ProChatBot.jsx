import {useState} from "react";
import {MessageCircle,X} from "lucide-react";
const answers={
  courses:"Open Courses to browse the sample curriculum. These are fictional demonstration offerings, not official admissions.",
  campuses:"Campus cards contain fictional sample locations. They are not physical campus addresses.",
  registration:"Use a test-only email and alias. Demo registration is pending until the project owner approves it. No actual admission or certificate is provided.",
  privacy:"Do not enter personal details here. This local help widget makes no external API calls.",
};
export default function ProChatBot(){
 const [open,setOpen]=useState(false),[answer,setAnswer]=useState("Welcome to the unofficial portfolio demo. Choose a topic below.");
 return <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
   {open&&<div className="w-72 sm:w-80 rounded-2xl shadow-xl border bg-white dark:bg-gray-800 overflow-hidden"><div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white flex justify-between items-center p-4"><h2 className="font-bold">Demo Help</h2><button aria-label="Close help" onClick={()=>setOpen(false)}><X/></button></div><div className="p-4 space-y-3"><p role="status" className="rounded-lg bg-gray-100 dark:bg-gray-700 p-3 text-sm">{answer}</p><div className="grid grid-cols-2 gap-2">{Object.keys(answers).map(k=><button key={k} className="rounded-lg px-3 py-2 bg-blue-50 dark:bg-gray-700 text-sm capitalize" onClick={()=>setAnswer(answers[k])}>{k}</button>)}</div></div></div>}
   <button type="button" aria-label={open?"Close demo help":"Open demo help"} onClick={()=>setOpen(!open)} className="bg-gradient-to-br from-blue-600 to-purple-700 text-white p-4 rounded-full shadow-lg"><MessageCircle/></button>
 </div>;
}
