// src/BankCategories.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  FaTags,
  FaSearch,
  FaPlus,
  FaTrash,
  FaCalendarAlt,
  FaHashtag,
  FaFilter,
  FaBuilding,
  FaSpinner,
  FaLayerGroup,
  FaAlignLeft,
} from "react-icons/fa";

export default function BankCategories() {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // 📦 دریافت کتگوری‌ها از API
  const fetchCategories = async () => {
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 🔍 فیلتر بر اساس جستجو
  const filteredCategories = categories.filter(
    (cat) =>
      cat.CategoryName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (cat.Description &&
        cat.Description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // 🗑 حذف کتگوری
  const handleDelete = async (id) => {
    if (!window.confirm("آیا از حذف این کتگوری اطمینان دارید؟")) return;
  };

  const inputStyle = `
    w-full rounded-xl
    border border-teal-400/20
    bg-[#021F24]/80
    py-3 px-4
    text-sm text-white
    outline-none
    placeholder:text-slate-500
    transition-all duration-300
    focus:border-teal-400
    focus:ring-2 focus:ring-teal-400/10
  `;

  return (
    <div
      dir="rtl"
      className="relative min-h-screen w-full overflow-hidden p-3 sm:p-5"
    >
      {/* Background */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-br
          from-[#073D3A]
          via-[#032B2D]
          to-[#021F24]
        "
      />

      {/* Background Glow */}
      <div
        className="
          pointer-events-none absolute
          -right-32 -top-32
          h-96 w-96 rounded-full
          bg-teal-400/10 blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none absolute
          -bottom-32 -left-32
          h-96 w-96 rounded-full
          bg-emerald-400/10 blur-[120px]
        "
      />

      {/* Main Container */}
      <div
        className="
          relative mx-auto max-w-[1400px]
          overflow-hidden
          rounded-2xl
          border border-teal-400/20
          bg-[#032B2D]/75
          p-4 sm:p-6
          shadow-[0_10px_40px_rgba(0,0,0,0.25)]
          backdrop-blur-xl
        "
      >
        {/* Top Gradient Line */}
        <div
          className="
            absolute left-0 top-0 h-1 w-full
            bg-gradient-to-l
            from-emerald-400
            via-teal-400
            to-cyan-400
          "
        />

        {/* Header */}
        <div
          className="
            mb-7 flex flex-col
            items-start justify-between
            gap-4 sm:flex-row sm:items-center
          "
        >
          <div className="flex items-center gap-4">
            <div
              className="
                flex h-14 w-14 shrink-0
                items-center justify-center
                rounded-2xl
                border border-teal-400/30
                bg-gradient-to-br
                from-teal-400/20
                to-emerald-500/5
                shadow-[0_0_25px_rgba(45,212,191,0.10)]
              "
            >
              <FaTags className="text-2xl text-teal-300" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                لیست کتگوری‌های بانک
              </h2>

              <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                مدیریت، مشاهده و بررسی کتگوری‌های بانکی
              </p>
            </div>
          </div>

          {/* Register Button */}
          <button
            onClick={() => navigate("/register_category")}
            className="
              flex w-full items-center justify-center gap-2
              rounded-xl
              border border-emerald-300/20
              bg-gradient-to-l
              from-[#059669] to-[#0F766E]
              px-5 py-3
              text-sm font-bold text-white
              shadow-[0_5px_20px_rgba(16,185,129,0.15)]
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-[0_5px_25px_rgba(16,185,129,0.3)]
              sm:w-auto
            "
          >
            <FaPlus />
            ثبت کتگوری جدید
          </button>
        </div>

        {/* Statistics / Search / Filter */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

          {/* Total Categories */}
          <div
            className="
              flex items-center justify-between
              rounded-2xl
              border border-teal-400/15
              bg-[#021F24]/60
              p-4
            "
          >
            <div>
              <p className="text-xs text-slate-400">
                مجموع کتگوری‌ها
              </p>

              <h3 className="mt-2 text-2xl font-bold text-teal-300">
                {categories.length}
              </h3>
            </div>

            <div
              className="
                flex h-12 w-12
                items-center justify-center
                rounded-xl
                bg-teal-400/10
                text-xl text-teal-300
              "
            >
              <FaLayerGroup />
            </div>
          </div>

          {/* Search */}
          <div
            className="
              flex flex-col justify-center
              rounded-2xl
              border border-teal-400/15
              bg-[#021F24]/60
              p-4
            "
          >
            <label className="mb-2 text-sm font-semibold text-slate-300">
              جستجوی کتگوری
            </label>

            <div className="relative">
              <FaSearch
                className="
                  absolute right-4 top-1/2
                  -translate-y-1/2
                  text-teal-400
                "
              />

              <input
                type="text"
                placeholder="نام کتگوری یا توضیحات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`${inputStyle} pr-11`}
              />
            </div>
          </div>

          {/* Filter UI */}
          <div
            className="
              flex flex-col justify-center
              rounded-2xl
              border border-teal-400/15
              bg-[#021F24]/60
              p-4
            "
          >
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <FaFilter className="text-teal-400" />
              فیلتر کتگوری‌ها
            </label>

            <select
              defaultValue=""
              className={`${inputStyle} cursor-pointer`}
            >
              <option value="" className="bg-[#032B2D]">
                تمام کتگوری‌ها
              </option>

              <option value="name" className="bg-[#032B2D]">
                بر اساس نام
              </option>

              <option value="date" className="bg-[#032B2D]">
                بر اساس تاریخ ایجاد
              </option>
            </select>
          </div>

          {/* Search Results */}
          <div
            className="
              flex items-center justify-between
              rounded-2xl
              border border-teal-400/15
              bg-[#021F24]/60
              p-4
            "
          >
            <div>
              <p className="text-xs text-slate-400">
                نتایج جستجو
              </p>

              <h3 className="mt-2 text-2xl font-bold text-emerald-300">
                {filteredCategories.length}
              </h3>
            </div>

            <div
              className="
                flex h-12 w-12
                items-center justify-center
                rounded-xl
                bg-emerald-400/10
                text-xl text-emerald-300
              "
            >
              <FaSearch />
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div
          className="
            overflow-hidden
            rounded-2xl
            border border-teal-400/20
            bg-[#021F24]/60
            shadow-[0_5px_25px_rgba(0,0,0,0.15)]
          "
        >
          {/* Table Header */}
          <div
            className="
              flex flex-col justify-between
              gap-3 border-b border-teal-400/15
              px-4 py-4
              sm:flex-row sm:items-center sm:px-5
            "
          >
            <h3 className="flex items-center gap-2 font-bold text-white">
              <FaBuilding className="text-teal-400" />
              اطلاعات کتگوری‌های بانک
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className="
                  w-fit rounded-lg
                  border border-teal-400/20
                  bg-teal-400/10
                  px-3 py-1.5
                  text-xs text-teal-300
                "
              >
                {filteredCategories.length} کتگوری
              </span>
            </div>
          </div>

          {/* Beautiful Loader */}
          {loading ? (
            <div className="relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden p-8">

              {/* Loader Background Glow */}
              <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-teal-400/10 blur-[70px]" />

              {/* Animated Loader */}
              <div className="relative mb-7 flex h-24 w-24 items-center justify-center">

                {/* Outer Ring */}
                <div
                  className="
                    absolute inset-0
                    rounded-full
                    border-4 border-teal-400/10
                    border-t-teal-400
                    border-l-emerald-400
                    animate-spin
                  "
                />

                {/* Middle Ring */}
                <div
                  className="
                    absolute inset-3
                    rounded-full
                    border-2 border-cyan-400/20
                    border-b-cyan-300
                    animate-[spin_1.5s_linear_infinite_reverse]
                  "
                />

                {/* Center Icon */}
                <div
                  className="
                    flex h-12 w-12
                    items-center justify-center
                    rounded-xl
                    bg-gradient-to-br
                    from-teal-400/20
                    to-emerald-400/10
                    text-2xl text-teal-300
                    shadow-[0_0_25px_rgba(45,212,191,0.2)]
                  "
                >
                  <FaTags className="animate-pulse" />
                </div>
              </div>

              {/* Loading Text */}
              <h3 className="mb-2 text-lg font-bold text-white">
                در حال بارگذاری اطلاعات
              </h3>

              <p className="mb-6 text-sm text-slate-400">
                لطفاً منتظر بمانید، اطلاعات کتگوری‌ها در حال دریافت است...
              </p>

              {/* Progress Bar */}
              <div className="h-1.5 w-52 overflow-hidden rounded-full bg-teal-400/10">
                <div
                  className="
                    h-full w-1/2
                    rounded-full
                    bg-gradient-to-l
                    from-emerald-400
                    via-teal-400
                    to-cyan-400
                    animate-[loading_1.5s_ease-in-out_infinite]
                  "
                  style={{
                    animation: "loading 1.5s ease-in-out infinite",
                  }}
                />
              </div>

              <style>
                {`
                  @keyframes loading {
                    0% {
                      transform: translateX(100%);
                    }
                    50% {
                      transform: translateX(0%);
                    }
                    100% {
                      transform: translateX(-100%);
                    }
                  }
                `}
              </style>

              <span className="mt-5 text-xs text-teal-400/60">
                سیستم مدیریت کتگوری‌های بانک
              </span>
            </div>
          ) : filteredCategories.length === 0 ? (

            /* Empty State */
            <div className="flex min-h-[300px] flex-col items-center justify-center p-8 text-center">
              <div
                className="
                  mb-4 flex h-20 w-20
                  items-center justify-center
                  rounded-full
                  border border-teal-400/20
                  bg-teal-400/10
                "
              >
                <FaTags className="text-3xl text-teal-400" />
              </div>

              <h3 className="mb-2 font-bold text-slate-300">
                هیچ کتگوری‌ای یافت نشد!
              </h3>

              <p className="text-sm text-slate-500">
                هنوز کتگوری‌ای ثبت نشده یا نتیجه‌ای برای جستجوی شما وجود ندارد.
              </p>
            </div>

          ) : (

            /* Categories Table */
            <div className="w-full overflow-x-auto">
              <table
                className="w-full min-w-[900px] border-collapse text-right"
                dir="rtl"
              >
                <thead>
                  <tr
                    className="
                      border-b border-teal-400/20
                      bg-[#064E45]/60
                      text-teal-100
                    "
                  >
                    <th className="px-5 py-4 text-sm font-bold">
                      شناسه
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      نام کتگوری
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      توضیحات
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      تاریخ ایجاد
                    </th>

                    <th className="px-5 py-4 text-sm font-bold text-center">
                      عملیات
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCategories.map((cat) => (
                    <tr
                      key={cat.CategoryID}
                      className="
                        border-b border-teal-400/10
                        text-slate-300
                        transition-all duration-200
                        hover:bg-teal-400/[0.06]
                      "
                    >
                      {/* Category ID */}
                      <td className="px-5 py-5">
                        <span
                          className="
                            inline-flex h-8 min-w-8
                            items-center justify-center
                            rounded-lg
                            border border-teal-400/20
                            bg-teal-400/10
                            px-2
                            text-xs font-bold
                            text-teal-300
                          "
                        >
                          {cat.CategoryID}
                        </span>
                      </td>

                      {/* Category Name */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div
                            className="
                              flex h-9 w-9
                              items-center justify-center
                              rounded-lg
                              bg-teal-400/10
                              text-teal-300
                            "
                          >
                            <FaTags />
                          </div>

                          <span className="font-semibold text-white">
                            {cat.CategoryName}
                          </span>
                        </div>
                      </td>

                      {/* Description */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                          <FaAlignLeft className="shrink-0 text-teal-400" />

                          <span>
                            {cat.Description || "-"}
                          </span>
                        </div>
                      </td>

                      {/* Created At */}
                      <td className="px-5 py-5">
                        <span className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-400">
                          <FaCalendarAlt className="text-teal-400" />

                          {cat.CreatedAt
                            ? new Date(cat.CreatedAt).toLocaleDateString("fa-IR")
                            : "-"}
                        </span>
                      </td>

                      {/* Delete */}
                      <td className="px-5 py-5 text-center">
                        <button
                          onClick={() => handleDelete(cat.CategoryID)}
                          className="
                            inline-flex items-center justify-center gap-2
                            rounded-lg
                            border border-red-400/20
                            bg-red-400/10
                            px-4 py-2
                            text-xs font-semibold text-red-400
                            transition-all duration-300
                            hover:border-red-400/40
                            hover:bg-red-500/20
                            hover:text-red-300
                          "
                        >
                          <FaTrash />
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        {!loading && categories.length > 0 && (
          <div
            className="
              mt-5 flex flex-col
              items-center justify-between
              gap-3 sm:flex-row
            "
          >
            <p className="text-xs text-slate-500">
              نمایش {filteredCategories.length} کتگوری از مجموع{" "}
              {categories.length} کتگوری
            </p>

            <div
              className="
                flex items-center gap-2
                rounded-lg
                border border-teal-400/15
                bg-[#021F24]/60
                px-3 py-2
                text-xs text-teal-300
              "
            >
              <FaHashtag />
              سیستم مدیریت کتگوری‌های بانک
            </div>
          </div>
        )}
      </div>
    </div>
  );
}