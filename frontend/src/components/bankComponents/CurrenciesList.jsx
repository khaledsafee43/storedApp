import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaCoins,
  FaSearch,
  FaPlus,
  FaCalendarAlt,
  FaHashtag,
  FaMoneyBillWave,
  FaFilter,
  FaSortAmountDown,
  FaGlobe,
  FaTags,
} from "react-icons/fa";

export default function CurrenciesList() {
  const [currencies, setCurrencies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // گرفتن لیست واحدهای پول از سرور
  const fetchCurrencies = async () => {
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        await fetchCurrencies();
      } finally {
        setLoading(true);
      }
    };

    loadData();
  }, []);

  // فیلتر بر اساس جستجو
  const filteredCurrencies = currencies.filter(
    (c) =>
      c.CurrencyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.CurrencyCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#073D3A] via-[#032B2D] to-[#021F24] p-3 sm:p-5"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="overflow-hidden rounded-2xl border border-teal-400/20 bg-[#032B2D]/75 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">

          {/* Top Line */}
          <div className="mb-6 h-1 w-full rounded-full bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-400" />

          {/* Header */}
          <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10 text-2xl text-teal-300 shadow-lg shadow-teal-500/10">
                <FaCoins />
              </div>

              <div>
                <h1 className="text-xl font-extrabold text-white sm:text-2xl">
                  لیست واحدهای پول
                </h1>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  مدیریت و مشاهده واحدهای پول ثبت‌شده در سیستم
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/register_currency")}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-emerald-500 to-teal-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/30 transition hover:scale-[1.02] hover:from-emerald-400 hover:to-teal-400"
            >
              <FaPlus />
              افزودن واحد پول جدید
            </button>
          </div>

          {/* Loader */}
          {loading ? (
            <div className="relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden p-8">
              <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-teal-400/10 blur-[70px]" />

              <div className="relative mb-7 flex h-24 w-24 items-center justify-center">
                <div className="absolute inset-0 animate-spin rounded-full border-4 border-teal-400/10 border-t-teal-400 border-l-emerald-400" />

                <div className="absolute inset-3 animate-[spin_1.5s_linear_infinite_reverse] rounded-full border-2 border-cyan-400/20 border-b-cyan-300" />

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400/20 to-emerald-400/10 text-2xl text-teal-300 shadow-[0_0_25px_rgba(45,212,191,0.2)]">
                  <FaCoins className="animate-pulse" />
                </div>
              </div>

              <h3 className="mb-2 text-lg font-bold text-white">
                در حال بارگذاری اطلاعات واحدهای پول
              </h3>

              <p className="mb-6 text-center text-sm text-slate-400">
                لطفاً منتظر بمانید، اطلاعات واحدهای پول در حال دریافت است...
              </p>

              <div className="h-1.5 w-52 overflow-hidden rounded-full bg-teal-400/10">
                <div
                  className="h-full w-1/2 rounded-full bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-400"
                  style={{ animation: "loading 1.5s ease-in-out infinite" }}
                />
              </div>

              <style>
                {`
                  @keyframes loading {
                    0% { transform: translateX(100%); }
                    50% { transform: translateX(0%); }
                    100% { transform: translateX(-100%); }
                  }
                `}
              </style>

              <span className="mt-5 text-xs text-teal-400/60">
                سیستم مدیریت واحدهای پول
              </span>
            </div>
          ) : (
            <>
              {/* Statistics Cards */}
              <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {/* Total Currencies */}
                <div className="rounded-xl border border-teal-400/15 bg-[#064E45]/30 p-4 transition hover:border-teal-400/40">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">
                        تعداد واحدهای پول
                      </p>
                      <h3 className="mt-2 text-2xl font-extrabold text-white">
                        {currencies.length}
                      </h3>
                      <span className="mt-1 block text-xs text-emerald-400">
                        واحد پول ثبت‌شده
                      </span>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-xl text-emerald-400">
                      <FaCoins />
                    </div>
                  </div>
                </div>

                {/* Search Results */}
                <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/5 p-4 transition hover:border-cyan-400/40">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">
                        نتایج جستجو
                      </p>
                      <h3 className="mt-2 text-2xl font-extrabold text-white">
                        {filteredCurrencies.length}
                      </h3>
                      <span className="mt-1 block text-xs text-cyan-400">
                        واحد پول یافت‌شده
                      </span>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-xl text-cyan-400">
                      <FaSearch />
                    </div>
                  </div>
                </div>

                {/* Currency Codes */}
                <div className="rounded-xl border border-purple-400/15 bg-purple-400/5 p-4 transition hover:border-purple-400/40">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">
                        تعداد کدهای پول
                      </p>
                      <h3 className="mt-2 text-2xl font-extrabold text-white">
                        {new Set(currencies.map((c) => c.CurrencyCode)).size}
                      </h3>
                      <span className="mt-1 block text-xs text-purple-400">
                        کدهای ثبت‌شده
                      </span>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-400/10 text-xl text-purple-400">
                      <FaHashtag />
                    </div>
                  </div>
                </div>
              </div>

              {/* Search & Filter */}
              <div className="mb-6 rounded-xl border border-teal-400/15 bg-[#021F24]/60 p-4">
                <div className="mb-4 flex items-center gap-2">
                  <FaFilter className="text-teal-400" />
                  <h3 className="font-bold text-white">
                    جستجو و فیلتر اطلاعات
                  </h3>
                </div>

                <div className="flex flex-col gap-3 lg:flex-row">
                  {/* Search */}
                  <div className="relative flex-1">
                    <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-teal-400" />

                    <input
                      type="text"
                      placeholder="جستجو بر اساس نام یا کد واحد پول..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full rounded-xl border border-teal-400/20 bg-[#032B2D] py-3 pr-11 pl-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/10"
                    />
                  </div>

                  {/* Filter UI */}
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 rounded-xl border border-teal-400/20 bg-[#032B2D] px-5 py-3 text-sm text-slate-300 transition hover:border-teal-400/50 hover:text-teal-300"
                  >
                    <FaFilter className="text-teal-400" />
                    فیلتر اطلاعات
                  </button>

                  {/* Sort UI */}
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 rounded-xl border border-teal-400/20 bg-[#032B2D] px-5 py-3 text-sm text-slate-300 transition hover:border-teal-400/50 hover:text-teal-300"
                  >
                    <FaSortAmountDown className="text-teal-400" />
                    مرتب‌سازی
                  </button>
                </div>
              </div>

              {/* Table Header */}
              <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-bold text-white">
                    اطلاعات واحدهای پول
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    فهرست تمام واحدهای پول ثبت‌شده
                  </p>
                </div>

                <span className="w-fit rounded-lg border border-teal-400/20 bg-teal-400/10 px-3 py-2 text-xs text-teal-300">
                  مجموع: {filteredCurrencies.length} مورد
                </span>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-teal-400/15">
                <table className="w-full min-w-[750px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-gradient-to-l from-[#064E45] to-[#073D3A] text-teal-50">
                      <th className="border-b border-teal-400/20 px-5 py-4 text-center font-bold">
                        <div className="flex items-center justify-center gap-2">
                          <FaCalendarAlt className="text-teal-300" />
                          تاریخ ایجاد
                        </div>
                      </th>

                      <th className="border-b border-teal-400/20 px-5 py-4 text-center font-bold">
                        <div className="flex items-center justify-center gap-2">
                          <FaHashtag className="text-teal-300" />
                          کد واحد پول
                        </div>
                      </th>

                      <th className="border-b border-teal-400/20 px-5 py-4 text-center font-bold">
                        <div className="flex items-center justify-center gap-2">
                          <FaMoneyBillWave className="text-teal-300" />
                          نام واحد پول
                        </div>
                      </th>

                      <th className="border-b border-teal-400/20 px-5 py-4 text-center font-bold">
                        <div className="flex items-center justify-center gap-2">
                          <FaGlobe className="text-teal-300" />
                          شناسه
                        </div>
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCurrencies.length > 0 ? (
                      filteredCurrencies.map((currency, index) => (
                        <tr
                          key={currency.CurrencyID}
                          className={`border-b border-teal-400/10 text-slate-300 transition hover:bg-teal-400/10 ${
                            index % 2 === 0
                              ? "bg-[#032B2D]/40"
                              : "bg-[#021F24]/40"
                          }`}
                        >
                          <td className="px-5 py-4 text-center text-slate-400">
                            <div className="flex items-center justify-center gap-2">
                              <FaCalendarAlt className="text-xs text-teal-500" />
                              {currency.CreatedAt
                                ? new Date(currency.CreatedAt).toLocaleDateString("fa-AF")
                                : "-"}
                            </div>
                          </td>

                          <td className="px-5 py-4 text-center">
                            <span className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 font-semibold text-cyan-300">
                              {currency.CurrencyCode}
                            </span>
                          </td>

                          <td className="px-5 py-4 text-center font-semibold text-white">
                            {currency.CurrencyName}
                          </td>

                          <td className="px-5 py-4 text-center">
                            <span className="rounded-lg bg-slate-700/40 px-3 py-1.5 text-xs text-slate-300">
                              {currency.CurrencyID}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="px-5 py-16 text-center">
                          <div className="flex flex-col items-center justify-center">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10 text-3xl text-teal-400">
                              <FaCoins />
                            </div>

                            <h3 className="mb-2 font-bold text-white">
                              هیچ واحد پولی یافت نشد!
                            </h3>

                            <p className="text-sm text-slate-400">
                              اطلاعاتی برای نمایش وجود ندارد.
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div className="mt-5 flex flex-col justify-between gap-3 border-t border-teal-400/10 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center">
                <span>
                  سیستم مدیریت واحدهای پول
                </span>

                <span className="flex items-center gap-2">
                  <FaTags className="text-teal-400" />
                  تعداد کل واحدهای پول: {currencies.length}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}