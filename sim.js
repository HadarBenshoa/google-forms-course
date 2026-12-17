/* סימולטור Google Forms לקורס */
{
const DEF='טופס ללא כותרת';
const TYPES=[['short','תשובה קצרה'],['para','פסקה'],['mc','בחירה מרובה'],['cb','תיבות סימון'],['dd','רשימה נפתחת'],['file','העלאת קובץ'],['scale','סולם לינארי'],['rating','דירוג'],['mcgrid','רשת של בחירה מרובה'],['cbgrid','רשת תיבות סימון'],['date','תאריך'],['time','שעה']];
const TN=Object.fromEntries(TYPES);
const COLORS=['#db4437','#673ab7','#3f51b5','#4285f4','#03a9f4','#00bcd4','#ff5722','#ff9800','#009688','#4caf50','#607d8b','#9e9e9e'];
const HEADERS={none:'',lab:'linear-gradient(120deg,#0d47a1,#26c6da 60%,#b2ebf2)',class:'linear-gradient(120deg,#f9a825,#ef6c00 45%,#6a1b9a)',nature:'linear-gradient(120deg,#1b5e20,#66bb6a 55%,#c5e1a5)',night:'radial-gradient(circle at 75% 30%,#fff59d 0 6%,transparent 7%),linear-gradient(120deg,#0b1340,#283593 60%,#5c6bc0)'};
const HN={none:'ללא',lab:'מעבדה',class:'כיתה',nature:'טבע',night:'לילה'};
const FONTS=['Roboto','Assistant','Rubik','Heebo','Frank Ruhl Libre'];
const RULES={
 number:[['gt','גדול מ-'],['gte','גדול או שווה ל-'],['lt','קטן מ-'],['lte','קטן או שווה ל-'],['eq','שווה ל-'],['neq','לא שווה ל-'],['between','בין'],['nbetween','לא בין'],['isnum','הוא מספר'],['int','מספר שלם']],
 text:[['contains','מכיל'],['ncontains','אינו מכיל'],['email','אימייל'],['url','כתובת אתר']],
 length:[['max','מספר תווים מקסימלי'],['min','מספר תווים מינימלי']],
 regex:[['contains','מכיל'],['ncontains','אינו מכיל'],['matches','תואם'],['nmatches','אינו תואם']],
 cb:[['min','מינימום לבחירה'],['max','מקסימום לבחירה'],['exact','בחירה מדויקת']]};
const CATN={number:'מספר',text:'טקסט',length:'אורך',regex:'ביטוי רגולרי'};
const DEFCONF='התשובה שלך נרשמה.';
const SV=(d)=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
const I={pal:SV('M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z'),
eye:SV('M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'),
link:SV('M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4a5 5 0 0 0 0-10z'),
pers:SV('M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'),
del:SV('M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z'),
dup:SV('M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z'),
img:SV('M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z'),
vid:SV('M10 16.5l6-4.5-6-4.5v9zM21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14z'),
add:SV('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z'),
sec:SV('M3 5h18v6H3zM3 13h18v6H3z'),
tt:SV('M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z')};
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let seq=1;const nid=()=>'x'+Date.now().toString(36)+(seq++);

function newQ(type,req){return{id:nid(),kind:'q',title:'',type:type||'mc',options:['אפשרות 1'],other:false,required:!!req,desc:null,valid:null,branch:false,go:{},shuf:false,scale:{min:1,max:5,lo:'',hi:''},rows:['שורה 1'],cols:['עמודה 1'],rate:5,icon:'star',points:0,correct:[],fbW:'',fbR:'',acc:[]}}
function newForm(){return{file:DEF,title:DEF,desc:'',color:'#673ab7',header:'none',font:'Roboto',sections:[{id:nid(),title:'',desc:'',after:'next',items:[newQ('mc')]}],
 s:{quiz:false,release:'now',missed:true,correctA:true,pts:true,defPts:0,email:'none',copy:'off',edit:false,limit:false,progress:false,shuffle:false,confirm:DEFCONF,another:true,summary:false,reqDef:false},
 published:false,access:'restricted',editors:[],accepting:true,closedMsg:'',sheets:false,notify:false,responses:[],ev:{},teach:null}}
function mk(title,type,opts,extra){const q=newQ(type);q.title=title;if(opts)q.options=opts;return Object.assign(q,extra||{})}

/* ---------- מצב פתיחה לכל פרק ---------- */
function seedQuiz(F){
 F.file=F.title='בוחן מחזור המים';F.desc='4 שאלות קצרות';F.s.quiz=true;
 const a=mk('איזה תהליך הופך אדי מים לטיפות?','mc',['אידוי','עיבוי','התכה','המראה'],{correct:[1],points:25,required:true});
 const b=mk('מהו מקור האנרגיה של מחזור המים?','mc',['הרוח','הירח','השמש','האדמה'],{correct:[2],points:25,required:true});
 const c=mk('גשם, שלג וברד הם:','mc',['משקעים','אדים','עננים','נחלים'],{correct:[0],points:25,required:true});
 const d=mk('כיצד צמחים משתתפים במחזור המים?','mc',['פולטים אדים בדיות','מקפיאים מים','מייצרים מים חדשים','אינם משתתפים'],{correct:[0],points:25,required:true});
 F.sections[0].items=[a,b,c,d];
 const pick=[[1,2,0,0],[0,2,0,0],[1,2,0,0],[0,0,0,0],[1,2,0,1],[0,2,1,0]];
 F.responses=pick.map((p,i)=>{const ans={};[a,b,c,d].forEach((q,j)=>ans[q.id]=q.options[p[j]]);return{ans,ts:Date.now()-(6-i)*36e5,who:'תלמיד/ה '+(i+1),seed:1}});
 F.published=true;F.access='anyone';
}
const SETUP={
 m3:F=>{F.file=F.title='שאלון היכרות';F.sections[0].items=[mk('מה שמך?','short'),mk('איזה מקצוע הכי מעניין אותך?','mc',['מדעים','ספרות','מתמטיקה'])]},
 m5:F=>{F.file=F.title='טופס פרטים';F.sections[0].items=[mk('מה שמך המלא?','short',null,{required:true})]},
 m6:F=>{F.file=F.title='בוחן מחזור המים';F.sections[0].items=[mk('איזה תהליך הופך אדי מים לטיפות?','mc',['אידוי','עיבוי','התכה','המראה']),mk('מהו מקור האנרגיה של מחזור המים?','mc',['הרוח','הירח','השמש','האדמה']),mk('גשם, שלג וברד הם:','mc',['משקעים','אדים','עננים','נחלים'])]},
 m7:F=>{F.file=F.title='בוחן היסטוריה';F.s.quiz=true;F.sections[0].items=[mk('באיזו שנה הוכרזה המדינה?','mc',['1945','1948','1967','1973'],{correct:[1],points:50}),mk('מי היה ראש הממשלה הראשון?','mc',['גולדה מאיר','דוד בן-גוריון','מנחם בגין','לוי אשכול'],{correct:[1],points:50})]},
 m8:F=>{F.file=F.title='הרשמה לטיול שנתי';F.sections[0].items=[mk('שם התלמיד/ה','short',null,{required:true}),mk('האם תשתתפו בטיול?','mc',['כן','לא'],{required:true})]},
 m9:seedQuiz,
 m10:F=>{F.file=F.title='משוב על השיעור';F.sections[0].items=[mk('כיתה','dd',['י\'1','י\'2','י\'3']),mk('עד כמה השיעור היה ברור?','scale',null,{scale:{min:1,max:5,lo:'לא ברור',hi:'ברור מאוד'}})]},
 m11:F=>{F.sections[0].items=[]}
};
function fresh(ch){const F=newForm();(SETUP[ch]||(()=>{}))(F);return F}

/* ---------- עזרים ---------- */
const allQ=F=>F.sections.flatMap(s=>s.items.filter(i=>i.kind==='q'));
const secOf=(F,id)=>F.sections.find(s=>s.items.some(i=>i.id===id));
const findQ=(F,id)=>{for(const s of F.sections)for(const i of s.items)if(i.id===id)return i};
const hasOpts=t=>['mc','cb','dd'].includes(t);
const isGrid=t=>t==='mcgrid'||t==='cbgrid';
const filled=q=>q.title.trim().length>0;
const totalPts=F=>allQ(F).reduce((a,q)=>a+(+q.points||0),0);

/* ---------- משימות ---------- */
const T={
m1:[
 ['שנו את כותרת הטופס (לחיצה על "טופס ללא כותרת" בכרטיס העליון)',F=>F.title.trim()&&F.title!==DEF],
 ['הוסיפו תיאור לטופס',F=>F.desc.trim().length>3],
 ['שנו את שם הקובץ בסרגל העליון',F=>F.file.trim()&&F.file!==DEF],
 ['כתבו כותרת לשאלה הראשונה',F=>allQ(F).some(filled)],
 ['הוסיפו שאלה נוספת מהסרגל הצדי (+)',F=>allQ(F).length>=2],
 ['פתחו תצוגה מקדימה (אייקון העין)',F=>F.ev.preview]],
m2:[
 ['שאלת "תשובה קצרה" עם כותרת',F=>allQ(F).some(q=>q.type==='short'&&filled(q))],
 ['בחירה מרובה עם 3 אפשרויות לפחות ועם "אחר"',F=>allQ(F).some(q=>q.type==='mc'&&q.options.filter(o=>o.trim()).length>=3&&q.other)],
 ['תיבות סימון עם 4 אפשרויות לפחות',F=>allQ(F).some(q=>q.type==='cb'&&q.options.filter(o=>o.trim()).length>=4)],
 ['רשימה נפתחת',F=>allQ(F).some(q=>q.type==='dd'&&filled(q))],
 ['סולם לינארי מ-1 עד 5 עם תוויות לשני הקצוות',F=>allQ(F).some(q=>q.type==='scale'&&q.scale.min==1&&q.scale.max==5&&q.scale.lo.trim()&&q.scale.hi.trim())],
 ['רשת של בחירה מרובה עם 3 שורות ו-2 עמודות לפחות',F=>allQ(F).some(q=>q.type==='mcgrid'&&q.rows.filter(Boolean).length>=3&&q.cols.filter(Boolean).length>=2)],
 ['הפכו שאלה אחת לחובה',F=>allQ(F).some(q=>q.required)],
 ['הוסיפו תיאור לשאלה (⋮ ← תיאור)',F=>allQ(F).some(q=>q.desc&&q.desc.trim())],
 ['שכפלו שאלה (אייקון שני הדפים)',F=>F.ev.dup]],
m3:[
 ['פתחו את חלונית העיצוב (הפלטה) והחליפו צבע',F=>F.color!=='#673ab7'],
 ['בחרו תמונת כותרת',F=>F.header!=='none'],
 ['החליפו את הגופן של השאלות',F=>F.font!=='Roboto'],
 ['הוסיפו כרטיס "כותרת ותיאור" (Tт בסרגל הצדי)',F=>F.sections.some(s=>s.items.some(i=>i.kind==='tt'&&i.title.trim()))],
 ['בדקו את התוצאה בתצוגה מקדימה',F=>F.ev.preview&&F.header!=='none']],
m4:[
 ['הוסיפו סעיף שני ותנו לו כותרת',F=>F.sections.length>=2&&F.sections[1].title.trim()],
 ['בסעיף 1: שאלת בחירה מרובה עם התשובות "כן" ו"לא"',F=>F.sections[0].items.some(q=>q.type==='mc'&&q.options.includes('כן')&&q.options.includes('לא'))],
 ['הפעילו בה "מעבר לסעיף על סמך התשובה" (⋮)',F=>allQ(F).some(q=>q.branch)],
 ['תשובה אחת מובילה לסעיף 2 ואחרת ל"שלח את הטופס"',F=>allQ(F).some(q=>q.branch&&Object.values(q.go).includes('submit')&&Object.values(q.go).some(v=>v===F.sections[1]?.id))],
 ['הוסיפו שאלה בסעיף 2',F=>F.sections[1]?.items.some(q=>q.kind==='q'&&filled(q))],
 ['בתצוגה המקדימה הגיעו לסעיף 2 דרך ההסתעפות',F=>F.ev.reach2]],
m5:[
 ['שאלת תשובה קצרה עם אימות: טקסט ← אימייל',F=>allQ(F).some(q=>q.type==='short'&&q.valid?.cat==='text'&&q.valid.rule==='email')],
 ['שאלת מספר עם אימות "בין" 1 ל-10',F=>allQ(F).some(q=>q.valid?.cat==='number'&&q.valid.rule==='between'&&+q.valid.v1===1&&+q.valid.v2===10)],
 ['תיבות סימון עם "מקסימום לבחירה" 3',F=>allQ(F).some(q=>q.type==='cb'&&q.valid?.rule==='max'&&+q.valid.v1===3)],
 ['אימות בביטוי רגולרי (למשל ^05\\d{8}$)',F=>allQ(F).some(q=>q.valid?.cat==='regex'&&q.valid.v1.trim())],
 ['הודעת שגיאה מותאמת אישית לאחד האימותים',F=>allQ(F).some(q=>q.valid?.err?.trim())],
 ['בתצוגה המקדימה הזינו תשובה שגויה ובדקו שנחסמתם',F=>F.ev.vblock]],
m6:[
 ['הגדרות ← הפעילו "הגדרה כבוחן"',F=>F.s.quiz],
 ['קבעו תשובה נכונה לכל שאלות הבחירה',F=>F.s.quiz&&allQ(F).filter(q=>hasOpts(q.type)).every(q=>q.correct.length)],
 ['חלקו ניקוד כך שהציון הסופי יהיה 100',F=>F.s.quiz&&totalPts(F)===100],
 ['הוסיפו משוב לתשובות שגויות בשאלה אחת לפחות',F=>allQ(F).some(q=>q.fbW.trim())],
 ['הוסיפו שאלת תשובה קצרה עם 2 תשובות נכונות לפחות במפתח',F=>allQ(F).some(q=>q.type==='short'&&q.acc.filter(Boolean).length>=2)],
 ['בחרו "פרסום ציונים: מאוחר יותר, אחרי בדיקה ידנית"',F=>F.s.release==='later']],
m7:[
 ['איסוף כתובות אימייל: מאומתות',F=>F.s.email==='verified'],
 ['הגבלה לתשובה אחת לכל משיב',F=>F.s.limit],
 ['הצגת סרגל ההתקדמות',F=>F.s.progress],
 ['ערבוב סדר השאלות',F=>F.s.shuffle],
 ['כתבו הודעת אישור אישית',F=>F.s.confirm.trim()&&F.s.confirm!==DEFCONF],
 ['כבו את "הצגת קישור לשליחת תגובה נוספת"',F=>!F.s.another]],
m8:[
 ['פתחו "פרסום" ← "ניהול" ובחרו "כל מי שקיבל את הקישור"',F=>F.access==='anyone'],
 ['פרסמו את הטופס',F=>F.published],
 ['העתיקו קישור מקוצר (אייקון הקישור)',F=>F.ev.short],
 ['קבלו קוד הטמעה (⋮ ← הטמעת HTML)',F=>F.ev.embed],
 ['הוסיפו עורך/ת בחלון השיתוף',F=>F.editors.length>0],
 ['בטלו את הפרסום ופרסמו מחדש',F=>F.ev.unpub&&F.published]],
m9:[
 ['ענו בעצמכם על הבוחן בתצוגה המקדימה (הוא כבר מפורסם)',F=>F.responses.some(r=>!r.seed)],
 ['בלשונית התשובות: סמנו "ללמד שוב" בשאלה הקשה ביותר',F=>F.teach&&F.teach===hardest(F)],
 ['קשרו את התשובות ל-Sheets',F=>F.sheets],
 ['הפעילו הודעות באימייל על תשובות חדשות (⋮)',F=>F.notify],
 ['כבו את "מקבל תשובות" וכתבו הודעה למי שינסה למלא',F=>!F.accepting&&F.closedMsg.trim()]],
m10:[
 ['צרו קישור מלא מראש (⋮ ← טופס מלא מראש)',F=>F.ev.prefill],
 ['הוסיפו שאלה במקלדת: Ctrl+Shift+Enter',F=>F.ev.addKey],
 ['שכפלו שאלה במקלדת: Ctrl+Shift+D',F=>F.ev.dupKey],
 ['פתחו את רשימת מקשי הקיצור (Ctrl+/ או ⋮)',F=>F.ev.keys],
 ['צרו עותק של הטופס (⋮ ← יצירת עותק)',F=>F.ev.copy]],
m11:[
 ['כתבו סיפור רקע בתיאור הטופס',F=>F.desc.trim().length>10],
 ['סעיף 1: שאלת "שם הקבוצה" שהיא חובה',F=>F.sections[0].items.some(q=>q.kind==='q'&&q.type==='short'&&q.required)],
 ['הוסיפו לפחות 2 סעיפי מנעול עם כותרת ורמז בתיאור',F=>F.sections.slice(1).filter(s=>s.title.trim()&&s.desc.trim()).length>=2],
 ['בכל סעיף מנעול: תשובה קצרה, חובה, עם אימות',F=>F.sections.length>=3&&F.sections.slice(1).every(s=>s.items.some(q=>q.kind==='q'&&q.type==='short'&&q.required&&q.valid))],
 ['לפחות מנעול אחד עם ביטוי רגולרי ← תואם',F=>allQ(F).some(q=>q.valid?.cat==='regex'&&q.valid.rule==='matches')],
 ['הודעת שגיאה מותאמת בכל המנעולים',F=>{const l=allQ(F).filter(q=>q.valid);return l.length>=2&&l.every(q=>q.valid.err?.trim())}],
 ['סרגל התקדמות והודעת אישור של "ברחתם!"',F=>F.s.progress&&F.s.confirm!==DEFCONF],
 ['פרסמו, היתקעו לפחות פעם אחת במנעול, ופרצו עד הסוף',F=>F.ev.vblock&&F.responses.some(r=>!r.seed)]]
};
const CHN={m1:'צעדים ראשונים',m2:'סוגי שאלות',m3:'עיצוב',m4:'סעיפים והסתעפות',m5:'אימות תשובות',m6:'בחנים וציונים',m7:'הגדרות',m8:'פרסום ושיתוף',m9:'ניתוח תשובות',m10:'מתקדמים',m11:'חדר בריחה'};

/* ---------- ניקוד ושאלה קשה ---------- */
function correctQ(q,v){
 if(hasOpts(q.type)){if(!q.correct.length)return null;const want=q.correct.map(i=>q.options[i]).sort();const got=(Array.isArray(v)?v:[v]).filter(x=>x!=null&&x!=='').sort();return JSON.stringify(want)===JSON.stringify(got)}
 if(q.type==='short'&&q.acc.length){return q.acc.some(a=>a.trim()&&a.trim()===(v||'').trim())}
 return null}
function score(F,ans){let s=0;allQ(F).forEach(q=>{if(correctQ(q,ans[q.id]))s+=+q.points||0});return s}
function hardest(F){let best=null,low=2;allQ(F).forEach(q=>{const rs=F.responses;if(!rs.length)return;const ok=rs.filter(r=>correctQ(q,r.ans[q.id])).length/rs.length;if(hasOpts(q.type)&&q.correct.length||q.type==='short'&&q.acc.length){if(ok<low){low=ok;best=q.id}}});return best}

/* ---------- אימות ---------- */
function vcheck(v,q){
 const r=q.valid;if(!r)return true;
 if(q.type==='cb'){const n=(v||[]).length,k=+r.v1;return r.rule==='min'?n>=k:r.rule==='max'?n<=k:n===k}
 const s=String(v??'');const n=Number(s.trim());const num=s.trim()!==''&&!isNaN(n);const a=+r.v1,b=+r.v2;
 if(r.cat==='number')return {gt:num&&n>a,gte:num&&n>=a,lt:num&&n<a,lte:num&&n<=a,eq:num&&n===a,neq:num&&n!==a,between:num&&n>=Math.min(a,b)&&n<=Math.max(a,b),nbetween:num&&(n<Math.min(a,b)||n>Math.max(a,b)),isnum:num,int:num&&Number.isInteger(n)}[r.rule];
 if(r.cat==='text')return {contains:s.includes(r.v1),ncontains:!s.includes(r.v1),email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim()),url:/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/.test(s.trim())}[r.rule];
 if(r.cat==='length')return r.rule==='max'?s.length<=a:s.length>=a;
 if(r.cat==='regex'){let re;try{let p=r.v1,f='u';if(p.startsWith('(?i)')){p=p.slice(4);f='iu'}re=r.rule.includes('matches')?new RegExp('^(?:'+p+')$',f):new RegExp(p,f)}catch(e){return true}const t=re.test(s);return r.rule[0]==='n'?!t:t}
 return true}
const verr=q=>q.valid?.err?.trim()||'התשובה לא עומדת בכללי האימות';

/* ---------- מצב ושמירה ---------- */
let CH=null,F=null,U={};
const key=c=>'gfSim_'+c;
function load(c){try{const j=localStorage.getItem(key(c));if(j)return JSON.parse(j)}catch(e){}return fresh(c)}
function save(){try{localStorage.setItem(key(CH),JSON.stringify(F))}catch(e){}}
function doneMap(){try{return JSON.parse(localStorage.getItem('gfSimDone')||'{}')}catch(e){return{}}}

/* ---------- בניית ממשק ---------- */
const root=document.createElement('div');root.id='sim';root.setAttribute('role','dialog');root.setAttribute('aria-label','סימולטור Google Forms');root.hidden=true;document.body.appendChild(root);

function open(c){CH=c;F=load(c);U={tab:'q',active:allQ(F)[0]?.id||null,key:null,menu:null,dlg:null,theme:false,P:null,toast:'',rtab:'sum',ri:0,short:false,tasks:innerWidth>900};root.hidden=false;document.body.style.overflow='hidden';render();}
function close(){root.hidden=true;document.body.style.overflow='';paintCards()}
function reset(){F=fresh(CH);save();U.active=allQ(F)[0]?.id||null;U.P=null;U.dlg=null;U.key=null;render()}
function toast(t){U.toast=t;render();clearTimeout(toast.t);toast.t=setTimeout(()=>{U.toast='';render()},2600)}

function render(){
 const sy=root.querySelector('.sv-canvas')?.scrollTop;
 root.innerHTML=`<div class="sv-shell">${tasksHTML()}<div class="sv-win" style="--fc:${F.color};--qf:'${F.font}'">${U.P?previewHTML():editorHTML()}${U.toast?`<div class="sv-toast" role="status">${E(U.toast)}</div>`:''}</div></div>`;
 const c=root.querySelector('.sv-canvas');if(c&&sy)c.scrollTop=sy;
 const t=U.focus&&root.querySelector(U.focus);if(t){t.focus();if(t.select&&U.sel)t.select();}U.focus=null;U.sel=false;
}
function tasksHTML(){
 const list=T[CH]||[];const st=list.map(t=>!!t[1](F));const n=st.filter(Boolean).length;
 if(n===list.length&&list.length){const d=doneMap();if(!d[CH]){d[CH]=1;try{localStorage.setItem('gfSimDone',JSON.stringify(d))}catch(e){}}}
 return `<aside class="sv-tasks ${U.tasks?'':'mini'}"><div class="sv-th"><button type="button" class="sv-tog" data-a="tasks" aria-expanded="${U.tasks}">תרגול · ${CHN[CH]} <b>${n}/${list.length}</b></button><button type="button" class="sv-x" data-a="close">חזרה לקורס ✕</button></div>
 <div class="sv-tb"><div class="sv-pbar"><i style="width:${list.length?n/list.length*100:0}%"></i></div><ol>${list.map((t,i)=>`<li class="${st[i]?'ok':''}">${E(t[0])}</li>`).join('')}</ol>
 ${n===list.length?'<p class="sv-win-msg">כל המשימות הושלמו. כל הכבוד!</p>':''}
 <p class="sv-note">זה סימולטור שמתנהג כמו Google Forms. מה שתבנו נשמר בדפדפן שלכם ולא בחשבון Google.</p>
 <button type="button" class="sv-btn ghost" data-a="reset">התחלת התרגול מחדש</button></div></aside>`}

/* ---------- עורך ---------- */
function editorHTML(){
 const n=F.responses.length;
 return `<header class="sv-top"><span class="sv-logo" aria-hidden="true"></span><input class="sv-file" data-in="file" value="${E(F.file)}" aria-label="שם הקובץ"><span class="sv-saved">${F.ev.edited?'כל השינויים נשמרו ב-Drive':''}</span><span class="sv-sp"></span>
 <button type="button" class="sv-ic" data-a="theme" title="עיצוב" aria-label="עיצוב">${I.pal}</button><button type="button" class="sv-ic" data-a="preview" title="תצוגה מקדימה" aria-label="תצוגה מקדימה">${I.eye}</button><button type="button" class="sv-ic" data-a="dlg" data-v="link" title="קישור" aria-label="קישור">${I.link}</button><button type="button" class="sv-ic" data-a="dlg" data-v="share" title="הוספת שותפים" aria-label="הוספת שותפים">${I.pers}</button>
 <button type="button" class="sv-pub ${F.published?'on':''}" data-a="dlg" data-v="publish">${F.published?'פורסם':'פרסום'}</button><button type="button" class="sv-ic" data-a="dlg" data-v="more" aria-label="אפשרויות נוספות">⋮</button></header>
 <nav class="sv-tabs">${[['q','שאלות'],['r','תשובות'+(n?` <b>${n}</b>`:'')],['s','הגדרות']].map(([k,l])=>`<button type="button" data-a="tab" data-v="${k}" class="${U.tab===k?'on':''}">${l}</button>`).join('')}${F.s.quiz?`<span class="sv-total">ציון סופי: ${totalPts(F)}</span>`:''}</nav>
 <div class="sv-canvas">${U.tab==='q'?questionsHTML():U.tab==='s'?settingsHTML():responsesHTML()}</div>
 ${U.theme?themeHTML():''}${U.dlg?dlgHTML():''}`}

function questionsHTML(){
 const N=F.sections.length;
 return `<div class="sv-col"><div class="sv-side" role="toolbar" aria-label="הוספה"><button type="button" data-a="addq" title="הוספת שאלה" aria-label="הוספת שאלה">${I.add}</button><button type="button" data-a="addtt" title="הוספת כותרת ותיאור" aria-label="הוספת כותרת ותיאור">${I.tt}</button><button type="button" data-a="soon" title="הוספת תמונה" aria-label="הוספת תמונה">${I.img}</button><button type="button" data-a="soon" title="הוספת סרטון" aria-label="הוספת סרטון">${I.vid}</button><button type="button" data-a="addsec" title="הוספת סעיף" aria-label="הוספת סעיף">${I.sec}</button></div>
 ${F.sections.map((s,si)=>`${N>1?`<div class="sv-sectag">סעיף ${si+1} מתוך ${N}</div>`:''}
 <div class="sv-card sv-head ${si===0&&F.header!=='none'?'img':''}" ${si===0&&F.header!=='none'?`style="--hd:${HEADERS[F.header]}"`:''}>${si===0?`<input class="sv-title" data-in="title" value="${E(F.title)}" aria-label="כותרת הטופס"><textarea class="sv-desc" data-in="desc" rows="1" placeholder="תיאור טופס" aria-label="תיאור הטופס">${E(F.desc)}</textarea>`:`<input class="sv-stitle" data-in="stitle" data-s="${s.id}" value="${E(s.title)}" placeholder="סעיף ללא שם" aria-label="כותרת הסעיף"><textarea class="sv-desc" data-in="sdesc" data-s="${s.id}" rows="1" placeholder="תיאור (אופציונלי)">${E(s.desc)}</textarea>${N>1?`<button type="button" class="sv-mini" data-a="delsec" data-s="${s.id}">מחיקת הסעיף</button>`:''}`}</div>
 ${s.items.map(i=>i.kind==='tt'?ttHTML(i):qHTML(i)).join('')}
 ${N>1?`<div class="sv-after">אחרי סעיף ${si+1} <select data-in="after" data-s="${s.id}">${goOpts(s.after,si===N-1)}</select></div>`:''}`).join('')}
 ${allQ(F).length===0&&!F.sections.some(s=>s.items.length)?'<p class="sv-empty">הטופס ריק. הוסיפו שאלה בכפתור ＋ בסרגל הצדי.</p>':''}</div>`}
function goOpts(v,last){return [['next',last?'שלח את הטופס (סוף הטופס)':'המשך לסעיף הבא'],...F.sections.map((s,i)=>[s.id,`מעבר לסעיף ${i+1} (${s.title||(i===0?F.title:'ללא שם')})`]),['submit','שלח את הטופס']].map(([k,l])=>`<option value="${E(k)}" ${v===k?'selected':''}>${E(l)}</option>`).join('')}
function ttHTML(i){const a=U.active===i.id;return `<div class="sv-card ${a?'act':''}" data-a="act" data-id="${i.id}">${a?`<input class="sv-qt" data-in="qtitle" data-id="${i.id}" value="${E(i.title)}" placeholder="כותרת"><textarea data-in="qdesc" data-id="${i.id}" class="sv-desc" placeholder="תיאור (אופציונלי)">${E(i.desc||'')}</textarea><div class="sv-qfoot"><span class="sv-sp"></span><button type="button" class="sv-ic" data-a="dup" data-id="${i.id}" title="שכפול" aria-label="שכפול">${I.dup}</button><button type="button" class="sv-ic" data-a="del" data-id="${i.id}" title="מחיקה" aria-label="מחיקה">${I.del}</button></div>`:`<div class="sv-ttv">${E(i.title||'כותרת ללא שם')}</div>${i.desc?`<div class="sv-qd">${E(i.desc)}</div>`:''}`}</div>`}

function optIcon(t){return t==='cb'?'☐':t==='dd'?'':'◯'}
function qHTML(q){
 const a=U.active===q.id;
 if(!a)return `<div class="sv-card" data-a="act" data-id="${q.id}"><div class="sv-qv">${E(q.title||'שאלה')}${q.required?' <span class="sv-req">*</span>':''}${F.s.quiz&&q.points?`<span class="sv-ptsv">${q.points} נק'</span>`:''}</div>${q.desc?`<div class="sv-qd">${E(q.desc)}</div>`:''}${staticBody(q)}</div>`;
 if(U.key===q.id)return keyHTML(q);
 const t=q.type;
 let body='';
 if(hasOpts(t)){body=q.options.map((o,i)=>`<div class="sv-opt"><span class="sv-oi">${t==='dd'?(i+1)+'.':optIcon(t)}</span><input data-in="opt" data-id="${q.id}" data-i="${i}" value="${E(o)}" aria-label="אפשרות ${i+1}">${q.branch&&t!=='cb'?`<select data-in="go" data-id="${q.id}" data-i="${i}" aria-label="לאן עוברים">${goOpts(q.go[i]||'next',false)}</select>`:''}${q.options.length>1?`<button type="button" class="sv-ic sm" data-a="delopt" data-id="${q.id}" data-i="${i}" aria-label="מחיקת אפשרות">✕</button>`:''}</div>`).join('')+(q.other&&t!=='dd'?`<div class="sv-opt"><span class="sv-oi">${optIcon(t)}</span><span class="sv-other">אחר:</span>${q.branch&&t==='mc'?`<select data-in="go" data-id="${q.id}" data-i="other">${goOpts(q.go.other||'next',false)}</select>`:''}<button type="button" class="sv-ic sm" data-a="delother" data-id="${q.id}" aria-label="מחיקת אחר">✕</button></div>`:'')+`<div class="sv-opt add"><span class="sv-oi">${optIcon(t)}</span><button type="button" class="sv-link" data-a="addopt" data-id="${q.id}">הוספת אפשרות</button>${t!=='dd'&&!q.other?` או <button type="button" class="sv-link b" data-a="addother" data-id="${q.id}">הוספת 'אחר'</button>`:''}</div>`}
 else if(t==='scale')body=`<div class="sv-scale"><select data-in="smin" data-id="${q.id}">${[0,1].map(v=>`<option ${q.scale.min==v?'selected':''}>${v}</option>`).join('')}</select> עד <select data-in="smax" data-id="${q.id}">${[2,3,4,5,6,7,8,9,10].map(v=>`<option ${q.scale.max==v?'selected':''}>${v}</option>`).join('')}</select></div><div class="sv-opt"><span class="sv-oi">${q.scale.min}</span><input data-in="slo" data-id="${q.id}" value="${E(q.scale.lo)}" placeholder="תווית (אופציונלי)"></div><div class="sv-opt"><span class="sv-oi">${q.scale.max}</span><input data-in="shi" data-id="${q.id}" value="${E(q.scale.hi)}" placeholder="תווית (אופציונלי)"></div>`;
 else if(t==='rating')body=`<div class="sv-scale">רמות <select data-in="rate" data-id="${q.id}">${[3,4,5,6,7,8,9,10].map(v=>`<option ${q.rate==v?'selected':''}>${v}</option>`).join('')}</select> סמל <select data-in="icon" data-id="${q.id}">${[['star','כוכב'],['heart','לב'],['thumb','אגודל']].map(([k,l])=>`<option value="${k}" ${q.icon===k?'selected':''}>${l}</option>`).join('')}</select></div><div class="sv-stars">${ico(q.icon).repeat(q.rate)}</div>`;
 else if(isGrid(t))body=`<div class="sv-grid2"><div><b>שורות</b>${q.rows.map((r,i)=>`<div class="sv-opt"><span class="sv-oi">${i+1}.</span><input data-in="row" data-id="${q.id}" data-i="${i}" value="${E(r)}">${q.rows.length>1?`<button type="button" class="sv-ic sm" data-a="delrow" data-id="${q.id}" data-i="${i}">✕</button>`:''}</div>`).join('')}<button type="button" class="sv-link" data-a="addrow" data-id="${q.id}">הוספת שורה</button></div><div><b>עמודות</b>${q.cols.map((r,i)=>`<div class="sv-opt"><span class="sv-oi">${t==='cbgrid'?'☐':'◯'}</span><input data-in="col" data-id="${q.id}" data-i="${i}" value="${E(r)}">${q.cols.length>1?`<button type="button" class="sv-ic sm" data-a="delcol" data-id="${q.id}" data-i="${i}">✕</button>`:''}</div>`).join('')}<button type="button" class="sv-link" data-a="addcol" data-id="${q.id}">הוספת עמודה</button></div></div>`;
 else body=staticBody(q);
 const vrow=q.valid?validHTML(q):'';
 const menu=U.menu===q.id?menuHTML(q):'';
 return `<div class="sv-card act" data-id="${q.id}"><div class="sv-qtop"><input class="sv-qt" data-in="qtitle" data-id="${q.id}" value="${E(q.title)}" placeholder="שאלה" aria-label="כותרת השאלה"><select class="sv-type" data-in="type" data-id="${q.id}" aria-label="סוג השאלה">${TYPES.map(([k,l])=>`<option value="${k}" ${q.type===k?'selected':''}>${l}</option>`).join('')}</select></div>
 ${q.desc!==null?`<textarea class="sv-desc" data-in="qdesc" data-id="${q.id}" rows="1" placeholder="תיאור">${E(q.desc)}</textarea>`:''}
 ${t==='file'?'<p class="sv-warn">הקבצים יישמרו ב-Drive של בעלי הטופס, והמשיבים יצטרכו להיכנס לחשבון Google.</p>':''}
 ${body}${vrow}
 <div class="sv-qfoot">${F.s.quiz?`<button type="button" class="sv-link b" data-a="key" data-id="${q.id}">☑ מפתח תשובות <small>(${q.points||0} נקודות)</small></button>`:''}<span class="sv-sp"></span>
 <button type="button" class="sv-ic" data-a="dup" data-id="${q.id}" title="שכפול" aria-label="שכפול">${I.dup}</button><button type="button" class="sv-ic" data-a="del" data-id="${q.id}" title="מחיקה" aria-label="מחיקה">${I.del}</button>
 <label class="sv-sw">חובה <input type="checkbox" data-in="req" data-id="${q.id}" ${q.required?'checked':''}><i></i></label>
 <span class="sv-mwrap"><button type="button" class="sv-ic" data-a="menu" data-id="${q.id}" aria-label="אפשרויות נוספות לשאלה">⋮</button>${menu}</span></div></div>`}
function ico(i){return {star:'☆',heart:'♡',thumb:'👍'}[i]||'☆'}
function staticBody(q){const t=q.type;
 if(hasOpts(t))return `<div class="sv-sopts">${q.options.map(o=>`<div><span>${optIcon(t)||'▾'}</span> ${E(o)}</div>`).join('')}${q.other&&t!=='dd'?`<div><span>${optIcon(t)}</span> אחר: ____</div>`:''}</div>`;
 if(t==='short')return '<div class="sv-line">טקסט של תשובה קצרה</div>';
 if(t==='para')return '<div class="sv-line long">טקסט של תשובה ארוכה</div>';
 if(t==='scale')return `<div class="sv-sopts row">${E(q.scale.lo)} ${Array.from({length:q.scale.max-q.scale.min+1},(_,i)=>`<span>◯<small>${q.scale.min+i}</small></span>`).join('')} ${E(q.scale.hi)}</div>`;
 if(t==='rating')return `<div class="sv-stars">${ico(q.icon).repeat(q.rate)}</div>`;
 if(isGrid(t))return `<div class="sv-sopts">${q.rows.map(r=>`<div>${E(r)}: ${q.cols.map(c=>E(c)).join(' · ')}</div>`).join('')}</div>`;
 if(t==='date')return '<div class="sv-line">יום, חודש, שנה 📅</div>';
 if(t==='time')return '<div class="sv-line">שעה 🕒</div>';
 if(t==='file')return '<div class="sv-line">⤴ הוספת קובץ</div>';return ''}
function menuHTML(q){const t=q.type,it=[['desc','תיאור',q.desc!==null]];
 if(['short','para','cb'].includes(t))it.push(['valid','אימות של תשובה',!!q.valid]);
 if(t==='mc'||t==='dd')it.push(['branch','מעבר לסעיף על סמך התשובה',q.branch]);
 if(hasOpts(t))it.push(['shuf','סידור האפשרויות באופן אקראי',q.shuf]);
 return `<div class="sv-menu" role="menu"><small>הצגה</small>${it.map(([k,l,on])=>`<button type="button" role="menuitemcheckbox" aria-checked="${on}" data-a="mitem" data-v="${k}" data-id="${q.id}">${on?'✓ ':''}${l}</button>`).join('')}</div>`}
function validHTML(q){const v=q.valid,t=q.type;
 if(t==='cb')return `<div class="sv-valid"><select data-in="vrule" data-id="${q.id}">${RULES.cb.map(([k,l])=>`<option value="${k}" ${v.rule===k?'selected':''}>${l}</option>`).join('')}</select><input type="number" data-in="v1" data-id="${q.id}" value="${E(v.v1)}" placeholder="מספר"><input data-in="verr" data-id="${q.id}" value="${E(v.err)}" placeholder="התאמה אישית של טקסט שגיאה" class="w"><button type="button" class="sv-ic sm" data-a="mitem" data-v="valid" data-id="${q.id}" aria-label="הסרת האימות">✕</button></div>`;
 const cats=t==='para'?['length','regex']:['number','text','length','regex'];
 const rules=RULES[v.cat];const need=!['isnum','int','email','url'].includes(v.rule);
 return `<div class="sv-valid"><select data-in="vcat" data-id="${q.id}">${cats.map(k=>`<option value="${k}" ${v.cat===k?'selected':''}>${CATN[k]}</option>`).join('')}</select><select data-in="vrule" data-id="${q.id}">${rules.map(([k,l])=>`<option value="${k}" ${v.rule===k?'selected':''}>${l}</option>`).join('')}</select>${need?`<input data-in="v1" data-id="${q.id}" value="${E(v.v1)}" placeholder="${v.cat==='regex'?'תבנית':v.cat==='text'?'טקסט':'מספר'}" dir="${v.cat==='regex'?'ltr':'auto'}">`:''}${/between/.test(v.rule)?`<span>וגם</span><input data-in="v2" data-id="${q.id}" value="${E(v.v2)}" placeholder="מספר">`:''}<input data-in="verr" data-id="${q.id}" value="${E(v.err)}" placeholder="התאמה אישית של טקסט שגיאה" class="w"><button type="button" class="sv-ic sm" data-a="mitem" data-v="valid" data-id="${q.id}" aria-label="הסרת האימות">✕</button></div>`}
function keyHTML(q){const t=q.type;let b='';
 if(hasOpts(t))b=`<p class="sv-hint">לחצו על התשובה הנכונה${t==='cb'?' (אפשר כמה)':''}:</p>`+q.options.map((o,i)=>`<button type="button" class="sv-kopt ${q.correct.includes(i)?'on':''}" data-a="kopt" data-id="${q.id}" data-i="${i}"><span>${optIcon(t)||'▾'}</span>${E(o)}${q.correct.includes(i)?' ✓':''}</button>`).join('');
 else if(t==='short')b=`<p class="sv-hint">תשובות נכונות, כל אחת בשורה:</p><textarea data-in="acc" data-id="${q.id}" rows="3" placeholder="לדוגמה: 1948">${E(q.acc.join('\n'))}</textarea>`;
 else b='<p class="sv-hint">אין בדיקה אוטומטית לסוג הזה. בודקים ידנית בלשונית התשובות.</p>';
 return `<div class="sv-card act key" data-id="${q.id}"><div class="sv-qtop"><b>${E(q.title||'שאלה')}</b><label class="sv-pts"><input type="number" min="0" data-in="pts" data-id="${q.id}" value="${q.points||0}"> נקודות</label></div>${b}
 <label class="sv-fb">משוב לתשובות שגויות<textarea data-in="fbw" data-id="${q.id}" rows="2">${E(q.fbW)}</textarea></label><label class="sv-fb">משוב לתשובות נכונות<textarea data-in="fbr" data-id="${q.id}" rows="2">${E(q.fbR)}</textarea></label>
 <div class="sv-qfoot"><span class="sv-sp"></span><button type="button" class="sv-btn ghost" data-a="key" data-id="">סיום</button></div></div>`}

/* ---------- הגדרות ---------- */
function sw(k,l,sub,dis){return `<label class="sv-set ${dis?'dis':''}"><span><b>${l}</b>${sub?`<small>${sub}</small>`:''}</span><span class="sv-sw"><input type="checkbox" data-in="set" data-k="${k}" ${F.s[k]?'checked':''} ${dis?'disabled':''}><i></i></span></label>`}
function settingsHTML(){const s=F.s;
 return `<div class="sv-col"><div class="sv-card"><h4>הגדרות</h4>${sw('quiz','הגדרה כבוחן','אפשר להקצות ערכי ניקוד, להגדיר תשובות ולספק משוב באופן אוטומטי')}
 ${s.quiz?`<div class="sv-sub"><small>פרסום ציונים</small><label class="sv-rad"><input type="radio" name="rel" data-in="release" value="now" ${s.release==='now'?'checked':''}> מיד אחרי כל הגשה</label><label class="sv-rad"><input type="radio" name="rel" data-in="release" value="later" ${s.release==='later'?'checked':''}> מאוחר יותר, אחרי בדיקה ידנית <small>(מפעיל איסוף כתובות אימייל)</small></label>
 ${sw('missed','תשובות שגויות או שאלות ללא תשובות')}${sw('correctA','תשובות נכונות')}${sw('pts','ערכי הניקוד')}</div>`:''}</div>
 <div class="sv-card"><h4>תשובות</h4><label class="sv-set"><span><b>איסוף כתובות אימייל</b></span><select data-in="sel" data-k="email">${[['none','לא לאסוף'],['verified','מאומתות'],['input','קלט של משיבים']].map(([k,l])=>`<option value="${k}" ${s.email===k?'selected':''}>${l}</option>`).join('')}</select></label>
 <label class="sv-set ${s.email==='none'?'dis':''}"><span><b>שליחת עותק של התשובות למי שכתב אותן</b><small>צריך להפעיל את ההגדרה איסוף כתובות אימייל</small></span><select data-in="sel" data-k="copy" ${s.email==='none'?'disabled':''}>${[['off','מושבת'],['ask','לפי בקשה'],['always','תמיד']].map(([k,l])=>`<option value="${k}" ${s.copy===k?'selected':''}>${l}</option>`).join('')}</select></label>
 ${sw('edit','אפשר לערוך תשובות','אפשר לשנות את התשובות אחרי שהן נשלחו')}<small class="sv-lbl">לדרוש כניסה למערכת</small>${sw('limit','הגבלה לתשובה אחת לכל משיב')}</div>
 <div class="sv-card"><h4>מצגת</h4>${sw('progress','הצגת סרגל ההתקדמות')}${sw('shuffle','ערבוב סדר השאלות')}
 <label class="sv-set col"><b>הודעת אישור</b><textarea data-in="confirm" rows="2">${E(s.confirm)}</textarea></label>${sw('another','הצגת קישור לשליחת תגובה נוספת')}${sw('summary','הצגת סיכום התוצאות','שיתוף סיכום התוצאות עם המשיבים')}</div>
 <div class="sv-card"><h4>ברירות מחדל</h4>${sw('reqDef','חובה להוסיף שאלות כברירת מחדל','הגדרות שחלות על כל השאלות החדשות')}</div></div>`}

/* ---------- תשובות ---------- */
function responsesHTML(){const rs=F.responses,n=rs.length;
 const head=`<div class="sv-card"><div class="sv-rhead"><h4>${n} תשובות</h4><span class="sv-sp"></span><button type="button" class="sv-link b" data-a="sheets">${F.sheets?'✓ מקושר ל-Sheets':'▦ קישור אל Sheets'}</button><span class="sv-mwrap"><button type="button" class="sv-ic" data-a="rmenu" aria-label="אפשרויות תשובות">⋮</button>${U.menu==='r'?`<div class="sv-menu"><button type="button" data-a="notify">${F.notify?'✓ ':''}קבלת הודעות באימייל לגבי תשובות חדשות</button><button type="button" data-a="csv">הורדת תגובות (.csv)</button><button type="button" data-a="delall">מחיקת כל התגובות</button></div>`:''}</span></div>
 <label class="sv-set"><span><b>${F.accepting?'מקבל תשובות':'לא מקבל תשובות'}</b></span><span class="sv-sw"><input type="checkbox" data-in="accept" ${F.accepting?'checked':''}><i></i></span></label>${F.accepting?'':`<label class="sv-set col"><b>הודעה למשיבים</b><textarea data-in="closed" rows="2" placeholder="הטופס לא מקבל יותר תשובות">${E(F.closedMsg)}</textarea></label>`}
 <div class="sv-rtabs">${[['sum','סיכום'],['ind','יחידה']].map(([k,l])=>`<button type="button" data-a="rtab" data-v="${k}" class="${U.rtab===k?'on':''}">${l}</button>`).join('')}</div></div>`;
 if(!n)return `<div class="sv-col">${head}<p class="sv-empty">${F.published?'עדיין אין תשובות. פתחו תצוגה מקדימה וענו על הטופס.':'עדיין אין תשובות. כדי לקבל תשובות צריך קודם לפרסם את הטופס.'}</p></div>`;
 if(U.rtab==='ind'){const i=Math.min(U.ri,n-1),r=rs[i];return `<div class="sv-col">${head}<div class="sv-card"><div class="sv-rhead"><button type="button" class="sv-ic" data-a="ri" data-v="-1" ${i?'':'disabled'}>›</button><b>${i+1} מתוך ${n}</b><button type="button" class="sv-ic" data-a="ri" data-v="1" ${i<n-1?'':'disabled'}>‹</button><span class="sv-sp"></span>${F.s.quiz?`<b>${score(F,r.ans)} / ${totalPts(F)}</b>`:''}</div><small>${E(r.who)}</small>${allQ(F).map(q=>{const v=r.ans[q.id];const c=F.s.quiz?correctQ(q,v):null;return `<div class="sv-ans ${c===true?'ok':c===false?'bad':''}"><b>${E(q.title)}</b><span>${E(Array.isArray(v)?v.join(', '):typeof v==='object'&&v?Object.entries(v).map(([a,b])=>a+': '+b).join(' · '):(v??'—'))}</span></div>`}).join('')}</div></div>`}
 let top='';
 if(F.s.quiz){const sc=rs.map(r=>score(F,r.ans)).sort((a,b)=>a-b),avg=sc.reduce((a,b)=>a+b,0)/n,med=n%2?sc[(n-1)/2]:(sc[n/2-1]+sc[n/2])/2,T0=totalPts(F);
  const miss=allQ(F).filter(q=>hasOpts(q.type)&&q.correct.length||q.type==='short'&&q.acc.length).map(q=>({q,ok:rs.filter(r=>correctQ(q,r.ans[q.id])).length})).sort((a,b)=>a.ok-b.ok).slice(0,3);
  top=`<div class="sv-card"><h4>נתוני ציונים</h4><div class="sv-kpi"><div><small>ממוצע</small><b>${avg.toFixed(1)} / ${T0}</b></div><div><small>חציון</small><b>${med} / ${T0}</b></div><div><small>טווח</small><b>${sc[0]} - ${sc[n-1]}</b></div></div></div>
  <div class="sv-card"><h4>שאלות עם אחוז גבוה של תשובות שגויות</h4>${miss.map(m=>`<div class="sv-miss"><span>${E(m.q.title)}</span><b>${m.ok} / ${n}</b><button type="button" class="sv-mini ${F.teach===m.q.id?'on':''}" data-a="teach" data-id="${m.q.id}">${F.teach===m.q.id?'✓ ללמד שוב':'ללמד שוב'}</button></div>`).join('')}</div>`}
 return `<div class="sv-col">${head}${top}${allQ(F).map(q=>`<div class="sv-card"><b>${E(q.title||'שאלה')}</b><small class="sv-cnt">${rs.filter(r=>r.ans[q.id]!=null&&r.ans[q.id]!=='').length} תשובות</small>${chart(q,rs)}</div>`).join('')}</div>`}
function chart(q,rs){
 if(hasOpts(q.type)||q.type==='scale'||q.type==='rating'){const labels=hasOpts(q.type)?q.options:q.type==='scale'?Array.from({length:q.scale.max-q.scale.min+1},(_,i)=>String(q.scale.min+i)):Array.from({length:q.rate},(_,i)=>String(i+1));const cnt=labels.map(l=>rs.filter(r=>{const v=r.ans[q.id];return Array.isArray(v)?v.includes(l):String(v)===l}).length);const mx=Math.max(1,...cnt);
  return `<div class="sv-bars">${labels.map((l,i)=>`<div class="sv-bar ${F.s.quiz&&q.correct.includes(i)?'ok':''}"><span>${E(l)}${F.s.quiz&&q.correct.includes(i)?' ✓':''}</span><i style="width:${cnt[i]/mx*100}%"></i><b>${cnt[i]}</b></div>`).join('')}</div>`}
 const vals=rs.map(r=>r.ans[q.id]).filter(v=>v!=null&&v!=='');return `<ul class="sv-texts">${vals.slice(0,6).map(v=>`<li>${E(typeof v==='object'?JSON.stringify(v):v)}</li>`).join('')}</ul>`}

/* ---------- עיצוב ---------- */
function themeHTML(){return `<aside class="sv-theme" aria-label="עיצוב"><div class="sv-rhead"><h4>עיצוב</h4><span class="sv-sp"></span><button type="button" class="sv-ic" data-a="theme" aria-label="סגירה">✕</button></div>
 <small>גופן לשאלות</small><select data-in="font">${FONTS.map(f=>`<option ${F.font===f?'selected':''}>${f}</option>`).join('')}</select>
 <small>כותרת עליונה</small><div class="sv-hds">${Object.keys(HEADERS).map(k=>`<button type="button" data-a="header" data-v="${k}" class="${F.header===k?'on':''}" style="background:${HEADERS[k]||'#eee'}">${HN[k]}</button>`).join('')}</div>
 <small>צבע</small><div class="sv-cols">${COLORS.map(c=>`<button type="button" data-a="color" data-v="${c}" style="background:${c}" class="${F.color===c?'on':''}" aria-label="צבע ${c}"></button>`).join('')}</div></aside>`}

/* ---------- דיאלוגים ---------- */
const FAKEID='1FAIpQLSc_DEMO_sim7Xk';
function dlgHTML(){const d=U.dlg;let h='';
 if(d==='publish')h=F.published?`<h4>הטופס פורסם</h4><p>משיבים: ${F.access==='anyone'?'כל מי שקיבל את הקישור':'גישה מוגבלת'} <button type="button" class="sv-link b" data-a="dlg" data-v="share">ניהול</button></p><div class="sv-dbtn"><button type="button" class="sv-btn ghost" data-a="unpub">ביטול הפרסום</button><button type="button" class="sv-btn" data-a="dlg" data-v="">סגירה</button></div>`
  :`<h4>פרסום הטופס</h4><p><b>משיבים</b><br>${F.access==='anyone'?'🌐 כל מי שקיבל את הקישור':'🔒 גישה מוגבלת: רק מי שהוספתם'} <button type="button" class="sv-link b" data-a="dlg" data-v="share">ניהול</button></p><div class="sv-dbtn"><button type="button" class="sv-btn ghost" data-a="dlg" data-v="">סגירה</button><button type="button" class="sv-btn" data-a="publish">פרסום</button></div>`;
 if(d==='share')h=`<h4>שיתוף של "${E(F.file)}"</h4><div class="sv-addp"><input id="svEd" type="email" placeholder="הוספת אנשים (כתובת אימייל)" aria-label="הוספת עורך"><button type="button" class="sv-btn" data-a="addeditor">הוספה</button></div><p><b>אנשים עם גישה</b></p><ul class="sv-ppl"><li>את/ה <small>בעלים</small></li>${F.editors.map(e=>`<li>${E(e)} <small>עורך/ת</small></li>`).join('')}</ul>
 <p><b>גישה כללית</b></p><label class="sv-set"><span>תצוגת עריכה</span><span>🔒 גישה מוגבלת</span></label><label class="sv-set"><span>תצוגת משיב/ה</span><select data-in="access"><option value="restricted" ${F.access==='restricted'?'selected':''}>גישה מוגבלת</option><option value="anyone" ${F.access==='anyone'?'selected':''}>כל מי שקיבל את הקישור</option></select></label>${F.published?'':'<p class="sv-info">כדי לקבל תשובות צריך לפרסם את הטופס</p>'}<div class="sv-dbtn"><button type="button" class="sv-btn" data-a="dlg" data-v="${F.published?'':'publish'}">סיום</button></div>`;
 if(d==='link'){const url=U.short?'https://forms.gle/Dm0Sim7XkQp2':'https://docs.google.com/forms/d/e/'+FAKEID+'/viewform?usp=publish-editor';h=`<h4>העתקת הקישור של המשיב/ה</h4><input class="sv-url" readonly value="${url}" dir="ltr"><label class="sv-rad"><input type="checkbox" data-in="short" ${U.short?'checked':''}> כתובת URL מקוצרת</label>${F.published?'':'<p class="sv-info">הטופס עדיין לא פורסם: מי שיפתח את הקישור לא יוכל לענות.</p>'}<div class="sv-dbtn"><button type="button" class="sv-btn ghost" data-a="dlg" data-v="">סגירה</button><button type="button" class="sv-btn" data-a="copylink">העתקה</button></div>`}
 if(d==='embed')h=`<h4>הטמעת HTML</h4><input class="sv-url" readonly dir="ltr" value='&lt;iframe src="https://docs.google.com/forms/d/e/${FAKEID}/viewform?embedded=true" width="640" height="900"&gt;&lt;/iframe&gt;'><div class="sv-dbtn"><button type="button" class="sv-btn ghost" data-a="dlg" data-v="">ביטול</button><button type="button" class="sv-btn" data-a="dlg" data-v="">העתקה</button></div>`;
 if(d==='more')return `<div class="sv-menu top">${[['copy','יצירת עותק'],['trash','העברה לאשפה'],['prefill','טופס מלא מראש'],['embed','הטמעת HTML'],['print','הדפסה'],['script','Apps Script'],['addons','תוספים'],...(F.published?[['unpub','ביטול הפרסום של הטופס']]:[]),['keys','מקשי קיצור']].map(([k,l])=>`<button type="button" data-a="more" data-v="${k}">${l}</button>`).join('')}</div><div class="sv-scrim clear" data-a="dlg" data-v=""></div>`;
 if(d==='keys')h=`<h4>מקשי קיצור</h4><table class="sv-keys">${[['הוספת שאלה','Ctrl+Shift+Enter'],['שכפול פריט','Ctrl+Shift+D'],['מחיקת פריט','Alt+Shift+D'],['תצוגה מקדימה','Ctrl+Shift+P'],['הגדרות הטופס','Ctrl+E'],['הצגת מקשי הקיצור','Ctrl+/']].map(([a,b])=>`<tr><td>${a}</td><td dir="ltr"><kbd>${b}</kbd></td></tr>`).join('')}</table><p class="sv-note">בסימולטור הקיצורים האלה עובדים באמת. במק משתמשים ב-⌘ במקום Ctrl.</p><div class="sv-dbtn"><button type="button" class="sv-btn" data-a="dlg" data-v="">סגירה</button></div>`;
 if(d==='delall')h=`<h4>למחוק את כל התגובות?</h4><p>אי אפשר לשחזר אותן. כדאי להוריד קודם CSV או לקשר ל-Sheets.</p><div class="sv-dbtn"><button type="button" class="sv-btn ghost" data-a="dlg" data-v="">ביטול</button><button type="button" class="sv-btn red" data-a="delallok">מחיקה</button></div>`;
 return `<div class="sv-scrim" data-a="dlg" data-v=""></div><div class="sv-dlg" role="dialog">${h}</div>`}

/* ---------- תצוגה מקדימה ---------- */
function startPreview(mode){
 const order={};F.sections.forEach(s=>{let it=s.items.slice();if(F.s.shuffle)it=it.sort(()=>Math.random()-.5);order[s.id]=it.map(i=>i.id)});
 const oo={};allQ(F).forEach(q=>{const idx=q.options.map((_,i)=>i);oo[q.id]=q.shuf?idx.sort(()=>Math.random()-.5):idx});
 U.P={mode,sec:0,hist:[],ans:{},err:{},state:'fill',order,oo,notice:'',email:''};U.dlg=null;U.theme=false;
 if(mode==='preview')F.ev.preview=true;
 if(mode==='preview'&&F.s.limit&&F.responses.some(r=>!r.seed))U.P.state='once';
 save();render()}
function nextTarget(si){const s=F.sections[si];let t=null;
 s.items.forEach(q=>{if(q.kind==='q'&&q.branch&&(q.type==='mc'||q.type==='dd')){const v=U.P.ans[q.id];if(v==null||v==='')return;let i=q.options.indexOf(v);const g=i<0?q.go.other:q.go[i];if(g&&g!=='next')t=g;else if(g==='next')t=t||null}});
 if(!t)t=s.after||'next';
 if(t==='next')return si+1>=F.sections.length?'submit':si+1;
 if(t==='submit')return 'submit';
 const k=F.sections.findIndex(x=>x.id===t);return k<0?si+1:k}
function emptyV(q,v){if(v==null||v==='')return true;if(Array.isArray(v))return !v.length;if(isGrid(q.type))return q.rows.some(r=>!(v[r]&&(Array.isArray(v[r])?v[r].length:true)));return false}
function checkSec(si){const P=U.P;let ok=true;P.err={};
 if(si===0&&F.s.email==='input'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(P.email)){P.err._email='יש להזין כתובת אימייל תקינה';ok=false}
 F.sections[si].items.forEach(q=>{if(q.kind!=='q')return;const v=P.ans[q.id];
  if(emptyV(q,v)){if(q.required){P.err[q.id]='זו שאלת חובה';ok=false}return}
  if(q.valid&&!vcheck(v,q)){P.err[q.id]=verr(q);ok=false;F.ev.vblock=true}});
 return ok}
function previewHTML(){const P=U.P,si=P.sec,s=F.sections[si],N=F.sections.length;
 const bar=`<header class="sv-ptop"><button type="button" class="sv-ic" data-a="endprev" aria-label="חזרה לעורך">→</button><b>${P.mode==='prefill'?'טופס מלא מראש':'מצב של תצוגה מקדימה'}</b><span class="sv-sp"></span>${P.mode==='preview'?`<span class="sv-pstat">${F.published?'✓ פורסם':'⊘ לא פורסם'}</span>`:''}</header>${!F.published&&P.mode==='preview'?'<div class="sv-ban">לא ניתן לשלוח תשובות לטופס הזה. כדי לקבל תשובות צריך לפרסם אותו.</div>':''}${P.mode==='prefill'?'<div class="sv-ban info">ממלאים את התשובות שרוצים שיופיעו מראש ולוחצים "קבלת קישור".</div>':''}`;
 const head=`<div class="sv-card sv-head ${F.header!=='none'?'img':''}" ${F.header!=='none'?`style="--hd:${HEADERS[F.header]}"`:''}><div class="sv-ftitle">${E(F.title)}</div>${F.desc?`<div class="sv-qd">${E(F.desc)}</div>`:''}${F.s.email==='verified'?'<div class="sv-qd">student@example.com <small>(הכתובת נרשמת עם התשובה)</small></div>':''}<div class="sv-reqn">* מציין שאלת חובה</div></div>`;
 if(P.state==='once')return bar+`<div class="sv-canvas pv"><div class="sv-col">${head}<div class="sv-card"><p>כבר מילאת את הטופס. אפשר למלא אותו פעם אחת בלבד.</p><p class="sv-note">ההגדרה "הגבלה לתשובה אחת" פעילה. כדי לנסות שוב, כבו אותה בהגדרות.</p></div></div></div>`;
 if(P.state==='closed')return bar+`<div class="sv-canvas pv"><div class="sv-col">${head}<div class="sv-card"><p>${E(F.closedMsg||`הטופס "${F.title}" לא מקבל יותר תשובות.`)}</p></div></div></div>`;
 if(P.state==='done'){const sc=F.s.quiz?score(F,P.ans):null;
  return bar+`<div class="sv-canvas pv"><div class="sv-col"><div class="sv-card sv-head"><div class="sv-ftitle">${E(F.title)}</div><p class="sv-conf">${E(F.s.confirm)}</p>${F.s.quiz&&F.s.release==='now'?`<p class="sv-score">ציון: <b>${sc} / ${totalPts(F)}</b></p>${allQ(F).filter(q=>correctQ(q,P.ans[q.id])===false).map(q=>`<div class="sv-ans bad"><b>${E(q.title)}</b>${F.s.correctA&&hasOpts(q.type)?`<span>התשובה הנכונה: ${E(q.correct.map(i=>q.options[i]).join(', '))}</span>`:''}${q.fbW?`<span class="sv-fbv">משוב: ${E(q.fbW)}</span>`:''}</div>`).join('')}`:''}${F.s.quiz&&F.s.release==='later'?'<p class="sv-note">הציון יפורסם אחרי בדיקה ידנית.</p>':''}${F.s.another?'<button type="button" class="sv-link b" data-a="again">שליחת תגובה נוספת</button>':''}${F.s.edit?' <button type="button" class="sv-link b" data-a="again">עריכת התשובה</button>':''}</div></div></div>`}
 if(P.state==='link')return bar+`<div class="sv-canvas pv"><div class="sv-col"><div class="sv-card"><h4>הקישור המלא מראש</h4><input class="sv-url" readonly dir="ltr" value="${E(P.link)}"><p class="sv-note">כל מי שייפתח את הקישור יראה את התשובות שבחרתם כבר ממולאות, ויוכל לשנות אותן.</p><button type="button" class="sv-btn" data-a="endprev">חזרה לעורך</button></div></div></div>`;
 const t=nextTarget(si);const last=t==='submit';
 const prog=F.s.progress&&N>1?`<div class="sv-prog"><span class="pb"><i style="width:${(si+1)/N*100}%"></i></span><span>עמוד ${si+1} מתוך ${N}</span></div>`:'';
 const items=(P.order[s.id]||[]).map(id=>s.items.find(i=>i.id===id)).filter(Boolean);
 return bar+`<div class="sv-canvas pv"><div class="sv-col">${si===0?head:`<div class="sv-card sv-head"><div class="sv-ftitle">${E(F.title)}</div></div><div class="sv-card sv-sechead"><b>${E(s.title||'ללא שם')}</b>${s.desc?`<div class="sv-qd">${E(s.desc)}</div>`:''}</div>`}
 ${si===0&&F.s.email==='input'?`<div class="sv-card ${P.err._email?'err':''}"><b>אימייל <span class="sv-req">*</span></b><input class="sv-in" data-pv="_email" value="${E(P.email)}" placeholder="האימייל שלך">${P.err._email?`<p class="sv-e">${P.err._email}</p>`:''}</div>`:''}
 ${items.map(i=>i.kind==='tt'?`<div class="sv-card"><div class="sv-ttv">${E(i.title)}</div>${i.desc?`<div class="sv-qd">${E(i.desc)}</div>`:''}</div>`:pq(i)).join('')}
 <div class="sv-pnav">${P.hist.length?'<button type="button" class="sv-btn ghost" data-a="back">הקודם</button>':''}${P.mode==='prefill'?'<button type="button" class="sv-btn" data-a="getlink">קבלת קישור</button>':''}<button type="button" class="sv-btn" data-a="${last?'submit':'next'}">${last?'שליחה':'הבא'}</button>${prog}<span class="sv-sp"></span><button type="button" class="sv-link" data-a="clearf">ניקוי הטופס</button></div>
 ${P.notice?`<p class="sv-e">${E(P.notice)}</p>`:''}</div></div>`}
function pq(q){const P=U.P,v=P.ans[q.id],e=P.err[q.id],t=q.type,nm='p'+q.id;let b='';
 const opts=(P.oo[q.id]||q.options.map((_,i)=>i)).map(i=>q.options[i]);
 if(t==='mc'||t==='cb'){const ty=t==='mc'?'radio':'checkbox';b=opts.map(o=>`<label class="sv-ro"><input type="${ty}" name="${nm}" data-pv="${q.id}" value="${E(o)}" ${t==='mc'?(v===o?'checked':''):((v||[]).includes(o)?'checked':'')}> ${E(o)}</label>`).join('')+(q.other?`<label class="sv-ro"><input type="${ty}" name="${nm}" data-pv="${q.id}" value="__other" ${(t==='mc'?(v!=null&&!q.options.includes(v)&&v!==''):(v||[]).some(x=>!q.options.includes(x)))?'checked':''}> אחר: <input class="sv-in sm" data-pvo="${q.id}" value="${E(t==='mc'?(v&&!q.options.includes(v)?v:''):((v||[]).find(x=>!q.options.includes(x))||''))}"></label>`:'')}
 else if(t==='dd')b=`<select class="sv-in" data-pv="${q.id}"><option value="">בחירה</option>${opts.map(o=>`<option ${v===o?'selected':''}>${E(o)}</option>`).join('')}</select>`;
 else if(t==='short')b=`<input class="sv-in" data-pv="${q.id}" value="${E(v??'')}" placeholder="התשובה שלך">`;
 else if(t==='para')b=`<textarea class="sv-in" data-pv="${q.id}" rows="3" placeholder="התשובה שלך">${E(v??'')}</textarea>`;
 else if(t==='scale')b=`<div class="sv-srow"><span>${E(q.scale.lo)}</span>${Array.from({length:q.scale.max-q.scale.min+1},(_,i)=>{const n=String(q.scale.min+i);return `<label><small>${n}</small><input type="radio" name="${nm}" data-pv="${q.id}" value="${n}" ${v===n?'checked':''}></label>`}).join('')}<span>${E(q.scale.hi)}</span></div>`;
 else if(t==='rating')b=`<div class="sv-srow">${Array.from({length:q.rate},(_,i)=>{const n=String(i+1);return `<label class="sv-star ${v&&+v>=i+1?'on':''}"><input type="radio" name="${nm}" data-pv="${q.id}" value="${n}" ${v===n?'checked':''}>${ico(q.icon)}</label>`}).join('')}</div>`;
 else if(isGrid(t)){const ty=t==='mcgrid'?'radio':'checkbox';b=`<div class="scroll"><table class="sv-gt"><tr><th></th>${q.cols.map(c=>`<th>${E(c)}</th>`).join('')}</tr>${q.rows.map(r=>`<tr><td>${E(r)}</td>${q.cols.map(c=>`<td><input type="${ty}" name="${nm}${E(r)}" data-pg="${q.id}" data-r="${E(r)}" value="${E(c)}" ${v&&(ty==='radio'?v[r]===c:(v[r]||[]).includes(c))?'checked':''} aria-label="${E(r)} ${E(c)}"></td>`).join('')}</tr>`).join('')}</table></div>`}
 else if(t==='date')b=`<input type="date" class="sv-in" data-pv="${q.id}" value="${E(v??'')}">`;
 else if(t==='time')b=`<input type="time" class="sv-in" data-pv="${q.id}" value="${E(v??'')}">`;
 else if(t==='file')b=`<label class="sv-ro"><input type="checkbox" data-pv="${q.id}" value="file.pdf" ${v?'checked':''}> הוספת קובץ (בסימולטור: סימון = קובץ צורף)</label>`;
 return `<div class="sv-card ${e?'err':''}"><b class="sv-pqt">${E(q.title||'שאלה')}${q.required?' <span class="sv-req">*</span>':''}</b>${F.s.quiz&&q.points&&F.s.pts?`<small class="sv-ptsv">${q.points} נקודות</small>`:''}${q.desc?`<div class="sv-qd">${E(q.desc)}</div>`:''}${b}${e?`<p class="sv-e">⚠ ${E(e)}</p>`:''}</div>`}

/* ---------- פעולות ---------- */
function touched(){F.ev.edited=true;save()}
function insertQ(q){const a=U.active&&secOf(F,U.active);const s=a||F.sections[F.sections.length-1];const i=a?s.items.findIndex(x=>x.id===U.active)+1:s.items.length;s.items.splice(i,0,q);U.active=q.id;U.key=null;U.menu=null;U.focus=`[data-in="qtitle"][data-id="${q.id}"]`}
function dupQ(id,byKey){const s=secOf(F,id);if(!s)return;const i=s.items.findIndex(x=>x.id===id);const c=JSON.parse(JSON.stringify(s.items[i]));c.id=nid();s.items.splice(i+1,0,c);U.active=c.id;F.ev.dup=true;if(byKey)F.ev.dupKey=true;touched();render()}
function delQ(id){const s=secOf(F,id);if(!s)return;s.items=s.items.filter(x=>x.id!==id);U.active=null;touched();render()}
const A={
 close,reset,
 tasks(){U.tasks=!U.tasks;render()},
 tab(v){U.tab=v;U.menu=null;U.dlg=null;render()},
 act(_,el,ev){if(ev.target.closest('input,select,textarea,button,label'))return;const id=el.dataset.id;if(U.active!==id){U.active=id;U.key=null;U.menu=null;render()}},
 addq(){insertQ(newQ('mc',F.s.reqDef));touched();render()},
 addtt(){insertQ({id:nid(),kind:'tt',title:'',desc:''});touched();render()},
 addsec(){const a=U.active&&secOf(F,U.active);const si=a?F.sections.indexOf(a):F.sections.length-1;const s=F.sections[si];const ns={id:nid(),title:'',desc:'',after:'next',items:[]};if(a){const k=s.items.findIndex(x=>x.id===U.active)+1;ns.items=s.items.splice(k)}F.sections.splice(si+1,0,ns);U.active=null;U.focus=`[data-in="stitle"][data-s="${ns.id}"]`;touched();render()},
 delsec(_,el){const id=el.dataset.s;const i=F.sections.findIndex(s=>s.id===id);if(i<1)return;F.sections[i-1].items.push(...F.sections[i].items);F.sections.splice(i,1);touched();render()},
 soon(){toast('בסימולטור אין העלאת תמונות וסרטונים. בטופס אמיתי: מהמחשב, מ-Drive, מחיפוש או מ-YouTube.')},
 dup(_,el){dupQ(el.dataset.id)},
 del(_,el){delQ(el.dataset.id)},
 menu(_,el){U.menu=U.menu===el.dataset.id?null:el.dataset.id;render()},
 mitem(v,el){const q=findQ(F,el.dataset.id);if(v==='desc')q.desc=q.desc===null?'':null;if(v==='valid')q.valid=q.valid?null:(q.type==='cb'?{rule:'min',v1:'',err:''}:{cat:q.type==='para'?'length':'number',rule:q.type==='para'?'max':'gt',v1:'',v2:'',err:''});if(v==='branch'){q.branch=!q.branch;if(F.sections.length<2&&q.branch)toast('טיפ: הסתעפות שימושית כשיש כמה סעיפים. הוסיפו סעיף בסרגל הצדי (▭).')}if(v==='shuf')q.shuf=!q.shuf;U.menu=null;touched();render()},
 addopt(_,el){const q=findQ(F,el.dataset.id);q.options.push('אפשרות '+(q.options.length+1));U.focus=`[data-in="opt"][data-id="${q.id}"][data-i="${q.options.length-1}"]`;U.sel=true;touched();render()},
 delopt(_,el){const q=findQ(F,el.dataset.id),i=+el.dataset.i;q.options.splice(i,1);q.correct=q.correct.filter(x=>x!==i).map(x=>x>i?x-1:x);const g={};Object.entries(q.go).forEach(([k,v])=>{if(k==='other')g.other=v;else if(+k<i)g[k]=v;else if(+k>i)g[+k-1]=v});q.go=g;touched();render()},
 addother(_,el){findQ(F,el.dataset.id).other=true;touched();render()},
 delother(_,el){findQ(F,el.dataset.id).other=false;touched();render()},
 addrow(_,el){const q=findQ(F,el.dataset.id);q.rows.push('שורה '+(q.rows.length+1));touched();render()},
 addcol(_,el){const q=findQ(F,el.dataset.id);q.cols.push('עמודה '+(q.cols.length+1));touched();render()},
 delrow(_,el){findQ(F,el.dataset.id).rows.splice(+el.dataset.i,1);touched();render()},
 delcol(_,el){findQ(F,el.dataset.id).cols.splice(+el.dataset.i,1);touched();render()},
 key(_,el){U.key=el.dataset.id||null;U.menu=null;render()},
 kopt(_,el){const q=findQ(F,el.dataset.id),i=+el.dataset.i;if(q.type==='cb')q.correct=q.correct.includes(i)?q.correct.filter(x=>x!==i):[...q.correct,i];else q.correct=q.correct[0]===i?[]:[i];touched();render()},
 theme(){U.theme=!U.theme;U.dlg=null;render()},
 color(v){F.color=v;touched();render()},
 header(v){F.header=v;touched();render()},
 preview(){startPreview('preview')},
 dlg(v){U.dlg=v||null;U.menu=null;if(v==='keys')F.ev.keys=true;render()},
 publish(){F.published=true;U.dlg=null;touched();toast('הטופס פורסם. מי שיש לו גישה יכול לענות.')},
 unpub(){F.published=false;F.ev.unpub=true;U.dlg=null;touched();toast('הפרסום בוטל. התשובות שכבר התקבלו נשמרו.')},
 addeditor(){const i=root.querySelector('#svEd');const v=i&&i.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v||'')){toast('הקלידו כתובת אימייל תקינה');return}F.editors.push(v);touched();render()},
 copylink(){const u=root.querySelector('.sv-url')?.value||'';try{navigator.clipboard.writeText(u)}catch(e){}F.ev.link=true;if(U.short)F.ev.short=true;U.dlg=null;touched();toast(F.published?'הקישור הועתק':'הקישור הועתק, אבל הטופס עוד לא פורסם')},
 more(v){U.dlg=null;if(v==='copy'){F.ev.copy=true;touched();toast(`נוצר עותק: "עותק של ${F.file}" (בלי התשובות)`)}else if(v==='prefill'){F.ev.prefillOpen=true;startPreview('prefill')}else if(v==='embed'){F.ev.embed=true;U.dlg='embed';touched();render()}else if(v==='unpub')A.unpub();else if(v==='keys'){F.ev.keys=true;U.dlg='keys';save();render()}else toast({trash:'בסימולטור לא מוחקים טפסים. בטופס אמיתי הוא עובר לאשפה של Drive ל-30 יום.',print:'הדפסה: נפתח חלון הדפסה של הדפדפן',script:'בטופס אמיתי נפתח עורך Apps Script. דוגמאות קוד בפרק 10.',addons:'בטופס אמיתי נפתח Google Workspace Marketplace'}[v]||'')},
 sheets(){F.sheets=true;touched();toast('נוצר גיליון "'+F.file+' (תגובות)" וכל תשובה תיכנס אליו כשורה')},
 rmenu(){U.menu=U.menu==='r'?null:'r';render()},
 notify(){F.notify=!F.notify;U.menu=null;touched();render()},
 csv(){U.menu=null;F.ev.csv=true;touched();toast('בטופס אמיתי יורד קובץ CSV. בסימולטור אין הורדות.')},
 delall(){U.menu=null;U.dlg='delall';render()},
 delallok(){F.responses=[];U.dlg=null;touched();render()},
 rtab(v){U.rtab=v;render()},
 ri(v){U.ri=Math.max(0,U.ri+ +v);render()},
 teach(_,el){F.teach=el.dataset.id;touched();render()},
 endprev(){U.P=null;render()},
 next(){const P=U.P;if(!checkSec(P.sec)){save();render();return}const t=nextTarget(P.sec);if(t==='submit'){render();return}P.hist.push(P.sec);P.sec=t;if(t===1)F.ev.reach2=true;P.err={};save();render();root.querySelector('.sv-canvas')?.scrollTo(0,0)},
 back(){const P=U.P;P.sec=P.hist.pop()??0;P.err={};render()},
 clearf(){U.P.ans={};U.P.err={};render()},
 submit(){const P=U.P;if(!checkSec(P.sec)){save();render();return}
  if(P.mode==='prefill'){A.getlink();return}
  if(!F.published){P.notice='בתצוגה מקדימה של טופס שלא פורסם אי אפשר לשלוח. פרסמו את הטופס ונסו שוב.';save();render();return}
  if(!F.accepting){P.state='closed';render();return}
  F.responses.push({ans:JSON.parse(JSON.stringify(P.ans)),ts:Date.now(),who:F.s.email!=='none'?(P.email||'student@example.com'):'משיב/ה אנונימי/ת'});P.state='done';touched();render()},
 again(){startPreview('preview')},
 getlink(){const P=U.P;const parts=allQ(F).filter(q=>P.ans[q.id]!=null&&P.ans[q.id]!=='').map((q,i)=>'entry.'+(1000+i)+'='+encodeURIComponent(Array.isArray(P.ans[q.id])?P.ans[q.id].join(','):typeof P.ans[q.id]==='object'?'…':P.ans[q.id]));P.link='https://docs.google.com/forms/d/e/'+FAKEID+'/viewform?usp=pp_url'+(parts.length?'&'+parts.join('&'):'');P.state='link';if(parts.length)F.ev.prefill=true;else toast('מלאו לפחות תשובה אחת לפני שלוקחים קישור');touched();render()}
};
root.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||!root.contains(el))return;const f=A[el.dataset.a];if(f){f(el.dataset.v,el,e)}});

const IN={
 file:(el)=>F.file=el.value, title:el=>F.title=el.value, desc:el=>F.desc=el.value,
 stitle:el=>F.sections.find(s=>s.id===el.dataset.s).title=el.value, sdesc:el=>F.sections.find(s=>s.id===el.dataset.s).desc=el.value,
 qtitle:el=>findQ(F,el.dataset.id).title=el.value, qdesc:el=>findQ(F,el.dataset.id).desc=el.value,
 opt:el=>findQ(F,el.dataset.id).options[+el.dataset.i]=el.value, row:el=>findQ(F,el.dataset.id).rows[+el.dataset.i]=el.value, col:el=>findQ(F,el.dataset.id).cols[+el.dataset.i]=el.value,
 slo:el=>findQ(F,el.dataset.id).scale.lo=el.value, shi:el=>findQ(F,el.dataset.id).scale.hi=el.value,
 v1:el=>findQ(F,el.dataset.id).valid.v1=el.value, v2:el=>findQ(F,el.dataset.id).valid.v2=el.value, verr:el=>findQ(F,el.dataset.id).valid.err=el.value,
 pts:el=>findQ(F,el.dataset.id).points=Math.max(0,+el.value||0), fbw:el=>findQ(F,el.dataset.id).fbW=el.value, fbr:el=>findQ(F,el.dataset.id).fbR=el.value,
 acc:el=>findQ(F,el.dataset.id).acc=el.value.split('\n').map(s=>s.trim()).filter(Boolean),
 confirm:el=>F.s.confirm=el.value, closed:el=>F.closedMsg=el.value
};
const CH_={ // שינויים שמחייבים ציור מחדש
 type:el=>{const q=findQ(F,el.dataset.id);q.type=el.value;q.valid=null;if(!['mc','dd'].includes(q.type))q.branch=false;if(q.type==='dd')q.other=false},
 req:el=>findQ(F,el.dataset.id).required=el.checked,
 go:el=>{findQ(F,el.dataset.id).go[el.dataset.i]=el.value},
 after:el=>{F.sections.find(s=>s.id===el.dataset.s).after=el.value},
 smin:el=>findQ(F,el.dataset.id).scale.min=+el.value, smax:el=>findQ(F,el.dataset.id).scale.max=+el.value,
 rate:el=>findQ(F,el.dataset.id).rate=+el.value, icon:el=>findQ(F,el.dataset.id).icon=el.value,
 vcat:el=>{const v=findQ(F,el.dataset.id).valid;v.cat=el.value;v.rule=RULES[el.value][0][0]}, vrule:el=>findQ(F,el.dataset.id).valid.rule=el.value,
 set:el=>{F.s[el.dataset.k]=el.checked;if(el.dataset.k==='quiz'&&!el.checked)U.key=null},
 sel:el=>{F.s[el.dataset.k]=el.value;if(el.dataset.k==='email'&&el.value==='none'){F.s.copy='off';if(F.s.release==='later')F.s.release='now'}},
 release:el=>{F.s.release=el.value;if(el.value==='later'&&F.s.email==='none')F.s.email='verified'},
 font:el=>F.font=el.value, access:el=>F.access=el.value, short:el=>U.short=el.checked,
 accept:el=>F.accepting=el.checked
};
function refreshTasks(){const t=root.querySelector('.sv-tasks');if(t){const d=document.createElement('div');d.innerHTML=tasksHTML();t.replaceWith(d.firstChild)}}
root.addEventListener('input',e=>{const el=e.target;
 if(el.dataset.in&&IN[el.dataset.in]){IN[el.dataset.in](el);F.ev.edited=true;save();refreshTasks();return}
 if(U.P&&el.dataset.pv&&(el.tagName==='TEXTAREA'||el.type==='text'||el.type==='date'||el.type==='time'||(el.tagName==='INPUT'&&!el.type))){if(el.dataset.pv==='_email')U.P.email=el.value;else U.P.ans[el.dataset.pv]=el.value;return}
 if(U.P&&el.dataset.pvo){const q=findQ(F,el.dataset.pvo);if(q.type==='mc')U.P.ans[q.id]=el.value;else{const a=(U.P.ans[q.id]||[]).filter(x=>q.options.includes(x));if(el.value)a.push(el.value);U.P.ans[q.id]=a}}
});
root.addEventListener('change',e=>{const el=e.target;
 if(el.dataset.in&&CH_[el.dataset.in]){CH_[el.dataset.in](el);touched();render();return}
 if(!U.P)return;const P=U.P;
 if(el.dataset.pv){const q=findQ(F,el.dataset.pv);if(!q)return;
  if(q.type==='cb'){const a=[...root.querySelectorAll(`[data-pv="${q.id}"]`)].filter(x=>x.checked).map(x=>x.value==='__other'?(root.querySelector(`[data-pvo="${q.id}"]`)?.value||''):x.value).filter(x=>x!=='');P.ans[q.id]=a}
  else if(q.type==='mc'&&el.value==='__other')P.ans[q.id]=root.querySelector(`[data-pvo="${q.id}"]`)?.value||'';
  else if(q.type==='file')P.ans[q.id]=el.checked?'file.pdf':'';
  else P.ans[q.id]=el.value;
  if(['short','para','date','time'].includes(q.type))return;
  delete P.err[q.id];render()}
 if(el.dataset.pg){const q=findQ(F,el.dataset.pg),r=el.dataset.r;const v=P.ans[q.id]||{};if(q.type==='mcgrid')v[r]=el.value;else{const a=new Set(v[r]||[]);el.checked?a.add(el.value):a.delete(el.value);v[r]=[...a]}P.ans[q.id]=v}
});
document.addEventListener('keydown',e=>{if(root.hidden)return;const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey;
 if(e.key==='Escape'){if(U.dlg||U.menu||U.theme){U.dlg=null;U.menu=null;U.theme=false;render()}else close();return}
 if(U.P)return;
 if(c&&e.shiftKey&&k==='enter'){e.preventDefault();F.ev.addKey=true;A.addq();return}
 if(c&&e.shiftKey&&k==='d'&&U.active){e.preventDefault();dupQ(U.active,true);return}
 if(e.altKey&&e.shiftKey&&k==='d'&&U.active){e.preventDefault();delQ(U.active);return}
 if(c&&k==='/'){e.preventDefault();A.dlg('keys');return}
 if(c&&e.shiftKey&&k==='p'){e.preventDefault();startPreview('preview');return}
 if(c&&k==='e'&&!e.shiftKey){e.preventDefault();A.tab('s')}
});

/* ---------- כרטיסי תרגול בפרקים ---------- */
function paintCards(){const d=doneMap();document.querySelectorAll('.simbox').forEach(b=>{const c=b.dataset.sim,list=T[c]||[];let F0;try{F0=JSON.parse(localStorage.getItem(key(c))||'null')}catch(e){F0=null}const st=F0?list.map(t=>{try{return !!t[1](F0)}catch(e){return false}}):list.map(()=>false);const n=st.filter(Boolean).length;
 b.innerHTML=`<div class="sb-h"><b>תרגול מעשי בסימולטור</b><span>${d[c]?'✓ הושלם':n?`${n}/${list.length} משימות`:`${list.length} משימות`}</span></div><p>עורך דמה שנראה ומתנהג כמו Google Forms. מבצעים את המשימות, והסימולטור בודק כל אחת ומסמן ✓.</p><ol>${list.map((t,i)=>`<li class="${st[i]?'ok':''}">${E(t[0])}</li>`).join('')}</ol><button type="button" class="go sb-open" data-open="${c}">${n?'המשך התרגול':'פתיחת הסימולטור'} ←</button>`});
 document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('sim',!!d[a.hash.slice(1)]));}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)open(b.dataset.open)});
paintCards();window.gfRepaint=paintCards;
}
