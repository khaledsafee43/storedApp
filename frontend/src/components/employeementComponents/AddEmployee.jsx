import React, { useState } from "react";
import {
  FaUserTie,
  FaUser,
  FaIdBadge,
  FaPhone,
  FaSave,
  FaTimes,
  FaShieldAlt,
  FaCheckCircle,
  FaBriefcase,
  FaArrowLeft,
  FaUsers,
  FaAddressCard,
} from "react-icons/fa";

export default function AddEmployee() {
  const [formData, setFormData] = useState({
    FirstName: "",
    LastName: "",
    Role: "",
    PhoneNumber: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 -left-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/[0.03] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* عنوان بالای صفحه */}
        <div className="mb-8 flex items-center justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-teal-300">
              <FaUsers />
              <span>مدیریت کارمندان / ثبت کارمند</span>
            </div>

            <h1 className="text-xl font-bold text-white md:text-2xl">
              مدیریت کارمندان
            </h1>
          </div>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex items-center gap-2 rounded-xl border border-teal-400/20 bg-teal-400/5 px-4 py-2.5 text-gray-300 transition-all hover:bg-teal-400/10 hover:text-teal-300"
          >
            <FaArrowLeft />
            <span className="hidden sm:inline">بازگشت</span>
          </button>

        </div>

        {/* کارت اصلی */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[30px] border border-teal-400/20 bg-[#032B2D]/80 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl lg:grid-cols-12">

          {/* پنل معرفی در سمت راست */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#07534B] via-[#06413D] to-[#032B2D] p-7 md:p-9 lg:col-span-4">

            {/* دایره‌های تزئینی */}
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-teal-300/10" />

            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-teal-300/10" />

            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-teal-300/5 blur-3xl" />

            {/* معرفی کارمند */}
            <div className="relative z-10">

              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-200/30 bg-gradient-to-br from-teal-300/30 to-emerald-400/10 shadow-xl">
                <FaUserTie className="text-4xl text-teal-200" />
              </div>

              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-teal-300/10 px-4 py-2 text-xs text-teal-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-teal-300" />
                بخش ثبت اطلاعات کارمندان
              </span>

              <h2 className="text-3xl font-extrabold leading-[1.5] text-white md:text-4xl">
                ثبت
                <br />
                <span className="text-teal-300">کارمند جدید</span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-gray-300">
                اطلاعات کارمند جدید را با دقت وارد کنید تا در سیستم مدیریت
                کارمندان ثبت شود.
              </p>

            </div>

            {/* کارت‌های معرفی */}
            <div className="relative z-10 mt-12 space-y-4">

              {/* کارت اول */}
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/15 p-4 backdrop-blur-md">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-300/10 text-xl text-teal-300">
                  <FaShieldAlt />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">
                    ثبت اطلاعات کارمند
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    مدیریت منظم مشخصات کارمندان
                  </p>
                </div>

              </div>

              {/* کارت دوم */}
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/15 p-4 backdrop-blur-md">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-300/10 text-xl text-emerald-300">
                  <FaBriefcase />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">
                    وظیفه و مسئولیت
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    ثبت نقش و شماره تماس کارمند
                  </p>
                </div>

              </div>

              {/* پیام پایین */}
              <div className="flex items-center gap-2 pt-3 text-xs text-teal-200/70">
                <FaCheckCircle />
                <span>لطفاً معلومات کارمند را به‌درستی وارد کنید.</span>
              </div>

            </div>
          </div>

          {/* قسمت فورم در سمت چپ */}
          <div className="p-6 md:p-10 lg:col-span-8">

            {/* عنوان فورم */}
            <div className="mb-9 flex items-center justify-between gap-3 border-b border-teal-400/15 pb-6">

              <div>
                <h2 className="text-xl font-bold text-white md:text-2xl">
                  معلومات کارمند
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  مشخصات کارمند جدید را وارد نمایید.
                </p>
              </div>

              <div className="hidden h-14 w-14 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10 sm:flex">
                <FaUserTie className="text-2xl text-teal-300" />
              </div>

            </div>

            {/* فورم ثبت کارمند */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* معلومات شخصی */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* نام */}
                <div>
                  <label className={labelStyle}>
                    <FaUser className="text-teal-300" />
                    نام
                    <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    name="FirstName"
                    value={formData.FirstName}
                    onChange={handleChange}
                    required
                    placeholder="نام کارمند را وارد کنید"
                    className={inputStyle}
                  />
                </div>

                {/* تخلص */}
                <div>
                  <label className={labelStyle}>
                    <FaUser className="text-teal-300" />
                    تخلص
                    <span className="text-red-400">*</span>
                  </label>

                  <input
                    type="text"
                    name="LastName"
                    value={formData.LastName}
                    onChange={handleChange}
                    required
                    placeholder="تخلص کارمند را وارد کنید"
                    className={inputStyle}
                  />
                </div>

                {/* وظیفه */}
                <div>
                  <label className={labelStyle}>
                    <FaBriefcase className="text-teal-300" />
                    وظیفه / نقش
                  </label>

                  <input
                    type="text"
                    name="Role"
                    value={formData.Role}
                    onChange={handleChange}
                    placeholder="وظیفه کارمند را وارد کنید"
                    className={inputStyle}
                  />
                </div>

                {/* شماره تماس */}
                <div>
                  <label className={labelStyle}>
                    <FaPhone className="text-teal-300" />
                    شماره تماس
                  </label>

                  <input
                    type="text"
                    name="PhoneNumber"
                    value={formData.PhoneNumber}
                    onChange={handleChange}
                    placeholder="شماره تماس کارمند را وارد کنید"
                    className={inputStyle}
                  />
                </div>

              </div>

              {/* پیام راهنما */}
              <div className="flex items-center gap-3 rounded-2xl border border-teal-400/15 bg-teal-400/[0.06] p-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-400/10">
                  <FaAddressCard className="text-lg text-teal-300" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-teal-200">
                    معلومات ثبت کارمند
                  </p>

                  <p className="mt-1 text-xs leading-6 text-gray-400">
                    فیلدهای نام و تخلص برای ثبت کارمند الزامی هستند.
                  </p>
                </div>

              </div>

              {/* دکمه‌ها */}
              <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-teal-400/15 pt-6 sm:flex-row">

                {/* دکمه انصراف */}
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-3.5 font-semibold text-gray-300 transition-all duration-300 hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300 sm:w-auto"
                >
                  <FaTimes />
                  انصراف
                </button>

                {/* دکمه ثبت */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-l from-teal-500 to-emerald-500 px-10 py-3.5 font-bold text-white shadow-lg shadow-teal-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-teal-400/40 active:translate-y-0 disabled:opacity-50 sm:w-auto"
                >
                  <FaSave className="text-lg" />

                  {loading ? "در حال ذخیره..." : "ثبت کارمند"}
                </button>

              </div>

            </form>
          </div>
        </div>

        {/* پایین صفحه */}
        <div className="mt-6 text-center text-xs text-gray-500">
          سیستم مدیریت مالی | بخش مدیریت کارمندان
        </div>

      </div>
    </div>
  );
}