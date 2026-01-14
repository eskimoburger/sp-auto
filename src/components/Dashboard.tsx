import { useNavigate } from "react-router";
import {
  ArrowUpDown,
  Calendar,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FileText,
  MoreVertical,
  Receipt,
  Search,
  Wrench,
} from "lucide-react";
import { type Job } from "../Type";

export default function Dashboard({ jobs }: { jobs: Job[] }) {
  const navigate = useNavigate();

  const getStatusStyle = (job: Job) => {
    if (job.isFinished) {
      return {
        label: "เสร็จสิ้น",
        className: "bg-emerald-50 text-emerald-600",
      };
    }
    if (job.currentStageIndex === 0) {
      return { label: "เคลม", className: "bg-blue-50 text-blue-600" };
    }
    if (job.currentStageIndex === 1) {
      return { label: "ซ่อม", className: "bg-orange-50 text-orange-600" };
    }
    return { label: "ตั้งเบิก", className: "bg-amber-50 text-amber-600" };
  };

  const totalJobs = jobs.length;
  const claimJobs = jobs.filter(
    (job) => !job.isFinished && job.currentStageIndex === 0
  ).length;
  const repairJobs = jobs.filter(
    (job) => !job.isFinished && job.currentStageIndex === 1
  ).length;
  const billingJobs = jobs.filter(
    (job) => !job.isFinished && job.currentStageIndex === 2
  ).length;
  const finishedJobs = jobs.filter((job) => job.isFinished).length;

  const summaryCards = [
    {
      label: "รถทั้งหมด",
      value: totalJobs,
      icon: Car,
      bg: "bg-blue-50",
      border: "border-blue-200",
      iconColor: "text-blue-600",
    },
    {
      label: "ขั้นตอนเคลม",
      value: claimJobs,
      icon: FileText,
      bg: "bg-rose-50",
      border: "border-rose-200",
      iconColor: "text-rose-500",
    },
    {
      label: "ขั้นตอนซ่อม",
      value: repairJobs,
      icon: Wrench,
      bg: "bg-orange-50",
      border: "border-orange-200",
      iconColor: "text-orange-500",
    },
    {
      label: "ขั้นตอนตั้งเบิก",
      value: billingJobs,
      icon: Receipt,
      bg: "bg-amber-50",
      border: "border-amber-200",
      iconColor: "text-amber-500",
    },
    {
      label: "รถที่เสร็จสิ้น",
      value: finishedJobs,
      icon: CheckCircle2,
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      iconColor: "text-emerald-600",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <section className="bg-white rounded-[10px] shadow-[0px_3px_3px_-1.5px_rgba(23,23,23,0.04),0px_1px_1px_-0.5px_rgba(23,23,23,0.04),0px_0px_0px_1px_rgba(23,23,23,0.08)] px-7 py-5">
        <h1 className="text-[20px] leading-7 font-medium text-slate-900">
          แดชบอร์ด
        </h1>
      </section>

      <section className="bg-white rounded-[10px] px-6 py-6 flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row items-end gap-3">
            <div className="w-full max-w-[300px]">
              <label className="text-[14px] leading-5 font-medium text-slate-900">
                ค้นหา
              </label>
              <div className="mt-1 flex items-center gap-2 border border-slate-200 rounded-[10px] px-3 py-2 shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  className="w-full text-[14px] leading-5 text-slate-500 placeholder:text-slate-400 focus:outline-none"
                  placeholder="ค้นหาทะเบียนรถ / เลขตัวถัง"
                />
              </div>
            </div>

            <div className="flex-1 w-full">
              <label className="text-[14px] leading-5 font-medium text-slate-900">
                ประเภทรถ
              </label>
              <button className="mt-1 w-full flex items-center justify-between border border-slate-200 rounded-[10px] px-3 py-2 text-[14px] leading-5 text-slate-600 shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]">
                ทั้งหมด
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>
            </div>

            <div className="flex-1 w-full">
              <label className="text-[14px] leading-5 font-medium text-slate-900">
                เลือกวันที่
              </label>
              <button className="mt-1 w-full flex items-center justify-between border border-slate-200 rounded-[10px] px-3 py-2 text-[14px] leading-5 text-slate-600 shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]">
                10/10/2025 - 11/10/2025
                <Calendar className="h-4 w-4 text-slate-400" />
              </button>
            </div>

            <button className="w-full lg:w-[120px] flex items-center justify-center gap-2 rounded-[10px] bg-blue-600 text-white text-[14px] leading-5 font-medium px-3 py-2">
              <Search className="h-4 w-4" />
              ค้นหา
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
            {summaryCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="flex items-center gap-3 border border-slate-200 rounded-[10px] bg-white shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] p-3"
                >
                  <div
                    className={`flex items-center justify-center rounded-full border ${card.bg} ${card.border} h-9 w-9`}
                  >
                    <Icon className={`h-4 w-4 ${card.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-[14px] leading-5 font-medium text-slate-900">
                      {card.label}
                    </p>
                    <p className="text-[16px] leading-6 font-medium text-slate-600">
                      {card.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <p className="text-[16px] leading-6 font-medium text-slate-900 mb-3">
              รายการรถในอู่
            </p>
            <div className="overflow-x-auto border border-slate-200 rounded-[10px]">
              <table className="min-w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-slate-500">
                      <div className="flex items-center gap-2">
                        ทะเบียนรถ <ArrowUpDown className="h-3 w-3" />
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-slate-500">
                      <div className="flex items-center gap-2">
                        ชื่อ-นามสกุล <ArrowUpDown className="h-3 w-3" />
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-slate-500">
                      เบอร์โทรศัพท์
                    </th>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-slate-500">
                      ประเภทรถ
                    </th>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-slate-500">
                      สถานะ
                    </th>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-slate-500">
                      <div className="flex items-center gap-2">
                        วันที่เข้าจอดซ่อม <ArrowUpDown className="h-3 w-3" />
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-slate-500">
                      <div className="flex items-center gap-2">
                        วันที่นัดรับรถ <ArrowUpDown className="h-3 w-3" />
                      </div>
                    </th>
                    <th className="px-4 py-3 text-right text-[14px] font-medium text-slate-500">
                      &nbsp;
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-4 py-12 text-center text-slate-400"
                      >
                        ไม่มีรายการรถในระบบ
                      </td>
                    </tr>
                  ) : (
                    jobs.map((job) => {
                      const status = getStatusStyle(job);
                      return (
                        <tr
                          key={job.id}
                          className="border-t border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                          onClick={() => navigate(`/job/${job.id}`)}
                        >
                          <td className="px-4 py-3 text-[14px] font-medium text-slate-900">
                            {job.registration}
                          </td>
                          <td className="px-4 py-3 text-[14px] text-slate-900">
                            {job.customerName || "ไม่ระบุชื่อ"}
                          </td>
                          <td className="px-4 py-3 text-[14px] text-slate-600">
                            {job.customerPhone || "-"}
                          </td>
                          <td className="px-4 py-3 text-[14px] text-slate-900">
                            {job.type}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[12px] leading-4 font-medium ${status.className}`}
                            >
                              {status.label}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[14px] text-slate-900">
                            {new Date(job.startDate).toLocaleDateString("th-TH")}
                          </td>
                          <td className="px-4 py-3 text-[14px] text-slate-900">
                            {job.estimatedEndDate
                              ? new Date(
                                  job.estimatedEndDate
                                ).toLocaleDateString("th-TH")
                              : "-"}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button className="rounded-md p-1 text-slate-500 hover:text-slate-700">
                              <MoreVertical className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-slate-500">
          <button className="rounded-lg p-1">
            <ChevronsLeft className="h-4 w-4" />
          </button>
          <button className="rounded-lg p-1">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {["1", "2", "3", "4", "5", "...", "16"].map((page) => (
              <span
                key={page}
                className={`min-w-[32px] rounded-lg border border-slate-200 px-2 py-1 text-center text-[14px] ${
                  page === "2" ? "bg-slate-100" : "bg-white"
                }`}
              >
                {page}
              </span>
            ))}
          </div>
          <button className="rounded-lg p-1">
            <ChevronRight className="h-4 w-4" />
          </button>
          <button className="rounded-lg p-1">
            <ChevronsRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
