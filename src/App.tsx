import {
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  FileText,
  Flag,
  GraduationCap,
  History,
  Layers3,
  ListChecks,
  LockKeyhole,
  MessageSquareText,
  Plus,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Upload,
  Users,
  Workflow,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

type Page =
  | "cycle"
  | "dashboard"
  | "programs"
  | "candidates"
  | "profile"
  | "eligibility"
  | "scoring"
  | "committee"
  | "security"
  | "approval"
  | "notifications"
  | "reports"
  | "roles"
  | "workflow";

type CandidateStatus =
  | "مسجل"
  | "ملف غير مكتمل"
  | "بانتظار مراجعة الإدارة"
  | "مرسل لهيئة التدريب"
  | "مستوفي"
  | "غير مستوفي"
  | "يحتاج استكمال"
  | "مؤهل للمقابلة"
  | "مناسب بعد المقابلة"
  | "معتمد من الإدارة"
  | "احتياطي"
  | "مستبعد"
  | "مرشح نهائي"
  | "معتمد نهائياً";

type SecurityStatus = "بانتظار" | "معتمد" | "مرفوض";
type FinanceStatus = "بانتظار" | "مكتمل" | "غير مطلوب";
type NotifyStatus = "لم يتم التبليغ" | "تم التبليغ";
type StageState = "لم تبدأ" | "جارية" | "مكتملة" | "متأخرة";

type Candidate = {
  id: number;
  name: string;
  employeeNo: string;
  rank: string;
  department: string;
  degree: string;
  major: string;
  serviceYears: number;
  performance: number;
  status: CandidateStatus;
  completion: number;
  language: number;
  fit: number;
  courses: number;
  interview: number;
  exam: number;
  security: SecurityStatus;
  finance: FinanceStatus;
  notification: NotifyStatus;
  notes: string;
};

type Cycle = {
  name: string;
  year: string;
  programTypes: string;
  openDate: string;
  closeDate: string;
  status: string;
  decisionNo?: string;
};

const departments = [
  { name: "العمليات", seats: 5 },
  { name: "الإمداد", seats: 4 },
  { name: "الموارد البشرية", seats: 3 },
  { name: "التقنية", seats: 2 },
];

const stages = [
  "تخطيط الدورة",
  "توزيع المقاعد",
  "فتح باب التسجيل",
  "رفع المرشحين",
  "إغلاق التسجيل",
  "الفرز والتحقق",
  "الاختبارات والمقابلات",
  "اعتماد لجنة المقابلة للمرشحين المناسبين",
  "اعتماد الإدارة المعنية حسب المقاعد",
  "التزكية الأمنية والارتباط المالي",
  "الاعتماد النهائي",
  "إصدار القرار والتبليغ",
];

const programs = [
  ["ماجستير إدارة الموارد المؤسسية", "ماجستير", "جامعة وطنية", "إدارة عامة", 6, "2026-09-01", "2026-06-15", "مفتوح"],
  ["دكتوراه التحول الرقمي", "دكتوراه", "معهد بحثي", "نظم معلومات", 3, "2026-10-05", "2026-06-15", "مسودة"],
  ["زمالة القيادة التنفيذية", "زمالة", "أكاديمية قيادية", "قيادة", 3, "2026-08-20", "2026-06-15", "معتمد"],
  ["دورة متخصصة في تحليل البيانات", "دورة متخصصة", "مركز تدريب متخصص", "تحليل بيانات", 2, "2026-07-10", "2026-06-15", "مفتوح"],
] as const;

const initialCandidates: Candidate[] = [
  ["أحمد ناصر العتيبي", "EMP-10243", "رائد", "العمليات", "بكالوريوس", "إدارة أعمال", 11, 94, "مرسل لهيئة التدريب", 100, 86, 92, 80, 88, 84, "معتمد", "مكتمل"],
  ["سارة خالد الحربي", "EMP-11879", "المرتبة العاشرة", "الموارد البشرية", "بكالوريوس", "نظم معلومات", 8, 91, "مرسل لهيئة التدريب", 96, 90, 95, 76, 86, 90, "معتمد", "مكتمل"],
  ["محمد فيصل القحطاني", "MIL-44721", "نقيب", "العمليات", "بكالوريوس", "علوم حاسب", 6, 82, "ملف غير مكتمل", 72, 68, 75, 62, 70, 73, "بانتظار", "بانتظار"],
  ["نورة عبدالله الشهري", "EMP-13588", "المرتبة التاسعة", "الموارد البشرية", "ماجستير", "إدارة عامة", 13, 97, "مرسل لهيئة التدريب", 100, 88, 94, 91, 94, 89, "معتمد", "مكتمل"],
  ["تركي ماجد المطيري", "MIL-55210", "ملازم أول", "الإمداد", "بكالوريوس", "لغة إنجليزية", 4, 78, "بانتظار مراجعة الإدارة", 54, 61, 52, 44, 0, 0, "بانتظار", "بانتظار"],
  ["ريم فهد الدوسري", "EMP-11852", "المرتبة الثامنة", "التقنية", "بكالوريوس", "أمن سيبراني", 7, 89, "مرسل لهيئة التدريب", 94, 83, 91, 78, 84, 81, "معتمد", "غير مطلوب"],
  ["خالد إبراهيم الزهراني", "MIL-66231", "رائد", "الإمداد", "بكالوريوس", "سلاسل إمداد", 12, 93, "مرسل لهيئة التدريب", 99, 80, 88, 85, 82, 87, "معتمد", "مكتمل"],
  ["منال صالح الغامدي", "EMP-12777", "المرتبة التاسعة", "التقنية", "بكالوريوس", "هندسة برمجيات", 9, 90, "مرسل لهيئة التدريب", 98, 91, 96, 82, 89, 91, "معتمد", "مكتمل"],
  ["عبدالعزيز راشد السبيعي", "EMP-13310", "المرتبة السابعة", "العمليات", "بكالوريوس", "إدارة عمليات", 5, 80, "مسجل", 64, 63, 71, 58, 0, 0, "بانتظار", "بانتظار"],
  ["هند عبدالله العنزي", "EMP-14401", "المرتبة العاشرة", "الإمداد", "ماجستير", "محاسبة", 10, 88, "مرسل لهيئة التدريب", 92, 75, 80, 73, 77, 79, "معتمد", "مكتمل"],
  ["بدر سامي الشمري", "MIL-77102", "نقيب", "العمليات", "بكالوريوس", "إدارة مخاطر", 7, 84, "مرسل لهيئة التدريب", 90, 78, 82, 70, 81, 76, "بانتظار", "مكتمل"],
  ["لينا يوسف الشهراني", "EMP-15509", "المرتبة الثامنة", "الموارد البشرية", "بكالوريوس", "موارد بشرية", 6, 86, "ملف غير مكتمل", 69, 72, 79, 66, 0, 0, "بانتظار", "بانتظار"],
  ["ماجد عبدالرحمن المالكي", "EMP-16999", "المرتبة التاسعة", "الإمداد", "بكالوريوس", "إدارة مالية", 8, 87, "مرسل لهيئة التدريب", 95, 76, 84, 75, 78, 82, "مرفوض", "بانتظار"],
  ["جواهر ناصر الحربي", "EMP-17845", "المرتبة الثامنة", "العمليات", "بكالوريوس", "إحصاء", 5, 83, "مرسل لهيئة التدريب", 88, 74, 78, 72, 75, 77, "معتمد", "مكتمل"],
  ["سلطان فهد القحطاني", "MIL-18880", "ملازم أول", "الإمداد", "دبلوم", "إدارة مكتبية", 3, 74, "مسجل", 50, 55, 42, 40, 0, 0, "بانتظار", "بانتظار"],
  ["أريج أحمد المطيري", "EMP-19004", "المرتبة التاسعة", "التقنية", "بكالوريوس", "ذكاء اصطناعي", 7, 92, "مرسل لهيئة التدريب", 100, 89, 98, 86, 91, 93, "معتمد", "مكتمل"],
  ["فيصل محمد الدوسري", "MIL-20113", "رائد", "العمليات", "بكالوريوس", "إدارة عامة", 9, 85, "مرسل لهيئة التدريب", 91, 70, 76, 69, 73, 74, "بانتظار", "مكتمل"],
  ["دانة سعد اليامي", "EMP-21140", "المرتبة السابعة", "الموارد البشرية", "بكالوريوس", "إدارة أعمال", 4, 81, "بانتظار مراجعة الإدارة", 76, 66, 74, 64, 0, 0, "بانتظار", "بانتظار"],
].map((row, index) => ({
  id: index + 1,
  name: row[0] as string,
  employeeNo: row[1] as string,
  rank: row[2] as string,
  department: row[3] as string,
  degree: row[4] as string,
  major: row[5] as string,
  serviceYears: row[6] as number,
  performance: row[7] as number,
  status: row[8] as CandidateStatus,
  completion: row[9] as number,
  language: row[10] as number,
  fit: row[11] as number,
  courses: row[12] as number,
  interview: row[13] as number,
  exam: row[14] as number,
  security: row[15] as SecurityStatus,
  finance: row[16] as FinanceStatus,
  notification: "لم يتم التبليغ" as NotifyStatus,
  notes: "ملاحظات تجريبية قابلة للتعديل أثناء العرض.",
}));

const navItems: { page: Page; label: string; icon: typeof BarChart3 }[] = [
  { page: "cycle", label: "دورة الترشيح", icon: Workflow },
  { page: "dashboard", label: "لوحة القيادة", icon: BarChart3 },
  { page: "programs", label: "إدارة البرامج", icon: BookOpen },
  { page: "candidates", label: "رفع المرشحين", icon: Users },
  { page: "profile", label: "ملف المرشح", icon: FileText },
  { page: "eligibility", label: "الفرز والتحقق", icon: ListChecks },
  { page: "scoring", label: "الاختبارات والمقابلات", icon: Scale },
  { page: "committee", label: "لجنة المقابلة", icon: MessageSquareText },
  { page: "security", label: "التزكية والارتباط", icon: ShieldCheck },
  { page: "approval", label: "إصدار القرار", icon: BadgeCheck },
  { page: "notifications", label: "تبليغ المرشحين", icon: Send },
  { page: "reports", label: "التقارير", icon: FileCheck2 },
  { page: "roles", label: "الصلاحيات", icon: LockKeyhole },
  { page: "workflow", label: "سير العمل", icon: Workflow },
];

const statusClass: Record<string, string> = {
  "تحت التخطيط": "bg-slate-100 text-slate-700 ring-slate-200",
  "التسجيل مفتوح": "bg-blue-50 text-blue-700 ring-blue-200",
  "مغلقة - بانتظار الفرز": "bg-amber-50 text-amber-700 ring-amber-200",
  "الفرز معتمد": "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "المفاضلة مكتملة": "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "القائمة النهائية معتمدة": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "التزكية والارتباط مكتملان": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "اعتمدت اللجنة المرشحين المناسبين": "bg-cyan-50 text-cyan-700 ring-cyan-200",
  "اعتمدت الإدارة المرشحين حسب المقاعد": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "جاهزة للاعتماد النهائي": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "تم إصدار القرار": "bg-green-50 text-green-700 ring-green-200",
  "تم التبليغ": "bg-green-50 text-green-700 ring-green-200",
  مسجل: "bg-slate-100 text-slate-700 ring-slate-200",
  "ملف غير مكتمل": "bg-amber-50 text-amber-700 ring-amber-200",
  "بانتظار مراجعة الإدارة": "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "مرسل لهيئة التدريب": "bg-blue-50 text-blue-700 ring-blue-200",
  مستوفي: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "غير مستوفي": "bg-red-50 text-red-700 ring-red-200",
  "يحتاج استكمال": "bg-amber-50 text-amber-700 ring-amber-200",
  "مؤهل للمقابلة": "bg-blue-50 text-blue-700 ring-blue-200",
  "مناسب بعد المقابلة": "bg-cyan-50 text-cyan-700 ring-cyan-200",
  "معتمد من الإدارة": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  احتياطي: "bg-slate-100 text-slate-700 ring-slate-200",
  مستبعد: "bg-red-50 text-red-700 ring-red-200",
  "مرشح نهائي": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "معتمد نهائياً": "bg-green-50 text-green-700 ring-green-200",
  معتمد: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  مرفوض: "bg-red-50 text-red-700 ring-red-200",
  بانتظار: "bg-amber-50 text-amber-700 ring-amber-200",
  مكتمل: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "غير مطلوب": "bg-slate-100 text-slate-700 ring-slate-200",
  "لم تبدأ": "bg-slate-100 text-slate-700 ring-slate-200",
  جارية: "bg-blue-50 text-blue-700 ring-blue-200",
  مكتملة: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  متأخرة: "bg-red-50 text-red-700 ring-red-200",
  "لم يتم التبليغ": "bg-slate-100 text-slate-700 ring-slate-200",
};

function App() {
  const [page, setPage] = useState<Page>("cycle");
  const [cycle, setCycle] = useState<Cycle>({
    name: "ترشيح برامج الدراسات العليا 2026",
    year: "2026",
    programTypes: "ماجستير، دكتوراه، زمالة، دورة متخصصة",
    openDate: "01-06-2026",
    closeDate: "15-06-2026",
    status: "تحت التخطيط",
  });
  const [stage, setStage] = useState(0);
  const [candidates, setCandidates] = useState(initialCandidates);
  const [selectedCandidateId, setSelectedCandidateId] = useState(1);
  const [toast, setToast] = useState("جاهز لتشغيل ديمو دورة الترشيح خطوة بخطوة");
  const [decisionOpen, setDecisionOpen] = useState(false);
  const [workflowFocus, setWorkflowFocus] = useState(0);

  const selectedCandidate = candidates.find((c) => c.id === selectedCandidateId) ?? candidates[0];
  const totalSeats = departments.reduce((sum, item) => sum + item.seats, 0);
  const usedSeats = departments.reduce((sum, department) => {
    return sum + Math.min(candidates.filter((c) => c.department === department.name).length, department.seats);
  }, 0);

  const scores = useMemo(
    () =>
      candidates
        .map((candidate) => ({
          ...candidate,
          finalScore: Math.round(
            candidate.performance * 0.15 +
              Math.min(candidate.serviceYears * 8, 100) * 0.1 +
              candidate.language * 0.1 +
              candidate.fit * 0.15 +
              candidate.courses * 0.1 +
              candidate.interview * 0.2 +
              candidate.exam * 0.2,
          ),
        }))
        .sort((a, b) => b.finalScore - a.finalScore),
    [candidates],
  );

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  };

  const setAll = (updater: (candidate: Candidate, index: number) => Candidate) => {
    setCandidates((current) => current.map(updater));
  };

  const closeRegistration = () => {
    setStage(Math.max(stage, 4));
    setCycle((current) => ({ ...current, status: "مغلقة - بانتظار الفرز" }));
    notify("تم إغلاق التسجيل ومنع إضافة مرشحين جدد");
  };

  const approveScreening = () => {
    setStage(Math.max(stage, 5));
    setCycle((current) => ({ ...current, status: "الفرز معتمد" }));
    setAll((candidate) => {
      if (candidate.completion < 70 || candidate.serviceYears < 5 || candidate.language < 60) {
        return { ...candidate, status: "غير مستوفي" };
      }
      if (candidate.completion < 90 || candidate.language < 70) {
        return { ...candidate, status: "يحتاج استكمال" };
      }
      return { ...candidate, status: "مستوفي" };
    });
    notify("تم اعتماد الفرز وتحديث نتائج المرشحين");
  };

  const runScoring = () => {
    setStage(Math.max(stage, 6));
    setCycle((current) => ({ ...current, status: "المقابلات مكتملة" }));
    setCandidates((current) => {
      const ranked = current
        .filter((c) => c.status === "مستوفي" || c.status === "مؤهل للمقابلة" || c.status === "احتياطي")
        .map((c) => ({ id: c.id, score: scoreOf(c) }))
        .sort((a, b) => b.score - a.score);
      const interviewIds = new Set(ranked.filter((item) => item.score >= 70).map((item) => item.id));
      return current.map((candidate) => {
        if (interviewIds.has(candidate.id)) return { ...candidate, status: "مؤهل للمقابلة" };
        if (candidate.status === "مستوفي") return { ...candidate, status: "مستبعد" };
        return candidate;
      });
    });
    notify("تم احتساب درجات الاختبارات والمقابلات وترتيب المرشحين");
  };

  const approveCommittee = () => {
    setStage(Math.max(stage, 7));
    setCycle((current) => ({ ...current, status: "اعتمدت اللجنة المرشحين المناسبين" }));
    setCandidates((current) =>
      current.map((candidate) =>
        candidate.status === "مؤهل للمقابلة" && candidate.interview >= 75 && scoreOf(candidate) >= 70
          ? { ...candidate, status: "مناسب بعد المقابلة" }
          : candidate.status === "مؤهل للمقابلة"
            ? { ...candidate, status: "مستبعد" }
            : candidate,
      ),
    );
    notify("اعتمدت لجنة المقابلة جميع المرشحين المناسبين دون ربطهم بعدد المقاعد");
  };

  const approveByDepartmentSeats = () => {
    setStage(Math.max(stage, 8));
    setCycle((current) => ({ ...current, status: "اعتمدت الإدارة المرشحين حسب المقاعد" }));
    setCandidates((current) => {
      const approvedIds = new Set<number>();
      const reserveIds = new Set<number>();
      departments.forEach((department) => {
        const ranked = current
          .filter((candidate) => candidate.department === department.name && candidate.status === "مناسب بعد المقابلة")
          .map((candidate) => ({ id: candidate.id, score: scoreOf(candidate) }))
          .sort((a, b) => b.score - a.score);
        ranked.slice(0, department.seats).forEach((candidate) => approvedIds.add(candidate.id));
        ranked.slice(department.seats).forEach((candidate) => reserveIds.add(candidate.id));
      });
      return current.map((candidate) => {
        if (approvedIds.has(candidate.id)) return { ...candidate, status: "معتمد من الإدارة" };
        if (reserveIds.has(candidate.id)) return { ...candidate, status: "احتياطي" };
        return candidate;
      });
    });
    notify("تم اعتماد المرشحين حسب عدد المقاعد المتاحة");
  };

  const completeClearance = () => {
    setStage(Math.max(stage, 9));
    setCycle((current) => ({ ...current, status: "التزكية والارتباط مكتملان" }));
    setCandidates((current) =>
      current.map((candidate) =>
        candidate.status === "معتمد من الإدارة" && candidate.security !== "مرفوض"
          ? { ...candidate, security: "معتمد", finance: candidate.finance === "غير مطلوب" ? "غير مطلوب" : "مكتمل" }
          : candidate,
      ),
    );
    notify("تم تحديث التزكية الأمنية والارتباط المالي للمرشحين المعتمدين من الإدارة");
  };

  const issueDecision = () => {
    const decisionNo = `PG-${cycle.year}-${Math.floor(1000 + Math.random() * 8000)}`;
    setStage(Math.max(stage, 11));
    setCycle((current) => ({ ...current, status: "تم إصدار القرار", decisionNo }));
    setCandidates((current) =>
      current.map((candidate) =>
        candidate.status === "معتمد من الإدارة" && requirementsDone(candidate)
          ? { ...candidate, status: "معتمد نهائياً" }
          : candidate,
      ),
    );
    setDecisionOpen(true);
    notify("تم إصدار القرار وتحديث حالة المرشحين النهائيين");
  };

  const sendNotifications = () => {
    setStage(11);
    setCycle((current) => ({ ...current, status: "تم التبليغ" }));
    setCandidates((current) =>
      current.map((candidate) =>
        candidate.status === "معتمد نهائياً" ? { ...candidate, notification: "تم التبليغ" } : candidate,
      ),
    );
    notify("تم إرسال الإشعارات للمرشحين المعتمدين");
  };

  const nextDemoStep = () => {
    const next = Math.min(stage + 1, stages.length - 1);
    setStage(next);
    setPage("cycle");
    if (next === 2) setCycle((current) => ({ ...current, status: "التسجيل مفتوح" }));
    if (next === 4) closeRegistration();
    else if (next === 5) approveScreening();
    else if (next === 6) runScoring();
    else if (next === 7) approveCommittee();
    else if (next === 8) approveByDepartmentSeats();
    else if (next === 9) completeClearance();
    else if (next === 10) {
      setCycle((current) => ({ ...current, status: "جاهزة للاعتماد النهائي" }));
      notify("انتقلت القائمة إلى الاعتماد النهائي بعد اكتمال المتطلبات");
    }
    else if (next === 11) issueDecision();
    else notify(`انتقلت دورة الترشيح إلى مرحلة: ${stages[next]}`);
  };

  const addCandidate = (departmentName = "العمليات") => {
    if (cycle.status !== "التسجيل مفتوح") {
      notify("لا يمكن إضافة مرشح جديد قبل فتح التسجيل أو بعد إغلاقه");
      return;
    }
    const departmentSeats = departments.find((item) => item.name === departmentName)?.seats ?? 0;
    const departmentCount = candidates.filter((candidate) => candidate.department === departmentName).length;
    if (departmentCount >= departmentSeats) {
      notify("تم تجاوز عدد المقاعد المخصصة لهذه الإدارة");
      return;
    }
    const next: Candidate = {
      id: Date.now(),
      name: "مرشح تجريبي جديد",
      employeeNo: `EMP-${Math.floor(20000 + Math.random() * 70000)}`,
      rank: "المرتبة الثامنة",
      department: departmentName,
      degree: "بكالوريوس",
      major: "إدارة عامة",
      serviceYears: 5,
      performance: 84,
      status: "مسجل",
      completion: 55,
      language: 70,
      fit: 74,
      courses: 55,
      interview: 0,
      exam: 0,
      security: "بانتظار",
      finance: "بانتظار",
      notification: "لم يتم التبليغ",
      notes: "أضيف أثناء الديمو.",
    };
    setCandidates((current) => [next, ...current]);
    setSelectedCandidateId(next.id);
    notify("تمت إضافة مرشح ضمن المقاعد المتاحة للإدارة");
  };

  const stats = cycleStats(candidates, totalSeats);

  return (
    <div className="min-h-screen bg-mist text-slate-900" dir="rtl">
      <aside className="fixed right-0 top-0 z-20 hidden h-screen w-72 border-l border-slate-200 bg-ink text-white shadow-soft lg:block">
        <div className="border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded bg-white/10">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-blue-100">Nomination Cycle Demo</p>
              <h1 className="text-lg font-bold leading-6">ترشيح وقبول الدراسات العليا</h1>
            </div>
          </div>
        </div>
        <nav className="space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                onClick={() => setPage(item.page)}
                className={`flex w-full items-center gap-3 rounded px-3 py-2.5 text-right text-sm transition ${
                  page === item.page ? "bg-white text-ink shadow" : "text-blue-50 hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="lg:mr-72">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur md:px-8">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm text-steel">بيانات تجريبية فقط - ديمو رحلة ترشيح كاملة</p>
              <h2 className="text-xl font-bold text-ink md:text-2xl">{currentTitle(page)}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-steel md:flex">
                <Search className="h-4 w-4" />
                <span>بحث سريع</span>
              </div>
              <button onClick={nextDemoStep} className="btn-primary">
                <Workflow className="h-4 w-4" />
                تشغيل الديمو خطوة بخطوة
              </button>
              <button onClick={() => notify("تم حفظ الإجراء في سجل الحركة")} className="btn">
                <Bell className="h-4 w-4" />
                إشعار
              </button>
            </div>
          </div>
          <div className="mt-4">
            <StatusStrip cycle={cycle} stats={stats} />
            <ProgressBar value={Math.round((stage / (stages.length - 1)) * 100)} label="نسبة اكتمال دورة الترشيح" />
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto lg:hidden">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => setPage(item.page)}
                className={`shrink-0 rounded px-3 py-2 text-sm ${page === item.page ? "bg-ink text-white" : "bg-slate-100 text-slate-700"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        {toast && (
          <div className="fixed left-4 top-4 z-40 rounded border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-emerald-700 shadow-soft">
            {toast}
          </div>
        )}

        <section className="p-4 md:p-8">
          {page === "cycle" && (
            <CyclePage
              cycle={cycle}
              stage={stage}
              candidates={candidates}
              scores={scores}
              totalSeats={totalSeats}
              usedSeats={usedSeats}
              onNext={nextDemoStep}
              onClose={closeRegistration}
              onAdd={addCandidate}
              onScreen={approveScreening}
              onScore={runScoring}
              onCommittee={approveCommittee}
              onDepartmentApprove={approveByDepartmentSeats}
              onClearance={completeClearance}
              onDecision={issueDecision}
              onNotify={sendNotifications}
            />
          )}
          {page === "dashboard" && <Dashboard candidates={candidates} scores={scores} totalSeats={totalSeats} cycle={cycle} />}
          {page === "programs" && <Programs onAction={notify} totalSeats={totalSeats} />}
          {page === "candidates" && (
            <Candidates candidates={candidates} cycleStatus={cycle.status} onAdd={addCandidate} onAction={notify} onOpen={(id) => { setSelectedCandidateId(id); setPage("profile"); }} />
          )}
          {page === "profile" && <Profile candidate={selectedCandidate} onAction={notify} />}
          {page === "eligibility" && <Eligibility candidates={candidates} candidate={selectedCandidate} onAction={approveScreening} />}
          {page === "scoring" && <Scoring scores={scores.filter((c) => ["مستوفي", "مؤهل للمقابلة", "مناسب بعد المقابلة", "احتياطي", "معتمد من الإدارة", "معتمد نهائياً"].includes(c.status))} onAction={runScoring} />}
          {page === "committee" && <Committee scores={scores} candidates={candidates} onCommittee={approveCommittee} onDepartmentApprove={approveByDepartmentSeats} />}
          {page === "security" && <SecurityFlow candidates={candidates} onAction={completeClearance} />}
          {page === "approval" && <Approval cycle={cycle} scores={scores} onAction={issueDecision} />}
          {page === "notifications" && <Notifications candidates={candidates} onAction={sendNotifications} />}
          {page === "reports" && <Reports onAction={notify} />}
          {page === "roles" && <Roles />}
          {page === "workflow" && <WorkflowPage stage={stage} focus={workflowFocus} setFocus={setWorkflowFocus} cycle={cycle} candidates={candidates} />}
        </section>
      </main>

      {decisionOpen && (
        <DecisionModal
          cycle={cycle}
          approvedCount={candidates.filter((candidate) => candidate.status === "معتمد نهائياً").length}
          onClose={() => setDecisionOpen(false)}
          onNotify={sendNotifications}
          onToast={notify}
        />
      )}
    </div>
  );
}

function currentTitle(page: Page) {
  return navItems.find((item) => item.page === page)?.label ?? "النظام";
}

function scoreOf(candidate: Candidate) {
  return Math.round(
    candidate.performance * 0.15 +
      Math.min(candidate.serviceYears * 8, 100) * 0.1 +
      candidate.language * 0.1 +
      candidate.fit * 0.15 +
      candidate.courses * 0.1 +
      candidate.interview * 0.2 +
      candidate.exam * 0.2,
  );
}

function requirementsDone(candidate: Candidate) {
  return candidate.security === "معتمد" && (candidate.finance === "مكتمل" || candidate.finance === "غير مطلوب");
}

function cycleStats(candidates: Candidate[], totalSeats: number) {
  return {
    totalSeats,
    totalCandidates: candidates.length,
    eligible: candidates.filter((c) => ["مستوفي", "مؤهل للمقابلة", "مناسب بعد المقابلة", "معتمد من الإدارة", "احتياطي", "معتمد نهائياً"].includes(c.status)).length,
    approved: candidates.filter((c) => c.status === "معتمد نهائياً").length,
  };
}

function Badge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center rounded px-2.5 py-1 text-xs font-semibold ring-1 ${statusClass[status] ?? "bg-slate-100 text-slate-700 ring-slate-200"}`}>
      {status}
    </span>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded border border-slate-200 bg-white shadow-soft ${className}`}>{children}</div>;
}

function SectionTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h3 className="text-lg font-bold text-ink">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-steel">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function StatusStrip({ cycle, stats }: { cycle: Cycle; stats: ReturnType<typeof cycleStats> }) {
  const items = [
    ["حالة الدورة", <Badge status={cycle.status} />],
    ["فتح التسجيل", cycle.openDate],
    ["إغلاق التسجيل", cycle.closeDate],
    ["إجمالي المقاعد", stats.totalSeats],
    ["إجمالي المرشحين", stats.totalCandidates],
    ["المستوفون", stats.eligible],
    ["المعتمدون", stats.approved],
  ];
  return (
    <div className="grid gap-2 md:grid-cols-4 xl:grid-cols-7">
      {items.map(([label, value]) => (
        <div key={String(label)} className="rounded border border-slate-200 bg-slate-50 px-3 py-2">
          <p className="text-xs text-steel">{label}</p>
          <div className="mt-1 text-sm font-bold text-ink">{value}</div>
        </div>
      ))}
    </div>
  );
}

function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="mt-3">
      <div className="mb-1 flex justify-between text-xs font-semibold text-ink">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded bg-slate-100">
        <div className="h-full rounded bg-success transition-all" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function CyclePage(props: {
  cycle: Cycle;
  stage: number;
  candidates: Candidate[];
  scores: (Candidate & { finalScore: number })[];
  totalSeats: number;
  usedSeats: number;
  onNext: () => void;
  onClose: () => void;
  onAdd: (department: string) => void;
  onScreen: () => void;
  onScore: () => void;
  onCommittee: () => void;
  onDepartmentApprove: () => void;
  onClearance: () => void;
  onDecision: () => void;
  onNotify: () => void;
}) {
  const current = stages[props.stage];
  return (
    <div className="space-y-6">
      <Card className="p-5">
        <SectionTitle
          title="دورة الترشيح"
          subtitle="القصة التشغيلية من تخطيط الدورة حتى تبليغ المرشحين"
          action={<button className="btn-primary" onClick={props.onNext}>المرحلة التالية</button>}
        />
        <Timeline stage={props.stage} />
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="p-5">
          <SectionTitle title={current} subtitle={props.cycle.name} action={<Badge status={props.cycle.status} />} />
          <StagePanel {...props} />
        </Card>
        <Card className="p-5">
          <SectionTitle title="ملخص حي للدورة" subtitle="يتغير مع تشغيل الديمو خطوة بخطوة" />
          <div className="grid gap-3 md:grid-cols-3">
            {[
              ["المقاعد الإجمالية", props.totalSeats],
              ["المقاعد المستخدمة", props.usedSeats],
              ["المقاعد المتبقية", Math.max(props.totalSeats - props.usedSeats, 0)],
              ["المرشحون", props.candidates.length],
              ["ملفات ناقصة", props.candidates.filter((c) => c.completion < 90).length],
              ["معتمدون من الإدارة", props.candidates.filter((c) => ["معتمد من الإدارة", "معتمد نهائياً"].includes(c.status)).length],
            ].map(([label, value]) => (
              <div key={String(label)} className="rounded border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm text-steel">{label}</p>
                <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <DataTable
              headers={["الإدارة", "المقاعد", "المرشحون", "المتبقي"]}
              rows={departments.map((department) => {
                const count = props.candidates.filter((c) => c.department === department.name).length;
                return [department.name, department.seats, count, Math.max(department.seats - count, 0)];
              })}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}

function Timeline({ stage }: { stage: number }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {stages.map((item, index) => (
        <div key={item} className={`rounded border p-4 ${index === stage ? "border-blue-300 bg-blue-50" : index < stage ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-slate-50"}`}>
          <div className="mb-2 flex items-center justify-between">
            <span className={`grid h-8 w-8 place-items-center rounded text-sm font-bold ${index <= stage ? "bg-ink text-white" : "bg-slate-200 text-slate-600"}`}>{index + 1}</span>
            <Badge status={index < stage ? "مكتملة" : index === stage ? "جارية" : "لم تبدأ"} />
          </div>
          <p className="font-bold text-ink">{item}</p>
        </div>
      ))}
    </div>
  );
}

function StagePanel(props: Parameters<typeof CyclePage>[0]) {
  const missingDepartments = departments.filter((d) => props.candidates.filter((c) => c.department === d.name).length < d.seats).map((d) => d.name);
  if (props.stage <= 1) {
    return (
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["اسم الدورة", props.cycle.name],
            ["السنة", props.cycle.year],
            ["نوع البرامج", props.cycle.programTypes],
            ["فتح التسجيل", props.cycle.openDate],
            ["إغلاق التسجيل", props.cycle.closeDate],
            ["الإدارات المشاركة", departments.map((d) => d.name).join("، ")],
          ].map(([label, value]) => <Info key={label} label={label} value={value} />)}
        </div>
        <DataTable headers={["الإدارة", "المقاعد المخصصة"]} rows={departments.map((d) => [d.name, d.seats])} />
      </div>
    );
  }
  if (props.stage <= 3) {
    return (
      <div className="space-y-4">
        <div className="rounded border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm text-steel">الوقت المتبقي لإغلاق التسجيل</p>
          <p className="mt-1 text-3xl font-bold text-ink">12 يوم 08 ساعة 30 دقيقة</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {departments.map((department) => (
            <button key={department.name} className="btn" onClick={() => props.onAdd(department.name)}>
              <Plus className="h-4 w-4" />
              إضافة مرشح - {department.name}
            </button>
          ))}
          <button className="btn-primary" onClick={props.onClose}>إغلاق التسجيل</button>
        </div>
        <DataTable
          headers={["المرشح", "الإدارة", "الحالة", "اكتمال الملف"]}
          rows={props.candidates.slice(0, 8).map((c) => [c.name, c.department, <Badge status={c.status} />, <Progress value={c.completion} />])}
        />
      </div>
    );
  }
  if (props.stage === 4) {
    return (
      <div className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <Info label="الإدارات التي لم تستكمل الترشيح" value={missingDepartments.join("، ") || "لا يوجد"} />
          <Info label="المرشحون ذوو الملفات الناقصة" value={`${props.candidates.filter((c) => c.completion < 90).length} مرشح`} />
        </div>
        <button className="btn-primary" onClick={props.onScreen}>بدء الفرز واعتماد النتائج</button>
      </div>
    );
  }
  if (props.stage === 5) {
    return (
      <div className="space-y-4">
        <CandidateChecklist candidate={props.candidates[0]} />
        <button className="btn-primary" onClick={props.onScreen}>اعتماد الفرز</button>
      </div>
    );
  }
  if (props.stage === 6) {
    return (
      <div className="space-y-4">
        <button className="btn-primary" onClick={props.onScore}>احتساب درجات الاختبارات والمقابلات</button>
        <DataTable
          headers={["الترتيب", "المرشح", "الحالة", "الدرجة"]}
          rows={props.scores.filter((c) => ["مستوفي", "مؤهل للمقابلة", "مناسب بعد المقابلة", "احتياطي", "معتمد من الإدارة"].includes(c.status)).slice(0, 10).map((c, index) => [index + 1, c.name, <Badge status={c.status} />, `${c.finalScore}%`])}
        />
      </div>
    );
  }
  if (props.stage === 7) {
    return (
      <div className="space-y-4">
        <textarea className="input min-h-24" placeholder="ملاحظات لجنة المقابلة" />
        <button className="btn-primary" onClick={props.onCommittee}>اعتماد المرشحين المناسبين</button>
      </div>
    );
  }
  if (props.stage === 8) {
    return (
      <div className="space-y-4">
        <DepartmentSeatCounters candidates={props.candidates} />
        <button className="btn-primary" onClick={props.onDepartmentApprove}>اعتماد حسب أعلى الدرجات</button>
        <DataTable
          headers={["المرشح المناسب", "الإدارة", "درجة المقابلة", "الدرجة النهائية", "الحالة"]}
          rows={props.scores.filter((c) => ["مناسب بعد المقابلة", "معتمد من الإدارة", "احتياطي"].includes(c.status)).map((c) => [c.name, c.department, `${c.interview}%`, `${c.finalScore}%`, <Badge status={c.status} />])}
        />
      </div>
    );
  }
  if (props.stage === 9) {
    return (
      <div className="space-y-4">
        <DataTable
          headers={["المعتمد من الإدارة", "التزكية الأمنية", "الارتباط المالي", "جاهز للاعتماد"]}
          rows={props.candidates.filter((c) => c.status === "معتمد من الإدارة").map((c) => [c.name, <Badge status={c.security} />, <Badge status={c.finance} />, requirementsDone(c) ? "نعم" : "لا"])}
        />
        <button className="btn-primary" onClick={props.onClearance}>استكمال المتطلبات</button>
      </div>
    );
  }
  if (props.stage === 10) {
    return (
      <div className="space-y-4">
        <Info label="حالة الاعتماد النهائي" value="القائمة جاهزة للاعتماد بعد اكتمال التزكية والارتباط المالي" />
        <DataTable
          headers={["المرشح", "الإدارة", "المتطلبات", "الحالة"]}
          rows={props.candidates.filter((c) => c.status === "معتمد من الإدارة").map((c) => [c.name, c.department, requirementsDone(c) ? "مكتملة" : "غير مكتملة", <Badge status={c.status} />])}
        />
      </div>
    );
  }
  if (props.stage === 11) {
    return <button className="btn-primary" onClick={props.onDecision}>إصدار القرار والتبليغ</button>;
  }
  return (
    <div className="space-y-4">
      <DataTable
        headers={["المرشح", "حالة التبليغ"]}
        rows={props.candidates.filter((c) => c.status === "معتمد نهائياً").map((c) => [c.name, <Badge status={c.notification} />])}
      />
      <button className="btn-primary" onClick={props.onNotify}>إرسال الإشعارات</button>
    </div>
  );
}

function Dashboard({ candidates, scores, totalSeats, cycle }: { candidates: Candidate[]; scores: (Candidate & { finalScore: number })[]; totalSeats: number; cycle: Cycle }) {
  const stats = [
    ["حالة الدورة", cycle.status, Workflow],
    ["عدد المقاعد", totalSeats, Layers3],
    ["عدد المرشحين", candidates.length, Users],
    ["المستوفون", candidates.filter((c) => ["مستوفي", "مؤهل للمقابلة", "مناسب بعد المقابلة", "معتمد من الإدارة", "احتياطي", "معتمد نهائياً"].includes(c.status)).length, CheckCircle2],
    ["الملفات الناقصة", candidates.filter((c) => c.completion < 90).length, Flag],
    ["المعتمدون نهائياً", candidates.filter((c) => c.status === "معتمد نهائياً").length, BadgeCheck],
  ] as const;
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stats.map(([label, value, Icon]) => (
          <Card key={label} className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-steel">{label}</p>
                <p className="mt-2 text-2xl font-bold text-ink">{value}</p>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded bg-blue-50 text-ink"><Icon className="h-6 w-6" /></div>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-5">
          <SectionTitle title="توزيع المرشحين حسب الحالة" />
          <div className="space-y-4">
            {["مسجل", "ملف غير مكتمل", "مستوفي", "مناسب بعد المقابلة", "معتمد من الإدارة", "احتياطي", "معتمد نهائياً", "مستبعد"].map((status) => {
              const count = candidates.filter((c) => c.status === status).length;
              return <Distribution key={status} label={status} count={count} total={candidates.length} />;
            })}
          </div>
        </Card>
        <Card className="p-5">
          <SectionTitle title="آخر الإجراءات" />
          {["تم تحديث شريط حالة الدورة", "تم تجهيز بيانات 18 مرشحاً", "تم ربط المقاعد بالإدارات", "تم تفعيل الديمو خطوة بخطوة"].map((item, index) => (
            <div key={item} className="mb-3 flex gap-3 rounded border border-slate-100 bg-slate-50 p-3">
              <History className="mt-0.5 h-4 w-4 text-ink" />
              <div><p className="text-sm font-medium">{item}</p><p className="text-xs text-steel">قبل {index + 1} ساعة</p></div>
            </div>
          ))}
        </Card>
      </div>
      <Card className="p-5">
        <SectionTitle title="أعلى المرشحين حسب المفاضلة" />
        <DataTable headers={["الترتيب", "الاسم", "الإدارة", "الحالة", "الدرجة"]} rows={scores.slice(0, 8).map((c, i) => [i + 1, c.name, c.department, <Badge status={c.status} />, `${c.finalScore}%`])} />
      </Card>
    </div>
  );
}

function Programs({ onAction, totalSeats }: { onAction: (message: string) => void; totalSeats: number }) {
  return (
    <div className="space-y-6">
      <Card className="p-5">
        <SectionTitle title="برامج الدورة" subtitle={`مرتبطة بدورة ترشيح 2026 وإجمالي مقاعدها ${totalSeats}`} action={<button className="btn-primary" onClick={() => onAction("تم إنشاء برنامج تجريبي بحالة مسودة")}><Plus className="h-4 w-4" />إنشاء برنامج</button>} />
        <DataTable headers={["اسم البرنامج", "النوع", "الجهة", "التخصص", "المقاعد", "بداية البرنامج", "نهاية التقديم", "الحالة"]} rows={programs.map((p) => [p[0], p[1], p[2], p[3], p[4], p[5], p[6], <Badge status={p[7]} />])} />
      </Card>
    </div>
  );
}

function Candidates({ candidates, cycleStatus, onAdd, onAction, onOpen }: { candidates: Candidate[]; cycleStatus: string; onAdd: (department: string) => void; onAction: (message: string) => void; onOpen: (id: number) => void }) {
  return (
    <Card className="p-5">
      <SectionTitle
        title="رفع المرشحين من الإدارات"
        subtitle={cycleStatus === "التسجيل مفتوح" ? "يمكن الإضافة ضمن المقاعد المخصصة فقط" : "الإضافة متوقفة حتى تكون حالة الدورة التسجيل مفتوح"}
        action={<div className="flex flex-wrap gap-2"><button className="btn-primary" onClick={() => onAdd("العمليات")}><Plus className="h-4 w-4" />إضافة مرشح</button><button className="btn" onClick={() => onAction("تم رفع ملف مرفقات تجريبي")}><Upload className="h-4 w-4" />رفع ملف مرفقات</button></div>}
      />
      <DataTable headers={["الاسم", "الرقم", "الرتبة", "الإدارة", "المؤهل", "التخصص", "سنوات الخدمة", "تقييم الأداء", "حالة الطلب", "اكتمال الملف", ""]} rows={candidates.map((c) => [c.name, c.employeeNo, c.rank, c.department, c.degree, c.major, c.serviceYears, `${c.performance}%`, <Badge status={c.status} />, <Progress value={c.completion} />, <button className="btn-small" onClick={() => onOpen(c.id)}>عرض التفاصيل</button>])} />
    </Card>
  );
}

function Profile({ candidate, onAction }: { candidate: Candidate; onAction: (message: string) => void }) {
  const tabs: [string, string[]][] = [
    ["البيانات الأساسية", ["الاسم الرباعي", candidate.name, "تاريخ الميلاد", "1990-04-18", "الرقم العسكري أو الوظيفي", candidate.employeeNo]],
    ["البيانات الوظيفية والخدمية", ["الرتبة أو المرتبة", candidate.rank, "الجهة", candidate.department, "سنوات الخدمة", `${candidate.serviceYears} سنوات`]],
    ["المؤهلات العلمية", ["المؤهل العلمي", candidate.degree, "التخصص", candidate.major, "المعدل", "4.62 من 5", "سنة التخرج", "2016"]],
    ["الاختبارات والقدرات", ["IELTS / TOEFL / STEP", `${candidate.language}%`, "الاختبار أو تقييم الكفاءات", `${candidate.exam}%`, "ملاءمة التخصص", `${candidate.fit}%`]],
    ["الدورات والخبرات", ["الدورات السابقة", "قيادة فرق، تحليل بيانات، إدارة مشاريع", "الخبرات", "إشراف وتشغيل وتطوير مؤسسي"]],
    ["المرفقات", ["خطابات التوصية", "مرفقان", "شهادة المؤهل", candidate.completion >= 90 ? "مقبولة" : "تحتاج استكمال", "السيرة الذاتية", "مرفوعة"]],
    ["سجل الحركة", ["آخر إجراء", candidate.status, "منفذ الإجراء", "هيئة التدريب", "التاريخ", "2026-05-19"]],
  ];
  const [tab, setTab] = useState(tabs[0][0]);
  const active = tabs.find(([label]) => label === tab) ?? tabs[0];
  return (
    <Card className="p-5">
      <SectionTitle title={`ملف المرشح: ${candidate.name}`} subtitle="كل بيانات المرشح ضمن دورة الترشيح" action={<Badge status={candidate.status} />} />
      <div className="mb-5 flex gap-2 overflow-x-auto border-b border-slate-200 pb-3">
        {tabs.map(([label]) => <button key={label} onClick={() => setTab(label)} className={`shrink-0 rounded px-3 py-2 text-sm ${tab === label ? "bg-ink text-white" : "bg-slate-100 text-slate-700"}`}>{label}</button>)}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {chunkPairs(active[1] as string[]).map(([label, value]) => <Info key={label} label={label} value={value} />)}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button className="btn-primary" onClick={() => onAction("تم حفظ مراجعة ملف المرشح")}><FileCheck2 className="h-4 w-4" />حفظ المراجعة</button>
        <button className="btn" onClick={() => onAction("تم إرسال طلب استكمال للمرشح")}><Send className="h-4 w-4" />طلب استكمال</button>
      </div>
    </Card>
  );
}

function Eligibility({ candidates, candidate, onAction }: { candidates: Candidate[]; candidate: Candidate; onAction: () => void }) {
  return (
    <div className="space-y-6">
      <Card className="p-5">
        <SectionTitle title="Checklist الفرز والتحقق" subtitle={candidate.name} action={<button className="btn-primary" onClick={onAction}>اعتماد الفرز</button>} />
        <CandidateChecklist candidate={candidate} />
      </Card>
      <Card className="p-5">
        <SectionTitle title="نتائج الفرز لجميع المرشحين" />
        <DataTable headers={["المرشح", "الإدارة", "اكتمال الملف", "اللغة", "سنوات الخدمة", "نتيجة الفرز"]} rows={candidates.map((c) => [c.name, c.department, <Progress value={c.completion} />, `${c.language}%`, c.serviceYears, <Badge status={screeningResult(c)} />])} />
      </Card>
    </div>
  );
}

function CandidateChecklist({ candidate }: { candidate: Candidate }) {
  const checks = [
    ["اكتمال البيانات الأساسية", candidate.completion >= 70],
    ["اكتمال المرفقات", candidate.completion >= 90],
    ["تحقق المؤهل", candidate.degree !== "دبلوم"],
    ["تحقق سنوات الخدمة", candidate.serviceYears >= 5],
    ["تحقق شرط اللغة", candidate.language >= 70],
    ["تحقق تقييم الأداء", candidate.performance >= 80],
    ["عدم وجود ملاحظات إدارية", candidate.security !== "مرفوض"],
  ] as const;
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {checks.map(([label, ok]) => (
        <div key={label} className="flex items-center justify-between rounded border border-slate-200 bg-slate-50 p-4">
          <span className="font-medium">{label}</span>
          {ok ? <CheckCircle2 className="h-5 w-5 text-success" /> : <Clock3 className="h-5 w-5 text-amber-600" />}
        </div>
      ))}
    </div>
  );
}

function Scoring({ scores, onAction }: { scores: (Candidate & { finalScore: number })[]; onAction: () => void }) {
  return (
    <div className="space-y-6">
      <Card className="p-5">
        <SectionTitle title="نموذج احتساب درجات الاختبارات والمقابلات" subtitle="الأوزان المعتمدة تعرض بوضوح أمام ملاك الأعمال" action={<button className="btn-primary" onClick={onAction}>احتساب الدرجات</button>} />
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {["تقييم الأداء 15%", "سنوات الخدمة 10%", "اللغة 10%", "ملاءمة التخصص 15%", "الدورات والخبرات 10%", "المقابلة 20%", "الاختبار أو تقييم الكفاءات 20%"].map((item) => <div key={item} className="rounded border border-slate-200 bg-slate-50 p-4 font-medium text-ink">{item}</div>)}
        </div>
      </Card>
      <Card className="p-5">
        <SectionTitle title="ترتيب المرشحين بعد الاختبارات والمقابلات" />
        <DataTable headers={["الترتيب", "المرشح", "الإدارة", "درجة المقابلة", "الدرجة النهائية", "الحالة", "توصية النظام"]} rows={scores.map((c, i) => [i + 1, c.name, c.department, `${c.interview}%`, `${c.finalScore}%`, <Badge status={c.status} />, recommendation(c.finalScore, c.status)])} />
      </Card>
    </div>
  );
}

function Committee({
  scores,
  candidates,
  onCommittee,
  onDepartmentApprove,
}: {
  scores: (Candidate & { finalScore: number })[];
  candidates: Candidate[];
  onCommittee: () => void;
  onDepartmentApprove: () => void;
}) {
  const interviewCandidates = scores.filter((c) => ["مؤهل للمقابلة", "مناسب بعد المقابلة", "معتمد من الإدارة", "احتياطي"].includes(c.status));
  return (
    <div className="space-y-6">
      <Card className="p-5">
        <SectionTitle title="لجنة المقابلة" subtitle="اللجنة تعتمد قائمة المرشحين المناسبين فقط، حتى لو تجاوز عددهم المقاعد" action={<button className="btn-primary" onClick={onCommittee}>اعتماد المرشحين المناسبين</button>} />
        <DataTable
          headers={["المرشح", "الإدارة", "درجة المقابلة", "الدرجة النهائية", "قرار اللجنة", "ملاحظات"]}
          rows={interviewCandidates.map((candidate) => [
            candidate.name,
            candidate.department,
            `${candidate.interview}%`,
            `${candidate.finalScore}%`,
            <Badge status={candidate.status} />,
            candidate.interview >= 75 && candidate.finalScore >= 70 ? "مناسب بعد المقابلة" : "دون الحد المطلوب",
          ])}
        />
      </Card>
      <Card className="p-5">
        <SectionTitle title="اعتماد الإدارة المعنية حسب المقاعد" subtitle="تعتمد كل إدارة أعلى المرشحين درجة حتى اكتمال مقاعدها، والبقية احتياط" action={<button className="btn-primary" onClick={onDepartmentApprove}>اعتماد حسب أعلى الدرجات</button>} />
        <DepartmentSeatCounters candidates={candidates} />
        <div className="mt-5">
          <DataTable
            headers={["الترتيب داخل الإدارة", "المرشح", "الإدارة", "درجة المقابلة", "الدرجة النهائية", "الحالة"]}
            rows={departmentRankedRows(scores)}
          />
        </div>
      </Card>
    </div>
  );
}

function SecurityFlow({ candidates, onAction }: { candidates: Candidate[]; onAction: () => void }) {
  const finalists = candidates.filter((c) => ["معتمد من الإدارة", "معتمد نهائياً"].includes(c.status));
  return (
    <Card className="p-5">
      <SectionTitle title="التزكية الأمنية والارتباط المالي" subtitle="تطبق على المرشحين المعتمدين من الإدارة فقط" action={<button className="btn-primary" onClick={onAction}>استكمال المتطلبات</button>} />
      <DataTable headers={["المرشح", "التزكية الأمنية", "الارتباط المالي", "جاهز للاعتماد"]} rows={finalists.map((c) => [c.name, <Badge status={c.security} />, <Badge status={c.finance} />, requirementsDone(c) ? "نعم" : "لا"])} />
    </Card>
  );
}

function Approval({ cycle, scores, onAction }: { cycle: Cycle; scores: (Candidate & { finalScore: number })[]; onAction: () => void }) {
  const finalists = scores.filter((c) => ["معتمد من الإدارة", "معتمد نهائياً"].includes(c.status));
  return (
    <Card className="p-5">
      <SectionTitle title="الاعتماد النهائي وإصدار القرار" subtitle={cycle.decisionNo ? `رقم القرار: ${cycle.decisionNo}` : "القائمة المعتمدة من الإدارات بعد اكتمال المتطلبات"} action={<button className="btn-primary" onClick={onAction}>إصدار القرار</button>} />
      <DataTable headers={["المرشح", "البرنامج", "الإدارة", "الدرجة", "الحالة", "المتطلبات"]} rows={finalists.map((c) => [c.name, programs[0][0], c.department, `${c.finalScore}%`, <Badge status={c.status} />, requirementsDone(c) ? "مكتملة" : "غير مكتملة"])} />
    </Card>
  );
}

function Notifications({ candidates, onAction }: { candidates: Candidate[]; onAction: () => void }) {
  const approved = candidates.filter((c) => c.status === "معتمد نهائياً");
  return (
    <Card className="p-5">
      <SectionTitle title="تبليغ المرشحين" subtitle="إرسال إشعارات للمرشحين المعتمدين نهائياً" action={<button className="btn-primary" onClick={onAction}>إرسال الإشعارات</button>} />
      <DataTable headers={["المرشح", "الإدارة", "حالة التبليغ"]} rows={approved.map((c) => [c.name, c.department, <Badge status={c.notification} />])} />
    </Card>
  );
}

function Reports({ onAction }: { onAction: (message: string) => void }) {
  const reports = ["تقرير المرشحين حسب البرنامج", "تقرير المستوفين وغير المستوفين", "تقرير ترتيب المرشحين", "تقرير أسباب الاستبعاد", "تقرير المقاعد المتاحة والمشغولة", "تقرير حالة كل مرشح", "تقرير سجل الإجراءات"];
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {reports.map((report) => (
        <Card key={report} className="p-5">
          <FileText className="mb-4 h-8 w-8 text-ink" />
          <h3 className="font-bold text-ink">{report}</h3>
          <p className="mt-2 text-sm text-steel">نموذج تقرير قابل للتصفية والتصدير أثناء العرض.</p>
          <button className="btn mt-4" onClick={() => onAction(`تم توليد ${report}`)}>عرض التقرير</button>
        </Card>
      ))}
    </div>
  );
}

function Roles() {
  return (
    <Card className="p-5">
      <SectionTitle title="الصلاحيات والأدوار" subtitle="مصفوفة أولية لأدوار دورة الترشيح" />
      <DataTable headers={["الدور", "الصلاحيات"]} rows={[
        ["مسؤول النظام", "كامل الصلاحيات، إدارة المستخدمين، ضبط المسارات"],
        ["مدخل بيانات", "إضافة البرامج والمرشحين ورفع المرفقات"],
        ["لجنة المقابلة", "اعتماد المرشحين المناسبين بعد المقابلة دون تقييد بعدد المقاعد"],
        ["الإدارة المعنية", "اعتماد أعلى المرشحين درجة حسب المقاعد وتحويل البقية إلى احتياط"],
        ["جهة التحقق", "مراجعة الشروط والوثائق والتزكية الأمنية"],
        ["متخذ القرار", "الاعتماد النهائي وإصدار القرار"],
        ["مشاهد فقط", "عرض التقارير والمؤشرات دون تعديل"],
      ]} />
    </Card>
  );
}

function WorkflowPage({ stage, focus, setFocus, cycle, candidates }: { stage: number; focus: number; setFocus: (index: number) => void; cycle: Cycle; candidates: Candidate[] }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card className="p-5">
        <SectionTitle title="سير العمل التفاعلي" subtitle="اضغط على أي مرحلة لعرض تفاصيلها" />
        <div className="grid gap-3 md:grid-cols-2">
          {stages.map((item, index) => {
            const state: StageState = index < stage ? "مكتملة" : index === stage ? "جارية" : index < 4 && cycle.status.includes("مغلقة") ? "متأخرة" : "لم تبدأ";
            return (
              <button key={item} onClick={() => setFocus(index)} className={`rounded border p-4 text-right transition ${focus === index ? "border-blue-400 bg-blue-50" : "border-slate-200 bg-slate-50 hover:bg-white"}`}>
                <div className="mb-2 flex items-center justify-between"><span className="font-bold text-ink">{item}</span><Badge status={state} /></div>
                <p className="text-sm text-steel">مرحلة رقم {index + 1} ضمن دورة الترشيح</p>
              </button>
            );
          })}
        </div>
      </Card>
      <Card className="p-5">
        <SectionTitle title={stages[focus]} subtitle="تفاصيل وبيانات مرتبطة بالمرحلة" />
        <div className="space-y-3">
          <Info label="حالة الدورة" value={cycle.status} />
          <Info label="عدد المرشحين المتأثرين" value={`${candidates.length} مرشح`} />
          <Info label="البيانات المرتبطة" value={workflowDescription(focus)} />
        </div>
      </Card>
    </div>
  );
}

function DecisionModal({ cycle, approvedCount, onClose, onNotify, onToast }: { cycle: Cycle; approvedCount: number; onClose: () => void; onNotify: () => void; onToast: (message: string) => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4">
      <div className="w-full max-w-lg rounded border border-slate-200 bg-white p-6 shadow-soft">
        <SectionTitle title="تم إصدار القرار" subtitle="ملخص قرار ترشيح تجريبي" action={<Badge status="تم إصدار القرار" />} />
        <div className="grid gap-3">
          <Info label="رقم القرار" value={cycle.decisionNo ?? "PG-2026-0000"} />
          <Info label="تاريخ القرار" value="19-05-2026" />
          <Info label="عدد المرشحين المعتمدين" value={`${approvedCount} مرشح`} />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <button className="btn" onClick={() => onToast("تم تجهيز ملف PDF تجريبي")}>تصدير PDF وهمي</button>
          <button className="btn-primary" onClick={onNotify}>تبليغ المرشحين</button>
          <button className="btn" onClick={onClose}>إغلاق</button>
        </div>
      </div>
    </div>
  );
}

function departmentRankedRows(scores: (Candidate & { finalScore: number })[]) {
  return departments.flatMap((department) =>
    scores
      .filter((candidate) => candidate.department === department.name && ["مناسب بعد المقابلة", "معتمد من الإدارة", "احتياطي"].includes(candidate.status))
      .sort((a, b) => b.interview - a.interview || b.finalScore - a.finalScore)
      .map((candidate, index) => [
        index + 1,
        candidate.name,
        candidate.department,
        `${candidate.interview}%`,
        `${candidate.finalScore}%`,
        <Badge status={candidate.status} />,
      ]),
  );
}

function DataTable({ headers, rows }: { headers: ReactNode[]; rows: ReactNode[][] }) {
  if (rows.length === 0) {
    return <div className="rounded border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-steel">لا توجد بيانات للعرض حالياً</div>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-separate border-spacing-0 text-sm">
        <thead><tr>{headers.map((header, index) => <th key={index} className="whitespace-nowrap border-b border-slate-200 bg-slate-50 px-3 py-3 text-right font-bold text-ink">{header}</th>)}</tr></thead>
        <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex} className="hover:bg-slate-50">{row.map((cell, cellIndex) => <td key={cellIndex} className="whitespace-nowrap border-b border-slate-100 px-3 py-3 align-middle text-slate-700">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="flex min-w-32 items-center gap-2">
      <div className="h-2 flex-1 overflow-hidden rounded bg-slate-100"><div className="h-full rounded bg-success" style={{ width: `${value}%` }} /></div>
      <span className="text-xs font-bold text-ink">{value}%</span>
    </div>
  );
}

function Distribution({ label, count, total }: { label: string; count: number; total: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm"><Badge status={label} /><span className="font-semibold text-ink">{count}</span></div>
      <div className="h-3 overflow-hidden rounded bg-slate-100"><div className="h-full rounded bg-ink" style={{ width: `${Math.max(8, (count / Math.max(total, 1)) * 100)}%` }} /></div>
    </div>
  );
}

function DepartmentSeatCounters({ candidates }: { candidates: Candidate[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {departments.map((department) => {
        const approved = candidates.filter((candidate) => candidate.department === department.name && candidate.status === "معتمد من الإدارة").length;
        const reserve = candidates.filter((candidate) => candidate.department === department.name && candidate.status === "احتياطي").length;
        return (
          <div key={department.name} className="rounded border border-slate-200 bg-slate-50 p-4">
            <h4 className="font-bold text-ink">{department.name}</h4>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <Info label="المقاعد المخصصة" value={department.seats} />
              <Info label="المعتمدون" value={approved} />
              <Info label="المتبقي" value={Math.max(department.seats - approved, 0)} />
              <Info label="الاحتياط" value={reserve} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Info({ label, value }: { label: ReactNode; value: ReactNode }) {
  return (
    <div className="rounded border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm text-steel">{label}</p>
      <div className="mt-1 font-semibold text-ink">{value}</div>
    </div>
  );
}

function screeningResult(candidate: Candidate): CandidateStatus {
  if (candidate.completion < 70 || candidate.serviceYears < 5 || candidate.language < 60 || candidate.degree === "دبلوم") return "غير مستوفي";
  if (candidate.completion < 90 || candidate.language < 70) return "يحتاج استكمال";
  return "مستوفي";
}

function recommendation(score: number, status: CandidateStatus) {
  if (["غير مستوفي", "مستبعد"].includes(status)) return "غير مستوفٍ";
  if (score >= 85) return "مرشح قوي";
  if (score >= 70) return "مرشح متوسط";
  return "غير مستوفٍ";
}

function workflowDescription(index: number) {
  return [
    "تعريف اسم الدورة والسنة ونوع البرامج وفترة التسجيل والإدارات المشاركة.",
    "توزيع المقاعد على الإدارات ومراقبة المستخدم والمتبقي.",
    "فتح التسجيل وإظهار العداد الزمني والسماح للإدارات بالرفع.",
    "رفع مرشحي الإدارات ضمن سقف المقاعد المخصصة لكل إدارة.",
    "إغلاق التسجيل ومنع الإضافة وإظهار ملخص النواقص.",
    "مراجعة Checklist لكل مرشح واعتماد نتيجة الفرز.",
    "تنفيذ الاختبارات والمقابلات واحتساب الدرجة النهائية حسب الأوزان.",
    "لجنة المقابلة تعتمد جميع المرشحين المناسبين الذين اجتازوا الحد الأدنى.",
    "الإدارة المعنية تعتمد أعلى المرشحين حسب الدرجات حتى اكتمال المقاعد والبقية احتياط.",
    "تحديث التزكية الأمنية والارتباط المالي للمعتمدين من الإدارة.",
    "مراجعة القائمة الجاهزة للاعتماد النهائي بعد اكتمال المتطلبات.",
    "إصدار رقم قرار وهمي وتبليغ المرشحين المعتمدين.",
  ][index];
}

function chunkPairs(values: string[]) {
  const pairs: [string, string][] = [];
  for (let index = 0; index < values.length; index += 2) pairs.push([values[index], values[index + 1]]);
  return pairs;
}

export default App;
