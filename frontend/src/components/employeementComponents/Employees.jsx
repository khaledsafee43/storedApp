import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUsers,
  FaUserTie,
  FaUser,
  FaPhone,
  FaBriefcase,
  FaCalendarAlt,
  FaHashtag,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaSearch,
  FaFilter,
  FaSortAmountDown,
  FaUserPlus,
  FaAddressCard,
  FaUserCheck,
} from "react-icons/fa";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  // برای ویرایش
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    FirstName: "",
    LastName: "",
    Role: "",
    PhoneNumber: "",
  });

  // شروع ویرایش
  const startEdit = (emp) => {
    setEditId(emp.EmployeeID);
    setEditData({
      FirstName: emp.FirstName,
      LastName: emp.LastName,
      Role: emp.Role,
      PhoneNumber: emp.PhoneNumber,
    });
  };

  // حذف کارمند
  const handleDelete = async (id) => {
    if (!window.confirm("آیا مطمئن هستید که می‌خواهید حذف کنید؟")) return;
  };

  // ذخیره ویرایش
  const saveEdit = async () => {};

  return (
    <div
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#073D3A] via-[#032B2D] to-[#021F24] p-3 sm:p-6"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-teal-300">
              <FaUsers />
              <span>مدیریت مالی / کارمندان</span>
            </div>

            <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
              لیست کارمندان
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              مدیریت، مشاهده و ویرایش اطلاعات کارمندان
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10 text-xl text-teal-300">
              <FaUserTie />
            </div>

            <div>
              <p className="text-xs text-slate-400">بخش مدیریت</p>
              <p className="font-bold text-white">کارمندان سیستم</p>
            </div>
          </div>
        </div>

        {/* Main Container */}
        <div className="overflow-hidden rounded-2xl border border-teal-400/20 bg-[#032B2D]/75 shadow-2xl shadow-black/20 backdrop-blur-xl">

          {/* Top Gradient Line */}
          <div className="h-1 w-full rounded-full bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-400" />

          <div className="p-4 sm:p-7">

            {/* Statistics Cards */}
            <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {/* Total Employees */}
              <div className="group flex items-center gap-4 rounded-2xl border border-teal-400/15 bg-[#021F24]/70 p-5 transition hover:border-teal-400/40">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400/10 text-2xl text-teal-300 transition group-hover:scale-110">
                  <FaUsers />
                </div>

                <div>
                  <p className="text-sm text-slate-400">مجموع کارمندان</p>
                  <h3 className="mt-1 text-2xl font-extrabold text-white">
                    {employees.length}
                  </h3>
                </div>
              </div>

              {/* Registered */}
              <div className="group flex items-center gap-4 rounded-2xl border border-emerald-400/15 bg-[#021F24]/70 p-5 transition hover:border-emerald-400/40">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-2xl text-emerald-300 transition group-hover:scale-110">
                  <FaUserCheck />
                </div>

                <div>
                  <p className="text-sm text-slate-400">کارمندان ثبت‌شده</p>
                  <h3 className="mt-1 text-2xl font-extrabold text-white">
                    {employees.length}
                  </h3>
                </div>
              </div>

              {/* Roles */}
              <div className="group flex items-center gap-4 rounded-2xl border border-cyan-400/15 bg-[#021F24]/70 p-5 transition hover:border-cyan-400/40">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-2xl text-cyan-300 transition group-hover:scale-110">
                  <FaBriefcase />
                </div>

                <div>
                  <p className="text-sm text-slate-400">تعداد نقش‌ها</p>
                  <h3 className="mt-1 text-2xl font-extrabold text-white">
                    {new Set(employees.map((e) => e.Role).filter(Boolean)).size}
                  </h3>
                </div>
              </div>
            </div>

            {/* Table Header */}
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-teal-400/10 pb-5 sm:flex-row sm:items-center">

              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                  <FaAddressCard className="text-teal-400" />
                  معلومات کارمندان
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  لیست تمام کارمندان ثبت‌شده در سیستم
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
                  مجموع: {employees.length} کارمند
                </span>
              </div>
            </div>

            {/* Search and Filter Design */}
            <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">

              <div className="relative md:col-span-2">
                <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-teal-400" />

                <input
                  type="text"
                  placeholder="جستجو در لیست کارمندان..."
                  className="h-12 w-full rounded-xl border border-teal-400/15 bg-[#021F24]/80 pr-11 pl-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/10"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-teal-400/15 bg-[#021F24]/80 px-4 py-3 text-sm text-slate-300 transition hover:border-teal-400/40 hover:text-teal-300"
                >
                  <FaFilter />
                  فیلتر
                </button>

                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-teal-400/15 bg-[#021F24]/80 px-4 py-3 text-sm text-slate-300 transition hover:border-teal-400/40 hover:text-teal-300"
                >
                  <FaSortAmountDown />
                  مرتب‌سازی
                </button>
              </div>
            </div>

            {/* Beautiful Loader */}
            {loading ? (
              <div className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-teal-400/10 bg-[#021F24]/60 p-8">

                {/* Background Glow */}
                <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-teal-400/10 blur-[90px]" />

                <div className="relative mb-8 flex h-32 w-32 items-center justify-center">

                  {/* Outer Ring */}
                  <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-teal-400/10 border-t-teal-400 border-l-emerald-400" />

                  {/* Middle Ring */}
                  <div className="absolute inset-3 animate-[spin_2s_linear_infinite_reverse] rounded-full border-[3px] border-cyan-400/10 border-b-cyan-300 border-r-emerald-300" />

                  {/* Inner Ring */}
                  <div className="absolute inset-6 animate-spin rounded-full border-2 border-dashed border-teal-300/30" />

                  {/* Center Icon */}
                  <div className="flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl border border-teal-300/20 bg-gradient-to-br from-teal-400/20 to-emerald-400/10 text-3xl text-teal-300 shadow-[0_0_35px_rgba(45,212,191,0.25)]">
                    <FaUsers />
                  </div>

                  {/* Orbit Dots */}
                  <div className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-teal-300 shadow-[0_0_15px_rgba(45,212,191,0.8)]" />

                  <div className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.8)]" />

                </div>

                <h3 className="mb-2 text-xl font-extrabold text-white">
                  در حال بارگذاری کارمندان
                </h3>

                <p className="mb-7 text-center text-sm text-slate-400">
                  لطفاً منتظر بمانید، اطلاعات کارمندان در حال آماده‌سازی است.
                </p>

                {/* Loading Progress */}
                <div className="h-1.5 w-56 overflow-hidden rounded-full bg-teal-400/10">
                  <div
                    className="h-full w-1/2 rounded-full bg-gradient-to-l from-emerald-400 via-teal-400 to-cyan-400"
                    style={{
                      animation: "employeeLoading 1.5s ease-in-out infinite",
                    }}
                  />
                </div>

                <style>
                  {`
                    @keyframes employeeLoading {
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

                <span className="mt-6 text-xs text-teal-400/60">
                  سیستم مدیریت کارمندان
                </span>
              </div>
            ) : (
              /* Employees Table */
              <div className="overflow-hidden rounded-2xl border border-teal-400/15 bg-[#021F24]/50">

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1050px] text-right">

                    <thead>
                      <tr className="bg-gradient-to-l from-[#07534B] to-[#06413D] text-sm text-teal-100">

                        <th className="border-b border-teal-300/10 px-5 py-5">
                          <FaHashtag className="inline ml-2" />
                          شماره
                        </th>

                        <th className="border-b border-teal-300/10 px-5 py-5">
                          <FaUser className="inline ml-2" />
                          نام
                        </th>

                        <th className="border-b border-teal-300/10 px-5 py-5">
                          تخلص
                        </th>

                        <th className="border-b border-teal-300/10 px-5 py-5">
                          <FaBriefcase className="inline ml-2" />
                          نقش
                        </th>

                        <th className="border-b border-teal-300/10 px-5 py-5">
                          <FaPhone className="inline ml-2" />
                          شماره تماس
                        </th>

                        <th className="border-b border-teal-300/10 px-5 py-5">
                          <FaCalendarAlt className="inline ml-2" />
                          تاریخ ثبت
                        </th>

                        <th className="border-b border-teal-300/10 px-5 py-5 text-center">
                          عملیات
                        </th>

                      </tr>
                    </thead>

                    <tbody className="divide-y divide-teal-400/10">

                      {employees.map((e, index) => (
                        <tr
                          key={e.EmployeeID}
                          className="text-sm text-slate-300 transition hover:bg-teal-400/[0.05]"
                        >

                          {/* Employee ID */}
                          <td className="px-5 py-5">
                            <span className="rounded-lg border border-teal-400/15 bg-teal-400/10 px-3 py-1.5 text-xs font-bold text-teal-300">
                              {e.EmployeeID}
                            </span>
                          </td>

                          {/* First Name */}
                          <td className="px-5 py-5 font-semibold text-white">
                            {editId === e.EmployeeID ? (
                              <input
                                className="w-full rounded-lg border border-teal-400/30 bg-[#032B2D] px-3 py-2 text-white outline-none focus:border-teal-400"
                                value={editData.FirstName}
                                onChange={(x) =>
                                  setEditData({
                                    ...editData,
                                    FirstName: x.target.value,
                                  })
                                }
                              />
                            ) : (
                              e.FirstName
                            )}
                          </td>

                          {/* Last Name */}
                          <td className="px-5 py-5">
                            {editId === e.EmployeeID ? (
                              <input
                                className="w-full rounded-lg border border-teal-400/30 bg-[#032B2D] px-3 py-2 text-white outline-none focus:border-teal-400"
                                value={editData.LastName}
                                onChange={(x) =>
                                  setEditData({
                                    ...editData,
                                    LastName: x.target.value,
                                  })
                                }
                              />
                            ) : (
                              e.LastName
                            )}
                          </td>

                          {/* Role */}
                          <td className="px-5 py-5">
                            {editId === e.EmployeeID ? (
                              <input
                                className="w-full rounded-lg border border-teal-400/30 bg-[#032B2D] px-3 py-2 text-white outline-none focus:border-teal-400"
                                value={editData.Role}
                                onChange={(x) =>
                                  setEditData({
                                    ...editData,
                                    Role: x.target.value,
                                  })
                                }
                              />
                            ) : (
                              <span className="rounded-lg bg-emerald-400/10 px-3 py-1.5 text-emerald-300">
                                {e.Role || "تعیین نشده"}
                              </span>
                            )}
                          </td>

                          {/* Phone Number */}
                          <td className="px-5 py-5">
                            {editId === e.EmployeeID ? (
                              <input
                                className="w-full rounded-lg border border-teal-400/30 bg-[#032B2D] px-3 py-2 text-white outline-none focus:border-teal-400"
                                value={editData.PhoneNumber}
                                onChange={(x) =>
                                  setEditData({
                                    ...editData,
                                    PhoneNumber: x.target.value,
                                  })
                                }
                              />
                            ) : (
                              e.PhoneNumber || "ندارد"
                            )}
                          </td>

                          {/* Created At */}
                          <td className="px-5 py-5 text-slate-400">
                            {new Date(e.CreatedAt).toLocaleDateString()}
                          </td>

                          {/* Actions */}
                          <td className="px-5 py-5">

                            <div className="flex items-center justify-center gap-2">

                              {editId === e.EmployeeID ? (
                                <>
                                  <button
                                    onClick={saveEdit}
                                    className="flex items-center gap-2 rounded-lg bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500 hover:text-white"
                                  >
                                    <FaSave />
                                    ذخیره
                                  </button>

                                  <button
                                    onClick={() => setEditId(null)}
                                    className="flex items-center gap-2 rounded-lg bg-slate-500/15 px-3 py-2 text-xs font-bold text-slate-300 transition hover:bg-slate-500 hover:text-white"
                                  >
                                    <FaTimes />
                                    لغو
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => startEdit(e)}
                                    className="flex items-center gap-2 rounded-lg bg-amber-400/10 px-3 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-500 hover:text-white"
                                  >
                                    <FaEdit />
                                    ویرایش
                                  </button>

                                  <button
                                    onClick={() => handleDelete(e.EmployeeID)}
                                    className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-bold text-red-300 transition hover:bg-red-500 hover:text-white"
                                  >
                                    <FaTrash />
                                    حذف
                                  </button>
                                </>
                              )}

                            </div>
                          </td>

                        </tr>
                      ))}

                      {/* Empty State */}
                      {employees.length === 0 && (
                        <tr>
                          <td colSpan="7" className="px-5 py-16 text-center">

                            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-400/15 bg-teal-400/10 text-4xl text-teal-300">
                              <FaUsers />
                            </div>

                            <h3 className="mb-2 text-lg font-bold text-white">
                              هیچ کارمندی ثبت نشده است
                            </h3>

                            <p className="text-sm text-slate-400">
                              هنوز اطلاعاتی برای نمایش در سیستم وجود ندارد.
                            </p>

                          </td>
                        </tr>
                      )}

                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Footer */}
            {!loading && (
              <div className="mt-5 flex flex-col justify-between gap-3 border-t border-teal-400/10 pt-5 sm:flex-row sm:items-center">

                <p className="text-xs text-slate-500">
                  نمایش لیست کارمندان سیستم
                </p>

                <div className="flex items-center gap-2 text-xs text-teal-400">
                  <FaUsers />
                  مجموع کارمندان: {employees.length}
                </div>

              </div>
            )}

          </div>
        </div>

        {/* Page Footer */}
        <div className="mt-6 text-center text-xs text-slate-500">
          سیستم مدیریت مالی | بخش مدیریت کارمندان
        </div>

      </div>
    </div>
  );
}