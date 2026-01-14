import React, { useState, useMemo } from "react";
import { Calendar, ChevronDown } from "lucide-react";
import { type JobFormData } from "../Type";
import {
  VEHICLE_TYPES,
  ALL_BRANDS,
  getModelsByBrand,
  getModelsByBrandAndType,
  getBrandLogoUrl,
  type VehicleType,
} from "../vehicleData";

interface CreateJobFormProps {
  onCancel: () => void;
  onSubmit: (data: JobFormData) => void;
}

const INPUT_WRAPPER =
  "bg-white border border-[#ebebeb] rounded-[10px] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]";
const INPUT_TEXT =
  "w-full text-[14px] leading-[20px] text-[#171717] placeholder:text-[#a3a3a3]";

const VEHICLE_BRANDS = ALL_BRANDS.map((b) => b.name);
const INSURANCE_COMPANIES = [
  "วิริยะประกันภัย",
  "เมืองไทยประกันภัย",
  "ไทยพาณิชย์ประกันภัย",
  "กรุงเทพประกันภัย",
  "อลิอันซ์ อยุธยา ประกันภัย",
  "เคดีอินโนเวทีฟ ประกันภัย",
  "ทิสโก้ ประกันภัย",
  "อาคินเจ ประกันภัย",
  "แฟมิลี่ ประกันภัย",
  "สินมั่นคง ประกันภัย",
  "หาดทราย ประกันภัย",
  "แอลเอ็มจี ประกันภัย",
  "ซีไอเอ็มบี ประกันภัย",
  "ดีดี ประกันภัย",
  "รายฟ้า ประกันภัย",
];

const YEAR_OPTIONS = Array.from({ length: 10 }, (_, index) => {
  const year = new Date().getFullYear() - index;
  return year.toString();
});

const RequiredLabel = ({ text }: { text: string }) => (
  <span className="text-[14px] font-medium leading-5 text-[#171717]">
    {text} <span className="text-[#fb3748]">*</span>
  </span>
);

const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <label className="text-[14px] font-medium leading-5 text-[#171717]">
    {children}
  </label>
);

const TextField = ({
  label,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: React.ReactNode;
}) => (
  <div className={`flex flex-col gap-[4px] ${className || ""}`.trim()}>
    <FieldLabel>{label}</FieldLabel>
    <input
      {...props}
      className={`${INPUT_WRAPPER} ${INPUT_TEXT} px-[12px] py-[10px] outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/20`}
    />
  </div>
);

const DateField = ({
  label,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: React.ReactNode;
}) => (
  <div className={`flex flex-col gap-[4px] ${className || ""}`.trim()}>
    <FieldLabel>{label}</FieldLabel>
    <div className={`relative flex items-center ${INPUT_WRAPPER}`}>
      <Calendar className="absolute left-[12px] size-[18px] text-[#a3a3a3]" />
      <input
        {...props}
        className={`${INPUT_TEXT} bg-transparent pl-[40px] pr-[12px] py-[10px] outline-none focus:ring-2 focus:ring-[#335cff]/20 focus:border-[#335cff]`}
      />
    </div>
  </div>
);

const SelectField = ({
  label,
  options,
  placeholder,
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: React.ReactNode;
  options: string[];
  placeholder: string;
}) => (
  <div className={`flex flex-col gap-[4px] ${className || ""}`.trim()}>
    <FieldLabel>{label}</FieldLabel>
    <div className="relative">
      <select
        {...props}
        className={`${INPUT_WRAPPER} ${INPUT_TEXT} appearance-none px-[12px] py-[10px] pr-[36px] outline-none focus:border-[#335cff] focus:ring-2 focus:ring-[#335cff]/20`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-[12px] top-1/2 size-[18px] -translate-y-1/2 text-[#a3a3a3]" />
    </div>
  </div>
);

const AmountField = ({
  label,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: React.ReactNode;
}) => (
  <div className={`flex flex-col gap-[4px] ${className || ""}`.trim()}>
    <FieldLabel>{label}</FieldLabel>
    <div className={`flex items-center ${INPUT_WRAPPER}`}>
      <span className="px-[12px] text-[14px] leading-[20px] text-[#a3a3a3]">
        ฿
      </span>
      <input
        {...props}
        className={`${INPUT_TEXT} bg-transparent px-[12px] py-[10px] outline-none focus:ring-2 focus:ring-[#335cff]/20 focus:border-[#335cff]`}
      />
    </div>
  </div>
);

const RadioCard = ({
  label,
  description,
  value,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
}) => (
  <label
    className={`flex items-start justify-between gap-[14px] rounded-[12px] border p-[16px] transition-all cursor-pointer ${
      checked
        ? "border-[#335cff]"
        : "border-[#ebebeb] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]"
    }`}
  >
    <span className="flex flex-col gap-[4px]">
      <span className="flex items-center gap-[4px] text-[14px] font-medium leading-[20px] text-[#171717]">
        {label}
        <span className="text-[12px] font-normal leading-[16px] text-[#5c5c5c]">
          ({description})
        </span>
      </span>
    </span>
    <input
      type="radio"
      name="paymentType"
      value={value}
      checked={checked}
      onChange={() => onChange(value)}
      className="sr-only"
    />
    <span
      className={`flex size-[20px] items-center justify-center rounded-full border ${
        checked ? "border-[#335cff]" : "border-[#ebebeb]"
      }`}
    >
      {checked && <span className="size-[8px] rounded-full bg-[#335cff]" />}
    </span>
  </label>
);

export default function CreateJobForm({
  onCancel,
  onSubmit,
}: CreateJobFormProps) {
  const [formData, setFormData] = useState<JobFormData>({
    registration: "",
    bagNumber: "",
    brand: "",
    type: "",
    model: "",
    year: "",
    color: "",
    startDate: new Date().toISOString().split("T")[0],
    estimatedEndDate: "",
    receiver: "Teach Tichan",
    excessFee: 0,
    paymentType: "Insurance",
    insuranceCompany: "",
    customerName: "",
    customerPhone: "",
    customerAddress: "",
  });

  // Dynamically filter models based on selected brand and type
  const availableModels = useMemo(() => {
    if (!formData.brand) return [];
    // If vehicle type is selected, filter by both brand and type
    if (formData.type) {
      return getModelsByBrandAndType(formData.brand, formData.type as VehicleType);
    }
    // Otherwise, return all models for the brand
    return getModelsByBrand(formData.brand);
  }, [formData.brand, formData.type]);

  // Get brand logo URL for display
  const brandLogoUrl = useMemo(() => {
    return formData.brand ? getBrandLogoUrl(formData.brand) : undefined;
  }, [formData.brand]);

  // Reset model when brand or type changes
  const handleBrandOrTypeChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Reset model when brand or type changes
      model: name === "brand" || name === "type" ? "" : prev.model,
    }));
  };

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    // Use special handler for brand/type changes
    if (name === "brand" || name === "type") {
      handleBrandOrTypeChange(e);
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: name === "excessFee" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.registration || !formData.brand)
      return alert("กรุณากรอกข้อมูลสำคัญ");
    onSubmit(formData);
  };

  return (
    <div className="bg-white p-[28px] shadow-[0px_3px_3px_-1.5px_rgba(23,23,23,0.04),0px_1px_1px_-0.5px_rgba(23,23,23,0.04),0px_0px_0px_1px_rgba(23,23,23,0.08)] rounded-[12px]">
      <div className="flex flex-col gap-[4px]">
        <h2 className="text-[20px] font-medium leading-[28px] text-[#171717]">
          รับรถเข้าจอดซ่อม
        </h2>
        <p className="text-[16px] leading-[24px] text-[#a3a3a3]">
          ระบุรายละเอียดการรับรถใหม่
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-[28px] flex flex-col gap-[28px]">
        <section className="flex flex-col gap-[16px] lg:flex-row">
          <div className="w-full lg:w-[250px]">
            <h3 className="text-[16px] font-medium leading-[24px] text-[#171717]">
              รายละเอียดรถ
            </h3>
            <p className="text-[14px] leading-[20px] text-[#5c5c5c]">
              ข้อมูลรถ
            </p>
          </div>
          <div className="flex-1 space-y-[20px]">
            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
              <TextField
                label={<RequiredLabel text="ทะเบียนรถ" />}
                name="registration"
                value={formData.registration}
                onChange={handleChange}
                placeholder="ระบุทะเบียนรถ"
                required
              />
              <TextField
                label={<RequiredLabel text="เลขตัวถัง" />}
                name="bagNumber"
                value={formData.bagNumber}
                onChange={handleChange}
                placeholder="ระบุเลขตัวถัง"
                required
              />
              <SelectField
                label={<RequiredLabel text="ประเภทรถ" />}
                name="type"
                value={formData.type}
                onChange={handleChange}
                options={VEHICLE_TYPES}
                placeholder="เลือกประเภทรถ"
                required
              />
            </div>
            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-5">
              <SelectField
                label={<RequiredLabel text="ยี่ห้อ/แบรนด์" />}
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                options={VEHICLE_BRANDS}
                placeholder="เลือกยี่ห้อ/แบรนด์รถ"
                required
              />
              <div className="md:col-span-4 flex items-center gap-4">
                {brandLogoUrl && (
                  <div className="flex items-center justify-center w-20 h-20 bg-white rounded-lg border border-[#ebebeb] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)] p-3 flex-shrink-0">
                    <img
                      src={brandLogoUrl}
                      alt={formData.brand}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <SelectField
                    label={<RequiredLabel text="รุ่น" />}
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    options={availableModels}
                    placeholder={formData.brand ? "เลือกรุ่นรถ" : "กรุณาเลือกยี่ห้อรถก่อน"}
                    required
                    disabled={!formData.brand}
                  />
                </div>
              </div>
              <SelectField
                label={<RequiredLabel text="ปี" />}
                name="year"
                value={formData.year}
                onChange={handleChange}
                options={YEAR_OPTIONS}
                placeholder="เลือกปีรถ"
                required
              />
              <TextField
                label={<RequiredLabel text="สี" />}
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="ระบุสีรถ"
                required
                className="md:col-span-2"
              />
            </div>
          </div>
        </section>

        <div className="h-px w-full bg-[#ebebeb]" />

        <section className="flex flex-col gap-[16px] lg:flex-row">
          <div className="w-full lg:w-[250px]">
            <h3 className="text-[16px] font-medium leading-[24px] text-[#171717]">
              รายละเอียดการซ่อม
            </h3>
            <p className="text-[14px] leading-[20px] text-[#5c5c5c]">
              ข้อมูลการซ่อม
            </p>
          </div>
          <div className="flex-1 space-y-[12px]">
            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
              <DateField
                label={<RequiredLabel text="วันที่นำรถเข้าจอดซ่อม" />}
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                type="date"
                required
              />
              <DateField
                label={<RequiredLabel text="กำหนดซ่อมเสร็จ/นัดรับรถ" />}
                name="estimatedEndDate"
                value={formData.estimatedEndDate}
                onChange={handleChange}
                type="date"
                required
              />
              <AmountField
                label={<RequiredLabel text="ค่าความเสียหายส่วนแรก" />}
                name="excessFee"
                value={formData.excessFee}
                onChange={handleChange}
                type="number"
                min={0}
                step="0.01"
                required
              />
            </div>
            <div className="flex items-center gap-[12px] text-[14px] leading-[20px]">
              <span className="font-medium text-[#a3a3a3]">
                เจ้าหน้าที่รับรถ:
              </span>
              <span className="text-[#171717]">
                {formData.receiver || "Teach Tichan"}
              </span>
            </div>
          </div>
        </section>

        <div className="h-px w-full bg-[#ebebeb]" />

        <section className="flex flex-col gap-[16px] lg:flex-row">
          <div className="w-full lg:w-[250px]">
            <h3 className="text-[16px] font-medium leading-[24px] text-[#171717]">
              รายละเอียดลูกค้า
            </h3>
            <p className="text-[14px] leading-[20px] text-[#5c5c5c]">
              ข้อมูลลูกค้า
            </p>
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
              <TextField
                label="ชื่อ-นามสกุล"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="ระบุชื่อ-นามสกุลลูกค้า"
              />
              <TextField
                label="เบอร์โทรศัพท์"
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleChange}
                placeholder="ระบุเบอร์โทรศัพท์"
              />
              <TextField
                label="ที่อยู่"
                name="customerAddress"
                value={formData.customerAddress}
                onChange={handleChange}
                placeholder="ระบุที่อยู่"
              />
            </div>
          </div>
        </section>

        <div className="h-px w-full bg-[#ebebeb]" />

        <section className="flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[16px] lg:flex-row">
            <div className="w-full lg:w-[250px]">
              <h3 className="text-[16px] font-medium leading-[24px] text-[#171717]">
                รายละเอียดการชำระเงิน
              </h3>
              <p className="text-[14px] leading-[20px] text-[#5c5c5c]">
                ข้อมูลการชำระเงิน
              </p>
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2">
                <RadioCard
                  label="ประกันภัย"
                  description="เคลม"
                  value="Insurance"
                  checked={formData.paymentType === "Insurance"}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      paymentType: value as JobFormData["paymentType"],
                    }))
                  }
                />
                <RadioCard
                  label="เงินสด"
                  description="ลูกค้าชำระ"
                  value="Cash"
                  checked={formData.paymentType === "Cash"}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      paymentType: value as JobFormData["paymentType"],
                    }))
                  }
                />
              </div>
            </div>
          </div>
          {formData.paymentType === "Insurance" && (
            <div className="lg:pl-[266px]">
              <SelectField
                label={<RequiredLabel text="ชื่อบริษัทประกันภัย" />}
                name="insuranceCompany"
                value={formData.insuranceCompany || ""}
                onChange={handleChange}
                options={INSURANCE_COMPANIES}
                placeholder="เลือกบริษัทประกันภัย"
                required
                className="max-w-[381px]"
              />
            </div>
          )}
        </section>

        <div className="flex flex-col items-end gap-[16px]">
          <div className="flex w-full justify-end gap-[16px]">
            <button
              type="button"
              onClick={onCancel}
              className="w-[120px] rounded-[10px] border border-[#ebebeb] bg-white px-[10px] py-[10px] text-[16px] font-medium leading-[24px] text-[#5c5c5c] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="w-[120px] rounded-[10px] bg-[#335cff] px-[10px] py-[10px] text-[16px] font-medium leading-[24px] text-white"
            >
              บันทึกรับรถ
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
