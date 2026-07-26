import React, { useState } from 'react';
import { Send, CheckCircle2, User, Mail, DollarSign, MessageSquare, AlertCircle } from 'lucide-react';
import { leadService } from '../services/leadService';

export const LeadForm = ({ onSuccessToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: 'Under $1000',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const budgetOptions = [
    'Under $1000',
    '$1000-$5000',
    '$5000-$10000',
    'Above $10000',
  ];

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.budget) {
      newErrors.budget = 'Please select a budget range';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await leadService.createLead(formData);
      if (response.success) {
        setSubmitted(true);
        if (onSuccessToast) onSuccessToast('Thank you! Your request has been submitted.');
        setFormData({
          name: '',
          email: '',
          budget: 'Under $1000',
          message: '',
        });
      }
    } catch (err) {
      const apiErrors = err.response?.data?.data;
      if (apiErrors && typeof apiErrors === 'object') {
        setErrors(apiErrors);
      } else {
        setErrors({ general: err.response?.data?.message || 'Failed to submit request. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/50 dark:shadow-none transition-colors">
      {submitted ? (
        <div className="text-center py-12 animate-fade-in">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/80 rounded-2xl flex items-center justify-center mx-auto mb-4 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Submission Received!</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Our team has received your lead request and will get back to you within 24 business hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 px-6 py-2.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-xl transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Get in Touch</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Fill out the details below and we will tailor a custom solution for your enterprise.
            </p>
          </div>

          {errors.general && (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl text-rose-700 dark:text-rose-300 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errors.general}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                className={`w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/60 border ${
                  errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-700/80 focus:ring-indigo-500'
                } rounded-xl text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-slate-800 transition-all`}
              />
            </div>
            {errors.name && <p className="mt-1.5 text-xs text-rose-500 font-medium">{errors.name}</p>}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. john@company.com"
                className={`w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/60 border ${
                  errors.email ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-700/80 focus:ring-indigo-500'
                } rounded-xl text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-slate-800 transition-all`}
              />
            </div>
            {errors.email && <p className="mt-1.5 text-xs text-rose-500 font-medium">{errors.email}</p>}
          </div>

          {/* Budget Range Dropdown */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Estimated Budget <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <DollarSign className="w-4 h-4" />
              </div>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-all appearance-none cursor-pointer"
              >
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt} className="dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            {errors.budget && <p className="mt-1.5 text-xs text-rose-500 font-medium">{errors.budget}</p>}
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Project Details / Message <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute top-3.5 left-3.5 pointer-events-none text-slate-400">
                <MessageSquare className="w-4 h-4" />
              </div>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your requirements (minimum 10 characters)..."
                className={`w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/60 border ${
                  errors.message ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-700/80 focus:ring-indigo-500'
                } rounded-xl text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-slate-800 transition-all resize-y`}
              ></textarea>
            </div>
            {errors.message && <p className="mt-1.5 text-xs text-rose-500 font-medium">{errors.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 active:from-indigo-700 active:to-violet-700 rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>Submitting Request...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Lead Request</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
