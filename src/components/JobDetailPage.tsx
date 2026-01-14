import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useMemo } from "react";

import { type Job } from "../Type";
import { getBrandLogoUrl } from "../vehicleData";

interface JobDetailPageProps {
  job: Job;
  onUpdate: (job: Job) => void;
}

const RowItem = ({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) => (
  <div className="flex items-center gap-3 text-sm">
    <span className="w-[200px] text-[#a3a3a3]">{label}</span>
    <span className="flex-1 text-[#171717]">{value || "-"}</span>
  </div>
);

const StackItem = ({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1">
    <span className="text-sm text-[#a3a3a3]">{label}</span>
    <span className="text-sm text-[#171717]">{value || "-"}</span>
  </div>
);

const Section = ({
  title,
  subtitle,
  children,
  hasBorder = true,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  hasBorder?: boolean;
}) => (
  <div
    className={`flex flex-col gap-6 py-6 md:flex-row ${
      hasBorder ? "border-b border-[#ebebeb]" : ""
    }`}
  >
    <div className="w-full md:w-[300px]">
      <h3 className="text-base text-[#171717]">{title}</h3>
      <p className="mt-1 text-sm text-[#5c5c5c]">{subtitle}</p>
    </div>
    <div className="flex-1">{children}</div>
  </div>
);

export default function JobDetailPage({ job }: JobDetailPageProps) {
  const navigate = useNavigate();

  // Get brand logo URL for display
  const brandLogoUrl = useMemo(() => {
    return getBrandLogoUrl(job.brand);
  }, [job.brand]);

  return (
    <div className="min-h-full bg-[#ebebeb] p-6 md:p-8">
      <div className="mx-auto w-full max-w-[1104px] rounded-[12px] border border-[#ebebeb] bg-white px-7 pb-7 pt-6 shadow-[0px_3px_3px_-1.5px_rgba(23,23,23,0.04),0px_1px_1px_-0.5px_rgba(23,23,23,0.04),0px_0px_0px_1px_rgba(23,23,23,0.08)]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex items-start gap-4">
              <button
                onClick={() => navigate(-1)}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#ebebeb] bg-white text-[#5c5c5c] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] transition-colors hover:bg-[#f5f5f5]"
                aria-label="ย้อนกลับ"
              >
                <ChevronLeft size={18} />
              </button>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#171717]">
                {job.stages.map((stage, idx) => {
                  const isActive = idx === job.currentStageIndex;
                  const isCompleted = stage.isCompleted;
                  return (
                    <div key={stage.id} className="flex items-center gap-2">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                          isCompleted
                            ? "bg-[#1fc16b] text-white"
                            : isActive
                            ? "bg-[#335cff] text-white"
                            : "border border-[#ebebeb] bg-white text-[#5c5c5c]"
                        }`}
                      >
                        {isCompleted ? <Check size={12} /> : idx + 1}
                      </span>
                      <span
                        className={`${
                          isCompleted || isActive
                            ? "text-[#171717]"
                            : "text-[#5c5c5c]"
                        }`}
                      >
                        {stage.name}
                      </span>
                      {idx < job.stages.length - 1 && (
                        <ChevronRight size={18} className="text-[#a3a3a3]" />
                      )}
                    </div>
                  );
                })}
              </div>

                <div className="flex items-center gap-2 text-sm">
                  <span className="text-[#5c5c5c]">สเตชั่น</span>
                  <span className="text-[#d1d1d1]">/</span>
                  <span className="text-[#171717]">
                    รายละเอียด {job.registration}
                  </span>
                </div>
              </div>
            </div>

            <div className="ml-auto">
              <button
                onClick={() => navigate(`/station/${job.id}`)}
                className="rounded-[10px] bg-[#335cff] px-4 py-2 text-sm text-white shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] transition-colors hover:bg-[#2a4fe0]"
              >
                เช็กสถานะรถ
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <Section title="รายละเอียดรถ" subtitle="ข้อมูลรถ">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center">
                      {brandLogoUrl ? (
                        <img
                          src={brandLogoUrl}
                          alt={job.brand}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span className="text-xs text-[#a3a3a3]">
                          {job.brand?.substring(0, 2)?.toUpperCase() || "-"}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm text-[#171717]">
                        {job.brand}
                      </span>
                      <span className="text-xs text-[#a3a3a3]">
                        {job.model} {job.year} {job.type}{" "}
                        {job.color === "e:HEV" ? "e:HEV" : ""}
                      </span>
                    </div>
                  </div>

                  <button className="rounded-[10px] border border-[#ebebeb] px-4 py-1.5 text-sm text-[#5c5c5c] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] transition-colors hover:bg-[#f5f5f5]">
                    แก้ไขข้อมูล
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  <RowItem label="ทะเบียนรถ" value={job.registration} />
                  <RowItem label="เลขตัวถัง" value={job.bagNumber} />
                  <RowItem label="ประเภทรถ" value={job.type} />
                  <RowItem label="ยี่ห้อ/แบรนด์" value={job.brand} />
                  <RowItem label="รุ่น" value={job.model} />
                  <RowItem label="ปี" value={job.year} />
                  <RowItem label="สี" value={job.color} />
                </div>
              </div>
            </Section>

            <Section title="รายละอียดการซ่อม" subtitle="ข้อมูลการซ่อม">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <StackItem
                  label="วันที่นำรถเข้าจอดซ่อม"
                  value={new Date(job.startDate).toLocaleDateString("en-GB")}
                />
                <StackItem
                  label="กำหนดซ่อมเสร็จ/นัดรับรถ"
                  value={new Date(job.estimatedEndDate).toLocaleDateString(
                    "en-GB"
                  )}
                />
                <StackItem
                  label="ค่าความเสียหายส่วนแรก"
                  value={`฿ ${job.excessFee.toLocaleString()}`}
                />
                <StackItem label="เจ้าหน้าที่รับรถ" value={job.receiver} />
              </div>
            </Section>

            <Section title="รายละเอียดลูกค้า" subtitle="ข้อมูลลูกค้า">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <StackItem
                  label="ชื่อ-นามสกุล"
                  value={job.customerName || "ไม่ระบุ"}
                />
                <StackItem
                  label="เบอร์โทรศัพท์"
                  value={job.customerPhone || "ไม่ระบุ"}
                />
                <StackItem
                  label="ที่อยู่"
                  value={job.customerAddress || "ไม่ระบุ"}
                />
              </div>
            </Section>

            <Section
              title="รายละเอียดการชำระเงิน"
              subtitle="ข้อมูลการชำระเงิน"
              hasBorder={false}
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <StackItem
                  label="ประเภทการชำระเงิน"
                  value={
                    job.paymentType === "Insurance"
                      ? "ประกันภัย (เคลม)"
                      : "เงินสด"
                  }
                />
                <StackItem
                  label="ชื่อบริษัทประกันภัย"
                  value={job.insuranceCompany || "-"}
                />
              </div>
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}
