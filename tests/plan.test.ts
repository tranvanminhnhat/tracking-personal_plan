import { describe, expect, it } from "vitest";
import { parseRoadmap, completionPercent, weekBounds } from "../src/domain/plan";
import raw from "../Ke_hoach_5_uu_tien_va_Upwork_24_tuan.txt?raw";
describe("plan domain", () => {
 it("retains every roadmap step with lesson links and objective", () => { const result=parseRoadmap(raw); expect(result).toHaveLength(168); expect(result[0].day).toBe(1); expect(result[0].source).toContain("Nền tảng và baseline"); expect(result[167].day).toBe(168); expect(result.some(x=>x.topic==="Playwright browser basics")).toBe(true); expect(result[1].tasks).toContain("Tạo Manual Trigger → Edit Fields → Code → IF; dùng 5 bản ghi nhạc giả."); expect(result[1].objective).toContain("n8n trigger"); expect(result[1].resources[0].url).toBe("https://docs.n8n.io/courses/level-one/"); expect(result[1].deliverables).toContain("workflow-01.json"); });
 it("parses sequential practice, resources and rest days",()=>{const result=parseRoadmap("[ ] NGÀY 001 | Thứ 2 | 14/12/2026 | 20:00\nCHỦ ĐỀ: Baseline\nMỤC TIÊU: Chạy thử lab.\nTÀI LIỆU:\n  - https://example.com/guide\nTHỰC HÀNH:\n  1. Vẽ luồng.\nĐẦU RA PHẢI LƯU: baseline.md, .env.example.\n[ ] NGÀY 002 | Chủ nhật | 15/12/2026 | Nghỉ");expect(result[0].objective).toBe("Chạy thử lab.");expect(result[0].resources).toEqual([{url:"https://example.com/guide",label:"Mở tài liệu học"}]);expect(result[0].tasks).toEqual(["Vẽ luồng."]);expect(result[1].restDay).toBe(true);});
 it("calculates checklist completion accurately",()=>{expect(completionPercent([true,false,null])).toBe(33);expect(completionPercent([true,true])).toBe(100);expect(completionPercent([])).toBe(0);});
 it("uses Monday through Sunday for week bounds",()=>{expect(weekBounds("2026-12-16")).toEqual({start:"2026-12-14",end:"2026-12-20"});});
});
