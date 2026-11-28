export type Task={id:number;t:string;d:string;p:'High'|'Medium'|'Low';m:number;done:boolean}
export type S={started:boolean;role:'student'|'mentor';tasks:Task[];msgs:{me:boolean;text:string}[];queue:{id:number;student:string;project:string;mins:number;cat?:string;focus?:string;rating?:number}[];reviewed:{id:number;student:string;project:string;priority:string;fb?:any}[];subs:{id:number;project:string;cat:string;focus:string;rating:number;at:number}[];log:{at:number;k:string;text:string}[]}
export const init:S={started:false,role:'student',
tasks:[
{id:1,t:'Add request validation',d:'Check body, params and types before any route logic runs.',p:'High',m:45,done:false},
{id:2,t:'Handle invalid input',d:'Return a 400 with the field name when input is missing or wrong.',p:'High',m:30,done:false},
{id:3,t:'Improve error messages',d:'Replace stack traces and empty 200s with one shared error shape.',p:'Medium',m:25,done:false},
{id:4,t:'Test API edge cases',d:'Try empty bodies, wrong types, unknown IDs and duplicate records.',p:'Low',m:40,done:false}],
msgs:[{me:true,text:'Could you explain what you mean by inconsistent error handling?'},{me:false,text:'Sure! In /students you return a 400 with a clear message, but /attendance sends a 500 with a stack trace, and /reports returns an empty 200. A client can’t tell what went wrong. Pick one error format and use it everywhere.'}],
queue:[{id:11,student:'Aarav Nair',project:'Library Booking API',mins:2},{id:12,student:'Meera Shah',project:'Expense Splitter',mins:2},{id:13,student:'Rohan Iyer',project:'Quiz Engine',mins:2}],
reviewed:[{id:21,student:'Diya Patel',project:'Todo Sync App',priority:'Medium'},{id:22,student:'Kabir Rao',project:'Weather Dashboard',priority:'Low'}],subs:[],log:[]}
export const week=[{d:'Mon',n:2},{d:'Tue',n:3},{d:'Wed',n:1},{d:'Thu',n:4},{d:'Fri',n:3},{d:'Sat',n:5},{d:'Sun',n:2}]
export const history=[
{id:1,title:'Portfolio Landing Page',date:'12 Oct',mentor:'Your layout is tidy and the spacing is consistent. Contrast on the footer links is low, so check it against WCAG AA.',done:5,total:5},
{id:2,title:'Student Attendance Management System',date:'2 Nov',mentor:'Your API structure is clean, but error handling is inconsistent. Consider adding proper validation and meaningful error responses.',done:0,total:4},
{id:3,title:'Habit Tracker (React)',date:'28 Sep',mentor:'State is lifted well. Split the 300-line component into smaller ones and memoise the list.',done:3,total:4},
{id:4,title:'SQL Library Schema',date:'9 Sep',mentor:'Good normalisation. Add indexes on the foreign keys you join on most.',done:3,total:3}]
export const sections=[
{k:'well',title:'What you did well',color:'bg-sage',text:'Your API structure is clean. Routes are grouped sensibly and naming is consistent across files.'},
{k:'improve',title:'What needs improvement',color:'bg-peach',text:'Error handling is inconsistent. Some routes return a 500 with a stack trace, others return an empty 200.'},
{k:'suggest',title:'Suggestions from your mentor',color:'bg-lav',text:'Add a small validation middleware and one shared error format. Test with empty bodies, wrong types and missing IDs.'}]
export const templates={
well:['Clean, readable structure.','Good naming and consistency.','Solid use of git history.'],
improve:['Error handling is inconsistent across routes.','Input is not validated before use.','Functions are doing too many things.'],
suggest:['Add a validation middleware.','Write tests for edge cases.','Split this into smaller modules.']}
