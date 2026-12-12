import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactFeedbackSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: 'Campus Water Awareness',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message or feedback (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
    setForm({
      name: '',
      email: '',
      topic: 'Campus Water Awareness',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F8FBFE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              09. Community Voice
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#082F49] text-balance">
              Contact &amp; Feedback
            </h2>
            <p className="mt-4 text-base text-[#33546D] leading-relaxed">
              Share your water conservation pledge, suggest improvements for college washrooms or public water points, or send feedback on this SDG 6 awareness initiative.
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-sky-200/80">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-semibold text-base text-[#082F49]">
                    Student &amp; Community Participation
                  </h3>
                  <p className="mt-1 text-sm text-[#33546D]">
                    Ideal for school eco-clubs, NSS volunteers, and local water stewardship groups.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedData ? (
              <div className="p-8 rounded-2xl bg-white border border-[#7DD3FC]">
                <div className="flex items-center gap-3 text-[#0369A1]">
                  <CheckCircle2 className="w-6 h-6 text-[#0284C7] shrink-0" />
                  <h3 className="font-display text-2xl font-bold text-[#082F49]">
                    Thank You for Your Feedback
                  </h3>
                </div>
                <p className="mt-3 text-base text-[#33546D] leading-relaxed">
                  We have recorded your message under{' '}
                  <span className="font-semibold text-[#082F49]">{submittedData.topic}</span>,{' '}
                  {submittedData.name}. Together we can protect clean water and hygiene in every community.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 rounded-2xl bg-white border border-sky-200/80 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#082F49] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FBFE] border border-sky-200 text-[#082F49] placeholder:text-[#7AA0B8] text-sm focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#BAE6FD]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#082F49] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FBFE] border border-sky-200 text-[#082F49] placeholder:text-[#7AA0B8] text-sm focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#BAE6FD]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-semibold text-[#082F49] mb-1.5"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FBFE] border border-sky-200 text-[#082F49] text-sm focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#BAE6FD]"
                  >
                    <option value="Campus Water Awareness">Campus Water &amp; Washroom Cleanliness</option>
                    <option value="Rainwater Harvesting">Rainwater Harvesting &amp; Home Conservation</option>
                    <option value="Community Drive">Community Sanitation &amp; Cleanliness Drive</option>
                    <option value="General Feedback">General Feedback &amp; Suggestions</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#082F49] mb-1.5"
                  >
                    Message or Conservation Pledge
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your feedback, campus initiative idea, or water-saving pledge..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FBFE] border border-sky-200 text-[#082F49] placeholder:text-[#7AA0B8] text-sm focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#BAE6FD]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Feedback</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
