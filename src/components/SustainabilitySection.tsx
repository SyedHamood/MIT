import React from 'react';

export const SustainabilitySection: React.FC = () => {
  return (
    <section id="sustainability" className="bg-[#141518] text-[#f7f6f2] py-20 sm:py-28 border-b border-[#2a2c31]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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
          
          <div className="border border-[#2a2c31] bg-[#17181c] p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#c2593f] uppercase tracking-wider">
                1. Energy-Efficient Systems
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#f7f6f2]">
                Energy-Efficient Cold Room Designs
              </h3>
              <p className="text-xs text-[#a3a199] leading-relaxed">
                Our innovative cold room designs utilize advanced insulation materials and energy-efficient cooling systems, significantly reducing energy consumption while maintaining optimal temperature conditions for perishable goods.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#2a2c31] text-xs text-[#78766f]">
              Goal: Reduced operational power demand
            </div>
          </div>

          <div className="border border-[#2a2c31] bg-[#17181c] p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#c2593f] uppercase tracking-wider">
                2. Responsible Sourcing
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#f7f6f2]">
                Eco-Friendly Materials & Practices
              </h3>
              <p className="text-xs text-[#a3a199] leading-relaxed">
                We prioritize the use of eco-friendly materials in our construction and operational processes. This includes sourcing sustainable timber, recycled metals, and low-VOC paints for responsible sourcing and waste reduction.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#2a2c31] text-xs text-[#78766f]">
              Goal: Responsible material sourcing
            </div>
          </div>

          <div className="border border-[#2a2c31] bg-[#17181c] p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#c2593f] uppercase tracking-wider">
                3. Automated Telemetry
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#f7f6f2]">
                Advanced Tools & Techniques
              </h3>
              <p className="text-xs text-[#a3a199] leading-relaxed">
                To improve service delivery, we invest in cutting-edge tools and technologies such as automated climate control systems and real-time monitoring software, ensuring facilities operate at peak performance.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#2a2c31] text-xs text-[#78766f]">
              Goal: Real-time climate and load logging
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
