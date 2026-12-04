import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaCoins,
  FaHashtag,
  FaMoneyBillWave,
  FaCode,
  FaCalendarAlt,
  FaSave,
  FaTimes,
  FaShieldAlt,
  FaCheckCircle,
  FaLandmark,
  FaGlobe,
  FaArrowLeft,
} from "react-icons/fa";

export default function AddCurrency() {
  const navigate = useNavigate();

  // اطلاعات فورم
  const [formData, setFormData] = useState({
    CurrencyID: "",
    CurrencyName: "",
    CurrencyCode: "",
    CreatedAt: new Date().toISOString().slice(0, 10),
  });

  const [loading, setLoading] = useState(false);

  // تغییر اطلاعات فورم
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ثبت واحد پول
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  };

  // استایل مشترک ورودی‌ها
  const inputStyle =
    "w-full h-[52px] px-4 rounded-xl bg-[#021F24]/90 border border-teal-400/15 text-gray-100 text-sm outline-none transition-all duration-300 hover:border-teal-400/40 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10 placeholder:text-gray-600";

  // استایل عنوان فیلدها
  const labelStyle =
    "flex items-center gap-2 text-gray-300 text-sm font-semibold mb-3";

  return (
    <div
      dir="rtl"
      className="relative min-h-screen w-full overflow-hidden bg-[#021F24] px-4 py-10 md:px-8"
    >
      {/* افکت‌های پس‌زمینه */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-0 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-400/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* عنوان بالای صفحه */}
        <div className="flex items-center justify-between mb-8">

          <div>
            <div className="flex items-center gap-2 text-teal-300 text-sm mb-2">
              <FaLandmark />
              <span>مدیریت مالی / واحدهای پول</span>
            </div>

            <h1 className="text-white text-xl md:text-2xl font-bold">
              مدیریت واحدهای پول
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate("/currencies")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-teal-400/20 bg-teal-400/5 text-gray-300 hover:bg-teal-400/10 hover:text-teal-300 transition-all"
          >
            <FaArrowLeft />
            <span className="hidden sm:inline">لیست واحدهای پول</span>
          </button>

        </div>

        {/* کارت اصلی */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[30px] overflow-hidden border border-teal-400/20 bg-[#032B2D]/80 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.35)]">

          {/* پنل معرفی سمت راست */}
          <div className="lg:col-span-4 relative overflow-hidden bg-gradient-to-br from-[#07534B] via-[#06413D] to-[#032B2D] p-7 md:p-9 flex flex-col justify-between">

            {/* دایره‌های تزئینی */}
            <div className="absolute -top-16 -right-16 w-56 h-56 border border-teal-300/10 rounded-full" />

            <div className="absolute -top-8 -right-8 w-40 h-40 border border-teal-300/10 rounded-full" />

            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-300/5 rounded-full blur-3xl" />

            {/* معرفی واحد پول */}
            <div className="relative z-10">

              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-teal-300/30 to-emerald-400/10 border border-teal-200/30 flex items-center justify-center shadow-xl mb-8">
                <FaCoins className="text-4xl text-teal-200" />
              </div>

              <span className="inline-flex items-center gap-2 bg-teal-300/10 border border-teal-200/20 text-teal-200 text-xs px-4 py-2 rounded-full mb-5">
                <span className="w-2 h-2 bg-teal-300 rounded-full animate-pulse" />
                بخش مدیریت ارزها
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-[1.5]">
                ثبت
                <br />
                <span className="text-teal-300">واحد پول جدید</span>
              </h2>

              <p className="text-gray-300 text-sm leading-8 mt-5">
                واحد پول جدید را همراه با نام و کد اختصاصی آن ثبت کنید تا در
                سیستم مدیریت مالی قابل استفاده باشد.
              </p>

            </div>

            {/* کارت‌های معرفی */}
            <div className="relative z-10 mt-12 space-y-4">

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/15 border border-white/10 backdrop-blur-md">

                <div className="w-11 h-11 rounded-xl bg-teal-300/10 flex items-center justify-center text-teal-300 text-xl">
                  <FaGlobe />
                </div>

                <div>
                  <h3 className="text-white text-sm font-bold">
                    واحدهای پول جهانی
                  </h3>

                  <p className="text-gray-400 text-xs mt-1">
                    مدیریت ارزهای مختلف
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/15 border border-white/10 backdrop-blur-md">

                <div className="w-11 h-11 rounded-xl bg-emerald-300/10 flex items-center justify-center text-emerald-300 text-xl">
                  <FaCode />
                </div>

                <div>
                  <h3 className="text-white text-sm font-bold">
                    کد اختصاصی ارز
                  </h3>

                  <p className="text-gray-400 text-xs mt-1">
                    مانند AFN ، USD و EUR
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-2 text-teal-200/70 text-xs pt-3">
                <FaCheckCircle />
                <span>نام و کد واحد پول را به‌درستی وارد کنید.</span>
              </div>

            </div>
          </div>

          {/* قسمت فورم سمت چپ */}
          <div className="lg:col-span-8 p-6 md:p-10">

            {/* عنوان فورم */}
            <div className="flex items-center justify-between gap-3 mb-9 pb-6 border-b border-teal-400/15">

              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  معلومات واحد پول
                </h2>

                <p className="text-gray-400 text-sm mt-2">
                  مشخصات واحد پول جدید را وارد نمایید.
                </p>
              </div>

              <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-teal-400/10 border border-teal-400/20 items-center justify-center">
                <FaCoins className="text-2xl text-teal-300" />
              </div>

            </div>

            {/* فورم */}
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* شناسه */}
                <div>
                  <label className={labelStyle}>
                    <FaHashtag className="text-teal-300" />
                    شناسه واحد پول
                  </label>

                  <input
                    type="text"
                    name="CurrencyID"
                    value={formData.CurrencyID}
                    readOnly
                    placeholder="به صورت خودکار تولید می‌شود"
                    className={`${inputStyle} opacity-60 cursor-not-allowed`}
                  />
                </div>

                {/* نام واحد پول */}
                <div>
                  <label className={labelStyle}>
                    <FaMoneyBillWave className="text-teal-300" />
                    نام واحد پول
                    <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    name="CurrencyName"
                    value={formData.CurrencyName}
                    onChange={handleChange}
                    required
                    placeholder="مثلاً: افغانی، دالر، یورو"
                    className={inputStyle}
                  />
                </div>

                {/* کد واحد پول */}
                <div className="md:col-span-2">
                  <label className={labelStyle}>
                    <FaCode className="text-teal-300" />
                    کد واحد پول
                    <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    name="CurrencyCode"
                    value={formData.CurrencyCode}
                    onChange={handleChange}
                    required
                    placeholder="مثلاً: AFN, USD, EUR"
                    className={inputStyle}
                  />
                </div>

                {/* تاریخ ایجاد */}
                <div className="md:col-span-2">
                  <label className={labelStyle}>
                    <FaCalendarAlt className="text-teal-300" />
                    تاریخ ایجاد
                  </label>

                  <input
                    type="date"
                    name="CreatedAt"
                    value={formData.CreatedAt}
                    readOnly
                    className={`${inputStyle} opacity-70 cursor-not-allowed`}
                  />
                </div>

              </div>

              {/* پیام راهنما */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-teal-400/[0.06] border border-teal-400/15">

                <div className="w-10 h-10 shrink-0 rounded-xl bg-teal-400/10 flex items-center justify-center">
                  <FaShieldAlt className="text-teal-300 text-lg" />
                </div>

                <div>
                  <p className="text-teal-200 text-sm font-semibold">
                    معلومات ثبت واحد پول
                  </p>

                  <p className="text-gray-400 text-xs mt-1 leading-6">
                    شناسه واحد پول و تاریخ ایجاد به صورت خودکار در نظر گرفته شده‌اند.
                  </p>
                </div>

              </div>

              {/* دکمه‌ها */}
              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-6 border-t border-teal-400/15">

                <button
                  type="button"
                  onClick={() => navigate("/currencies")}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-gray-300 font-semibold hover:bg-red-500/10 hover:border-red-400/30 hover:text-red-300 transition-all duration-300"
                >
                  <FaTimes />
                  انصراف
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-3.5 rounded-xl bg-gradient-to-l from-teal-500 to-emerald-500 text-white font-bold shadow-lg shadow-teal-500/20 hover:shadow-teal-400/40 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 disabled:opacity-50"
                >
                  <FaSave className="text-lg" />

                  {loading ? "در حال ذخیره..." : "ثبت واحد پول"}
                </button>

              </div>

            </form>
          </div>
        </div>

        {/* پایین صفحه */}
        <div className="text-center mt-6 text-gray-500 text-xs">
          سیستم مدیریت مالی | بخش مدیریت واحدهای پول
        </div>

      </div>
    </div>
  );
}