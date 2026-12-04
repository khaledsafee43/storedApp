import React, { useState } from "react";

import {
  FaBoxOpen,
  FaTags,
  FaWarehouse,
  FaMoneyBillWave,
  FaHashtag,
  FaCalendarAlt,
  FaSave,
  FaTimes,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowLeft,
  FaBoxes,
  FaPlus,
  FaClipboardList,
} from "react-icons/fa";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    ProductName: "",
    CategoryID: "",
    Price: "",
    Quantity: "",
    ExpiryDate: "",
    warehouseID: "",
  });

  const [CategoryID, setCategoryID] = useState([]);
  const [warehouseID, setWarehouseID] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  // استایل مشترک Input
  const inputStyle =
    "w-full h-[52px] px-4 rounded-xl bg-[#021F24]/90 border border-teal-400/15 text-gray-100 text-sm outline-none transition-all duration-300 hover:border-teal-400/40 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10 placeholder:text-gray-600";

  const labelStyle =
    "flex items-center gap-2 text-gray-300 text-sm font-semibold mb-3";

  return (
    <div
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#021F24] p-3 sm:p-6"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#073D3A] via-[#032B2D] to-[#021F24]" />

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-400/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[30px] border border-teal-400/20 bg-[#032B2D]/80 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl">

        {/* Top Gradient */}
        <div className="h-1.5 w-full bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-400" />

        <div className="grid grid-cols-1 lg:grid-cols-12">

          {/* Right Information Panel */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#07534B] via-[#06413D] to-[#032B2D] p-6 sm:p-9 lg:col-span-4">

            {/* Decorative Circles */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-teal-300/10" />

            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-teal-300/10" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-teal-400/10 blur-3xl" />

            <div className="relative z-10 flex h-full flex-col">

              {/* Main Icon */}
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-300/20 bg-white/10 shadow-lg backdrop-blur-xl">
                <FaBoxOpen className="text-4xl text-teal-300" />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-extrabold leading-relaxed text-white">
                ثبت محصول جدید
              </h2>

              <p className="mt-3 text-sm leading-7 text-teal-100/70">
                در این بخش می‌توانید محصولات جدید را به سیستم مدیریت دواخانه
                اضافه کنید و اطلاعات مربوط به قیمت، تعداد و تاریخ انقضای آن‌ها
                را ثبت نمایید.
              </p>

              {/* Feature Cards */}
              <div className="mt-9 space-y-4">

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400/15">
                    <FaTags className="text-xl text-teal-300" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      دسته‌بندی محصولات
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/60">
                      انتخاب کتگوری مناسب محصول
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15">
                    <FaWarehouse className="text-xl text-emerald-300" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      مدیریت موجودی
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/60">
                      تعیین گدام و تعداد محصولات
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15">
                    <FaCalendarAlt className="text-xl text-emerald-300" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      کنترل تاریخ انقضا
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/60">
                      ثبت تاریخ اعتبار محصولات
                    </p>
                  </div>
                </div>

              </div>

              {/* Bottom Information */}
              <div className="mt-auto pt-10">
                <div className="rounded-2xl border border-teal-300/15 bg-[#021F24]/30 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-teal-300">
                    <FaShieldAlt />
                    نکته مهم
                  </div>

                  <p className="mt-2 text-xs leading-6 text-teal-100/60">
                    هنگام ثبت محصول، قیمت، تعداد و گدام مربوطه را با دقت
                    مشخص کنید. تاریخ انقضا را نیز فراموش نکنید.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Left Form Panel */}
          <div className="p-5 sm:p-8 lg:col-span-8 lg:p-10">

            {/* Form Header */}
            <div className="mb-8 flex items-center justify-between gap-4">

              <div>
                <div className="mb-2 flex items-center gap-2 text-xs text-teal-400">
                  <FaBoxes />
                  مدیریت محصولات
                  <span className="text-gray-600">/</span>
                  ثبت محصول
                </div>

                <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                  مشخصات محصول جدید
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  لطفاً اطلاعات مورد نیاز محصول را وارد کنید.
                </p>
              </div>

              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10 sm:flex">
                <FaBoxOpen className="text-2xl text-teal-300" />
              </div>

            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>

              {/* Section Title */}
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400/10">
                  <FaClipboardList className="text-teal-400" />
                </div>

                <h4 className="text-sm font-bold text-teal-300">
                  اطلاعات عمومی محصول
                </h4>

                <div className="h-px flex-1 bg-teal-400/15" />
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                {/* Product Name */}
                <div>
                  <label className={labelStyle}>
                    <FaBoxOpen className="text-teal-400" />
                    نام محصول
                    <span className="text-rose-400">*</span>
                  </label>

                  <input
                    type="text"
                    name="ProductName"
                    value={formData.ProductName}
                    onChange={handleChange}
                    placeholder="مثلاً: واکسین حیوانی"
                    required
                    className={inputStyle}
                  />
                </div>

                {/* Category */}
                <div>
                  <label className={labelStyle}>
                    <FaTags className="text-teal-400" />
                    کتگوری محصول
                    <span className="text-rose-400">*</span>
                  </label>

                  <select
                    name="CategoryID"
                    value={formData.CategoryID}
                    onChange={handleChange}
                    required
                    className={`${inputStyle} appearance-none`}
                  >
                    <option value="" className="bg-[#032B2D]">
                      انتخاب کتگوری...
                    </option>

                    {CategoryID.map((c) => (
                      <option
                        key={c.CategoryID}
                        value={c.CategoryID}
                        className="bg-[#032B2D]"
                      >
                        ({c.CategoryID} -- ID) {c.CategoryName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Warehouse */}
                <div>
                  <label className={labelStyle}>
                    <FaWarehouse className="text-teal-400" />
                    انتخاب گدام
                    <span className="text-rose-400">*</span>
                  </label>

                  <select
                    name="warehouseID"
                    value={formData.warehouseID}
                    onChange={handleChange}
                    required
                    className={`${inputStyle} appearance-none`}
                  >
                    <option value="" className="bg-[#032B2D]">
                      انتخاب گدام...
                    </option>

                    {warehouseID.map((c) => (
                      <option
                        key={c.WarehouseID}
                        value={c.WarehouseID}
                        className="bg-[#032B2D]"
                      >
                        ({c.WarehouseID} -- ID) {c.WarehouseName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className={labelStyle}>
                    <FaMoneyBillWave className="text-teal-400" />
                    قیمت محصول (افغانی)
                    <span className="text-rose-400">*</span>
                  </label>

                  <div className="relative">
                    <input
                      type="number"
                      name="Price"
                      value={formData.Price}
                      onChange={handleChange}
                      placeholder="مثلاً: 200"
                      required
                      className={`${inputStyle} pl-16`}
                    />

                    <span className="absolute left-3 top-1/2 -translate-y-1/2 rounded-lg bg-teal-400/10 px-2 py-1 text-xs font-bold text-teal-300">
                      AFN
                    </span>
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className={labelStyle}>
                    <FaHashtag className="text-teal-400" />
                    تعداد محصول
                    <span className="text-rose-400">*</span>
                  </label>

                  <input
                    type="number"
                    name="Quantity"
                    value={formData.Quantity}
                    onChange={handleChange}
                    min="0"
                    placeholder="مثلاً: 50"
                    required
                    className={inputStyle}
                  />
                </div>

                {/* Expiry Date */}
                <div>
                  <label className={labelStyle}>
                    <FaCalendarAlt className="text-teal-400" />
                    تاریخ انقضا
                  </label>

                  <input
                    type="date"
                    name="ExpiryDate"
                    value={formData.ExpiryDate}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

              </div>

              {/* Information Box */}
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-teal-400/15 bg-teal-400/[0.05] p-4">

                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-400/10">
                  <FaCheckCircle className="text-teal-400" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-teal-300">
                    توجه داشته باشید
                  </h4>

                  <p className="mt-2 text-xs leading-6 text-gray-400">
                    قبل از ثبت محصول، نام، کتگوری، گدام، قیمت و تعداد آن را
                    بررسی کنید. فیلدهای علامت‌گذاری‌شده الزامی هستند.
                  </p>
                </div>

              </div>

              {/* Buttons */}
              <div className="mt-9 flex flex-col-reverse gap-3 border-t border-teal-400/15 pt-6 sm:flex-row sm:justify-between">

                {/* Cancel */}
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="flex h-[52px] items-center justify-center gap-2 rounded-xl border border-gray-400/20 bg-gray-500/10 px-7 text-sm font-semibold text-gray-300 transition-all duration-300 hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-300"
                >
                  <FaTimes />
                  انصراف
                </button>

                {/* Submit */}
                <button
                  type="submit"
                  className="flex h-[52px] items-center justify-center gap-2 rounded-xl border border-emerald-300/20 bg-gradient-to-l from-[#059669] via-[#0D9488] to-[#0F766E] px-9 text-sm font-bold text-white shadow-[0_5px_20px_rgba(16,185,129,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_25px_rgba(16,185,129,0.3)] active:scale-95"
                >
                  <FaSave className="text-lg" />
                  ثبت محصول
                </button>

              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}