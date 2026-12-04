// src/BankList.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUniversity,
  FaSearch,
  FaPlus,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaHashtag,
  FaFilter,
  FaSortAmountDown,
  FaTags,
  FaCoins,
  FaBuilding,
} from "react-icons/fa";

export default function BankList() {
  const [banks, setBanks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // جستجوی بانک‌ها
  const filteredBanks = banks.filter(
    (b) =>
      b.BankName?.toLowerCase().includes(search.toLowerCase()) ||
      b.CategoryName?.toLowerCase().includes(search.toLowerCase()) ||
      b.CurrencyName?.toLowerCase().includes(search.toLowerCase()) ||
      b.BankID?.toString().includes(search)
  );

  // تعداد کتگوری‌ها
  const totalCategories = new Set(
    banks.map((b) => b.CategoryName).filter(Boolean)
  ).size;

  // تعداد واحدهای پولی
  const totalCurrencies = new Set(
    banks.map((b) => b.CurrencyName).filter(Boolean)
  ).size;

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
              <FaUniversity className="text-2xl text-teal-300" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                لیست بانک‌ها
              </h2>

              <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                مدیریت، مشاهده و بررسی اطلاعات بانک‌ها
              </p>
            </div>
          </div>

          {/* Register Button */}
          <button
            onClick={() => navigate("/register_bank")}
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
            ثبت بانک جدید
          </button>
        </div>

        {/* Statistics / Search / Filter */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

          {/* Total Banks */}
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
                مجموع بانک‌ها
              </p>

              <h3 className="mt-2 text-2xl font-bold text-teal-300">
                {banks.length}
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
              <FaUniversity />
            </div>
          </div>

          {/* Categories */}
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
                تعداد کتگوری‌ها
              </p>

              <h3 className="mt-2 text-2xl font-bold text-emerald-300">
                {totalCategories}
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
              <FaTags />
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
              جستجوی بانک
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
                placeholder="نام بانک، کتگوری یا واحد پول..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`${inputStyle} pr-11`}
              />
            </div>
          </div>

          {/* Filter */}
          <div
            className="
              flex flex-col justify-center
              rounded-2xl
              border border-teal-400/15
              bg-[#021F24]/60
              p-4
            "
          >
            <label
              className="
                mb-2 flex items-center gap-2
                text-sm font-semibold text-slate-300
              "
            >
              <FaFilter className="text-teal-400" />
              فیلتر بانک‌ها
            </label>

            <select
              defaultValue=""
              className={`${inputStyle} cursor-pointer`}
            >
              <option value="" className="bg-[#032B2D]">
                تمام بانک‌ها
              </option>

              <option value="category" className="bg-[#032B2D]">
                بر اساس کتگوری
              </option>

              <option value="currency" className="bg-[#032B2D]">
                بر اساس واحد پول
              </option>
            </select>
          </div>
        </div>

        {/* Currency Statistics */}
        <div className="mb-6">
          <div
            className="
              flex items-center justify-between
              rounded-2xl
              border border-teal-400/15
              bg-[#021F24]/60
              p-4
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-xl
                  bg-cyan-400/10
                  text-xl text-cyan-300
                "
              >
                <FaCoins />
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  تعداد واحدهای پولی استفاده‌شده
                </p>

                <h3 className="mt-1 text-xl font-bold text-cyan-300">
                  {totalCurrencies}
                </h3>
              </div>
            </div>

            <FaMoneyBillWave className="text-2xl text-teal-400/40" />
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
              اطلاعات بانک‌ها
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
                {filteredBanks.length} بانک
              </span>

              {/* Sort */}
              <select
                defaultValue=""
                className="
                  rounded-lg
                  border border-teal-400/20
                  bg-[#021F24]
                  px-3 py-2
                  text-xs text-slate-300
                  outline-none
                  focus:border-teal-400
                "
              >
                <option value="" className="bg-[#032B2D]">
                  مرتب‌سازی پیش‌فرض
                </option>

                <option value="name-asc" className="bg-[#032B2D]">
                  نام بانک (الف تا ی)
                </option>

                <option value="name-desc" className="bg-[#032B2D]">
                  نام بانک (ی تا الف)
                </option>

                <option value="id-asc" className="bg-[#032B2D]">
                  شناسه (صعودی)
                </option>

                <option value="id-desc" className="bg-[#032B2D]">
                  شناسه (نزولی)
                </option>
              </select>

              <FaSortAmountDown className="text-teal-400" />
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
                  <FaUniversity className="animate-pulse" />
                </div>
              </div>

              {/* Loading Text */}
              <h3 className="mb-2 text-lg font-bold text-white">
                در حال بارگذاری اطلاعات
              </h3>

              <p className="mb-6 text-sm text-slate-400">
                لطفاً منتظر بمانید، اطلاعات بانک‌ها در حال دریافت است...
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
                سیستم مدیریت بانک‌ها
              </span>
            </div>
          ) : filteredBanks.length === 0 ? (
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
                <FaUniversity className="text-3xl text-teal-400" />
              </div>

              <h3 className="mb-2 font-bold text-slate-300">
                هیچ بانکی یافت نشد!
              </h3>

              <p className="text-sm text-slate-500">
                هنوز بانکی ثبت نشده یا نتیجه‌ای برای جستجوی شما وجود ندارد.
              </p>
            </div>
          ) : (
            /* Banks Table */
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
                      نام بانک
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      کتگوری
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      واحد پول
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      تاریخ ایجاد
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBanks.map((b) => (
                    <tr
                      key={b.BankID}
                      className="
                        border-b border-teal-400/10
                        text-slate-300
                        transition-all duration-200
                        hover:bg-teal-400/[0.06]
                      "
                    >
                      {/* Bank ID */}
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
                          {b.BankID}
                        </span>
                      </td>

                      {/* Bank Name */}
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
                            <FaUniversity />
                          </div>

                          <span className="font-semibold text-white">
                            {b.BankName}
                          </span>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-5 py-5">
                        <span
                          className="
                            inline-flex items-center gap-2
                            rounded-lg
                            border border-sky-400/20
                            bg-sky-400/10
                            px-3 py-2
                            text-sm text-sky-300
                          "
                        >
                          <FaTags />
                          {b.CategoryName || "-"}
                        </span>
                      </td>

                      {/* Currency */}
                      <td className="px-5 py-5">
                        <span
                          className="
                            inline-flex items-center gap-2
                            rounded-lg
                            border border-emerald-400/20
                            bg-emerald-400/10
                            px-3 py-2
                            text-sm text-emerald-300
                          "
                        >
                          <FaCoins />
                          {b.CurrencyName || "-"}
                        </span>
                      </td>

                      {/* Created At */}
                      <td className="px-5 py-5">
                        <span className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-400">
                          <FaCalendarAlt className="text-teal-400" />

                          {b.CreatedAt
                            ? new Date(b.CreatedAt).toLocaleDateString("fa-AF")
                            : "-"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        {banks.length > 0 && (
          <div
            className="
              mt-5 flex flex-col
              items-center justify-between
              gap-3 sm:flex-row
            "
          >
            <p className="text-xs text-slate-500">
              نمایش {filteredBanks.length} بانک از مجموع {banks.length} بانک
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
              سیستم مدیریت بانک‌ها
            </div>
          </div>
        )}
      </div>
    </div>
  );
}