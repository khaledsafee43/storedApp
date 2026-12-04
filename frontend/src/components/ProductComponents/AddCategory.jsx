import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTags,
  FaAlignLeft,
  FaSave,
  FaTimes,
  FaPlus,
  FaLayerGroup,
  FaCheckCircle,
  FaShieldAlt,
  FaArrowLeft,
  FaListAlt,
} from "react-icons/fa";

export default function AddCategory() {
  const [formData, setFormData] = useState({
    CategoryName: "",
    Description: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  };

  const inputStyle =
    "w-full rounded-xl border border-teal-400/15 bg-[#021F24]/90 px-4 py-3.5 text-right text-sm text-gray-100 outline-none transition-all duration-300 hover:border-teal-400/40 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10 placeholder:text-gray-600";

  const labelStyle =
    "mb-3 flex items-center gap-2 text-sm font-semibold text-gray-300";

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

          {/* Right Information Panel */}
          <div className="relative overflow-hidden border-b border-teal-400/15 bg-gradient-to-br from-[#07534B] via-[#06413D] to-[#032B2D] p-7 sm:p-9 lg:col-span-4 lg:border-b-0 lg:border-l lg:border-teal-400/15">

            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-teal-300/10 blur-[90px]" />

            <div className="relative flex h-full flex-col">

              {/* Icon */}
              <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-300/25 bg-white/5 shadow-[0_0_35px_rgba(20,184,166,0.10)]">
                <FaTags className="text-4xl text-teal-300" />
              </div>

              {/* Title */}
              <span className="mb-3 w-fit rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-1.5 text-xs font-semibold text-teal-300">
                مدیریت کتگوری‌ها
              </span>

              <h2 className="text-2xl font-extrabold leading-relaxed text-white sm:text-3xl">
                ایجاد کتگوری جدید
              </h2>

              <p className="mt-4 text-sm leading-8 text-teal-100/60">
                با ایجاد کتگوری‌های منظم، محصولات دواخانه را بهتر دسته‌بندی
                و مدیریت کنید.
              </p>

              {/* Features */}
              <div className="mt-9 space-y-4">

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                    <FaLayerGroup className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      دسته‌بندی منظم
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      مدیریت بهتر محصولات
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <FaCheckCircle className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      ثبت آسان
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      فقط اطلاعات ضروری را وارد کنید
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <FaShieldAlt className="text-xl" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      مدیریت مطمئن
                    </h4>
                    <p className="mt-1 text-xs text-teal-100/50">
                      اطلاعات کتگوری‌ها را منظم نگه دارید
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
                  <span>کتگوری‌ها</span>
                  <FaArrowLeft className="text-[10px]" />
                  <span className="text-teal-400">ثبت کتگوری جدید</span>
                </div>

                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  مشخصات کتگوری
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-500">
                  لطفاً اطلاعات کتگوری جدید را وارد نمایید.
                </p>
              </div>

              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/5 sm:flex">
                <FaListAlt className="text-2xl text-teal-400" />
              </div>

            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* Section Title */}
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                  <FaPlus />
                </div>

                <h4 className="text-sm font-bold text-teal-100">
                  اطلاعات عمومی
                </h4>

                <div className="h-px flex-1 bg-gradient-to-l from-teal-400/30 to-transparent" />
              </div>

              {/* Category Name */}
              <div>
                <label className={labelStyle}>
                  <FaTags className="text-teal-400" />
                  نام کتگوری
                  <span className="text-rose-400">*</span>
                </label>

                <input
                  type="text"
                  name="CategoryName"
                  value={formData.CategoryName}
                  onChange={handleChange}
                  required
                  placeholder="مثلاً: تجهیزات دامپزشکی"
                  className={inputStyle}
                />

                <p className="mt-2 text-xs text-gray-500">
                  نامی واضح و مناسب برای کتگوری محصولات انتخاب کنید.
                </p>
              </div>

              {/* Description */}
              <div>
                <label className={labelStyle}>
                  <FaAlignLeft className="text-teal-400" />
                  توضیحات کتگوری
                  <span className="text-gray-500 text-xs font-normal">
                    (اختیاری)
                  </span>
                </label>

                <textarea
                  name="Description"
                  value={formData.Description}
                  onChange={handleChange}
                  placeholder="توضیحات مربوط به این کتگوری را وارد کنید..."
                  className={`${inputStyle} min-h-40 resize-none leading-8`}
                  rows={5}
                />

                <p className="mt-2 text-xs text-gray-500">
                  در صورت نیاز، توضیحات بیشتری درباره این کتگوری بنویسید.
                </p>
              </div>

              {/* Information Notice */}
              <div className="flex items-start gap-3 rounded-2xl border border-teal-400/15 bg-teal-400/5 p-4">
                <FaShieldAlt className="mt-1 shrink-0 text-teal-400" />

                <p className="text-xs leading-7 text-teal-100/60">
                  نام کتگوری یک فیلد ضروری است. قبل از ثبت، از درست بودن
                  اطلاعات واردشده اطمینان حاصل کنید.
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-l from-transparent via-teal-400/20 to-transparent" />

              {/* Buttons */}
              <div className="flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">

                {/* Cancel */}
                <button
                  type="button"
                  onClick={() => navigate("/categories")}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl border border-slate-500/20 bg-slate-500/10 px-6 py-3.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-300 active:scale-95 sm:w-auto"
                >
                  <FaTimes className="transition-transform duration-300 group-hover:rotate-90" />
                  انصراف
                </button>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full min-w-48 items-center justify-center gap-3 rounded-xl border border-emerald-300/20 bg-gradient-to-l from-[#059669] via-[#0D9488] to-[#0F766E] px-7 py-3.5 text-sm font-bold text-white shadow-[0_5px_20px_rgba(16,185,129,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_25px_rgba(16,185,129,0.30)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <FaSave className="text-lg transition-transform duration-300 group-hover:scale-110" />

                  {loading ? "در حال ذخیره..." : "ثبت کتگوری"}
                </button>

              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}