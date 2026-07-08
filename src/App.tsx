import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Train, AlertTriangle, Navigation, BookOpen, X, CloudRain, Key, ShieldAlert, CheckSquare, CloudLightning, CloudDrizzle, Cloud, Info, CalendarDays } from 'lucide-react';
import { trainPlans, scootyRoutes, safetyRules, comprehensiveGuidelines, packingList, weatherForecast } from './data';
import { fetchGoaForecast, WeatherResult } from './weather';

// One visual theme per train plan (emerald / amber / blue / purple).
const PLAN_THEMES = [
  {
    text: 'text-emerald-500',
    textBright: 'text-emerald-400',
    infoIcon: 'text-emerald-500/70 group-hover:text-emerald-400',
    border30: 'border-emerald-500/30',
    border20: 'border-emerald-500/20',
    border10: 'border-emerald-500/10',
    chip: 'bg-emerald-500/10 text-emerald-400',
    pill: 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border-emerald-500/20',
    solid: 'bg-emerald-500',
    toggleActive: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    panel: 'bg-emerald-500/10 border-emerald-500/20',
    modalBorder: 'border-emerald-900/40',
    cardBg: 'rgba(16, 185, 129, 0.05)',
    cardBorder: 'rgba(16, 185, 129, 0.2)',
  },
  {
    text: 'text-amber-500',
    textBright: 'text-amber-400',
    infoIcon: 'text-amber-500/70 group-hover:text-amber-400',
    border30: 'border-amber-500/30',
    border20: 'border-amber-500/20',
    border10: 'border-amber-500/10',
    chip: 'bg-amber-500/10 text-amber-400',
    pill: 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border-amber-500/20',
    solid: 'bg-amber-500',
    toggleActive: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    panel: 'bg-amber-500/10 border-amber-500/20',
    modalBorder: 'border-amber-900/40',
    cardBg: 'rgba(245, 158, 11, 0.05)',
    cardBorder: 'rgba(245, 158, 11, 0.2)',
  },
  {
    text: 'text-rose-500',
    textBright: 'text-rose-400',
    infoIcon: 'text-rose-500/70 group-hover:text-rose-400',
    border30: 'border-rose-500/30',
    border20: 'border-rose-500/20',
    border10: 'border-rose-500/10',
    chip: 'bg-rose-500/10 text-rose-400',
    pill: 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border-rose-500/20',
    solid: 'bg-rose-500',
    toggleActive: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    panel: 'bg-rose-500/10 border-rose-500/20',
    modalBorder: 'border-rose-900/40',
    cardBg: 'rgba(244, 63, 94, 0.05)',
    cardBorder: 'rgba(244, 63, 94, 0.2)',
  },
  {
    text: 'text-blue-500',
    textBright: 'text-blue-400',
    infoIcon: 'text-blue-500/70 group-hover:text-blue-400',
    border30: 'border-blue-500/30',
    border20: 'border-blue-500/20',
    border10: 'border-blue-500/10',
    chip: 'bg-blue-500/10 text-blue-400',
    pill: 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 border-blue-500/20',
    solid: 'bg-blue-500',
    toggleActive: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    panel: 'bg-blue-500/10 border-blue-500/20',
    modalBorder: 'border-blue-900/40',
    cardBg: 'rgba(59, 130, 246, 0.05)',
    cardBorder: 'rgba(59, 130, 246, 0.2)',
  },
  {
    text: 'text-purple-500',
    textBright: 'text-purple-400',
    infoIcon: 'text-purple-500/70 group-hover:text-purple-400',
    border30: 'border-purple-500/30',
    border20: 'border-purple-500/20',
    border10: 'border-purple-500/10',
    chip: 'bg-purple-500/10 text-purple-400',
    pill: 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-500 border-purple-500/20',
    solid: 'bg-purple-500',
    toggleActive: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    panel: 'bg-purple-500/10 border-purple-500/20',
    modalBorder: 'border-purple-900/40',
    cardBg: 'rgba(168, 85, 247, 0.05)',
    cardBorder: 'rgba(168, 85, 247, 0.2)',
  },
];

const WEATHER_ICONS: Record<string, typeof CloudRain> = {
  CloudRain,
  CloudLightning,
  CloudDrizzle,
  Cloud,
};

// Quick staggered entrance for content that changes on plan switch —
// no exit phase, so tab switches feel instant.
const cascadeContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};
const cascadeItem = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

const TRIP_START_UTC = Date.UTC(2026, 6, 15);
const TRIP_END_UTC = Date.UTC(2026, 6, 20);

function tripCountdown(): { label: string; value: string } {
  const todayIst = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const [y, m, d] = todayIst.split('-').map(Number);
  const today = Date.UTC(y, m - 1, d);
  const daysToGo = Math.round((TRIP_START_UTC - today) / 86400000);
  if (daysToGo > 0) return { label: 'Departure In', value: daysToGo === 1 ? '1 Day' : `${daysToGo} Days` };
  if (today <= TRIP_END_UTC) return { label: 'Trip Status', value: `Day ${Math.round((today - TRIP_START_UTC) / 86400000) + 1}` };
  return { label: 'Trip Status', value: 'Complete' };
}

export default function App() {
  const [activePlanIdx, setActivePlanIdx] = useState(0);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isPackingOpen, setIsPackingOpen] = useState(false);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);
  const [liveWeather, setLiveWeather] = useState<WeatherResult | null>(null);
  const activeTrainPlan = trainPlans[activePlanIdx];
  const theme = PLAN_THEMES[activePlanIdx];
  const countdown = tripCountdown();

  const [packedItems, setPackedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('goa-packing-list');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {};
  });

  useEffect(() => {
    localStorage.setItem('goa-packing-list', JSON.stringify(packedItems));
  }, [packedItems]);

  useEffect(() => {
    fetchGoaForecast().then(setLiveWeather);
  }, []);

  const anyModalOpen = isGuideOpen || isPackingOpen || isBudgetOpen;
  useEffect(() => {
    if (!anyModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsGuideOpen(false);
        setIsPackingOpen(false);
        setIsBudgetOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [anyModalOpen]);

  const togglePackedItem = (id: string) => {
    setPackedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Plans with real Goa dates get the live forecast overlaid when we have it.
  const baseForecast = activeTrainPlan.weatherForecast || weatherForecast;
  const usesLiveWeather = !!activeTrainPlan.hasLiveWeather && liveWeather !== null;
  const displayForecast = usesLiveWeather
    ? baseForecast.map(day => liveWeather.days.find(l => l.date === day.date) || day)
    : baseForecast;
  const weatherSourceLabel = !activeTrainPlan.hasLiveWeather ? null : liveWeather === null ? 'Estimate' : liveWeather.source === 'live' ? 'Live' : 'Saved';

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 p-4 sm:p-6 flex flex-col font-sans overflow-x-hidden">

      {/* Header Section */}
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-6 max-w-7xl mx-auto w-full gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Goa Monsoon <span className="text-emerald-500 text-2xl ml-2 font-light uppercase tracking-widest">Itinerary</span>
          </h1>
          <p className="text-zinc-400 mt-1 uppercase text-xs tracking-widest">
            A curated travel dashboard for your multi-day train journey and scooty explorations.
          </p>
        </div>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setIsBudgetOpen(true)}
            className={`bg-zinc-900 border px-4 py-2 rounded-xl text-center cursor-pointer hover:bg-zinc-800 transition-colors duration-500 group relative ${theme.border30}`}
          >
            <span className="flex items-center justify-center gap-1 text-[10px] text-zinc-500 uppercase">
              Est. Budget
              <Info className={`w-3 h-3 transition-colors duration-500 ${theme.infoIcon}`} />
            </span>
            <span className={`text-xl font-bold font-mono transition-colors duration-500 ${theme.textBright}`}>
              {activeTrainPlan.estBudget || "₹10,500"}
            </span>
          </button>
          <div className={`bg-zinc-900 border px-4 py-2 rounded-xl text-center transition-colors duration-500 ${theme.border30}`}>
            <span className="flex items-center justify-center gap-1 text-[10px] text-zinc-500 uppercase">
              <CalendarDays className="w-3 h-3" />
              {countdown.label}
            </span>
            <span className={`text-xl font-bold transition-colors duration-500 ${theme.textBright}`}>{countdown.value}</span>
          </div>
        </div>
      </header>

      {/* Weather Forecast Section */}
      <section className="max-w-7xl mx-auto w-full mb-6">
        <div className={`bg-zinc-900/50 border rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between transition-colors duration-500 ${theme.border20}`}>
           <div className="flex items-center gap-3 w-full md:w-auto">
             <div className={`p-2 rounded-lg shrink-0 transition-colors duration-500 ${theme.chip}`}>
               <CloudRain className="w-5 h-5" />
             </div>
             <div>
               <h3 className="text-sm font-bold text-zinc-200 flex items-center gap-2">
                 Monsoon Forecast
                 {weatherSourceLabel && (
                   <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest ${
                     weatherSourceLabel === 'Live' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800 text-zinc-400'
                   }`}>
                     {weatherSourceLabel}
                   </span>
                 )}
               </h3>
               <p className="text-[10px] text-zinc-500 uppercase tracking-widest">
                 {!activeTrainPlan.hasLiveWeather ? "South India • Transit" : `Goa • ${displayForecast[0].date} - ${displayForecast[displayForecast.length - 1].date}`}
               </p>
             </div>
           </div>

           <motion.div key={activePlanIdx} initial="hidden" animate="show" variants={cascadeContainer} className="flex gap-2 sm:gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              {displayForecast.map((day, idx) => {
                 const WeatherIcon = WEATHER_ICONS[day.iconType] || CloudRain;

                 return (
                    <motion.div key={idx} variants={cascadeItem} className={`flex flex-col items-center p-2 sm:px-4 sm:py-2 bg-zinc-950 rounded-xl border transition-colors duration-500 min-w-[70px] ${theme.border10}`}>
                      <span className="text-[10px] text-zinc-400 uppercase font-mono mb-1">{day.date}</span>
                      <WeatherIcon className={`w-5 h-5 mb-1 transition-colors duration-500 ${theme.textBright}`} />
                      <span className="text-sm font-bold text-zinc-200">{day.temp}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase mt-1 whitespace-nowrap transition-colors duration-500 ${theme.chip}`}>{day.rainChance} Rain</span>
                    </motion.div>
                 );
              })}
           </motion.div>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <main className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 flex-grow max-w-7xl mx-auto w-full">

        {/* Train Schedule Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="md:col-span-12 lg:col-span-8 lg:row-span-3 lg:col-start-1 lg:row-start-1 rounded-2xl p-5 flex flex-col border"
        >
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-4">
            <div className="flex items-center gap-2">
              <Train className={`w-5 h-5 transition-colors duration-500 ${theme.text}`} />
              <h3 className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-500 ${theme.text}`}>
                Transit Timeline
              </h3>
            </div>

            {/* Toggle Plans */}
            <div className="flex flex-wrap bg-black/40 p-1 rounded-lg border border-zinc-800 self-start sm:self-auto gap-1">
              {trainPlans.map((plan, idx) => {
                const isActive = activePlanIdx === idx;

                return (
                  <button
                    key={plan.id}
                    onClick={() => setActivePlanIdx(idx)}
                    className={`px-3 py-1.5 text-xs font-bold uppercase rounded-md border transition-all duration-300 ${
                      isActive
                      ? PLAN_THEMES[idx].toggleActive
                      : 'border-transparent text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {plan.shortLabel || plan.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-end mb-4 gap-2">
            <motion.p key={activePlanIdx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="text-xs text-zinc-400">{activeTrainPlan.description}</motion.p>
            <a href={activeTrainPlan.mapsUrl} target="_blank" rel="noopener noreferrer"
               className={`text-[10px] px-3 py-1 rounded-full border transition-colors duration-500 flex items-center gap-1 shrink-0 ${theme.pill}`}>
               <Navigation className="w-3 h-3" />
               Maps
            </a>
          </div>

          <motion.div key={activePlanIdx} initial="hidden" animate="show" variants={cascadeContainer} className="relative flex-grow flex flex-col justify-between py-2 space-y-4">
            <div className="absolute left-[11px] top-4 bottom-4 w-px bg-zinc-700 hidden sm:block"></div>
            {activeTrainPlan.highlights.map((hl, i) => (
              <motion.div key={i} variants={cascadeItem} className="relative flex gap-4 items-start">
                <div className={`w-6 h-6 rounded-full text-black flex-shrink-0 flex items-center justify-center z-10 text-[10px] font-bold transition-colors duration-500 ${theme.solid}`}>
                  {i + 1}
                </div>
                <div className="flex-grow pt-0.5">
                  <h4 className="text-sm font-bold text-zinc-200">{hl}</h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Booking Checklist (Safety Rules) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-12 lg:col-span-4 lg:row-span-3 lg:col-start-9 lg:row-start-1 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 flex flex-col"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4 italic flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Monsoon Protocols & Safety
          </h3>
          <ul className="space-y-4 flex-grow">
            {safetyRules.map((rule, idx) => (
              <li key={idx} className="flex items-start gap-3 group">
                <div className={`w-5 h-5 rounded-md border flex flex-shrink-0 items-center justify-center mt-0.5
                  ${idx === 3 || idx === 2 ? 'border-amber-500 bg-amber-500/20' : 'border-zinc-700 bg-zinc-800/50'}`}>
                  {(idx === 3 || idx === 2) ? <span className="text-amber-500 text-[10px] font-bold">!</span> : null}
                </div>
                <span className={`text-sm ${idx === 3 || idx === 2 ? 'text-zinc-200' : 'text-zinc-400'}`}>
                  {rule}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 p-3 bg-zinc-950 rounded-lg border border-zinc-800">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Advisory</p>
            <p className="text-xs mt-1 text-zinc-300">Strict adherence to these rules is required during the monsoon season for safety.</p>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => setIsGuideOpen(true)} className="flex-1 flex justify-center items-center gap-2 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors text-xs font-bold uppercase tracking-wider border border-zinc-700">
              <BookOpen className="w-4 h-4" />
              Guidelines
            </button>
            <button onClick={() => setIsPackingOpen(true)} className="flex-1 flex justify-center items-center gap-2 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-colors text-xs font-bold uppercase tracking-wider border border-emerald-500/20">
              <CheckSquare className="w-4 h-4" />
              Packing List
            </button>
          </div>
        </motion.div>

        {/* Conditionally Render Scooty Routes */}
        <AnimatePresence>
          {activePlanIdx === 0 && (
            <>
              {/* Scooty Route Day 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.1 }}
                className="md:col-span-6 lg:col-span-6 lg:row-span-3 lg:col-start-1 lg:row-start-4 bg-gradient-to-br from-zinc-900 to-[#0e1b15] border border-emerald-900/40 rounded-2xl p-5 flex flex-col"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-tighter flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {scootyRoutes[0].title}
                  </h3>
                  <div className="text-right">
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">{scootyRoutes[0].distance}</span>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">{scootyRoutes[0].duration}</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 mb-4">{scootyRoutes[0].description}</p>

                <div className="space-y-3 flex-grow">
                  {scootyRoutes[0].highlights.map((hl, i) => (
                    <div key={i} className={`p-2 rounded-lg ${i === 3 ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-black/40 border-l-2 border-emerald-500'}`}>
                      <p className="text-xs text-zinc-300">{hl}</p>
                    </div>
                  ))}
                </div>

                <a href={scootyRoutes[0].mapsUrl} target="_blank" rel="noopener noreferrer"
                   className="mt-4 flex justify-center items-center gap-2 w-full py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-colors text-xs font-bold uppercase tracking-wider border border-emerald-500/20">
                   Open Full Map
                </a>
              </motion.div>

              {/* Scooty Route Day 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.2 }}
                className="md:col-span-6 lg:col-span-6 lg:row-span-3 lg:col-start-7 lg:row-start-4 bg-gradient-to-br from-zinc-900 to-[#1b170e] border border-amber-900/40 rounded-2xl p-5 flex flex-col"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-sm font-bold text-amber-500 uppercase tracking-tighter flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {scootyRoutes[1].title}
                  </h3>
                  <div className="text-right">
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">{scootyRoutes[1].distance}</span>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">{scootyRoutes[1].duration}</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 mb-4">{scootyRoutes[1].description}</p>

                <div className="space-y-3 flex-grow">
                  {scootyRoutes[1].highlights.map((hl, i) => (
                    <div key={i} className="p-2 bg-black/40 rounded-lg border-l-2 border-amber-500">
                      <p className="text-xs text-zinc-300">{hl}</p>
                    </div>
                  ))}
                </div>

                <a href={scootyRoutes[1].mapsUrl} target="_blank" rel="noopener noreferrer"
                   className="mt-4 flex justify-center items-center gap-2 w-full py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 rounded-lg transition-colors text-xs font-bold uppercase tracking-wider border border-amber-500/20">
                   Open Full Map
                </a>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </main>

      {/* Comprehensive Guidelines Modal */}
      <AnimatePresence>
        {isGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsGuideOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              role="dialog"
              aria-modal="true"
              aria-label="Travel Guidelines"
              className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 sm:p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Travel Guidelines</h2>
                  <p className="text-zinc-400 text-sm">Comprehensive safety and preparation protocols.</p>
                </div>
                <button
                  onClick={() => setIsGuideOpen(false)}
                  aria-label="Close guidelines"
                  className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {comprehensiveGuidelines.map((guide, idx) => {
                  let Icon = BookOpen;
                  if (guide.icon === 'Train') Icon = Train;
                  if (guide.icon === 'CloudRain') Icon = CloudRain;
                  if (guide.icon === 'Key') Icon = Key;
                  if (guide.icon === 'ShieldAlert') Icon = ShieldAlert;

                  return (
                    <div key={idx} className="bg-black/40 border border-zinc-800 rounded-xl p-5">
                      <div className="flex items-center gap-3 mb-4 border-b border-zinc-800 pb-3">
                        <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-emerald-500 uppercase tracking-widest text-sm">{guide.category}</h3>
                      </div>
                      <ul className="space-y-3">
                        {guide.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-emerald-500/50 mt-1">•</span>
                            <span className="text-sm text-zinc-300 leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Packing List Modal */}
      <AnimatePresence>
        {isPackingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsPackingOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              role="dialog"
              aria-modal="true"
              aria-label="Packing List"
              className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 sm:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-emerald-500 mb-2">Packing List</h2>
                  <p className="text-zinc-400 text-sm">Saved locally on this device.</p>
                </div>
                <button
                  onClick={() => setIsPackingOpen(false)}
                  aria-label="Close packing list"
                  className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {packingList.map((category, idx) => (
                  <div key={idx} className="bg-black/40 border border-zinc-800 rounded-xl p-5">
                    <h3 className="font-bold text-zinc-300 uppercase tracking-widest text-sm mb-4 border-b border-zinc-800 pb-3">
                      {category.category}
                    </h3>
                    <ul className="space-y-3">
                      {category.items.map((item) => {
                        const isPacked = packedItems[item.id] || false;
                        return (
                          <li
                            key={item.id}
                            className="flex items-center gap-3 cursor-pointer group"
                            onClick={() => togglePackedItem(item.id)}
                          >
                            <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0
                              ${isPacked ? 'bg-emerald-500 border-emerald-500' : 'bg-zinc-800 border-zinc-600 group-hover:border-zinc-500'}`}>
                              {isPacked && <CheckSquare className="w-4 h-4 text-zinc-950" />}
                            </div>
                            <span className={`text-sm transition-colors ${isPacked ? 'text-zinc-500 line-through' : 'text-zinc-300'}`}>
                              {item.label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Budget Modal */}
      <AnimatePresence>
        {isBudgetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsBudgetOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              role="dialog"
              aria-modal="true"
              aria-label="Budget Breakdown"
              className={`bg-zinc-900 border rounded-2xl p-6 sm:p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto transition-colors duration-500 ${theme.modalBorder}`}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className={`text-2xl font-bold mb-1 transition-colors duration-500 ${theme.text}`}>Budget Breakdown</h2>
                  <p className="text-zinc-400 text-sm">Estimated costs for {activeTrainPlan.title}</p>
                </div>
                <button
                  onClick={() => setIsBudgetOpen(false)}
                  aria-label="Close budget breakdown"
                  className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {activeTrainPlan.budgetBreakdown?.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-black/40 border border-zinc-800/80 rounded-xl">
                    <div>
                      <h4 className="text-sm font-bold text-zinc-200">{item.label}</h4>
                      {item.note && <p className="text-[10px] text-zinc-500 mt-0.5">{item.note}</p>}
                    </div>
                    <span className={`font-mono font-bold transition-colors duration-500 ${theme.textBright}`}>{item.amount}</span>
                  </div>
                ))}
              </div>

              <div className={`flex justify-between items-center p-4 border rounded-xl transition-colors duration-500 ${theme.panel}`}>
                <span className={`text-sm font-bold uppercase tracking-widest transition-colors duration-500 ${theme.text}`}>Total</span>
                <span className={`text-2xl font-bold font-mono transition-colors duration-500 ${theme.textBright}`}>{activeTrainPlan.estBudget}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
