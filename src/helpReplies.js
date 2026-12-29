// Deterministic guide: only public catalogue data and application navigation.
const link=(label,to)=>({label,to});
const courseLink=c=>link("Try "+c.name,"/register?course="+encodeURIComponent(c.id));
const browse=link("Browse courses","/courses"), campusPage=link("Browse campuses","/campuses"), signup=link("Demo signup","/register"), login=link("Demo login","/login"), dashboard=link("Dashboard","/dashboard");
export function getHelpReply(question,{courses=[],campuses=[],courseConnected=false,campusConnected=false,courseLoading=false,campusLoading=false}={}){
 const q=question.toLowerCase().trim();
 const has=(pattern)=>pattern.test(q);
 const say=(text,links=[])=>({text,links});
 const list=(items)=>items.map(x=>x.name).join(", ");
 if(has(/password|cnic|dob|phone number|personal information|privacy|private data/))return say("Never share personal details or passwords here. Use a test-only email, fictional alias and a unique test password in the registration form. The guide does not access user profiles or send chat messages to external services.",[signup]);
 if(has(/pending|approv|accept|reject|status|verification|manzoor/))return say("Demo signup creates a pending account. Only the project owner can approve it in Firebase. After approval, log in to see your selected sample course. The guide cannot read or change your approval status.",[login,dashboard]);
 if(has(/log\s?in|sign\s?in|logout|dashboard|account/)&&!has(/register|registration|sign\s?up/))return say("Use Demo Login with your approved test email and password. The dashboard shows your selected sample course, and Logout ends the session. Pending accounts cannot access the dashboard.",[login,dashboard]);
 if(has(/register|registration|sign\s?up|apply|admission|enrol|dakhla|register kaise|kaise apply/))return say("1. Open Demo Signup.\n2. Enter a fictional alias and test-only email.\n3. Choose a sample course and matching passwords (8+ characters).\n4. Accept the demo notice and register.\n5. Wait for the project owner’s approval, then log in. This is not real admission.",[signup,login]);
 if(has(/campus|location|address|lab location|kahan|kidhar/)){
  if(campusLoading)return say("The campus list is loading. You can open the campus directory now.",[campusPage]);
  return say(campuses.length?(campusConnected?"Sample campuses: ":"Offline sample campuses: ")+list(campuses)+". These fictional labs demonstrate a directory; they are not physical locations.": "No campus records are currently available. Check the demo campus directory.",[campusPage]);
 }
 const category=has(/\bai\b|artificial intelligence|machine learning|ml model/)?"ai":has(/data science|analytics|pandas/)?"data":has(/mobile|android|ios|react native/)?"mobile":has(/full stack|web development|react\b|html|javascript/)?"web":has(/ui.?ux|wireframe|design/)?"design":has(/python|programming|coding/)?"programming":"";
 const course=courses.find(c=>q.includes(c.name.toLowerCase()))||courses.find(c=>c.category===category);
 if(course){
  return say(course.name+" — "+(course.description||"Sample learning track.")+"\nDuration: "+(course.duration||"Not listed")+". Level: "+(course.level||"Not listed")+". Topics: "+(course.features||[]).join(", ")+". "+(courseConnected?"":"The live catalog is unavailable; this is a local preview."),[link("View this course category","/courses?category="+encodeURIComponent(course.category)),...(courseConnected?[courseLink(course)]:[])]);
 }
 if(has(/course|learn|duration|syllabus|curriculum|subject|skill|fee|cost|certificate|price|fees|kya/)){
  if(has(/fee|cost|certificate|price|fees/))return say("This is a portfolio demo, not a real enrollment or certificate service. No tuition or charges are collected here.",[browse]);
  if(courseLoading)return say("The course catalog is loading. Open Courses for the latest sample list.",[browse]);
  return say(courses.length?(courseConnected?"Available sample courses: ":"Offline sample courses: ")+list(courses)+". Ask by course name for its topics and duration.":"No course records are available now.",[browse,...(courseConnected?[signup]:[])]);
 }
 if(has(/^hi\b|^hello\b|^hey\b|salam|assalam/))return say("Hello! Ask about sample courses, campuses, registration, approval or dashboard access.",[browse,signup]);
 if(has(/help|contact|support|about|faculty|news/))return say("This unofficial project has no official admissions or support channel. Explore its demo pages or view the source code from Contact.",[link("About the project","/about"),link("Contact and source","/contact")]);
 return say("I can explain sample courses (AI, web, data, mobile, Python or UI/UX), campus listings, demo registration and approval. Try a course name or one of the suggested questions; I cannot answer unrelated questions or access real student records.",[browse,signup]);
}
