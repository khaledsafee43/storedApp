import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUniversity,
  FaExchangeAlt,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaAlignLeft,
  FaSave,
  FaTimes,
  FaPlus,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowLeft,
  FaLandmark,
  FaWallet,
} from "react-icons/fa";

export default function BankTransfer() {
  const [formData, setFormData] = useState({
    FromBankID: "",
    ToBankID: "",
    Amount: "",
    TransferDate: new Date().toISOString().slice(0, 10),
    Description: "",
  });

  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.FromBankID === formData.ToBankID) {
      alert("حساب مبدا و مقصد نمی‌توانند یکسان باشند ❌");
      return;
    }

    setLoading(true);
  };

  const inputStyle =
    "w-full h-[52px] px-4 rounded-xl bg-[#021F24]/90 border border-teal-400/15 text-gray-100 text-sm outline-none transition-all duration-300 hover:border-teal-400/40 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10 placeholder:text-gray-600";

  const labelStyle =
    "flex items-center gap-2 text-gray-300 text-sm font-semibold mb-3";

  return (
    <div dir="rtl" className="w-full p-3 sm:p-5 lg:p-6">

      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-teal-400/5 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-emerald-400/5 blur-[120px]" />
      </div>

      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[30px] border border-teal-400/20 bg-gradient-to-br from-[#073D3A] via-[#032B2D] to-[#021F24] shadow-[0_20px_60px_rgba(0,0,0,0.30)]">

        {/* Top Gradient */}
        <div className="h-1.5 w-full bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-400" />

        <div className="grid grid-cols-1 lg:grid-cols-12">

          {/* Information Panel */}
          <div className="relative overflow-hidden border-b border-teal-400/15 bg-gradient-to-br from-[#07534B] via-[#06413D] to-[#032B2D] p-7 sm:p-9 lg:col-span-4 lg:border-b-0 lg:border-l lg:border-teal-400/15">

            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-teal-300/10 blur-[90px]" />

            <div className="relative flex h-full flex-col">

              {/* Icon */}
              <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-300/25 bg-white/5 shadow-[0_0_35px_rgba(20,184,166,0.10)]">
                <FaExchangeAlt className="text-4xl text-teal-300" />
              </div>

              {/* Title */}
              <span className="mb-3 w-fit rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-1.5 text-xs font-semibold text-teal-300">
                مدیریت حساب‌های بانکی
              </span>

              <h2 className="text-2xl font-extrabold leading-relaxed text-white sm:text-3xl">
                ثبت انتقال بانکی
              </h2>

              <p className="mt-4 text-sm leading-8 text-teal-100/60">
                انتقال پول میان حساب‌های بانکی را ثبت و اطلاعات تراکنش‌های
                مالی خود را منظم مدیریت کنید.
              </p>

              {/* Features */}
              <div className="mt-9 space-y-4">

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                    <FaUniversity className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      انتخاب حساب‌ها
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      تعیین حساب مبدا و مقصد
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <FaMoneyBillWave className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      تعیین مبلغ انتقال
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      ثبت مقدار پول انتقالی
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <FaCheckCircle className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      ثبت جزئیات انتقال
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      نگهداری تاریخ و توضیحات
                    </p>
                  </div>
                </div>

              </div>

              {/* Bottom Note */}
              <div className="mt-auto hidden pt-10 lg:block">
                <div className="h-px bg-gradient-to-l from-teal-300/30 to-transparent" />

                <p className="mt-5 flex items-center gap-2 text-xs text-teal-100/40">
                  <FaShieldAlt className="text-teal-400" />
                  سیستم مدیریت دواخانه حیوانات
                </p>
              </div>

            </div>
          </div>

          {/* Form Panel */}
          <div className="p-5 sm:p-8 lg:col-span-8 lg:p-10">

            {/* Header */}
            <div className="mb-9 flex items-center justify-between gap-3">

              <div>
                <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
                  <span>انتقالات بانکی</span>
                  <FaArrowLeft className="text-[10px]" />
                  <span className="text-teal-400">ثبت انتقال جدید</span>
                </div>

                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  مشخصات انتقال بانکی
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-500">
                  اطلاعات حساب‌ها و جزئیات انتقال را وارد نمایید.
                </p>
              </div>

              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/5 sm:flex">
                <FaWallet className="text-2xl text-teal-400" />
              </div>

            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* Section Title */}
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                  <FaPlus />
                </div>

                <h4 className="text-sm font-bold text-teal-100">
                  اطلاعات انتقال
                </h4>

                <div className="h-px flex-1 bg-gradient-to-l from-teal-400/30 to-transparent" />
              </div>

              {/* From Bank */}
              <div>
                <label className={labelStyle}>
                  <FaLandmark className="text-teal-400" />
                  حساب مبدا
                  <span className="text-rose-400">*</span>
                </label>

                <select
                  name="FromBankID"
                  value={formData.FromBankID}
                  onChange={handleChange}
                  required
                  className={`${inputStyle} cursor-pointer`}
                >
                  <option value="" className="bg-[#032B2D]">
                    انتخاب حساب مبدا
                  </option>

                  {banks.map((b) => (
                    <option
                      key={b.BankID}
                      value={b.BankID}
                      className="bg-[#032B2D]"
                    >
                      {b.BankName}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  حسابی را انتخاب کنید که پول از آن برداشت می‌شود.
                </p>
              </div>

              {/* To Bank */}
              <div>
                <label className={labelStyle}>
                  <FaUniversity className="text-teal-400" />
                  حساب مقصد
                  <span className="text-rose-400">*</span>
                </label>

                <select
                  name="ToBankID"
                  value={formData.ToBankID}
                  onChange={handleChange}
                  required
                  className={`${inputStyle} cursor-pointer`}
                >
                  <option value="" className="bg-[#032B2D]">
                    انتخاب حساب مقصد
                  </option>

                  {banks.map((b) => (
                    <option
                      key={b.BankID}
                      value={b.BankID}
                      className="bg-[#032B2D]"
                    >
                      {b.BankName}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  حسابی را انتخاب کنید که پول به آن واریز می‌شود.
                </p>
              </div>

              {/* Amount */}
              <div>
                <label className={labelStyle}>
                  <FaMoneyBillWave className="text-teal-400" />
                  مبلغ انتقال
                  <span className="text-rose-400">*</span>
                </label>

                <input
                  type="number"
                  min="0"
                  step="any"
                  name="Amount"
                  value={formData.Amount}
                  onChange={handleChange}
                  required
                  placeholder="مثلاً: 1000"
                  className={inputStyle}
                />

                <p className="mt-2 text-xs text-gray-500">
                  مبلغ مورد نظر برای انتقال را وارد کنید.
                </p>
              </div>

              {/* Transfer Date */}
              <div>
                <label className={labelStyle}>
                  <FaCalendarAlt className="text-teal-400" />
                  تاریخ انتقال
                </label>

                <input
                  type="date"
                  name="TransferDate"
                  value={formData.TransferDate}
                  onChange={handleChange}
                  className={inputStyle}
                />
              </div>

              {/* Description */}
              <div>
                <label className={labelStyle}>
                  <FaAlignLeft className="text-teal-400" />
                  توضیحات
                  <span className="text-gray-500 text-xs font-normal">
                    (اختیاری)
                  </span>
                </label>

                <textarea
                  name="Description"
                  value={formData.Description}
                  onChange={handleChange}
                  placeholder="توضیحات مربوط به انتقال را وارد کنید..."
                  className="w-full min-h-36 resize-none rounded-xl border border-teal-400/15 bg-[#021F24]/90 px-4 py-3.5 text-sm leading-8 text-gray-100 outline-none transition-all duration-300 hover:border-teal-400/40 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10 placeholder:text-gray-600"
                  rows={4}
                />
              </div>

              {/* Information Notice */}
              <div className="flex items-start gap-3 rounded-2xl border border-teal-400/15 bg-teal-400/5 p-4">
                <FaShieldAlt className="mt-1 shrink-0 text-teal-400" />

                <p className="text-xs leading-7 text-teal-100/60">
                  حساب مبدا و مقصد باید متفاوت باشند. قبل از ثبت، شماره
                  حساب‌ها و مبلغ انتقال را با دقت بررسی کنید.
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-l from-transparent via-teal-400/20 to-transparent" />

              {/* Buttons */}
              <div className="flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">

                <button
                  type="button"
                  onClick={() => navigate("/bank-transfers")}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl border border-slate-500/20 bg-slate-500/10 px-6 py-3.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-300 active:scale-95 sm:w-auto"
                >
                  <FaTimes className="transition-transform duration-300 group-hover:rotate-90" />
                  انصراف
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full min-w-48 items-center justify-center gap-3 rounded-xl border border-emerald-300/20 bg-gradient-to-l from-[#059669] via-[#0D9488] to-[#0F766E] px-7 py-3.5 text-sm font-bold text-white shadow-[0_5px_20px_rgba(16,185,129,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_25px_rgba(16,185,129,0.30)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <FaSave className="text-lg transition-transform duration-300 group-hover:scale-110" />

                  {loading ? "در حال ذخیره..." : "ثبت انتقال"}
                </button>

              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}