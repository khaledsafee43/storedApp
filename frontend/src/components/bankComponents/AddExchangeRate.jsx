import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMoneyBillWave,
  FaExchangeAlt,
  FaCalendarAlt,
  FaSave,
  FaTimes,
  FaPlus,
  FaCoins,
  FaCheckCircle,
  FaShieldAlt,
  FaArrowLeft,
  FaCalculator,
  FaGlobe,
} from "react-icons/fa";

export default function AddExchangeRate() {
  const [formData, setFormData] = useState({
    FromCurrencyID: "",
    ToCurrencyID: "",
    Rate: "",
    CreatedAt: new Date().toISOString().slice(0, 10),
  });

  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.FromCurrencyID === formData.ToCurrencyID) {
      alert("واحد مبدا و مقصد نمی‌تواند یکسان باشد ❌");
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
      {/* Background */}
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
                مدیریت ارزها
              </span>

              <h2 className="text-2xl font-extrabold leading-relaxed text-white sm:text-3xl">
                ثبت نرخ تبادله ارز
              </h2>

              <p className="mt-4 text-sm leading-8 text-teal-100/60">
                نرخ تبادله میان دو واحد پولی را ثبت کنید تا محاسبات مالی
                دواخانه با نرخ مشخص انجام شود.
              </p>

              {/* Features */}
              <div className="mt-9 space-y-4">

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                    <FaCoins className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      انتخاب واحد پولی
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      تعیین ارز مبدا و مقصد
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <FaCalculator className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      تعیین نرخ تبادله
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      وارد کردن نرخ دقیق ارز
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <FaGlobe className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      مدیریت نرخ‌ها
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      ثبت و نگهداری نرخ‌های ارز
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
                  <span>نرخ ارز</span>
                  <FaArrowLeft className="text-[10px]" />
                  <span className="text-teal-400">ثبت نرخ جدید</span>
                </div>

                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  مشخصات نرخ تبادله
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-500">
                  اطلاعات واحدهای پولی و نرخ تبادله را وارد نمایید.
                </p>
              </div>

              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/5 sm:flex">
                <FaMoneyBillWave className="text-2xl text-teal-400" />
              </div>

            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* Section Title */}
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                  <FaPlus />
                </div>

                <h4 className="text-sm font-bold text-teal-100">
                  اطلاعات تبادله ارز
                </h4>

                <div className="h-px flex-1 bg-gradient-to-l from-teal-400/30 to-transparent" />
              </div>

              {/* From Currency */}
              <div>
                <label className={labelStyle}>
                  <FaCoins className="text-teal-400" />
                  واحد پولی مبدا
                  <span className="text-rose-400">*</span>
                </label>

                <select
                  name="FromCurrencyID"
                  value={formData.FromCurrencyID}
                  onChange={handleChange}
                  required
                  className={`${inputStyle} cursor-pointer`}
                >
                  <option value="" className="bg-[#032B2D]">
                    انتخاب واحد مبدا
                  </option>

                  {currencies.map((c) => (
                    <option
                      key={c.CurrencyID}
                      value={c.CurrencyID}
                      className="bg-[#032B2D]"
                    >
                      {c.CurrencyName} ({c.CurrencyCode})
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  واحد پولی‌ای را انتخاب کنید که نرخ از آن محاسبه می‌شود.
                </p>
              </div>

              {/* To Currency */}
              <div>
                <label className={labelStyle}>
                  <FaExchangeAlt className="text-teal-400" />
                  واحد پولی مقصد
                  <span className="text-rose-400">*</span>
                </label>

                <select
                  name="ToCurrencyID"
                  value={formData.ToCurrencyID}
                  onChange={handleChange}
                  required
                  className={`${inputStyle} cursor-pointer`}
                >
                  <option value="" className="bg-[#032B2D]">
                    انتخاب واحد مقصد
                  </option>

                  {currencies.map((c) => (
                    <option
                      key={c.CurrencyID}
                      value={c.CurrencyID}
                      className="bg-[#032B2D]"
                    >
                      {c.CurrencyName} ({c.CurrencyCode})
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  واحد پولی‌ای را انتخاب کنید که ارز مبدا به آن تبدیل می‌شود.
                </p>
              </div>

              {/* Rate */}
              <div>
                <label className={labelStyle}>
                  <FaMoneyBillWave className="text-teal-400" />
                  نرخ تبادله
                  <span className="text-rose-400">*</span>
                </label>

                <input
                  type="number"
                  step="0.0001"
                  name="Rate"
                  value={formData.Rate}
                  onChange={handleChange}
                  required
                  placeholder="مثلاً: 77.5000"
                  className={inputStyle}
                />

                <p className="mt-2 text-xs text-gray-500">
                  نرخ تبدیل یک واحد ارز مبدا به ارز مقصد را وارد کنید.
                </p>
              </div>

              {/* Created At */}
              <div>
                <label className={labelStyle}>
                  <FaCalendarAlt className="text-teal-400" />
                  تاریخ ایجاد
                </label>

                <input
                  type="date"
                  name="CreatedAt"
                  value={formData.CreatedAt}
                  readOnly
                  className={`${inputStyle} cursor-not-allowed opacity-70`}
                />
              </div>

              {/* Information Notice */}
              <div className="flex items-start gap-3 rounded-2xl border border-teal-400/15 bg-teal-400/5 p-4">
                <FaShieldAlt className="mt-1 shrink-0 text-teal-400" />

                <p className="text-xs leading-7 text-teal-100/60">
                  واحد پولی مبدا و مقصد نباید یکسان باشند. قبل از ثبت،
                  از صحت نرخ تبادله واردشده اطمینان حاصل کنید.
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-l from-transparent via-teal-400/20 to-transparent" />

              {/* Buttons */}
              <div className="flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">

                <button
                  type="button"
                  onClick={() => navigate("/exchange-rates")}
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

                  {loading ? "در حال ذخیره..." : "ثبت نرخ ارز"}
                </button>

              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}