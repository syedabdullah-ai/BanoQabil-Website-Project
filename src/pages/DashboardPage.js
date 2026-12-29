import React,{useEffect,useState} from "react";
import {Link} from "react-router-dom";
import {auth,db} from "../firebase/config";
import {onAuthStateChanged,signOut} from "firebase/auth";
import {doc,getDoc} from "firebase/firestore";
const DashboardPage=()=>{
 const [state,setState]=useState({loading:true,profile:null,course:null,error:""});
 useEffect(()=>{
  if (!auth || !db) {setState({loading:false,profile:null,course:null,error:"Demo backend unavailable."});return;}
  let live=true, generation=0;
  const unsubscribe=onAuthStateChanged(auth,async user=>{
   const run=++generation;
   const update=value=>{if(live&&run===generation)setState(value)};
   update({loading:true,profile:null,course:null,error:""});
   if(!user){update({loading:false,profile:null,course:null,error:"Sign in to a test account."});return;}
   try{
    const snap=await getDoc(doc(db,"users",user.uid));
    const profile=snap.exists()?snap.data():null;
    if (!profile || profile.status!=="success"){update({loading:false,profile:null,course:null,error:profile?"This demo account is pending owner approval.":"Demo profile not found."});return;}
    const courseSnap=await getDoc(doc(db,"courses",profile.courseId));
    update({loading:false,profile,course:courseSnap.exists()?courseSnap.data():null,error:""});
   }catch{update({loading:false,profile:null,course:null,error:"The demo profile could not be loaded. Please retry."})}
  });
  return()=>{live=false;unsubscribe()};
 },[]);
 const logout=async()=>{try{await signOut(auth);}catch{setState({loading:false,profile:null,course:null,error:"Sign-out failed. Please reload."})}};
 return <div className="pt-10 md:pt-14 pb-16 min-h-screen bg-gray-100 dark:bg-gray-900"><div className="container-custom max-w-6xl mx-auto"><h1 className="text-3xl font-bold mb-8">Demo Dashboard</h1><div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
  {state.loading?<p>Loading demo profile…</p>:state.error?<><p role="alert" className="mb-4">{state.error}</p><Link to="/login" className="btn-primary">Login</Link>{auth?.currentUser&&<button className="ml-4 btn-secondary" onClick={logout}>Logout</button>}</>:<><div className="flex flex-col sm:flex-row sm:justify-between gap-4"><div><h2 className="text-2xl font-bold">Welcome, {state.profile.fullName}</h2><p className="text-gray-600 dark:text-gray-300">Approved demo account. This is not a real student account.</p></div><button onClick={logout} className="btn-secondary self-start">Logout</button></div><div className="mt-8 p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white"><h3 className="text-xl font-bold">Your selected sample course</h3><p>{state.course?.name||"No longer available"}</p><p className="mt-2 opacity-90">Classroom content and official enrollment are outside this demo.</p></div></>}
 </div></div></div>;
};
export default DashboardPage;
