export type GradeId = 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type Competency = "NLa" | "NLb" | "NLc" | "NLd";
export type Question = { id:string; competency:Competency; prompt:string; choices:string[]; answer:number; feedback:string[] };
export type Lesson = { id:string; title:string; focus:string; objective:string; hook:string; explanation:string; example:string; misconception:string; steps:string[]; evidence:string; reflection:string; timing:string; labId?:string };
export type Module = { id:string; grade:GradeId; number:number; title:string; english:string; evidence:string; standardCodes:string; lessons:[Lesson,Lesson]; questions:Question[]; scaffold:string[]; extension:string; offline:string };
export type Grade = { id:GradeId; title:string; question:string; badge:string; product:string; productBrief:string; offline:string; modules:Module[] };
export type LabMeta = { id:string; title:string; english:string; grades:GradeId[]; duration:number; goal:string; related:string[] };
export type GlossaryTerm = { en:string; vi:string; definition:string; example:string; link:string };
