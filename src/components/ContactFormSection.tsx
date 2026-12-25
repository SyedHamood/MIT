import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { COMPANY_CONTACT } from '../data/initialData';
import { EnquiryPriority } from '../types';
import { CustomDropdown, DropdownOption } from './CustomDropdown';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactFormSection: React.FC = () => {
  const { addEnquiry, activeServiceForQuote, currentUser } = useApp();

  const [formData, setFormData] = useState({
    clientName: '',
    company: '',
    email: '',
    phone: '',
    serviceType: 'HVAC & Air Conditioning Solutions',
    projectScope: 'AC Servicing / Technical Inspection / New Facility',
    priority: 'standard' as EnquiryPriority,
    message: '',
  });

  // Track touched state for fine-grained validation error display
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync quote requests from services section
  useEffect(() => {
    if (activeServiceForQuote) {
      setFormData(prev => ({
        ...prev,
        serviceType: activeServiceForQuote,
      }));
    }
  }, [activeServiceForQuote]);

  // Sync authenticated user info
  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        clientName: currentUser.name || prev.clientName,
        email: currentUser.email || prev.email,
        company: currentUser.organization || prev.company,
        phone: currentUser.phone || prev.phone,
      }));
    }
  }, [currentUser]);

  // Validation rules
  const validate = () => {
    const errors: { [key: string]: string } = {};

    // Name validation
    if (!formData.clientName.trim()) {
      errors.clientName = 'Full name is required.';
    } else if (formData.clientName.trim().length < 2) {
      errors.clientName = 'Name must be at least 2 characters.';
    }

    // Company/Entity validation
    if (!formData.company.trim()) {
      errors.company = 'Company, government agency, or entity name is required.';
    } else if (formData.company.trim().length < 2) {
      errors.company = 'Entity name must be at least 2 characters.';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.email.trim()) {
      errors.email = 'Official email address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email format (e.g., name@company.om).';
    }

    // Phone validation
    const cleanPhone = formData.phone.replace(/[\s\-\+\(\)]/g, '');
    if (!formData.phone.trim()) {
      errors.phone = 'Telephone / contact number is required.';
    } else if (cleanPhone.length < 7 || !/^\d+$/.test(cleanPhone)) {
      errors.phone = 'Please enter a valid telephone number (at least 7 digits).';
    }

    // Service validation
    if (!formData.serviceType) {
      errors.serviceType = 'Please select a technical service division.';
    }

    // Message validation
    if (!formData.message.trim()) {
      errors.message = 'Please describe your technical parameters or scope.';
    } else if (formData.message.trim().length < 15) {
      errors.message = `Please provide more detail (minimum 15 characters, currently ${formData.message.trim().length}).`;
    }

    return errors;
  };

  const errors = validate();
  const isFormValid = Object.keys(errors).length === 0;

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    // Mark all fields as touched to display errors if any
    const allTouched: { [key: string]: boolean } = {
      clientName: true,
      company: true,
      email: true,
      phone: true,
      serviceType: true,
      projectScope: true,
      message: true,
    };
    setTouched(allTouched);

    if (!isFormValid) {
      setGeneralError('Please correct the highlighted fields before submitting.');
      // Scroll to first invalid field
      const firstInvalidKey = Object.keys(errors)[0];
      const el = document.getElementById(`field-${firstInvalidKey}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setIsSubmitting(true);

    (async () => {
      try {
        const res = await addEnquiry({
          clientName: formData.clientName.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          serviceType: formData.serviceType,
          projectScope: formData.projectScope.trim() || 'General Scope',
          priority: formData.priority,
          message: formData.message.trim(),
        });

        setIsSubmitting(false);
        setSubmittedId(res.id);
      } catch (err) {
        setIsSubmitting(false);
        setGeneralError('An unexpected error occurred while transmitting your inquiry. Please try again.');
      }
    })();
  };

  const handleReset = () => {
    setSubmittedId(null);
    setTouched({});
    setGeneralError(null);
    setFormData({
      clientName: currentUser ? currentUser.name : '',
      company: currentUser ? currentUser.organization : '',
      email: currentUser ? currentUser.email : '',
      phone: currentUser?.phone || '',
      serviceType: 'HVAC & Air Conditioning Solutions',
      projectScope: 'AC Servicing / Technical Inspection / New Facility',
      priority: 'standard',
      message: '',
    });
  };

  // Styled Dropdown Options matching site architecture
  const serviceOptions: DropdownOption[] = [
    {
      value: 'HVAC & Air Conditioning Solutions',
      label: 'HVAC & Air Conditioning Solutions',
      description: 'Split, Package & Cassette AC installation, AMC contracts & chiller servicing',
      badge: '#1 Core Service',
    },
    {
      value: 'Building Management Systems (BMS) & Automation',
      label: 'Building Management Systems (BMS) & Automation',
      description: 'Turnkey DDC controllers, BACnet/Modbus telemetry, and central HVAC automation',
      badge: 'Standout Feature',
    },
    {
      value: 'Cold Room Solutions',
      label: 'Cold Room Solutions & Construction',
      description: 'Modular PIR/PUR insulated panels & blast chillers (-40°C to +15°C)',
      badge: 'Industrial',
    },
    {
      value: 'GI & PI Ducting & Partition Works',
      label: 'GI & PI Ducting & Partition Works',
      description: 'Galvanized iron & pre-insulated ducting fabrication with acoustic partition walls',
    },
    {
      value: 'Cladding & Thermal Insulation',
      label: 'Cladding & Thermal Insulation',
      description: 'Aluminum cladding, vapor-barrier pipe lagging & thermal envelope protection',
    },
    {
      value: 'Household & Commercial Appliances',
      label: 'Household & Commercial Appliances',
      description: 'Refrigerators, commercial washing machines, ovens & deep freezers repair',
    },
    {
      value: 'Electrical Maintenance',
      label: 'Electrical Maintenance & Systems',
      description: 'Distribution boards, power factor optimization & cabling',
    },
    {
      value: 'Plumbing Services',
      label: 'Commercial Plumbing & Fluid Lines',
      description: 'Sanitary networks, industrial drainage & high-pressure pumps',
    },
    {
      value: 'Kitchen Equipments',
      label: 'Kitchen Equipments & Culinary Cold',
      description: 'Institutional refrigeration, stainless steel prep units & deep freezers',
    },
    {
      value: 'Sustainable Solutions',
      label: 'Sustainable Solutions & Energy Optimization',
      description: 'Low-GWP refrigerants & thermal efficiency retrofits',
    },
    {
      value: 'Emergency Breakdown / Triage',
      label: 'Emergency Breakdown / Triage (24/7)',
      description: 'Immediate rapid dispatch for critical HVAC & cold chain failures',
      badge: '24/7 Dispatch',
    },
  ];

  const priorityOptions: DropdownOption[] = [
    {
      value: 'standard',
      label: 'Standard Inquiry / Technical Audit',
      description: 'Scheduled engineering survey & detailed commercial quote',
    },
    {
      value: 'priority',
      label: 'High Priority (Within 48 Hours)',
      description: 'Expedited technical team visit for active tender or procurement',
      badge: 'Priority',
    },
    {
      value: 'emergency',
      label: 'Emergency Breakdown (Immediate 24/7 Dispatch)',
      description: 'Immediate technical triage for critical inventory loss protection',
      badge: 'Urgent',
    },
  ];

  return (
    <section id="contact" className="relative bg-[#141518] text-[#f7f6f2] py-20 sm:py-28 border-b border-[#2a2c31] overflow-hidden">
      {/* Subtle Architectural Drafting Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #f7f6f2 1px, transparent 0)',
          backgroundSize: '28px 28px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#2a2c31]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold">
              Contact & Inquiries
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f7f6f2]">
              Get in Touch with Us
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#a3a199] max-w-md leading-relaxed">
            We are here to assist you with your inquiries or project needs. Reach out to Founder Mohammed Ashraf today for technical assessment or quote scheduling.
          </p>
        </div>

        {/* High-Contrast Asymmetrical 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="relative overflow-hidden border border-[#2a2c31] bg-[#1a1c20] p-8 space-y-6">
              {/* Engineering Facility Background Watermark */}
              <div className="absolute inset-0 z-0 opacity-15 mix-blend-luminosity pointer-events-none">
                <img
                  src="/assets/images/hero_hvac_plant_1794226257769.jpg"
                  alt="Modern Integrated Trading Technical Operations Facility"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c20] via-[#1a1c20]/80 to-[#1a1c20]/90"></div>
              </div>

              <div className="relative z-10 flex items-center justify-between border-b border-[#2a2c31] pb-3 text-xs">
                <span className="text-[#a3a199] font-medium">Headquarters</span>
                <span className="text-[#c2593f] font-semibold">Muscat, Oman</span>
              </div>

              <div className="relative z-10 space-y-4">
                <div>
                  <div className="text-[11px] uppercase text-[#78766f] font-semibold">Principal Contact</div>
                  <div className="font-serif-display text-xl font-bold text-[#f7f6f2] mt-0.5">
                    {COMPANY_CONTACT.leader}
                  </div>
                  <div className="text-xs text-[#a3a199]">Leader & Founder (20+ Years Exp.)</div>
                </div>

                <div className="pt-2 border-t border-[#2a2c31]">
                  <div className="text-[11px] uppercase text-[#78766f] font-semibold">Telephone / WhatsApp</div>
                  <a
                    href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
                    className="text-base font-bold text-[#f7f6f2] hover:text-[#c2593f] transition block mt-0.5"
                  >
                    {COMPANY_CONTACT.phone}
                  </a>
                  <div className="text-xs text-[#c2593f] mt-0.5 font-medium">24/7 Technical Response</div>
                </div>

                <div className="pt-2 border-t border-[#2a2c31]">
                  <div className="text-[11px] uppercase text-[#78766f] font-semibold">Electronic Mail</div>
                  <div className="space-y-1.5 mt-1">
                    <div>
                      <div className="text-[10px] text-[#a3a199] uppercase tracking-wider font-semibold">General Inquiries & RFQs:</div>
                      <a
                        href={`mailto:${COMPANY_CONTACT.email}`}
                        className="text-xs font-medium text-[#f7f6f2] hover:text-[#c2593f] transition block break-all"
                      >
                        {COMPANY_CONTACT.email}
                      </a>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#a3a199] uppercase tracking-wider font-semibold">Technical Direct (Mohammed Ashraf):</div>
                      <a
                        href={`mailto:${COMPANY_CONTACT.ashrafEmail || 'ashraf@mi-trading-llc.com'}`}
                        className="text-xs font-medium text-[#f7f6f2] hover:text-[#c2593f] transition block break-all"
                      >
                        {COMPANY_CONTACT.ashrafEmail || 'ashraf@mi-trading-llc.com'}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#2a2c31]">
                  <div className="text-[11px] uppercase text-[#78766f] font-semibold">Physical Facility</div>
                  <div className="text-xs text-[#f7f6f2] font-medium mt-0.5 leading-snug">
                    {COMPANY_CONTACT.address}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#2a2c31]">
                  <div className="text-[11px] uppercase text-[#78766f] font-semibold">Operational Schedule</div>
                  <div className="text-xs text-[#f7f6f2] font-medium mt-0.5">
                    {COMPANY_CONTACT.workingHours}
                  </div>
                </div>
              </div>

              {/* Regulatory Registrations (VAT removed as requested) */}
              <div className="relative z-10 pt-4 border-t border-[#2a2c31] text-xs text-[#78766f] space-y-1">
                <div>CR Number: <span className="text-[#a3a199]">{COMPANY_CONTACT.crNumber}</span></div>
                <div>Chamber of Commerce: <span className="text-[#a3a199]">{COMPANY_CONTACT.chamberOfCommerce}</span></div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Contrast Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#f7f6f2] text-[#141518] p-8 sm:p-10 border border-[#dedcd3]">
              
              {submittedId ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-12 h-12 bg-[#141518] text-[#f7f6f2] font-bold text-sm flex items-center justify-center mx-auto border border-[#141518]">
                    <CheckCircle2 className="w-6 h-6 text-[#c2593f]" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs text-[#c2593f] uppercase font-bold tracking-wider">
                      Transmission Confirmed • Reference #{submittedId}
                    </span>
                    <h3 className="font-serif-display text-2xl font-bold text-[#141518]">
                      Inquiry Logged & Transmitted
                    </h3>
                    <p className="text-xs text-[#57595d] max-w-md mx-auto leading-relaxed">
                      Mohammed Ashraf and our engineering team have received your parameters. The entry has been recorded in the central management system and assigned reference <strong className="text-[#141518]">#{submittedId}</strong>.
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 bg-[#141518] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#c2593f] transition cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5 text-xs">
                  
                  <div className="border-b border-[#dedcd3] pb-3 mb-2">
                    <h3 className="font-serif-display text-xl font-bold text-[#141518]">
                      Technical Specification & Quotation Form
                    </h3>
                    <p className="text-xs text-[#57595d] mt-0.5">
                      Please enter your contact details and specify temperature thresholds, storage dimensions, or breakdown symptoms.
                    </p>
                  </div>

                  {generalError && (
                    <div className="p-3.5 bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{generalError}</span>
                    </div>
                  )}

                  {/* Name and Organization */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-clientName">
                      <label className="block text-xs font-semibold text-[#141518] mb-1">
                        Principal Contact Name <span className="text-[#c2593f]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        placeholder="e.g. Eng. Tariq Al-Riyami"
                        value={formData.clientName}
                        onChange={e => setFormData({ ...formData, clientName: e.target.value })}
                        onBlur={() => handleBlur('clientName')}
                        className={`w-full px-3 py-2 border bg-white text-[#141518] focus:outline-none rounded-none text-xs ${
                          touched.clientName && errors.clientName
                            ? 'border-[#c2593f] ring-1 ring-[#c2593f]'
                            : 'border-[#dedcd3] focus:border-[#141518]'
                        }`}
                      />
                      {touched.clientName && errors.clientName && (
                        <p className="mt-1 text-[11px] text-[#c2593f] font-medium flex items-center gap-1">
                          <span>•</span>
                          <span>{errors.clientName}</span>
                        </p>
                      )}
                    </div>

                    <div id="field-company">
                      <label className="block text-xs font-semibold text-[#141518] mb-1">
                        Entity / Agency / Company <span className="text-[#c2593f]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        placeholder="e.g. Royal Oman Police / Commercial Entity"
                        value={formData.company}
                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                        onBlur={() => handleBlur('company')}
                        className={`w-full px-3 py-2 border bg-white text-[#141518] focus:outline-none rounded-none text-xs ${
                          touched.company && errors.company
                            ? 'border-[#c2593f] ring-1 ring-[#c2593f]'
                            : 'border-[#dedcd3] focus:border-[#141518]'
                        }`}
                      />
                      {touched.company && errors.company && (
                        <p className="mt-1 text-[11px] text-[#c2593f] font-medium flex items-center gap-1">
                          <span>•</span>
                          <span>{errors.company}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-email">
                      <label className="block text-xs font-semibold text-[#141518] mb-1">
                        Official Email <span className="text-[#c2593f]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        autoComplete="off"
                        placeholder="name@organization.om"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        onBlur={() => handleBlur('email')}
                        className={`w-full px-3 py-2 border bg-white text-[#141518] focus:outline-none rounded-none text-xs ${
                          touched.email && errors.email
                            ? 'border-[#c2593f] ring-1 ring-[#c2593f]'
                            : 'border-[#dedcd3] focus:border-[#141518]'
                        }`}
                      />
                      {touched.email && errors.email && (
                        <p className="mt-1 text-[11px] text-[#c2593f] font-medium flex items-center gap-1">
                          <span>•</span>
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div id="field-phone">
                      <label className="block text-xs font-semibold text-[#141518] mb-1">
                        Telephone Number <span className="text-[#c2593f]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        autoComplete="off"
                        placeholder="+968 9XXXXXXX"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        onBlur={() => handleBlur('phone')}
                        className={`w-full px-3 py-2 border bg-white text-[#141518] focus:outline-none rounded-none text-xs ${
                          touched.phone && errors.phone
                            ? 'border-[#c2593f] ring-1 ring-[#c2593f]'
                            : 'border-[#dedcd3] focus:border-[#141518]'
                        }`}
                      />
                      {touched.phone && errors.phone && (
                        <p className="mt-1 text-[11px] text-[#c2593f] font-medium flex items-center gap-1">
                          <span>•</span>
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* CUSTOM RETRO-INDUSTRIAL DROPDOWNS (ZERO DEFAULT OS BLUE) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-serviceType">
                      <CustomDropdown
                        label="Technical Service Division"
                        required
                        options={serviceOptions}
                        value={formData.serviceType}
                        onChange={(val) => {
                          setFormData(prev => ({ ...prev, serviceType: val }));
                          setTouched(prev => ({ ...prev, serviceType: true }));
                        }}
                        error={touched.serviceType ? errors.serviceType : undefined}
                      />
                    </div>

                    <div id="field-priority">
                      <CustomDropdown
                        label="Operational Urgency"
                        options={priorityOptions}
                        value={formData.priority}
                        onChange={(val) => {
                          setFormData(prev => ({ ...prev, priority: val as EnquiryPriority }));
                        }}
                      />
                    </div>
                  </div>

                  {/* Scope */}
                  <div>
                    <label className="block text-xs font-semibold text-[#141518] mb-1">
                      Facility Scope / Capacity Estimate <span className="text-[#78766f] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="e.g. 350 m³ Chilled Holding Depot, Seeb Logistics Center"
                      value={formData.projectScope}
                      onChange={e => setFormData({ ...formData, projectScope: e.target.value })}
                      className="w-full px-3 py-2 border border-[#dedcd3] bg-white text-[#141518] focus:outline-none focus:border-[#141518] rounded-none text-xs"
                    />
                  </div>

                  {/* Message / Requirements */}
                  <div id="field-message">
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-semibold text-[#141518]">
                        Technical Parameters & Requirements <span className="text-[#c2593f]">*</span>
                      </label>
                      <span className={`text-[10px] ${
                        formData.message.trim().length >= 15 ? 'text-emerald-700 font-semibold' : 'text-[#78766f]'
                      }`}>
                        {formData.message.trim().length}/15 chars min
                      </span>
                    </div>

                    <textarea
                      required
                      rows={4}
                      autoComplete="off"
                      placeholder="Specify required temperature thresholds (-40°C to +15°C), dimensions, electrical loads, equipment symptoms, or target project deadlines..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      onBlur={() => handleBlur('message')}
                      className={`w-full px-3 py-2 border bg-white text-[#141518] focus:outline-none rounded-none text-xs resize-y ${
                        touched.message && errors.message
                          ? 'border-[#c2593f] ring-1 ring-[#c2593f]'
                          : 'border-[#dedcd3] focus:border-[#141518]'
                      }`}
                    />
                    {touched.message && errors.message && (
                      <p className="mt-1 text-[11px] text-[#c2593f] font-medium flex items-center gap-1">
                        <span>•</span>
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-6 bg-[#141518] hover:bg-[#c2593f] text-[#f7f6f2] text-xs font-semibold uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>{isSubmitting ? 'Transmitting Inquiry...' : 'Submit Technical Inquiry'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
