// src/Transactions.jsx

import React, { useState } from "react";

import {
  FaExchangeAlt,
  FaSearch,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaUniversity,
  FaHashtag,
  FaFilter,
  FaSortAmountDown,
  FaWallet,
  FaArrowLeft,
  FaArrowRight,
  FaAlignLeft,
} from "react-icons/fa";

export default function Transactions() {
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // جستجوی تراکنش‌ها
  const filteredTransfers = transfers.filter(
    (t) =>
      t.TransferID?.toString().includes(search) ||
      t.FromBankName?.toLowerCase().includes(search.toLowerCase()) ||
      t.ToBankName?.toLowerCase().includes(search.toLowerCase()) ||
      t.Description?.toLowerCase().includes(search.toLowerCase())
  );

  // مجموع مبلغ انتقال‌ها
  const totalAmount = transfers.reduce(
    (total, t) => total + Number(t.Amount || 0),
    0
  );

  // تعداد بانک‌های استفاده‌شده
  const totalBanks = new Set(
    transfers
      .flatMap((t) => [t.FromBankName, t.ToBankName])
      .filter(Boolean)
  ).size;

  // استایل مشترک ورودی‌ها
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
              <FaExchangeAlt className="text-2xl text-teal-300" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                لیست تراکنش‌ها
              </h2>

              <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                مدیریت، مشاهده و بررسی انتقالات بانکی
              </p>
            </div>
          </div>
        </div>

        {/* Statistics / Search / Filter / Sort */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

          {/* Total Transactions */}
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
                مجموع تراکنش‌ها
              </p>

              <h3 className="mt-2 text-2xl font-bold text-teal-300">
                {transfers.length}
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
              <FaExchangeAlt />
            </div>
          </div>

          {/* Total Amount */}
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
                مجموع مبلغ انتقالات
              </p>

              <h3 className="mt-2 text-xl font-bold text-emerald-300">
                {totalAmount.toLocaleString("en-US")}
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
              <FaMoneyBillWave />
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
              جستجوی تراکنش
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
                placeholder="شناسه، بانک یا توضیحات..."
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
              فیلتر تراکنش‌ها
            </label>

            <select
              defaultValue=""
              className={`${inputStyle} cursor-pointer`}
            >
              <option value="" className="bg-[#032B2D]">
                تمام تراکنش‌ها
              </option>

              <option value="today" className="bg-[#032B2D]">
                تراکنش‌های امروز
              </option>

              <option value="week" className="bg-[#032B2D]">
                تراکنش‌های این هفته
              </option>

              <option value="month" className="bg-[#032B2D]">
                تراکنش‌های این ماه
              </option>
            </select>
          </div>

        </div>

        {/* Bank Statistics */}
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
                <FaUniversity />
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  تعداد بانک‌های استفاده‌شده
                </p>

                <h3 className="mt-1 text-xl font-bold text-cyan-300">
                  {totalBanks}
                </h3>
              </div>
            </div>

            <FaWallet className="text-2xl text-teal-400/40" />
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
              <FaExchangeAlt className="text-teal-400" />
              اطلاعات تراکنش‌ها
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
                {filteredTransfers.length} تراکنش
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

                <option value="amount-asc" className="bg-[#032B2D]">
                  مبلغ (کم به زیاد)
                </option>

                <option value="amount-desc" className="bg-[#032B2D]">
                  مبلغ (زیاد به کم)
                </option>

                <option value="date-asc" className="bg-[#032B2D]">
                  تاریخ (قدیمی به جدید)
                </option>

                <option value="date-desc" className="bg-[#032B2D]">
                  تاریخ (جدید به قدیمی)
                </option>
              </select>

              <FaSortAmountDown className="text-teal-400" />
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div
              className="
                flex min-h-[350px]
                flex-col items-center justify-center
                gap-6 p-8
              "
            >
              <div className="relative flex h-24 w-24 items-center justify-center">
                <div
                  className="
                    absolute inset-0 animate-spin
                    rounded-full
                    border-4 border-teal-400/10
                    border-t-teal-400
                    border-r-emerald-400
                  "
                />

                <div
                  className="
                    absolute inset-3 animate-spin
                    rounded-full
                    border-4 border-emerald-400/10
                    border-b-emerald-400
                    [animation-direction:reverse]
                    [animation-duration:1.5s]
                  "
                />

                <div
                  className="
                    flex h-12 w-12 animate-pulse
                    items-center justify-center
                    rounded-xl
                    border border-teal-400/30
                    bg-gradient-to-br
                    from-[#087F70] to-[#032B2D]
                    shadow-[0_0_25px_rgba(45,212,191,0.25)]
                  "
                >
                  <FaExchangeAlt className="text-2xl text-teal-200" />
                </div>
              </div>

              <div className="text-center">
                <h3 className="animate-pulse text-lg font-bold text-teal-300">
                  در حال بارگذاری تراکنش‌ها
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  لطفاً چند لحظه صبر کنید...
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-bounce rounded-full bg-teal-400" />

                <span
                  className="
                    h-2 w-2 animate-bounce
                    rounded-full bg-teal-400
                    [animation-delay:150ms]
                  "
                />

                <span
                  className="
                    h-2 w-2 animate-bounce
                    rounded-full bg-teal-400
                    [animation-delay:300ms]
                  "
                />
              </div>
            </div>
          ) : filteredTransfers.length === 0 ? (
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
                <FaExchangeAlt className="text-3xl text-teal-400" />
              </div>

              <h3 className="mb-2 font-bold text-slate-300">
                هیچ تراکنشی یافت نشد!
              </h3>

              <p className="text-sm text-slate-500">
                هنوز تراکنشی ثبت نشده یا نتیجه‌ای برای جستجوی شما وجود ندارد.
              </p>
            </div>
          ) : (
            /* Transactions Table */
            <div className="w-full overflow-x-auto">
              <table
                className="w-full min-w-[1000px] border-collapse text-right"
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
                      بانک مبدأ
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      بانک مقصد
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      مبلغ
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      تاریخ انتقال
                    </th>

                    <th className="px-5 py-4 text-sm font-bold">
                      توضیحات
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransfers.map((t) => (
                    <tr
                      key={t.TransferID}
                      className="
                        border-b border-teal-400/10
                        text-slate-300
                        transition-all duration-200
                        hover:bg-teal-400/[0.06]
                      "
                    >
                      {/* Transfer ID */}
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
                          {t.TransferID}
                        </span>
                      </td>

                      {/* From Bank */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div
                            className="
                              flex h-9 w-9
                              items-center justify-center
                              rounded-lg
                              bg-rose-400/10
                              text-rose-300
                            "
                          >
                            <FaArrowRight />
                          </div>

                          <span className="font-semibold text-white">
                            {t.FromBankName || "نامشخص"}
                          </span>
                        </div>
                      </td>

                      {/* To Bank */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div
                            className="
                              flex h-9 w-9
                              items-center justify-center
                              rounded-lg
                              bg-emerald-400/10
                              text-emerald-300
                            "
                          >
                            <FaArrowLeft />
                          </div>

                          <span className="font-semibold text-white">
                            {t.ToBankName || "نامشخص"}
                          </span>
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="px-5 py-5">
                        <span
                          className="
                            inline-flex items-center gap-2
                            whitespace-nowrap
                            rounded-lg
                            border border-emerald-400/20
                            bg-emerald-400/10
                            px-3 py-2
                            text-sm font-bold
                            text-emerald-300
                          "
                        >
                          <FaMoneyBillWave />
                          {Number(t.Amount || 0).toLocaleString("en-US")}
                        </span>
                      </td>

                      {/* Transfer Date */}
                      <td className="px-5 py-5">
                        <span className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-400">
                          <FaCalendarAlt className="text-teal-400" />

                          {t.TransferDate
                            ? new Date(t.TransferDate).toLocaleDateString("fa-AF")
                            : "-"}
                        </span>
                      </td>

                      {/* Description */}
                      <td className="px-5 py-5">
                        <span className="flex max-w-[250px] items-center gap-2 text-sm text-slate-400">
                          <FaAlignLeft className="shrink-0 text-teal-400" />

                          <span className="truncate">
                            {t.Description || "بدون توضیحات"}
                          </span>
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
        {!loading && transfers.length > 0 && (
          <div
            className="
              mt-5 flex flex-col
              items-center justify-between
              gap-3 sm:flex-row
            "
          >
            <p className="text-xs text-slate-500">
              نمایش {filteredTransfers.length} تراکنش از مجموع {transfers.length} تراکنش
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
              سیستم مدیریت تراکنش‌ها
            </div>
          </div>
        )}
      </div>
    </div>
  );
}