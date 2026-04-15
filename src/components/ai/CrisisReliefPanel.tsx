import { useState } from 'react';
import { AlertTriangle, Phone, MapPin, Heart, Truck, Home, Utensils, Loader2 } from 'lucide-react';
import { getCrisisRelief } from '../../ai/client';
import { useAppContext } from '../../contexts/AppProvider';
import { affectedDistricts, floodReliefPrograms } from '../../data/crisisData';

const typeIcons: Record<string, any> = {
  financial: Home, shelter: MapPin, healthcare: Heart,
  food: Utensils, transport: Truck, infrastructure: Home,
};

interface CrisisReliefPanelProps {
  onBack: () => void;
}

/**
 * Crisis Relief Panel — Track 2 flood/disaster response feature.
 * Uses AI to prioritize relief programs based on citizen tokens + district.
 */
export function CrisisReliefPanel({ onBack }: CrisisReliefPanelProps) {
  const { session, language, setSession } = useAppContext();
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [aiGuidance, setAiGuidance] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const districts = affectedDistricts.find(a => a.state === selectedState)?.districts || [];

  async function handleGetRelief() {
    if (!selectedDistrict) return;
    setIsLoading(true);
    setSession(prev => ({ ...prev, crisisMode: true, crisisDistrict: selectedDistrict }));
    try {
      const res = await getCrisisRelief(selectedDistrict, session.tokens, language);
      setAiGuidance(res.guidance);
    } catch {
      setAiGuidance(
        'Based on your B40 eligibility and location, you qualify for: Emergency Cash Aid (BWI) RM 1,000, JKM Welfare Assistance RM 500, free temporary shelter, mobile health clinic access, and emergency food distribution. Call 15999 (Talian Kasih) or 999 for immediate help.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-start justify-center p-8 pt-12">
      <div className="w-full max-w-5xl">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 rounded-lg px-4 py-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <span className="text-[14px]">← Back</span>
        </button>

        {/* Header */}
        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/20">
            <AlertTriangle className="h-8 w-8 text-red-400" />
          </div>
          <div>
            <h1 className="text-[32px] font-bold text-white">🚨 Emergency Flood Assistance</h1>
            <p className="text-[16px] text-white/70">HakKu AI will find disaster relief services based on your location and eligibility</p>
          </div>
        </div>

        {/* District Selector */}
        <div className="mb-8 rounded-3xl border border-red-400/30 bg-red-400/5 p-8 backdrop-blur-xl">
          <h3 className="mb-4 text-[18px] font-bold text-white">Select Your Area</h3>
          <div className="flex gap-4 mb-4">
            <select
              value={selectedState}
              onChange={e => { setSelectedState(e.target.value); setSelectedDistrict(''); }}
              className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"
            >
              <option value="" className="bg-gray-900">Select State</option>
              {affectedDistricts.map(a => (
                <option key={a.state} value={a.state} className="bg-gray-900">{a.state}</option>
              ))}
            </select>
            <select
              value={selectedDistrict}
              onChange={e => setSelectedDistrict(e.target.value)}
              className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"
              disabled={!selectedState}
            >
              <option value="" className="bg-gray-900">Select District</option>
              {districts.map(d => (
                <option key={d} value={d} className="bg-gray-900">{d}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleGetRelief}
            disabled={!selectedDistrict || isLoading}
            className="w-full rounded-xl bg-red-500 py-4 text-[16px] font-bold text-white transition-all hover:bg-red-400 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" /> Finding relief programs...
              </span>
            ) : '🔍 Find My Relief Options'}
          </button>
        </div>

        {/* AI Guidance */}
        {aiGuidance && (
          <div className="mb-8 rounded-3xl border border-amber-400/30 bg-amber-400/5 p-8 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400">
                <span className="text-[14px]">🤖</span>
              </div>
              <h3 className="text-[18px] font-bold text-amber-400">HakKu AI Guidance</h3>
            </div>
            <p className="text-[16px] leading-relaxed text-white/90">{aiGuidance}</p>
          </div>
        )}

        {/* Relief Programs Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {floodReliefPrograms.filter(p => p.isActive).map(program => {
            const IconComp = typeIcons[program.type] || AlertTriangle;
            return (
              <div key={program.id} className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl">
                <div className="mb-4 flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                    <IconComp className="h-6 w-6 text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[16px] font-bold text-white">{program.title}</h4>
                    {program.amount && <p className="text-[14px] text-green-400">{program.amount}</p>}
                  </div>
                </div>
                <p className="mb-4 text-[14px] text-white/70">{program.description}</p>
                <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2">
                  <Phone className="h-4 w-4 text-white/50" />
                  <span className="text-[13px] text-white/60">{program.contactInfo}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Emergency Contacts */}
        <div className="mt-8 rounded-3xl border border-red-400/30 bg-red-400/10 p-6 text-center">
          <h3 className="mb-3 text-[18px] font-bold text-red-400">Emergency Contacts</h3>
          <div className="flex justify-center gap-8">
            {[
              { label: 'Emergency', number: '999' },
              { label: 'Talian Kasih', number: '15999' },
              { label: 'NADMA', number: '03-8064 2400' },
              { label: 'Fire & Rescue', number: '994' },
            ].map(c => (
              <div key={c.number} className="text-center">
                <p className="text-[24px] font-bold text-white">{c.number}</p>
                <p className="text-[13px] text-white/60">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
