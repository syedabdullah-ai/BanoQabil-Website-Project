import React, {useEffect, useRef, useState} from "react";
import {Link} from "react-router-dom";
import {MessageCircle, X, Send, RotateCcw} from "lucide-react";
import {useCatalog} from "./firebase/catalog";
import {getHelpReply} from "./helpReplies";

const intro={text:"Hi! I’m the local course guide. Ask about a sample course, campus, registration, login or approval. This is an unofficial demo; please don’t share personal information.", links:[]};
const prompts=["Which courses are offered?","How do I register?","Where are the campuses?","Why is my account pending?"];
function HelpPanel({close}){
 const {items:courses,connected:courseConnected,loading:courseLoading}=useCatalog("courses");
 const {items:campuses,connected:campusConnected,loading:campusLoading}=useCatalog("campuses");
 const [messages,setMessages]=useState([{role:"assistant",...intro}]);
 const [question,setQuestion]=useState("");
 const list=useRef(null);
 useEffect(()=>{if(list.current)list.current.scrollTop=list.current.scrollHeight;},[messages]);
 function send(value){
   const text=value.trim().slice(0,220);
   if(!text) return;
   const reply=getHelpReply(text,{courses,campuses,courseConnected,campusConnected,courseLoading,campusLoading});
   setMessages(old=>[...old.slice(-15),{role:"user",text},{role:"assistant",...reply}]);
   setQuestion("");
 }
 return <section role="dialog" aria-label="Demo course guide" className="flex flex-col bg-white dark:bg-gray-800 text-gray-900 dark:text-white w-full sm:w-96 max-h-[calc(100dvh-6rem)] rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
   <header className="bg-gradient-to-r from-blue-600 to-purple-700 text-white flex justify-between items-center gap-3 p-4"><div><h2 className="font-bold text-base">Demo course guide</h2><p className="text-xs opacity-90">Local help · no external AI</p></div><div className="flex gap-2"><button type="button" aria-label="Reset conversation" title="Reset conversation" onClick={()=>setMessages([{role:"assistant",...intro}])} className="p-2 hover:bg-white/20 rounded-lg"><RotateCcw size={18}/></button><button type="button" aria-label="Close help" onClick={close} className="p-2 hover:bg-white/20 rounded-lg"><X size={20}/></button></div></header>
   <div ref={list} role="log" aria-live="polite" className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
   {messages.map((m,i)=><div key={i} className={m.role==="user"?"flex justify-end":"flex justify-start"}><div className={`max-w-[94%] rounded-xl p-3 text-sm whitespace-pre-line break-words ${m.role==="user"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700"}`}><span className="sr-only">{m.role==="user"?"You: ":"Guide: "}</span>{m.text}{m.links?.length>0&&<div className="mt-2 flex flex-wrap gap-2">{m.links.map(l=><Link key={l.to} to={l.to} onClick={close} className="text-blue-700 dark:text-blue-300 underline font-semibold">{l.label}</Link>)}</div>}</div></div>)}
   </div>
   <div className="shrink-0 px-3 pb-2"><div className="grid grid-cols-2 gap-1">{prompts.map(p=><button type="button" key={p} onClick={()=>send(p)} className="rounded-lg bg-blue-50 text-blue-800 dark:bg-gray-700 dark:text-blue-200 text-xs px-2 py-2 text-left hover:bg-blue-100 dark:hover:bg-gray-600">{p}</button>)}</div></div>
   <form onSubmit={e=>{e.preventDefault();send(question);}} className="shrink-0 p-3 border-t border-gray-200 dark:border-gray-700 flex gap-2"><input aria-label="Ask the course guide" placeholder="Ask about the demo…" maxLength={220} value={question} onChange={e=>setQuestion(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-900 p-3 text-sm"/><button type="submit" disabled={!question.trim()} aria-label="Send question" className="p-3 rounded-lg bg-blue-600 text-white disabled:opacity-40"><Send size={20}/></button></form>
 </section>;
}
export default function ProChatBot(){
 const [open,setOpen]=useState(false);
 useEffect(()=>{if(!open)return;const handler=e=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler);},[open]);
 return <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 pointer-events-none"><div className="w-full sm:w-auto pointer-events-auto">{open&&<HelpPanel close={()=>setOpen(false)}/>}</div><button type="button" aria-label={open?"Close demo help":"Open demo help"} aria-expanded={open} onClick={()=>setOpen(!open)} className="bg-gradient-to-br from-blue-600 to-purple-700 text-white p-4 rounded-full shadow-lg pointer-events-auto"><MessageCircle/></button></div>;
}
