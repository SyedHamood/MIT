import React from 'react';

export const SustainabilitySection: React.FC = () => {
  return (
    <section id="sustainability" className="relative bg-[#141518] text-[#f7f6f2] py-20 sm:py-28 border-b border-[#2a2c31] overflow-hidden">
      
      {/* Background Energy & Climate Facility Image */}
      <div className="absolute inset-0 z-0 opacity-12 mix-blend-luminosity pointer-events-none">
        <img
          src="/assets/images/service_sustainable_1794226265163.jpg"
          alt="Sustainable HVAC Heat Recovery and Real-Time Energy Telemetry"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141518] via-[#141518]/85 to-[#141518]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#2a2c31]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#c2593f] font-semibold">
              Sustainable Engineering
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f7f6f2]">
              Our Sustainable Solutions
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#a3a199] max-w-md leading-relaxed">
            Integrating advanced insulation, eco-friendly materials, and automated telemetry to minimize carbon footprint and power draw across Oman.
          </p>
        </div>

        {/* 3 Pillars in Asymmetrical Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="border border-[#2a2c31] bg-[#17181c]/90 backdrop-blur-xs p-8 flex flex-col justify-between hover:border-[#c2593f] transition-all">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#c2593f] uppercase tracking-wider">
                1. Energy-Efficient Systems
              </div>
              
              <div className="text-xs font-bold text-[#f7f6f2] bg-[#141518] p-2.5 border-l-2 border-[#c2593f]">
                15% Energy Cut • Low-GWP Refrigerants
              </div>

              <h3 className="font-serif-display text-xl font-bold text-[#f7f6f2]">
                Energy-Efficient Cold Room & HVAC
              </h3>
              <p className="text-xs text-[#a3a199] leading-relaxed">
                <strong className="text-white">High-Efficiency Thermal Engineering:</strong> Our innovative cold room and HVAC designs utilize advanced PIR insulation and modern low-GWP refrigerants, significantly reducing monthly electricity consumption while sustaining tight temperature thresholds in 50°C heat.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#2a2c31] text-xs text-[#78766f]">
              Documented Result: Reduced peak electrical draw
            </div>
          </div>

          <div className="border border-[#2a2c31] bg-[#17181c]/90 backdrop-blur-xs p-8 flex flex-col justify-between hover:border-[#c2593f] transition-all">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#c2593f] uppercase tracking-wider">
                2. Responsible Sourcing
              </div>

              <div className="text-xs font-bold text-[#f7f6f2] bg-[#141518] p-2.5 border-l-2 border-[#c2593f]">
                Recyclable GI Metals • Non-Toxic PIR
              </div>

              <h3 className="font-serif-display text-xl font-bold text-[#f7f6f2]">
                Eco-Friendly Materials & Practices
              </h3>
              <p className="text-xs text-[#a3a199] leading-relaxed">
                <strong className="text-white">Sustainable Fabrication Standards:</strong> We prioritize certified non-toxic insulation media, recyclable sheet metals, and responsible waste minimization across all GI/PI ducting, piping, and cold room construction.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#2a2c31] text-xs text-[#78766f]">
              Standard: SMACNA & DW144 environmental compliance
            </div>
          </div>

          <div className="border border-[#2a2c31] bg-[#17181c]/90 backdrop-blur-xs p-8 flex flex-col justify-between hover:border-[#c2593f] transition-all">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#c2593f] uppercase tracking-wider">
                3. Automated Telemetry
              </div>

              <div className="text-xs font-bold text-[#f7f6f2] bg-[#141518] p-2.5 border-l-2 border-[#c2593f]">
                24/7 Cloud Telemetry • Ultrasonic Leak Audits
              </div>

              <h3 className="font-serif-display text-xl font-bold text-[#f7f6f2]">
                Advanced Tools & Diagnostics
              </h3>
              <p className="text-xs text-[#a3a199] leading-relaxed">
                <strong className="text-white">Continuous Real-Time Telemetry:</strong> Digital airflow balancing tools, ultrasonic refrigerant leak detection, and automated cloud temperature controllers guaranteeing zero thermal loss and immediate anomaly alerts.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#2a2c31] text-xs text-[#78766f]">
              Technology: Automated cloud logging & drift alerts
            </div>
          </div>

        </div>

        {/* STANDOUT BMS AUTOMATION & ENERGY STRIP */}
        <div className="mt-10 p-6 bg-[#1a1c20] border-l-2 border-[#c2593f] border-y border-r border-[#2a2c31] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-[#c2593f] text-white font-bold px-2 py-0.5 uppercase tracking-wider">
                Standout Sustainability Engine
              </span>
              <span className="text-sm font-bold text-white">How BMS Automation Powers 15%+ Energy Cuts</span>
            </div>
            <p className="text-xs text-[#a3a199] leading-relaxed">
              By continuously polling chiller staging, fan motor VFD frequencies, and building occupancy via BACnet and Modbus, our Building Management Systems eliminate simultaneous heating/cooling and compressor short-cycling—delivering the verified 15% efficiency benchmark documented across corporate complexes like Zawawi Group.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono text-[#c2593f] font-bold">15% Verified Benchmark</span>
          </div>
        </div>

      </div>
    </section>
  );
};
