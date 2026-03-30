import React from 'react';
import { Logo } from './Brand';
import { Mail, Phone, MapPin, Globe, Instagram, ShieldCheck } from 'lucide-react';
import { Field } from './DocumentTemplates';

export const CartaoVisita = () => (
  <div className="space-y-10 py-10 no-print">
    <h2 className="text-center text-salvia font-bold uppercase tracking-widest">Cartão de Visita</h2>
    
    <div className="flex flex-wrap justify-center gap-10 overflow-x-auto pb-4">
      {/* Frente */}
      <div className="w-[90mm] h-[50mm] bg-petroleo text-offwhite p-6 flex flex-col items-center justify-center shadow-xl rounded-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <Logo className="w-16 h-16 mb-2 text-white" monochrome />
        <h3 className="text-xl font-bold tracking-tighter uppercase">Dr. Vinícius Prado</h3>
        <p className="text-[10px] tracking-[0.3em] uppercase font-bold text-salvia">Médico Veterinário</p>
      </div>

      {/* Verso */}
      <div className="w-[90mm] h-[50mm] bg-offwhite border border-salvia/20 p-6 flex flex-col justify-between shadow-xl rounded-sm">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-bold text-petroleo uppercase text-xs">Dr. Vinícius Prado</h3>
            <p className="text-[8px] text-salvia font-bold uppercase">Médico Veterinário</p>
          </div>
          <Logo className="w-8 h-8 text-petroleo" monochrome />
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[9px] text-grafite font-medium">
            <Phone size={10} className="text-salvia" />
            <span>(00) 00000-0000</span>
          </div>
          <div className="flex items-center gap-2 text-[9px] text-grafite font-medium">
            <Mail size={10} className="text-salvia" />
            <span>viniciusprado.vet@gmail.com</span>
          </div>
          <div className="flex items-center gap-2 text-[9px] text-grafite font-medium">
            <MapPin size={10} className="text-salvia" />
            <span>Cidade / Estado</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const AssinaturaEmail = () => (
  <div className="max-w-md mx-auto bg-white p-6 border border-salvia/10 shadow-sm no-print rounded-2xl">
    <h2 className="text-center text-salvia font-bold uppercase tracking-widest mb-6 text-xs">Assinatura Digital</h2>
    <div className="flex items-center gap-6 border-l-4 border-petroleo pl-6">
      <Logo className="w-12 h-12 text-petroleo" />
      <div>
        <h3 className="text-lg font-black text-petroleo leading-tight">Dr. Vinícius Prado</h3>
        <p className="text-[10px] text-salvia font-bold uppercase tracking-widest">Médico Veterinário</p>
        <div className="mt-3 flex gap-4 text-grafite/40">
          <Phone size={14} />
          <Instagram size={14} />
          <Globe size={14} />
        </div>
      </div>
    </div>
  </div>
);

export const CarteiraVacinacao = () => (
  <div className="max-w-5xl mx-auto space-y-16 no-print py-10">
    <div className="text-center space-y-2">
      <h2 className="text-salvia font-black uppercase tracking-widest">Carteira de Vacinação</h2>
      <p className="text-xs text-grafite/40 font-bold uppercase">Padrão Profissional para Impressão</p>
    </div>

    {/* Capa e Verso */}
    <div className="space-y-4">
      <div className="flex justify-center overflow-x-auto pb-4">
        <div className="w-[200mm] h-[140mm] bg-white border border-salvia/10 rounded-sm shadow-2xl flex overflow-hidden">
          {/* Verso */}
          <div className="w-1/2 p-10 border-r border-dashed border-salvia/20 bg-offwhite flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-petroleo">
                <ShieldCheck size={18} />
                <h4 className="text-[10px] font-black uppercase">Saúde & Prevenção</h4>
              </div>
              <p className="text-[10px] leading-relaxed text-grafite/60 italic font-medium">
                "A vacinação é o maior ato de cuidado que você pode ter com seu pet. Mantenha os reforços anuais sempre em dia para garantir uma vida longa e saudável."
              </p>
            </div>
            <div className="border-t border-salvia/10 pt-4 text-center">
              <Logo className="w-8 h-8 mx-auto mb-2 text-salvia/30" monochrome />
              <p className="text-[8px] font-black uppercase text-salvia/40 tracking-widest">Dr. Vinícius Prado</p>
            </div>
          </div>
          
          {/* Capa */}
          <div className="w-1/2 bg-petroleo text-white p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20"></div>
            <Logo className="w-20 h-20 mb-6 text-white" monochrome />
            <h3 className="text-3xl font-black uppercase tracking-tighter leading-tight">Carteira de<br/>Vacinação</h3>
            <div className="w-10 h-1 bg-salvia my-6"></div>
            <p className="text-xs font-bold uppercase tracking-[0.3em]">Dr. Vinícius Prado</p>
            <p className="text-[9px] font-black uppercase text-salvia mt-2 tracking-widest">Médico Veterinário</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);
