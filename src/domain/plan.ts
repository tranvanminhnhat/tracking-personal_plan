export type LearningResource={url:string;label:string};
export type RoadmapEntry={day:number;source:string;weekday:string;date:string;topic:string;objective:string;resources:LearningResource[];deliverables:string[];tasks:string[];acceptance:string;restDay:boolean};
export type WeekBounds={start:string;end:string};
export function parseRoadmap(plan:string):RoadmapEntry[]{
 const headers=[...plan.matchAll(/^\[ \] NGÀY (\d{3}) \| ([^|\r\n]+) \| (\d{2}\/\d{2}\/\d{4}) \| ([^\r\n]+)/gm)];
 return headers.map((match,index)=>{
  const start=match.index!;const end=index+1<headers.length?headers[index+1].index!:plan.length;const source=plan.slice(start,end);const body=source.slice(match[0].length);
  const practice=body.match(/^THỰC HÀNH[^\r\n]*:\s*([\s\S]*?)(?=^ĐẦU RA PHẢI LƯU:)/m)?.[1]??"";
  const resourceBlock=body.match(/^TÀI LIỆU[^\r\n]*:\s*([\s\S]*?)(?=^THỰC HÀNH)/m)?.[1]??"";
  const supplementaryStart=body.indexOf("BỔ SUNG 5 ƯU TIÊN");const supplementary=supplementaryStart<0?"":body.slice(supplementaryStart);
  const practiceTasks=[...practice.matchAll(/^\s*\d+\.\s*(.+)$/gm)].map(task=>task[1].trim());
  const priorityTasks=[...supplementary.matchAll(/^\s*\[ \]\s*(.+)$/gm)].map(task=>task[1].trim());
  const resources=[...resourceBlock.matchAll(/https?:\/\/[^\s)]+/g)].map(([url])=>({url:url.replace(/[.,;]+$/,""),label:"Mở tài liệu học"}));
  return{day:Number(match[1]),source,weekday:match[2].trim(),date:match[3],topic:body.match(/^CHỦ ĐỀ: (.+)$/m)?.[1]?.trim()??"Nghỉ / review",objective:body.match(/^MỤC TIÊU: (.+)$/m)?.[1]?.trim()??"",resources,deliverables:(body.match(/^ĐẦU RA PHẢI LƯU: (.+)$/m)?.[1]??"").replace(/[.]$/,"").split(/,\s*/).filter(Boolean),tasks:[...practiceTasks,...priorityTasks],acceptance:body.match(/^TIÊU CHÍ ĐẠT[^\r\n]*: (.+)$/m)?.[1]?.trim()??"",restDay:!/^CHỦ ĐỀ:/m.test(body)};
 });
}
export function completionPercent(values:Array<boolean|null|undefined>){return values.length?Math.round(values.filter(value=>value===true).length/values.length*100):0;}
export function weekBounds(date:string):WeekBounds{const day=new Date(date+"T12:00:00+07:00");const offset=(day.getDay()+6)%7;const start=new Date(day);start.setDate(day.getDate()-offset);const end=new Date(start);end.setDate(start.getDate()+6);const format=(value:Date)=>[value.getFullYear(),String(value.getMonth()+1).padStart(2,"0"),String(value.getDate()).padStart(2,"0")].join("-");return{start:format(start),end:format(end)};}
