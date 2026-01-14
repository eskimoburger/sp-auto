import {
  ArrowUpDown,
  ChevronDown,
  MoreVertical,
  Search,
} from "lucide-react";
import type { Job } from "../Type";

const getStatusStyle = (job: Job) => {
  if (job.isFinished) {
    return {
      label: "เสร็จสิ้น",
      className: "bg-[#ecfdf3] text-[#1fc16b]",
    };
  }
  if (job.currentStageIndex === 0) {
    return { label: "เคลม", className: "bg-[#ebf1ff] text-[#335cff]" };
  }
  if (job.currentStageIndex === 1) {
    return { label: "ซ่อม", className: "bg-[#fff3eb] text-[#fa7319]" };
  }
  return { label: "ตั้งเบิก", className: "bg-[#fffaeb] text-[#f6b51e]" };
};

const formatDate = (value?: string) => {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("th-TH");
};

export default function StationListPage({ jobs }: { jobs: Job[] }) {
  return (
    <div className="flex flex-col gap-6">
      <section className="bg-white rounded-[10px] shadow-[0px_3px_3px_-1.5px_rgba(23,23,23,0.04),0px_1px_1px_-0.5px_rgba(23,23,23,0.04),0px_0px_0px_1px_rgba(23,23,23,0.08)] px-7 py-5">
        <h1 className="text-[20px] leading-7 font-medium text-slate-900">
          สเตชั่น
        </h1>
      </section>

      <section className="bg-white rounded-[10px] px-6 py-6 flex flex-col gap-6">
        <p className="text-[16px] leading-6 text-[#5c5c5c]">
          ระบุรายละเอียดการรับรถใหม่
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="w-full max-w-[300px]">
            <div className="flex h-10 items-center gap-2 rounded-[10px] border border-[#ebebeb] bg-white px-3 shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]">
              <Search className="h-4 w-4 text-[#a3a3a3]" />
              <input
                type="text"
                placeholder="ค้นหาทะเบียนรถ / เลขตัวถัง"
                className="w-full text-[14px] leading-5 text-[#5c5c5c] placeholder:text-[#a3a3a3] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center justify-end gap-4 sm:w-auto">
            <button
              type="button"
              className="flex h-10 items-center gap-2 rounded-[10px] border border-[#ebebeb] bg-white px-3 text-[14px] leading-5 text-[#5c5c5c] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]"
            >
              ประเภทรถ
              <ChevronDown className="h-4 w-4 text-[#a3a3a3]" />
            </button>
            <button
              type="button"
              className="flex h-10 items-center gap-2 rounded-[10px] border border-[#ebebeb] bg-white px-3 text-[14px] leading-5 text-[#5c5c5c] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]"
            >
              สถานะ
              <ChevronDown className="h-4 w-4 text-[#a3a3a3]" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full table-fixed">
            <thead>
              <tr className="bg-[#f7f7f7]">
                <th className="w-[120px] px-3 py-2 text-left text-[14px] leading-5 font-normal text-[#5c5c5c]">
                  ทะเบียนรถ
                </th>
                <th className="px-3 py-2 text-left text-[14px] leading-5 font-normal text-[#5c5c5c]">
                  <span className="flex items-center gap-2">
                    ชื่อ-นามสกุล
                    <ArrowUpDown className="h-3 w-3 text-[#a3a3a3]" />
                  </span>
                </th>
                <th className="w-[120px] px-3 py-2 text-left text-[14px] leading-5 font-normal text-[#5c5c5c]">
                  เบอร์โทรศัพท์
                </th>
                <th className="w-[120px] px-3 py-2 text-left text-[14px] leading-5 font-normal text-[#5c5c5c]">
                  ประเภทรถ
                </th>
                <th className="w-[100px] px-3 py-2 text-left text-[14px] leading-5 font-normal text-[#5c5c5c]">
                  สถานะ
                </th>
                <th className="px-3 py-2 text-left text-[14px] leading-5 font-normal text-[#5c5c5c]">
                  <span className="flex items-center gap-2">
                    วันที่นำรถเข้าจอดซ่อม
                    <ArrowUpDown className="h-3 w-3 text-[#a3a3a3]" />
                  </span>
                </th>
                <th className="px-3 py-2 text-left text-[14px] leading-5 font-normal text-[#5c5c5c]">
                  <span className="flex items-center gap-2">
                    วันที่นัดรับรถ
                    <ArrowUpDown className="h-3 w-3 text-[#a3a3a3]" />
                  </span>
                </th>
                <th className="w-[64px] px-3 py-2 text-right text-[14px] leading-5 font-normal text-[#5c5c5c]">
                  &nbsp;
                </th>
              </tr>
            </thead>
            <tbody>
              {jobs.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-3 py-10 text-center text-[14px] text-[#a3a3a3]"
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
                      className="border-t border-[#ebebeb] text-[#171717]"
                    >
                      <td className="px-3 py-3 text-[14px] leading-5 font-medium">
                        {job.registration}
                      </td>
                      <td className="px-3 py-3 text-[14px] leading-5 font-medium">
                        {job.customerName || "-"}
                      </td>
                      <td className="px-3 py-3 text-[14px] leading-5 font-medium">
                        {job.customerPhone || "-"}
                      </td>
                      <td className="px-3 py-3 text-[14px] leading-5 font-medium">
                        {job.type}
                      </td>
                      <td className="px-3 py-3 text-[14px] leading-5 font-medium">
                        <span
                          className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[12px] leading-4 font-medium ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-[14px] leading-5 font-medium">
                        {formatDate(job.startDate)}
                      </td>
                      <td className="px-3 py-3 text-[14px] leading-5 font-medium">
                        {formatDate(job.estimatedEndDate)}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <button
                          type="button"
                          className="rounded-[6px] p-1 text-[#5c5c5c] hover:text-[#171717]"
                          aria-label="การดำเนินการ"
                        >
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
      </section>
    </div>
  );
}
