import React, { useState } from 'react';
import { Calculator, Calculator as CalcIcon, Droplets, FlaskConical, Scale, Info, RefreshCcw } from 'lucide-react';

export const Calculators = () => {
  const [activeTab, setActiveTab] = useState<'fluid' | 'dosage' | 'weight'>('fluid');

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="text-center">
        <h2 className="text-3xl font-black text-petroleo uppercase tracking-tighter">Calculadoras Clínicas</h2>
        <p className="text-xs text-salvia font-bold uppercase tracking-widest mt-1">Ferramentas de Apoio para Decisão Médica</p>
      </div>

      <div className="flex justify-center p-1 bg-offwhite rounded-2xl w-fit mx-auto border border-salvia/10">
        <TabButton active={activeTab === 'fluid'} onClick={() => setActiveTab('fluid')} icon={Droplets} label="Fluidoterapia" />
        <TabButton active={activeTab === 'dosage'} onClick={() => setActiveTab('dosage')} icon={FlaskConical} label="Dosagens" />
        <TabButton active={activeTab === 'weight'} onClick={() => setActiveTab('weight')} icon={Scale} label="Avaliação Peso" />
      </div>

      <div className="bg-white p-8 rounded-3xl border border-salvia/10 shadow-sm min-h-[400px]">
        {activeTab === 'fluid' && <FluidCalculator />}
        {activeTab === 'dosage' && <DosageCalculator />}
        {activeTab === 'weight' && <WeightCalculator />}
      </div>
    </div>
  );
};

function TabButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all ${active ? 'bg-white text-petroleo shadow-sm' : 'text-salvia hover:text-petroleo'}`}
    >
      <Icon size={14} /> {label}
    </button>
  );
}

function FluidCalculator() {
  const [weight, setWeight] = useState<number>(0);
  const [dehydration, setDehydration] = useState<number>(0);
  const [losses, setLosses] = useState<number>(0);
  
  const maintenance = weight * 50; // default 50ml/kg/day
  const deficit = weight * (dehydration / 100) * 1000;
  const total = maintenance + deficit + losses;
  const dropsPerMin = (total / 24) / 3; // (Total/24h) / 3 for standard 20 drops/ml

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
          <Droplets size={20} />
        </div>
        <div>
          <h3 className="font-black text-petroleo uppercase text-sm">Cálculo de Fluidoterapia</h3>
          <p className="text-[10px] text-salvia font-bold uppercase">Taxa de Manutenção e Reposição de Déficit</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <InputGroup label="Peso do Paciente (kg)" value={weight} onChange={setWeight} icon={Scale} />
          <InputGroup label="Desidratação Estimada (%)" value={dehydration} onChange={setDehydration} icon={Droplets} />
          <InputGroup label="Perdas Extraordinárias (ml)" value={losses} onChange={setLosses} icon={RefreshCcw} />
        </div>

        <div className="bg-offwhite/50 p-6 rounded-3xl border border-salvia/10 flex flex-col justify-between">
          <div className="space-y-4">
            <ResultLine label="Manutenção (24h)" value={`${maintenance} ml`} />
            <ResultLine label="Déficit de Reposição" value={`${deficit} ml`} />
            <ResultLine label="Perdas Totais" value={`${losses} ml`} />
            <div className="pt-4 border-t border-salvia/10">
              <span className="text-[10px] font-black text-salvia uppercase block mb-1">Volume Total Sugerido (24h)</span>
              <p className="text-3xl font-black text-petroleo">{total.toFixed(0)} <span className="text-sm">ml</span></p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-600 text-white rounded-2xl">
            <span className="text-[9px] font-black uppercase opacity-60">Taxa de Infusão</span>
            <p className="text-lg font-black">{dropsPerMin.toFixed(1)} <span className="text-[10px] uppercase">Gotas/Minuto</span></p>
            <p className="text-[8px] opacity-70 mt-1 uppercase">* Considera equipo padrão de 20 gotas/ml</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DosageCalculator() {
  const [weight, setWeight] = useState<number>(0);
  const [dose, setDose] = useState<number>(0);
  const [concentration, setConcentration] = useState<number>(0);

  const result = (weight * dose) / concentration;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
          <FlaskConical size={20} />
        </div>
        <div>
          <h3 className="font-black text-petroleo uppercase text-sm">Cálculo de Dosagem</h3>
          <p className="text-[10px] text-salvia font-bold uppercase">Conversão de mg/kg para ml</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <InputGroup label="Peso do Paciente (kg)" value={weight} onChange={setWeight} icon={Scale} />
          <InputGroup label="Dose Recomendada (mg/kg)" value={dose} onChange={setDose} icon={FlaskConical} />
          <InputGroup label="Concentração do Fármaco (mg/ml)" value={concentration} onChange={setConcentration} icon={ Droplets } />
        </div>

        <div className="bg-emerald-600 p-8 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center text-white">
          <CalcIcon size={48} className="opacity-20 mb-4" />
          <span className="text-[10px] font-black uppercase opacity-70 tracking-widest mb-1">Volume a Administrar</span>
          <p className="text-5xl font-black">{isNaN(result) || !isFinite(result) ? '0.00' : result.toFixed(2)}</p>
          <p className="text-lg font-bold uppercase mt-2">ml</p>
          
          <div className="mt-8 pt-6 border-t border-white/10 w-full">
            <p className="text-[9px] font-bold uppercase opacity-60 leading-relaxed italic">
              "Sempre verifique a posologia oficial de cada fabricante antes de proceder com a administração."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function WeightCalculator() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 animate-in fade-in duration-500">
      <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mb-6">
        <Scale size={40} />
      </div>
      <h3 className="text-xl font-black text-petroleo uppercase">Escore de Condição Corporal (ECC)</h3>
      <p className="text-sm text-salvia font-medium max-w-md mt-2">
        Utilize a escala visual para avaliar se o paciente está abaixo do peso, ideal ou com sobrepeso.
      </p>
      
      <div className="flex gap-2 mt-8 overflow-x-auto pb-4 w-full">
        <ECCScore score="1" label="Caquético" color="bg-red-200" />
        <ECCScore score="3" label="Abaixo" color="bg-amber-100" />
        <ECCScore score="5" label="Ideal" color="bg-emerald-500 text-white" />
        <ECCScore score="7" label="Sobrepeso" color="bg-amber-100" />
        <ECCScore score="9" label="Obeso" color="bg-red-200" />
      </div>
    </div>
  );
}

function ECCScore({ score, label, color }: any) {
  return (
    <div className={`flex-1 min-w-[100px] p-4 rounded-2xl border border-salvia/10 flex flex-col items-center gap-2 ${color}`}>
      <span className="text-2xl font-black">{score}</span>
      <span className="text-[9px] font-black uppercase tracking-tight">{label}</span>
    </div>
  );
}

function InputGroup({ label, value, onChange, icon: Icon }: any) {
  return (
    <div className="space-y-1.5 border-b border-salvia/10 pb-2 focus-within:border-petroleo transition-colors">
      <div className="flex items-center gap-2 text-salvia">
        <Icon size={12} />
        <label className="text-[10px] font-black uppercase tracking-widest">{label}</label>
      </div>
      <input 
        type="number" 
        value={value || ''} 
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full bg-transparent border-none p-0 text-xl font-black text-grafite focus:ring-0 placeholder:text-grafite/10"
        placeholder="0.00"
      />
    </div>
  );
}

function ResultLine({ label, value }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[10px] font-bold text-salvia uppercase">{label}</span>
      <span className="text-sm font-black text-grafite">{value}</span>
    </div>
  );
}
