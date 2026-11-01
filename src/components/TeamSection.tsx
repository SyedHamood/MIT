import React from 'react';
import { COMPANY_CONTACT } from '../data/initialData';
import { Phone, Mail } from 'lucide-react';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="bg-[#f7f6f2] py-20 sm:py-28 border-b border-[#dedcd3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#dedcd3]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold">
              Experienced Leadership
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#141518]">
              Meet Our Expert Team
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#57595d] max-w-md leading-relaxed">
            Decades of combined technical experience delivering precision, reliability, and competitive pricing across the Sultanate of Oman.
          </p>
        </div>

        {/* Technical Dossier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          
          {/* Mohammed Ashraf */}
          <div className="bg-white border border-[#dedcd3] p-8 space-y-6 hover:border-[#141518] transition-colors">
            <div className="flex items-start justify-between border-b border-[#dedcd3] pb-4">
              <div>
                <span className="text-xs text-[#c2593f] font-bold uppercase tracking-wider block mb-1">
                  Founder & Technical Leader
                </span>
                <h3 className="font-serif-display text-2xl font-bold text-[#141518]">
                  Mohammed Ashraf
                </h3>
                <div className="text-xs text-[#57595d] mt-0.5 font-medium">
                  Leader • Over 20 Years in the Field
                </div>
              </div>

              <div className="w-10 h-10 bg-[#141518] text-[#f7f6f2] font-bold text-xs flex items-center justify-center shrink-0">
                01
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#3d4046] leading-relaxed">
              A highly experienced technician with over 20 years in the field, Mohammed Ashraf leads Modern Integrated Trading with a focus on quality, reliability, and competitive pricing. His expertise and vision have been pivotal in driving the company’s success.
            </p>

            <div className="pt-4 border-t border-[#dedcd3] flex flex-wrap items-center justify-between gap-3 text-xs">
              <a
                href={`tel:${COMPANY_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-1.5 text-[#141518] hover:text-[#c2593f] transition font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-[#c2593f]" />
                <span>{COMPANY_CONTACT.phone}</span>
              </a>

              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="inline-flex items-center gap-1.5 text-[#57595d] hover:text-[#141518] transition font-medium"
              >
                <Mail className="w-3.5 h-3.5 text-[#78766f]" />
                <span>{COMPANY_CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Muhammed Azhar */}
          <div className="bg-white border border-[#dedcd3] p-8 space-y-6 hover:border-[#141518] transition-colors">
            <div className="flex items-start justify-between border-b border-[#dedcd3] pb-4">
              <div>
                <span className="text-xs text-[#c2593f] font-bold uppercase tracking-wider block mb-1">
                  Senior Field Supervisor
                </span>
                <h3 className="font-serif-display text-2xl font-bold text-[#141518]">
                  Muhammed Azhar
                </h3>
                <div className="text-xs text-[#57595d] mt-0.5 font-medium">
                  Senior Technician • Over 15 Years of Experience
                </div>
              </div>

              <div className="w-10 h-10 bg-[#eceae3] text-[#141518] font-bold text-xs flex items-center justify-center shrink-0 border border-[#dedcd3]">
                02
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#3d4046] leading-relaxed">
              With over 15 years of experience, Muhammed Azhar is known for his exceptional attention to detail. His professional approach ensures client trust and satisfaction, making him a valuable asset to the team.
            </p>

            <div className="pt-4 border-t border-[#dedcd3] text-xs text-[#57595d] font-medium">
              Operational Scope: Muscat & Surrounding Governorates, Oman
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
