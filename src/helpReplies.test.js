import {getHelpReply} from "./helpReplies";
const ai={id:"ai-demo",name:"Artificial Intelligence",category:"ai",description:"Sample AI.",duration:"8 weeks",level:"Beginner",features:["Python","ML"]};
const ctx={courses:[ai],courseConnected:true,campuses:[{name:"Demo Lab"}],campusConnected:true};
test("course reply uses live catalogue and selected signup link",()=>{const result=getHelpReply("Tell me about AI",ctx);expect(result.text).toContain("8 weeks");expect(result.links.some(x=>x.to==="/register?course=ai-demo")).toBe(true);});
test("offline catalog never links directly to signup for a course",()=>{expect(getHelpReply("AI",{...ctx,courseConnected:false}).links.some(x=>x.to.includes("/register"))).toBe(false);});
test("guide does not claim account lookup or private records",()=>{expect(getHelpReply("account pending",ctx).text).toContain("cannot read or change");expect(getHelpReply("CNIC",ctx).text).toContain("Never share");});
test("campus and signup guidance are actionable",()=>{expect(getHelpReply("Which campuses?",ctx).text).toContain("Demo Lab");expect(getHelpReply("how do I register?",ctx).links.some(x=>x.to==="/register")).toBe(true);});
