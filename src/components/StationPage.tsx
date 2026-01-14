import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  SkipForward,
} from "lucide-react";
import type { Job, StepStatus } from "../Type";
import { getBrandLogoUrl } from "../vehicleData";

interface StationPageProps {
  job: Job;
  onUpdateStep: (
    stageIdx: number,
    stepId: string,
    status: StepStatus,
    employee: string
  ) => void;
}

export default function StationPage({ job, onUpdateStep }: StationPageProps) {
  const navigate = useNavigate();
  const currentStage = job.stages[job.currentStageIndex];

  const initialActiveId =
    currentStage.steps.find((s) => s.status === "pending")?.id ||
    currentStage.steps[0].id;
  const [activeStepId, setActiveStepId] = useState<string>(initialActiveId);

  const activeStep = currentStage.steps.find((s) => s.id === activeStepId);
  const [operatorName, setOperatorName] = useState("");
  const [selectedAction, setSelectedAction] = useState<StepStatus | null>(null);
  const [modalType, setModalType] = useState<"advance" | "finish" | null>(null);
  const [pendingAction, setPendingAction] = useState<StepStatus | null>(null);
  const brandLogoUrl = useMemo(() => {
    return getBrandLogoUrl(job.brand);
  }, [job.brand]);
  const activeStepIndex = currentStage.steps.findIndex(
    (step) => step.id === activeStepId
  );
  const hasActiveStep = activeStepIndex >= 0;
  const canGoPrev = hasActiveStep && activeStepIndex > 0;
  const canGoNext =
    hasActiveStep && activeStepIndex < currentStage.steps.length - 1;

  useEffect(() => {
    if (!activeStep) {
      setSelectedAction(null);
      setOperatorName("");
      return;
    }

    if (activeStep.status === "completed" || activeStep.status === "skipped") {
      setSelectedAction(activeStep.status);
    } else {
      setSelectedAction(null);
    }
    setOperatorName(activeStep.employee || "");
  }, [activeStepId, activeStep]);

  useEffect(() => {
    const nextActiveId =
      currentStage.steps.find((step) => step.status === "pending")?.id ||
      currentStage.steps[0]?.id;
    if (nextActiveId) {
      setActiveStepId(nextActiveId);
    }
  }, [currentStage.id]);

  const willCompleteStage = (action: StepStatus) => {
    if (action !== "completed" && action !== "skipped") return false;

    return currentStage.steps.every((step) => {
      if (step.id === activeStepId) return true;
      return step.status === "completed" || step.status === "skipped";
    });
  };

  const performSave = (action: StepStatus) => {
    onUpdateStep(job.currentStageIndex, activeStepId, action, operatorName);

    const currentIndex = currentStage.steps.findIndex(
      (step) => step.id === activeStepId
    );
    if (
      currentIndex !== -1 &&
      currentIndex < currentStage.steps.length - 1 &&
      !willCompleteStage(action)
    ) {
      setActiveStepId(currentStage.steps[currentIndex + 1].id);
    }
  };

  const handleSave = (actionOverride?: StepStatus) => {
    const action = actionOverride ?? selectedAction;
    if (!action || action === "pending") return;
    if (!operatorName && action === "completed") {
      alert("กรุณาระบุชื่อผู้ดำเนินการ");
      return;
    }
    if (willCompleteStage(action)) {
      setPendingAction(action);
      if (job.currentStageIndex === job.stages.length - 1) {
        setModalType("finish");
      } else {
        setModalType("advance");
      }
      return;
    }
    performSave(action);
  };

  const handleConfirmAdvance = () => {
    if (!pendingAction) return;
    const isFinish = modalType === "finish";
    setModalType(null);
    performSave(pendingAction);
    setPendingAction(null);
    if (isFinish) {
      navigate("/");
    }
  };

  const handleCancelAdvance = () => {
    setModalType(null);
    setPendingAction(null);
  };

  const handlePrevStep = () => {
    if (!canGoPrev || !hasActiveStep) return;
    setActiveStepId(currentStage.steps[activeStepIndex - 1].id);
  };

  const handleNextStep = () => {
    if (!canGoNext || !hasActiveStep) return;
    setActiveStepId(currentStage.steps[activeStepIndex + 1].id);
  };

  return (
    <>
      <div className="min-h-full bg-[#ebebeb] px-6 py-8">
      <div className="mx-auto flex w-full max-w-[1104px] flex-col gap-6">
        <div className="rounded-[10px] border border-[#ebebeb] bg-white px-7 pb-6 pt-5 shadow-[0px_3px_3px_-1.5px_rgba(23,23,23,0.04),0px_1px_1px_-0.5px_rgba(23,23,23,0.04),0px_0px_0px_1px_rgba(23,23,23,0.08)]">
          <div className="flex items-start gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#ebebeb] bg-white text-[#5c5c5c] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] transition-colors hover:bg-[#f5f5f5]"
              aria-label="ย้อนกลับ"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex flex-col gap-1">
              <h1 className="text-xl text-[#171717]">สเตชั่น</h1>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-[#5c5c5c]">สเตชั่น</span>
                <span className="text-[#d1d1d1]">/</span>
                <span className="text-[#5c5c5c]">
                  รายละเอียด {job.registration}
                </span>
                <span className="text-[#d1d1d1]">/</span>
                <span className="text-[#171717]">สถานะ</span>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[10px] border border-[#ebebeb] bg-white px-7 pb-6 pt-5 shadow-[0px_3px_3px_-1.5px_rgba(23,23,23,0.04),0px_1px_1px_-0.5px_rgba(23,23,23,0.04),0px_0px_0px_1px_rgba(23,23,23,0.08)]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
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
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-[#171717]">{job.brand}</span>
                  <span className="text-xs text-[#a3a3a3]">
                    {job.model} {job.year} {job.type}{" "}
                    {job.color === "e:HEV" ? "e:HEV" : ""}
                  </span>
                </div>
                <div className="ml-2 flex flex-col gap-1 text-sm">
                  <span className="text-[#a3a3a3]">ทะเบียนรถ</span>
                  <span className="text-[#171717]">{job.registration}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={!canGoPrev}
                  className={`rounded-[8px] px-4 py-2 text-sm ${
                    canGoPrev
                      ? "bg-white text-[#5c5c5c] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]"
                      : "bg-[#f7f7f7] text-[#d1d1d1]"
                  }`}
                >
                  ย้อนกลับ
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!canGoNext}
                  className={`rounded-[8px] px-4 py-2 text-sm ${
                    canGoNext
                      ? "bg-[#335cff] text-white"
                      : "bg-[#f7f7f7] text-[#d1d1d1]"
                  }`}
                >
                  ถัดไป
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              {job.stages.map((stage, idx) => {
                const isActive = idx === job.currentStageIndex;
                return (
                  <div key={stage.id} className="flex items-center gap-2">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                        isActive
                          ? "bg-[#335cff] text-white"
                          : "border border-[#ebebeb] bg-white text-[#5c5c5c]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span
                      className={`${
                        isActive ? "text-[#171717]" : "text-[#5c5c5c]"
                      }`}
                    >
                      {stage.name.split(". ")[1] || stage.name}
                    </span>
                    {idx < job.stages.length - 1 && (
                      <ChevronRight size={18} className="text-[#a3a3a3]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,706px)_minmax(0,360px)]">
          <div className="rounded-[10px] border border-[#ebebeb] bg-white px-7 pb-6 pt-5 shadow-[0px_3px_3px_-1.5px_rgba(23,23,23,0.04),0px_1px_1px_-0.5px_rgba(23,23,23,0.04),0px_0px_0px_1px_rgba(23,23,23,0.08)]">
            <h2 className="text-sm text-[#171717]">รายละเอียดสถานะ</h2>
            <div className="relative mt-5 space-y-5 pl-7">
              <div className="absolute bottom-2 left-2 top-2 w-px bg-[#ebebeb]" />
              {currentStage.steps.map((step) => {
                const isActive = activeStepId === step.id;
                const isSkipped = step.status === "skipped";
                const isCompleted = step.status === "completed";
                const titleColor = isCompleted
                  ? "text-[#171717]"
                  : isActive
                  ? "text-[#335cff]"
                  : "text-[#d1d1d1]";
                const metaColor = isCompleted || isActive
                  ? "text-[#5c5c5c]"
                  : "text-[#d1d1d1]";
                return (
                  <div
                    key={step.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveStepId(step.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveStepId(step.id);
                      }
                    }}
                    className={`relative flex w-full gap-3 rounded-[8px] px-3 py-2 text-left transition-colors ${
                      isActive ? "bg-[#f7f7f7]" : "hover:bg-[#f7f7f7]"
                    }`}
                  >
                    <span
                      className={`relative z-10 mt-1 flex h-5 w-5 items-center justify-center rounded-full border-4 border-white ${
                        isCompleted ? "bg-[#e3f7ec]" : "bg-white"
                      }`}
                    >
                      {isCompleted ? (
                        <Check size={12} className="text-[#1fc16b]" />
                      ) : (
                        <Plus
                          size={14}
                          className={
                            isActive ? "text-[#335cff]" : "text-[#d1d1d1]"
                          }
                        />
                      )}
                    </span>
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-base leading-6 ${titleColor}`}
                        >
                          {step.name}
                        </span>
                        <span className={`text-base leading-6 ${metaColor}`}>
                          โดย
                        </span>
                        <span className={`text-base leading-6 ${metaColor}`}>
                          {step.employee || "-"}
                        </span>
                        {isCompleted && (
                          <span className="rounded-full bg-[#e3f7ec] px-2 py-0.5 text-xs text-[#1fc16b]">
                            เสร็จสิ้น
                          </span>
                        )}
                        {!isCompleted && isActive && !isSkipped && (
                          <span className="rounded-full bg-[#fff3eb] px-2 py-0.5 text-xs text-[#fa7319]">
                            กำลังดำเนินการ
                          </span>
                        )}
                        {!isCompleted && isSkipped && (
                          <span className="rounded-full bg-[#f7f7f7] px-2 py-0.5 text-xs text-[#5c5c5c]">
                            ข้าม
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-[#a3a3a3]">
                        {step.timestamp || "-/-/----, --:-- น."}
                      </span>
                    </div>
                    {isActive && (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          handleSave("skipped");
                        }}
                        className="ml-auto flex items-center gap-1 rounded-[8px] border border-[#ebebeb] bg-white px-2 py-1 text-sm text-[#5c5c5c] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]"
                      >
                        <SkipForward size={16} />
                        ข้าม
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="h-fit rounded-[10px] border border-[#ebebeb] bg-white px-6 pb-6 pt-5 shadow-[0px_3px_3px_-1.5px_rgba(23,23,23,0.04),0px_1px_1px_-0.5px_rgba(23,23,23,0.04),0px_0px_0px_1px_rgba(23,23,23,0.08)]">
            {activeStep ? (
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm text-[#171717]">
                    {activeStep.name}
                  </h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      activeStep.status === "completed"
                        ? "bg-[#ecfdf3] text-[#1fc16b]"
                        : activeStep.status === "skipped"
                        ? "bg-[#f7f7f7] text-[#5c5c5c]"
                        : "bg-[#fff3eb] text-[#fa7319]"
                    }`}
                  >
                    {activeStep.status === "completed"
                      ? "เสร็จสิ้น"
                      : activeStep.status === "skipped"
                      ? "ข้าม"
                      : "กำลังดำเนินการ"}
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  <label className="text-sm text-[#171717]">
                    ผู้ดำเนินการ <span className="text-[#fb3748]">*</span>
                    <input
                      type="text"
                      placeholder="ระบุชื่อผู้ดำเนินการ"
                      className="mt-2 w-full rounded-[10px] border border-[#ebebeb] px-3 py-2 text-sm text-[#171717] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] outline-none"
                      value={operatorName}
                      onChange={(e) => setOperatorName(e.target.value)}
                    />
                  </label>

                  <div className="flex flex-col gap-2">
                    <span className="text-sm text-[#171717]">สถานะ</span>
                    <div className="flex flex-wrap gap-2">
                      <label
                        className={`flex items-center gap-2 rounded-[8px] border px-3 py-2 text-sm shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] ${
                          selectedAction === "skipped"
                            ? "border-[#171717] text-[#171717]"
                            : "border-[#ebebeb] text-[#171717]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="status"
                          className="h-4 w-4 accent-[#5c5c5c]"
                          checked={selectedAction === "skipped"}
                          onChange={() => setSelectedAction("skipped")}
                        />
                        ข้าม
                      </label>
                      <label
                        className={`flex items-center gap-2 rounded-[8px] border px-3 py-2 text-sm shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] ${
                          selectedAction === "completed"
                            ? "border-[#335cff] text-[#171717]"
                            : "border-[#ebebeb] text-[#171717]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="status"
                          className="h-4 w-4 accent-[#335cff]"
                          checked={selectedAction === "completed"}
                          onChange={() => setSelectedAction("completed")}
                        />
                        เสร็จสิ้น
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => handleSave()}
                    disabled={!selectedAction}
                    className={`rounded-[8px] px-4 py-2 text-sm disabled:cursor-not-allowed ${
                      selectedAction
                        ? "bg-[#335cff] text-white"
                        : "bg-[#f7f7f7] text-[#d1d1d1]"
                    }`}
                  >
                    บันทึก
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-[#a3a3a3]">
                กรุณาเลือกรายการทางซ้ายมือ
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    {modalType && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
        <div className="w-full max-w-md rounded-[12px] border border-[#ebebeb] bg-white p-6 shadow-[0px_12px_24px_rgba(23,23,23,0.12)]">
          <div className="flex flex-col gap-3">
            <h2 className="text-lg text-[#171717]">
              {modalType === "finish"
                ? "งานเสร็จสิ้นแล้ว"
                : "เสร็จสิ้นขั้นตอนนี้แล้ว"}
            </h2>
            <p className="text-sm text-[#5c5c5c]">
              {modalType === "finish"
                ? "คุณได้ทำรายการครบทุกขั้นตอนของงานนี้แล้ว"
                : "คุณได้ทำรายการครบทุกขั้นตอนของสเตชั่นนี้ ต้องการไปขั้นถัดไปหรือไม่?"}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            {modalType === "advance" ? (
              <>
                <button
                  type="button"
                  onClick={handleCancelAdvance}
                  className="rounded-[8px] border border-[#ebebeb] px-4 py-2 text-sm text-[#5c5c5c]"
                >
                  อยู่หน้านี้
                </button>
                <button
                  type="button"
                  onClick={handleConfirmAdvance}
                  className="rounded-[8px] bg-[#335cff] px-4 py-2 text-sm text-white"
                >
                  ไปขั้นถัดไป
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleConfirmAdvance}
                className="rounded-[8px] bg-[#335cff] px-4 py-2 text-sm text-white"
              >
                ปิด
              </button>
            )}
          </div>
        </div>
      </div>
    )}
    </>
  );
}
