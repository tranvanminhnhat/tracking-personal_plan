import rawPlan from "../../Ke_hoach_5_uu_tien_va_Upwork_24_tuan.txt?raw";
import { parseRoadmap } from "../domain/plan";
export const roadmap = parseRoadmap(rawPlan);
export const goals = [
 { key:"upwork", title:"Upwork & nghề nghiệp", icon:"↗", detail:"AI Automation · Manual QA · Playwright", target:"3–5 đề xuất phù hợp / tuần" },
 { key:"relationships", title:"Tình cảm & kết nối", icon:"♡", detail:"Chủ động, chân thành, tôn trọng đồng thuận", target:"Tiến bộ theo hành động của bạn" },
 { key:"fitness", title:"Thể chất", icon:"⌁", detail:"Vận động đều, tăng cường độ từ từ", target:"130–150 phút / tuần" },
 { key:"finance", title:"Tài chính", icon:"₫", detail:"Chi tiêu · quỹ dự phòng · học kinh tế", target:"Theo dõi, không ép lợi nhuận" },
 { key:"english", title:"Tiếng Anh", icon:"文", detail:"Giao tiếp khách hàng quốc tế", target:"5 × 15 phút / tuần" },
];

