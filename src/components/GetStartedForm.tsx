import { useState, FormEvent } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface GetStartedFormProps {
  onBack: () => void;
}

export default function GetStartedForm({ onBack }: GetStartedFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    selectedService: '',
    goals: '',
    additionalInfo: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const serviceOptions = [
    'Google Ads Management',
    'Facebook Ads Management',
    'Website Creation',
    'Lead Generation System',
    'Full Marketing Funnel Setup',
    'Branding & Creative Services'
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('client_inquiries')
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email,
            company_name: formData.companyName,
            selected_service: formData.selectedService,
            goals: formData.goals,
            additional_info: formData.additionalInfo
          }
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        fullName: '',
        email: '',
        companyName: '',
        selectedService: '',
        goals: '',
        additionalInfo: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <div className="bg-gray-900 rounded-2xl p-8 md:p-12 border border-gray-800">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Get Started
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Tell us about your business and goals. We'll reach out within 24 hours to discuss how we can help you grow.
          </p>

          {submitStatus === 'success' && (
            <div className="bg-green-900/30 border border-green-700 rounded-lg p-4 mb-6">
              <p className="text-green-400 font-semibold">
                Thank you for your submission! We'll be in touch soon.
              </p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 mb-6">
              <p className="text-red-400 font-semibold">
                Something went wrong. Please try again or contact us directly.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-gray-300 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F64A4A] transition"
                placeholder="John Smith"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F64A4A] transition"
                placeholder="john@company.com"
              />
            </div>

            <div>
              <label htmlFor="companyName" className="block text-sm font-semibold text-gray-300 mb-2">
                Company Name *
              </label>
              <input
                type="text"
                id="companyName"
                required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F64A4A] transition"
                placeholder="Your Company LLC"
              />
            </div>

            <div>
              <label htmlFor="selectedService" className="block text-sm font-semibold text-gray-300 mb-2">
                Selected Service *
              </label>
              <select
                id="selectedService"
                required
                value={formData.selectedService}
                onChange={(e) => setFormData({ ...formData, selectedService: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#F64A4A] transition"
              >
                <option value="">Select a service...</option>
                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="goals" className="block text-sm font-semibold text-gray-300 mb-2">
                What goals are you trying to achieve? *
              </label>
              <textarea
                id="goals"
                required
                rows={4}
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F64A4A] transition resize-none"
                placeholder="Tell us about your business goals and what you're hoping to achieve..."
              />
            </div>

            <div>
              <label htmlFor="additionalInfo" className="block text-sm font-semibold text-gray-300 mb-2">
                Additional Information
              </label>
              <textarea
                id="additionalInfo"
                rows={4}
                value={formData.additionalInfo}
                onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F64A4A] transition resize-none"
                placeholder="Any other details you'd like to share..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#F64A4A] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-500 transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                'Submitting...'
              ) : (
                <>
                  Submit Inquiry
                  <Send className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
