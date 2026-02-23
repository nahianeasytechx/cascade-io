import React, { useState } from "react";
import { CheckCircle, AlertCircle } from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    revenue: "",
  });
  const [errors, setErrors] = useState({});
  const [state, handleFormspreeSubmit] = useForm("mjgypnej");

  const revenueOptions = [
    "",
    "< 5L BDT / month",
    "5–20L BDT / month",
    "20L–1Cr BDT / month",
    "1Cr+ BDT / month",
  ];
  const challengeOptions = [
    "",
    "Growth",
    "Cost control",
    "Systems/MIS",
    "Strategy",
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    else if (formData.name.trim().length < 2)
      newErrors.name = "Name must be at least 2 characters";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone))
      newErrors.phone = "Please enter a valid phone number";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email address";
    if (!formData.revenue) newErrors.revenue = "Please select a revenue range";
    // removed challenge validation since field is commented out
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    handleFormspreeSubmit(e);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  if (state.succeeded) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-xl p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-900 dark:text-green-100 mb-2">
            Successfully Submitted!
          </h3>
          <p className="text-green-700 dark:text-green-300">
            Thank you for your interest. We'll contact you soon to schedule your
            free consultation.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background py-5 lg:py-20">
      <section className="max-w-xl mx-auto px-4 pb-12 min-h-screen" id="form">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Book Your{" "}
              <span className="text-red-600 dark:text-blue-400">
                Free Consultation
              </span>
            </h2>
            <div className="w-16 h-1 bg-cyan-700 dark:bg-cyan-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">
              Fill out the details below and we'll get back to you within 24
              hours
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.name
                    ? "border-red-500"
                    : "border-gray-300 dark:border-gray-600"
                } bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-700`}
                placeholder="Enter your full name"
              />
              {errors.name && (
                <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Phone Number <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.phone
                    ? "border-red-500"
                    : "border-gray-300 dark:border-gray-600"
                } bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-700`}
                placeholder="+880 1XXX-XXXXXX"
              />
              {errors.phone && (
                <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.phone}</span>
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.email
                    ? "border-red-500 dark:border-blue-400"
                    : "border-gray-300 dark:border-gray-600"
                } bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-700`}
                placeholder="your.email@example.com"
              />
              {errors.email && (
                <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.email}</span>
                </div>
              )}
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
              />
            </div>

            {/* Revenue */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Monthly Revenue Range{" "}
                <span className="text-red-600 dark:text-blue-400">*</span>
              </label>
              <select
                name="revenue"
                value={formData.revenue}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.revenue
                    ? "border-red-500" || "dark:border-blue-400"
                    : "border-gray-300 dark:border-gray-600"
                } bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-700 cursor-pointer`}
              >
                {revenueOptions.map((opt, i) => (
                  <option key={i} value={opt}>
                    {i === 0 ? "Select your revenue range" : opt}
                  </option>
                ))}
              </select>
              {errors.revenue && (
                <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.revenue}</span>
                </div>
              )}
            </div>

            {/* Challenge */}
            {/* <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Primary Business Challenge <span className="text-red-600">*</span>
              </label>
              <select
                name="challenge"
                value={formData.challenge}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.challenge ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                } bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-700 cursor-pointer`}
              >
                {challengeOptions.map((opt, i) => (
                  <option key={i} value={opt}>
                    {i === 0 ? 'Select your primary challenge' : opt}
                  </option>
                ))}
              </select>
              {errors.challenge && (
                <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.challenge}</span>
                </div>
              )}
            </div> */}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={state.submitting}
              className={`w-full bg-red-600 hover:bg-red-700 dark:bg-blue-600 dark:hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 px-8 rounded-lg active:shadow-none active:translate-y-1 disabled:shadow-none disabled:translate-y-0 transition-all text-lg ${
                state.submitting ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              {state.submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Submitting...
                </span>
              ) : (
                "Book Free Consultation"
              )}
            </button>

            <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4">
              By submitting this form, you agree to be contacted by our team
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Form;
