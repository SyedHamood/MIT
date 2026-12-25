import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { COMPANY_CONTACT } from '../data/initialData';
import { 
  ArrowUpRight, 
  Layers, 
  ShieldCheck, 
  Activity, 
  Cpu, 
  Sliders, 
  CheckCircle2, 
  ChevronRight,
  Phone
} from 'lucide-react';

type BMSTab = 'chillers' | 'ahus' | 'coldstorage' | 'energy';

export const BMSSection: React.FC = () => {
  const { setActiveServiceForQuote } = useApp();
  const [activeTab, setActiveTab] = useState<BMSTab>('chillers');
  const [activeSetPoint, setActiveSetPoint] = useState<number>(6.5);
  const [simulatedSpike, setSimulatedSpike] = useState<boolean>(false);

  const handleRequestQuote = (scopeTitle: string) => {
    setActiveServiceForQuote(scopeTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="bms-automation" 
      className="relative bg-[#141518] text-[#f7f6f2] py-20 sm:py-28 border-b border-[#2a2c31] overflow-hidden"
    >
      {/* Background Architectural Facility Image with Deep Dark Scrim */}
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-luminosity pointer-events-none">
        <img
          src="/assets/images/service_bms_automation_1794226260710.jpg"
          alt="Building Management Systems and Automation Facility"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141518] via-[#141518]/90 to-[#141518]"></div>
      </div>

      {/* Subtle Engineering Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#f7f6f2 1px, transparent 1px), linear-gradient(90deg, #f7f6f2 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* =========================================================================
            SECTION HEADER: STANDOUT PROMINENCE & SYSTEM TELEMETRY BADGE
           ========================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#2a2c31]">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#c2593f] shrink-0"></span>
              <span className="text-xs uppercase tracking-widest text-[#c2593f] font-bold">
                Flagship Technical Division • Smart Building Automation
              </span>
              <span className="text-xs text-[#57595d] hidden sm:inline">•</span>
              <span className="text-xs text-[#a3a199] font-mono">
                BACnet / Modbus RTU & IP Protocol Certified
              </span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#f7f6f2] leading-[1.05]">
              Building Management <span className="italic text-[#c2593f]">Systems (BMS).</span>
            </h2>

            <p className="text-sm sm:text-base text-[#ccc9bf] leading-relaxed max-w-2xl pt-1">
              Centralized Direct Digital Control (DDC) panels and continuous 24/7 telemetry interconnecting chillers, air handling units (AHUs), ventilation fans, cold storage rooms, and electrical distribution across the Sultanate of Oman.
            </p>
          </div>

          {/* Quick Metrics Capsule */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="p-3 bg-[#1c1e22] border border-[#2a2c31]">
              <div className="text-[10px] text-[#78766f] font-bold uppercase tracking-wider">Protocol Scope</div>
              <div className="text-sm font-bold text-white mt-0.5 font-mono">BACnet • Modbus</div>
              <div className="text-[11px] text-[#a3a199]">IP & RS-485 MSTP</div>
            </div>

            <div className="p-3 bg-[#1c1e22] border border-[#2a2c31]">
              <div className="text-[10px] text-[#78766f] font-bold uppercase tracking-wider">Energy Cut</div>
              <div className="text-sm font-bold text-[#c2593f] mt-0.5 font-mono">15% Verified</div>
              <div className="text-[11px] text-[#a3a199]">Zawawi Group benchmark</div>
            </div>

            <div className="p-3 bg-[#1c1e22] border border-[#2a2c31] col-span-2 sm:col-span-1">
              <div className="text-[10px] text-[#78766f] font-bold uppercase tracking-wider">Fault Detection</div>
              <div className="text-sm font-bold text-emerald-400 mt-0.5 font-mono">&lt; 3 Sec Telemetry</div>
              <div className="text-[11px] text-[#a3a199]">Automated SMS/Email</div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            FEATURE CORE: INTERACTIVE LIVE BMS SUPERVISOR CONSOLE + DDC PHOTOGRAPHY
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left 7 Columns: Interactive Telemetry Workstation */}
          <div className="lg:col-span-7 bg-[#1c1e22] border border-[#2a2c31] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-5">
              {/* Console Header Bar */}
              {/* Console Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2a2c31] pb-4">
                <div>
                  <span className="text-[10px] text-[#c2593f] uppercase font-bold tracking-wider block">
                    Real-Time Supervisory Control & Data Acquisition (SCADA)
                  </span>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                    Live Subsystem Telemetry Console
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setSimulatedSpike(prev => !prev)}
                    className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition cursor-pointer border flex items-center gap-1.5 ${
                      simulatedSpike
                        ? 'bg-amber-500/25 text-amber-300 border-amber-500 animate-pulse'
                        : 'bg-[#141518] text-[#ccc9bf] hover:text-white border-[#2a2c31] hover:border-[#c2593f]'
                    }`}
                  >
                    <span>⚡ {simulatedSpike ? '50°C Ambient Surge: ACTIVE' : 'Simulate 50°C Ambient Surge'}</span>
                  </button>

                  <div className="flex items-center gap-2 font-mono text-[11px] bg-[#141518] px-3 py-1.5 border border-[#2a2c31]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-emerald-400 font-bold">ONLINE</span>
                    <span className="text-[#57595d]">|</span>
                    <span className="text-[#a3a199]">BACnet/IP 47808</span>
                  </div>
                </div>
              </div>

              {/* Simulation Banner when Active */}
              {simulatedSpike && (
                <div className="p-3.5 bg-amber-950/30 border border-amber-500/60 text-amber-200 text-xs font-mono space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-bold text-amber-300">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                      <span>SIMULATED 50.8°C PEAK HEAT SURGE DETECTED</span>
                    </span>
                    <span className="text-[10px] text-amber-400 font-bold uppercase">Automated Staging: 1.4s</span>
                  </div>
                  <p className="text-[11px] text-amber-100/90 leading-relaxed font-sans-body">
                    BMS automated lead-lag algorithm staged standby Chiller CH-02 online, ramped cooling tower VFD fans to 60 Hz, and modulated Belimo dampers to safeguard target setpoint ({activeSetPoint.toFixed(1)}°C). Zero equipment trip or downtime occurred.
                  </p>
                </div>
              )}

              {/* Subsystem Selection Tabs */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveTab('chillers')}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-2 ${
                    activeTab === 'chillers'
                      ? 'bg-[#c2593f] text-white'
                      : 'bg-[#141518] text-[#a3a199] hover:text-white border border-[#2a2c31]'
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Central Chillers</span>
                </button>

                <button
                  onClick={() => setActiveTab('ahus')}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-2 ${
                    activeTab === 'ahus'
                      ? 'bg-[#c2593f] text-white'
                      : 'bg-[#141518] text-[#a3a199] hover:text-white border border-[#2a2c31]'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>AHUs & Ductwork</span>
                </button>

                <button
                  onClick={() => setActiveTab('coldstorage')}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-2 ${
                    activeTab === 'coldstorage'
                      ? 'bg-[#c2593f] text-white'
                      : 'bg-[#141518] text-[#a3a199] hover:text-white border border-[#2a2c31]'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Cold Rooms (-40°C)</span>
                </button>

                <button
                  onClick={() => setActiveTab('energy')}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-2 ${
                    activeTab === 'energy'
                      ? 'bg-[#c2593f] text-white'
                      : 'bg-[#141518] text-[#a3a199] hover:text-white border border-[#2a2c31]'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>15% Energy Optimization</span>
                </button>
              </div>

              {/* Dynamic Telemetry Panel Based on Active Tab */}
              <div className="bg-[#141518] border border-[#2a2c31] p-5 space-y-4 font-mono text-xs">
                
                {activeTab === 'chillers' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs pb-2 border-b border-[#2a2c31]">
                      <span className="text-[#a3a199]">CHILLER PLANT AUTOMATION MATRIX</span>
                      <span className="text-emerald-400 font-bold">
                        {simulatedSpike ? 'DUAL CHILLER PARALLEL RUNNING' : 'AUTOMATED LEAD-LAG ACTIVE'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31] space-y-1">
                        <div className="text-[#78766f]">PRIMARY CHILLER (CH-01)</div>
                        <div className="text-emerald-400 font-bold text-sm">
                          {simulatedSpike ? 'RUNNING • 91% LOAD (HIGH AMBIENT)' : 'RUNNING • 74% LOAD'}
                        </div>
                        <div className="text-[#a3a199]">
                          VFD Compressor Frequency: {simulatedSpike ? '56.5 Hz' : '44.5 Hz'}
                        </div>
                        <div className="text-[#a3a199]">
                          Entering Water: {simulatedSpike ? '13.4°C' : '12.1°C'} • Leaving: {activeSetPoint.toFixed(1)}°C
                        </div>
                      </div>

                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31] space-y-1">
                        <div className="text-[#78766f]">STANDBY CHILLER (CH-02)</div>
                        <div className={`font-bold text-sm ${simulatedSpike ? 'text-emerald-400' : 'text-white'}`}>
                          {simulatedSpike ? 'STAGED ONLINE • 64% LOAD' : 'AUTO-STANDBY (READY)'}
                        </div>
                        <div className="text-[#a3a199]">
                          {simulatedSpike ? 'Staged Online in 1.4s via BACnet' : 'Staging Trigger Threshold: > 85% Load'}
                        </div>
                        <div className="text-[#a3a199]">Valve Actuator: {simulatedSpike ? 'Modulated 70% Open' : 'Isolated & Primed'}</div>
                      </div>

                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31] space-y-1">
                        <div className="text-[#78766f]">COOLING TOWERS (CT-01 & CT-02)</div>
                        <div className="text-white font-bold text-sm">
                          {simulatedSpike ? 'VFD FANS AT 60 HZ (MAX)' : 'VFD FANS AT 58 HZ'}
                        </div>
                        <div className="text-[#a3a199]">
                          Basin Temperature: {simulatedSpike ? '29.6°C' : '28.2°C'} (Wet Bulb 25°C)
                        </div>
                        <div className="text-[#a3a199]">Condenser Flow: {simulatedSpike ? '210 m³/h' : '165 m³/h'}</div>
                      </div>

                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31] space-y-1">
                        <div className="text-[#78766f]">REFRIGERANT TELEMETRY</div>
                        <div className="text-emerald-400 font-bold text-sm">
                          {simulatedSpike ? 'SUCTION 4.5 BAR • DISCH 19.8 BAR' : 'SUCTION 4.2 BAR • DISCH 18.6 BAR'}
                        </div>
                        <div className="text-[#a3a199]">Superheat: 5.4 K • Subcooling: 4.3 K</div>
                        <div className="text-emerald-400">Head Pressure Protection Active</div>
                      </div>
                    </div>

                    {/* Interactive Setpoint Slider Simulation */}
                    <div className="pt-2 border-t border-[#2a2c31] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#ccc9bf] font-sans-body font-semibold">
                          Chilled Water Supply Setpoint Calibration:
                        </span>
                        <span className="text-[#c2593f] font-bold font-mono text-sm">
                          {activeSetPoint.toFixed(1)}°C
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-[#78766f]">5.0°C</span>
                        <input
                          type="range"
                          min="5.0"
                          max="8.5"
                          step="0.5"
                          value={activeSetPoint}
                          onChange={(e) => setActiveSetPoint(parseFloat(e.target.value))}
                          className="w-full accent-[#c2593f] cursor-pointer"
                        />
                        <span className="text-[10px] text-[#78766f]">8.5°C</span>
                      </div>
                      <p className="text-[11px] text-[#78766f] font-sans-body">
                        BMS PID loop automatically throttles two-way control valves and modulates Trane/Carrier compressor tonnage to sustain exact thermal balance.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'ahus' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs pb-2 border-b border-[#2a2c31]">
                      <span className="text-[#a3a199]">AIR HANDLING UNIT & DUCT TELEMETRY</span>
                      <span className="text-emerald-400 font-bold">
                        {simulatedSpike ? 'HIGH AIRFLOW BOOST ENGAGED' : '4 ZONES BALANCED'}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-[11px]">
                      <div className="flex items-center justify-between p-2.5 bg-[#1c1e22] border border-[#2a2c31]">
                        <div>
                          <span className="text-white font-bold block">AHU-01 (Concourse & Retail Wing)</span>
                          <span className="text-[#78766f]">
                            Static Pressure: {simulatedSpike ? '345 Pa' : '320 Pa'} • Supply Air: 14.8°C
                          </span>
                        </div>
                        <span className="text-emerald-400 font-bold">
                          {simulatedSpike ? 'VFD at 88% • 5,100 CFM' : 'VFD at 72% • 4,200 CFM'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-2.5 bg-[#1c1e22] border border-[#2a2c31]">
                        <div>
                          <span className="text-white font-bold block">AHU-02 (Executive Corporate Tower)</span>
                          <span className="text-[#78766f]">
                            Static Pressure: {simulatedSpike ? '330 Pa' : '310 Pa'} • Supply Air: 15.2°C
                          </span>
                        </div>
                        <span className="text-emerald-400 font-bold">
                          {simulatedSpike ? 'VFD at 82% • 4,600 CFM' : 'VFD at 65% • 3,800 CFM'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-2.5 bg-[#1c1e22] border border-[#2a2c31]">
                        <div>
                          <span className="text-white font-bold block">VAV Motorized Damper Banks</span>
                          <span className="text-[#78766f]">Belimo 0-10V Modulating Actuators</span>
                        </div>
                        <span className="text-[#c2593f] font-bold">
                          {simulatedSpike ? 'Auto-Throttled for Peak Heat' : 'Auto-Calibrated'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'coldstorage' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs pb-2 border-b border-[#2a2c31]">
                      <span className="text-[#a3a199]">CRITICAL COLD CHAIN TEMPERATURE LOGGING</span>
                      <span className="text-emerald-400 font-bold">ROP & MOH SPECIFIED</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31] space-y-1">
                        <div className="text-[#78766f]">BLAST FREEZER #1 (-40°C CLASS)</div>
                        <div className="text-emerald-400 font-bold text-sm">-20.4°C ACTUAL</div>
                        <div className="text-[#a3a199]">Defrost Schedule: In 4h 12m</div>
                        <div className="text-[#a3a199]">Door Contact: Latched (0 open alerts)</div>
                      </div>

                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31] space-y-1">
                        <div className="text-[#78766f]">CULINARY HOLDING COLD ROOM</div>
                        <div className="text-white font-bold text-sm">+2.8°C (RANGE: +2 to +4°C)</div>
                        <div className="text-[#a3a199]">Humidity: 84% Relative Humidity</div>
                        <div className="text-[#a3a199]">Backup Compressor: Standby Armed</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'energy' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs pb-2 border-b border-[#2a2c31]">
                      <span className="text-[#a3a199]">REAL-TIME ELECTRICAL LOAD SHEDDING</span>
                      <span className="text-[#c2593f] font-bold">15% ENERGY BENCHMARK</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31]">
                        <div className="text-[#78766f]">REAL-TIME DEMAND</div>
                        <div className="text-white font-bold text-base mt-1">
                          {simulatedSpike ? '242.0 kW' : '184.2 kW'}
                        </div>
                        <div className="text-[#c2593f] font-bold">
                          {simulatedSpike ? '-11.2% Peak Shaved' : '-14.8% vs Baseline'}
                        </div>
                      </div>

                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31]">
                        <div className="text-[#78766f]">POWER FACTOR</div>
                        <div className="text-emerald-400 font-bold text-base mt-1">
                          {simulatedSpike ? '0.99 PF' : '0.98 PF'}
                        </div>
                        <div className="text-[#a3a199]">Harmonic Filter Auto</div>
                      </div>

                      <div className="p-3 bg-[#1c1e22] border border-[#2a2c31]">
                        <div className="text-[#78766f]">TODAY'S SAVINGS</div>
                        <div className="text-white font-bold text-base mt-1">482 kWh</div>
                        <div className="text-emerald-400 font-bold">Zawawi Validated</div>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Console Actions */}
            <div className="pt-4 border-t border-[#2a2c31] flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => handleRequestQuote('Building Management Systems (BMS) & Automation')}
                className="px-6 py-3 bg-[#c2593f] hover:bg-[#a8472f] text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-2"
              >
                <span>Request Turnkey BMS Engineering Audit</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={`tel:${COMPANY_CONTACT.azharPhone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-1.5 text-xs text-[#a3a199] hover:text-white transition font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#c2593f]" />
                <span>Field Engineer: {COMPANY_CONTACT.azharPhone}</span>
              </a>
            </div>

          </div>

          {/* Right 5 Columns: High-Detail Visual DDC Cabinet & Hardware Architecture */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Real Physical Installation Image */}
            <div className="relative border border-[#2a2c31] bg-[#141518] overflow-hidden group">
              <img
                src="/assets/images/service_bms_automation_1794226260710.jpg"
                alt="Direct Digital Control DDC Panel and Operator Touchscreen"
                className="w-full h-80 object-cover object-center opacity-90 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141518] via-transparent to-transparent"></div>
              
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="text-[10px] bg-[#141518]/90 text-white font-bold px-2.5 py-1 uppercase tracking-wider border border-[#2a2c31]">
                  Field Installation Spec
                </span>
                <span className="text-[10px] bg-[#c2593f] text-white font-bold px-2 py-0.5 uppercase tracking-wide">
                  Turnkey Commissioning
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h4 className="font-serif-display text-lg font-bold text-white leading-tight drop-shadow-xs">
                  Direct Digital Control (DDC) Panel Fabrication & Touch HMI
                </h4>
                <p className="text-xs text-[#ccc9bf] mt-1 font-mono">
                  Custom DIN-rail wiring, 24VDC redundancy, and operator touch screen.
                </p>
              </div>
            </div>

            {/* Hardware Protocols & Standards Matrix */}
            <div className="bg-[#1c1e22] border border-[#2a2c31] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#2a2c31] pb-3 text-xs">
                <span className="text-xs uppercase font-bold text-[#f7f6f2]">
                  Universal Protocol Interoperability
                </span>
                <span className="text-[#c2593f] font-mono font-bold text-[11px]">
                  Multi-Brand Compatible
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c2593f] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">BACnet IP & MS/TP Networks:</strong>
                    <span className="text-[#a3a199]">Native field-bus integration for Trane, Daikin, York, and Carrier chillers without proprietary gateway lock-in.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c2593f] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Modbus RTU & TCP Integration:</strong>
                    <span className="text-[#a3a199]">Direct energy meter polling, variable frequency drives (VFDs), and emergency generator telemetry.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c2593f] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Turnkey Greenfield & Retrofit Upgrades:</strong>
                    <span className="text-[#a3a199]">Full replacement of obsolete pneumatic or legacy controllers with modern IP-connected microcontrollers.</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* =========================================================================
            4 CORE BMS ENGINEERING PILLARS
           ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-[#2a2c31]">
          
          <div className="p-5 bg-[#17181c] border border-[#2a2c31] hover:border-[#c2593f] transition space-y-2">
            <div className="w-8 h-8 bg-[#1f2127] border border-[#2a2c31] flex items-center justify-center text-[#c2593f]">
              <Cpu className="w-4 h-4" />
            </div>
            <h4 className="font-serif-display text-base font-bold text-white">
              DDC Panel Assembly
            </h4>
            <p className="text-xs text-[#a3a199] leading-relaxed">
              Industrial DIN-rail enclosures with certified wire ferrule terminations, terminal labelling, and optical isolation safeguarding against Oman’s power spikes.
            </p>
          </div>

          <div className="p-5 bg-[#17181c] border border-[#2a2c31] hover:border-[#c2593f] transition space-y-2">
            <div className="w-8 h-8 bg-[#1f2127] border border-[#2a2c31] flex items-center justify-center text-[#c2593f]">
              <Sliders className="w-4 h-4" />
            </div>
            <h4 className="font-serif-display text-base font-bold text-white">
              Chiller Lead-Lag Staging
            </h4>
            <p className="text-xs text-[#a3a199] leading-relaxed">
              Automated compressor wear balancing and variable speed modulation preventing short-cycling in peak 50°C Muscat summer heat.
            </p>
          </div>

          <div className="p-5 bg-[#17181c] border border-[#2a2c31] hover:border-[#c2593f] transition space-y-2">
            <div className="w-8 h-8 bg-[#1f2127] border border-[#2a2c31] flex items-center justify-center text-[#c2593f]">
              <Activity className="w-4 h-4" />
            </div>
            <h4 className="font-serif-display text-base font-bold text-white">
              Instant Fault Telemetry
            </h4>
            <p className="text-xs text-[#a3a199] leading-relaxed">
              Continuous sensor threshold monitoring dispatching automated SMS and email alerts within 3 seconds of refrigerant leak or fan motor trip.
            </p>
          </div>

          <div className="p-5 bg-[#17181c] border border-[#2a2c31] hover:border-[#c2593f] transition space-y-2">
            <div className="w-8 h-8 bg-[#1f2127] border border-[#2a2c31] flex items-center justify-center text-[#c2593f]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="font-serif-display text-base font-bold text-white">
              15%+ Energy Conservation
            </h4>
            <p className="text-xs text-[#a3a199] leading-relaxed">
              Night setback schedules, occupancy-based ventilation, and power factor tuning delivering measurable savings for Zawawi Group and commercial towers.
            </p>
          </div>

        </div>

        {/* =========================================================================
            BMS 4-TIER HARDWARE ARCHITECTURE & AUTOMATION TOPOLOGY
           ========================================================================= */}
        <div className="bg-[#181a1e] border border-[#2a2c31] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2a2c31] pb-4">
            <div>
              <span className="text-[10px] text-[#c2593f] uppercase font-bold tracking-wider block">
                Integrated Systems Engineering
              </span>
              <h3 className="font-serif-display text-lg sm:text-xl font-bold text-white mt-0.5">
                4-Tier BMS Automation Topology (Field-to-Cloud Interconnect)
              </h3>
            </div>
            <span className="text-xs font-mono text-[#a3a199] bg-[#141518] px-3 py-1 border border-[#2a2c31] self-start sm:self-auto">
              Open BACnet / Modbus Architecture • Zero Vendor Lock-in
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {/* Tier 1 */}
            <div className="p-4 bg-[#141518] border border-[#2a2c31] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#c2593f] font-bold">LEVEL 01</span>
                <span className="text-[10px] text-[#78766f]">PHYSICAL</span>
              </div>
              <h5 className="font-bold text-white text-sm">Sensory & Actuators</h5>
              <p className="text-[#a3a199] text-[11px] leading-relaxed">
                PT1000 water probes, duct humidity transmitters, 4-20mA pressure transducers, and Belimo 0-10V motorized modulating dampers.
              </p>
              <div className="text-[10px] text-[#78766f] pt-1 border-t border-[#2a2c31]">
                Hardwired analog & digital I/O
              </div>
            </div>

            {/* Tier 2 */}
            <div className="p-4 bg-[#141518] border border-[#2a2c31] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#c2593f] font-bold">LEVEL 02</span>
                <span className="text-[10px] text-[#78766f]">LOCAL DDC</span>
              </div>
              <h5 className="font-bold text-white text-sm">Direct Digital Control (DDC)</h5>
              <p className="text-[#a3a199] text-[11px] leading-relaxed">
                Industrial DIN-rail microcontrollers with onboard PID algorithms executing localized chiller staging and AHU speed modulation autonomously.
              </p>
              <div className="text-[10px] text-[#78766f] pt-1 border-t border-[#2a2c31]">
                IP55 enclosures • 24VDC isolated backup
              </div>
            </div>

            {/* Tier 3 */}
            <div className="p-4 bg-[#141518] border border-[#2a2c31] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#c2593f] font-bold">LEVEL 03</span>
                <span className="text-[10px] text-[#78766f]">COMM BUS</span>
              </div>
              <h5 className="font-bold text-white text-sm">Industrial Network Backbone</h5>
              <p className="text-[#a3a199] text-[11px] leading-relaxed">
                High-speed BACnet/IP (Port 47808) over shielded CAT6/Fiber rings, with RS-485 Modbus RTU loops linking power meters and VFD drives.
              </p>
              <div className="text-[10px] text-[#78766f] pt-1 border-t border-[#2a2c31]">
                Daisy-chain architecture • Optical isolation
              </div>
            </div>

            {/* Tier 4 */}
            <div className="p-4 bg-[#141518] border border-[#2a2c31] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#c2593f] font-bold">LEVEL 04</span>
                <span className="text-[10px] text-[#78766f]">SUPERVISORY</span>
              </div>
              <h5 className="font-bold text-white text-sm">SCADA HMI & Cloud Dispatch</h5>
              <p className="text-[#a3a199] text-[11px] leading-relaxed">
                Full-facility graphical operator workstation with continuous data logging, trending charts, and automated instant SMS/email incident alarms.
              </p>
              <div className="text-[10px] text-[#78766f] pt-1 border-t border-[#2a2c31]">
                24/7 telemetry • Multi-site aggregation
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
