import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { createUserWithEmailAndPassword, deleteUser, signOut } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase/config";
import { useCatalog } from "../firebase/catalog";
import { User, BookOpen, AlertCircle, CheckCircle } from "lucide-react";

const field = "w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700";
const RegistrationPage = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const courseParam = params.get('course') || '';
  const { items: courses, loading: coursesLoading, connected, error: catalogError } = useCatalog("courses");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "", confirmPassword: "", courseInterest: courseParam, agreed: false });
  useEffect(()=>{setFormData(prev=>({...prev,courseInterest:courseParam}));},[courseParam]);
  const handleChange = ({target:{name,value,type,checked}}) => setFormData(prev => ({...prev, [name]:type==="checkbox"?checked:value}));

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const name = formData.fullName.trim();
    const selected = courses.find(course => course.id === formData.courseInterest && course.active);
    if (!connected || !auth || !db) return setError("Demo backend is unavailable; no account was created.");
    if (!selected || !name || name.length > 100 || !formData.agreed) return setError("Enter a test alias, select an active sample course, and confirm the demo disclosure.");
    if (formData.password.length < 8 || formData.password !== formData.confirmPassword) return setError("Use matching passwords of at least 8 characters.");
    setLoading(true);
    let created = null;
    let profileSaved = false;
    try {
      const credential = await createUserWithEmailAndPassword(auth, formData.email.trim(), formData.password);
      created = credential.user;
      await setDoc(doc(db, "users", created.uid), {
        uid: created.uid, fullName: name, courseId: selected.id, roleId: "students",
        roleName: "students", status: "pending", createdAt: serverTimestamp(),
      });
      profileSaved = true;
      await signOut(auth);
      setSuccess("Demo registration saved. It is pending the project owner's approval. You can return to Login.");
      setFormData({ fullName:"", email:"", password:"", confirmPassword:"", courseInterest:"", agreed:false });
    } catch (e) {
      if (created && !profileSaved) {
        try { await deleteUser(created); } catch { setError("Account creation was incomplete. Ask the project owner to remove the incomplete demo account before retrying."); try { await signOut(auth); } catch {} setLoading(false); return; }
      }
      try { await signOut(auth); } catch {}
      setError(profileSaved ? "Your demo profile was saved, but sign-out failed. Please reload before logging in." : e.code==="auth/email-already-in-use" ? "This test email is already registered. Try Login." : "Registration could not be completed. Please try again.");
    } finally {setLoading(false);}
  };

  return <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 pt-10 md:pt-14 pb-16">
    <div className="container-custom max-w-4xl">
      <header className="text-center mb-8"><h1 className="text-3xl md:text-4xl font-bold mb-4">Demo Student Registration</h1><p className="text-gray-600 dark:text-gray-300">Unofficial portfolio project. This is not a real application to Bano Qabil. Use a test-only email and an alias, not real student personal information.</p></header>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden md:flex">
        <form onSubmit={handleSubmit} className="md:w-2/3 p-6 md:p-8">
          {(catalogError || error) && <div role="alert" className="mb-5 p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg flex gap-3"><AlertCircle className="w-5 h-5 shrink-0"/>{error || catalogError}</div>}
          {success && <div role="status" className="mb-5 p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg flex gap-3"><CheckCircle className="w-5 h-5 shrink-0"/>{success}</div>}
          <h2 className="text-xl font-semibold mb-4 flex gap-2"><User/> Test account</h2>
          <div className="grid gap-4 mb-8">
            <label>Alias<input className={field} name="fullName" maxLength={100} required value={formData.fullName} onChange={handleChange} placeholder="Demo Student"/></label>
            <label>Test email<input className={field} name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} placeholder="test@example.com"/></label>
          </div>
          <h2 className="text-xl font-semibold mb-4 flex gap-2"><BookOpen/> Sample course</h2>
          <label>Course<select className={field+" mb-8"} name="courseInterest" required disabled={coursesLoading || !connected || !courses.length} value={courses.some(c=>c.id===formData.courseInterest)?formData.courseInterest:""} onChange={handleChange}><option value="">{coursesLoading?"Loading courses...":courses.length?"Select a demo course":"No courses available"}</option>{courses.map(course => <option key={course.id} value={course.id}>{course.name}</option>)}</select></label>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <label>Password<input className={field} type="password" name="password" required minLength={8} autoComplete="new-password" value={formData.password} onChange={handleChange}/></label>
            <label>Confirm password<input className={field} type="password" name="confirmPassword" required minLength={8} autoComplete="new-password" value={formData.confirmPassword} onChange={handleChange}/></label>
          </div>
          <label className="flex items-start gap-3 mb-6"><input className="mt-1" type="checkbox" name="agreed" checked={formData.agreed} onChange={handleChange} required/> I understand this is a portfolio demo. Firebase Authentication stores my test account email; Firestore stores only my alias and sample course selection. This does not create a real admission or certificate.</label>
          <button type="submit" disabled={loading || coursesLoading || !connected || !courses.length || !!success} className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 disabled:opacity-50">{loading?"Creating demo account...":"Register Demo Account"}</button>
          <div className="mt-6 text-center"><Link to="/login" className="text-blue-600 dark:text-blue-400">Login to a demo account</Link>{success && <button type="button" onClick={()=>navigate("/login")} className="ml-3 btn-primary">Continue</button>}</div>
        </form>
        <aside className="md:w-1/3 bg-gradient-to-b from-blue-600 to-purple-600 p-8 text-white"><h2 className="text-2xl font-bold mb-4">What this demonstrates</h2><ul className="space-y-3"><li>✓ Course lookup from Firestore</li><li>✓ Firebase test account creation</li><li>✓ Owner-controlled approval</li><li>✓ Private student demo dashboard</li></ul></aside>
      </div>
    </div>
  </div>;
};
export default RegistrationPage;
