import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  ShieldCheck, 
  Briefcase, 
  Printer, 
  Menu, 
  X, 
  ChevronRight,
  Stethoscope,
  ClipboardList,
  FileBadge,
  CreditCard,
  Mail,
  BookOpen,
  User,
  Dog,
  LayoutDashboard,
  Calendar,
  TrendingUp,
  Home,
  Calculator
} from 'lucide-react';
import { Logo } from './components/Brand';
import { 
  ReceituarioSimples, 
  ReceituarioEspecial, 
  ProntuarioClinico, 
  SolicitacaoExames 
} from './components/TechnicalDocs';
import { 
  TermoConsentimento, 
  AtestadoSaude 
} from './components/LegalDocs';
import { 
  CartaoVisita, 
  AssinaturaEmail, 
  CarteiraVacinacao 
} from './components/SupportMaterials';
import { 
  CadastroClientes, 
  CadastroAnimais 
} from './components/Registration';
import { Agenda } from './components/Agenda';
import { Dashboard } from './components/Dashboard';
import { Settings } from './components/Settings';
import { About } from './components/About';
import { Finance } from './components/Finance';
import { Inventory } from './components/Inventory';
import { Calculators } from './components/Calculators';
import { storage } from './services/storage';

type DocType = 
  | 'receita-simples' 
  | 'receita-especial' 
  | 'prontuario' 
  | 'exames' 
  | 'termo' 
  | 'atestado' 
  | 'cartao' 
  | 'assinatura' 
  | 'vacina'
  | 'cadastro-clientes'
  | 'cadastro-animais'
  | 'financeiro'
  | 'estoque'
  | 'dashboard'
  | 'agenda'
  | 'settings'
  | 'about'
  | 'home'
  | 'calculadoras';

export default function App() {
  const [activeDoc, setActiveDoc] = useState<DocType>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [profile, setProfile] = useState(storage.vetProfile.get());

  useEffect(() => {
    if (activeDoc === 'home' || activeDoc === 'settings') {
      setProfile(storage.vetProfile.get());
    }
  }, [activeDoc]);

  const handleNavClick = (id: DocType) => {
    setActiveDoc(id);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const menuItems = [
    { id: 'home', label: 'Início', icon: Home, category: 'Geral' },
    { id: 'dashboard', label: 'Painel', icon: LayoutDashboard, category: 'Geral' },
    { id: 'agenda', label: 'Agenda', icon: Calendar, category: 'Geral' },
    { id: 'calculadoras', label: 'Calculadoras', icon: Calculator, category: 'Geral' },
    { id: 'settings', label: 'Configurações', icon: BookOpen, category: 'Geral' },
    { id: 'about', label: 'Sobre o Sistema', icon: ShieldCheck, category: 'Geral' },
    { id: 'cadastro-clientes', label: 'Clientes (Responsáveis)', icon: User, category: 'Gestão' },
    { id: 'cadastro-animais', label: 'Animais (Pacientes)', icon: Dog, category: 'Gestão' },
    { id: 'financeiro', label: 'Financeiro', icon: CreditCard, category: 'Gestão' },
    { id: 'estoque', label: 'Estoque', icon: Briefcase, category: 'Gestão' },
    { id: 'receita-simples', label: 'Receituário Simples', icon: FileText, category: 'Papelaria Técnica' },
    { id: 'receita-especial', label: 'Controle Especial', icon: Stethoscope, category: 'Papelaria Técnica' },
    { id: 'prontuario', label: 'Prontuário Clínico', icon: ClipboardList, category: 'Papelaria Técnica' },
    { id: 'exames', label: 'Solicitação Exames', icon: FileBadge, category: 'Papelaria Técnica' },
    { id: 'termo', label: 'Termo Consentimento', icon: ShieldCheck, category: 'Documentos Jurídicos' },
    { id: 'atestado', label: 'Atestado de Saúde', icon: FileText, category: 'Documentos Jurídicos' },
    { id: 'cartao', label: 'Cartão de Visita', icon: CreditCard, category: 'Materiais de Apoio' },
    { id: 'vacina', label: 'Carteira Vacinação', icon: Briefcase, category: 'Materiais de Apoio' },
    { id: 'assinatura', label: 'Assinatura Digital', icon: Mail, category: 'Materiais de Apoio' },
  ];

  const renderContent = () => {
    switch (activeDoc) {
      case 'dashboard': return <Dashboard onNavigate={handleNavClick} />;
      case 'agenda': return <Agenda />;
      case 'cadastro-clientes': return <CadastroClientes />;
      case 'cadastro-animais': return <CadastroAnimais onNavigate={handleNavClick} />;
      case 'financeiro': return <Finance />;
      case 'estoque': return <Inventory />;
      case 'calculadoras': return <Calculators />;
      case 'receita-simples': return <ReceituarioSimples />;
      case 'receita-especial': return <ReceituarioEspecial />;
      case 'prontuario': return <ProntuarioClinico />;
      case 'exames': return <SolicitacaoExames />;
      case 'termo': return <TermoConsentimento />;
      case 'atestado': return <AtestadoSaude />;
      case 'cartao': return <CartaoVisita />;
      case 'vacina': return <CarteiraVacinacao />;
      case 'assinatura': return <AssinaturaEmail />;
      case 'settings': return <Settings />;
      case 'about': return <About />;
      case 'home': return <HomeView onSelect={handleNavClick} menuItems={menuItems} profile={profile} />;
      default: return <HomeView onSelect={handleNavClick} menuItems={menuItems} profile={profile} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-offwhite relative">
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden no-print"
          />
        )}
      </AnimatePresence>

      <aside className={`no-print fixed inset-y-0 left-0 z-50 w-64 bg-grafite text-offwhite transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <Logo className="w-10 h-10 text-salvia" />
              <div className="min-w-0">
                <h2 className="text-sm font-bold uppercase tracking-tighter truncate">{profile?.name || 'Veterinário'}</h2>
                <p className="text-[10px] text-salvia font-bold uppercase tracking-widest truncate">{profile?.specialty || 'Medicina Veterinária'}</p>
              </div>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-md text-salvia"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 space-y-8 overflow-y-auto pr-2 custom-scrollbar">
            {['Geral', 'Gestão', 'Papelaria Técnica', 'Documentos Jurídicos', 'Materiais de Apoio'].map(cat => (
              <div key={cat}>
                <h3 className="text-[10px] uppercase text-salvia/50 font-bold mb-3 tracking-widest">{cat}</h3>
                <div className="space-y-1">
                  {menuItems.filter(item => item.category === cat).map(item => (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id as DocType)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs transition-colors ${activeDoc === item.id ? 'bg-petroleo text-white shadow-lg' : 'hover:bg-white/5 text-offwhite/70'}`}
                    >
                      <item.icon size={16} />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/10">
            <p className="text-[10px] text-offwhite/30 text-center uppercase">© {new Date().getFullYear()} {profile?.name || 'Sistema Vet'}</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="no-print h-16 bg-white border-b border-salvia/10 flex items-center justify-between px-6 sticky top-0 z-40 shrink-0">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-2 hover:bg-salvia/5 rounded-md">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-4 overflow-hidden">
            <h2 className="text-xs md:text-sm font-black text-petroleo uppercase tracking-wider truncate">
              {menuItems.find(i => i.id === activeDoc)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-petroleo text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-petroleo/90 transition-all shadow-lg shadow-petroleo/20"
            >
              <Printer size={14} />
              <span className="hidden sm:inline">Imprimir</span>
            </button>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-6 lg:p-10 overflow-y-auto bg-offwhite">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDoc}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function HomeView({ onSelect, menuItems, profile }: { onSelect: (id: DocType) => void, menuItems: any[], profile: any }) {
  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4">
        <Logo className="w-20 h-20 md:w-32 md:h-32 mx-auto text-petroleo" />
        <h1 className="text-2xl md:text-4xl font-black text-petroleo uppercase tracking-tighter">Medicina Veterinária</h1>
        <p className="text-salvia font-medium uppercase tracking-[0.2em] md:tracking-[0.5em] text-[10px] md:text-base">{profile?.name || 'Seu Nome Aqui'}</p>
        <div className="w-24 h-1 bg-salvia mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickLink icon={LayoutDashboard} label="Ver Painel" desc="Dashboard" onClick={() => onSelect('dashboard')} color="bg-blue-50 text-blue-600" />
        <QuickLink icon={Calendar} label="Agenda" desc="Agendamentos" onClick={() => onSelect('agenda')} color="bg-amber-50 text-amber-600" />
        <QuickLink icon={Calculator} label="Cálculos" desc="Dose e Fluidos" onClick={() => onSelect('calculadoras')} color="bg-purple-50 text-purple-600" />
        <QuickLink icon={ClipboardList} label="Prontuário" desc="Histórico" onClick={() => onSelect('prontuario')} color="bg-green-50 text-green-600" />
      </div>

      <div className="space-y-10">
        {['Gestão', 'Papelaria Técnica', 'Documentos Jurídicos', 'Materiais de Apoio'].map(cat => (
          <section key={cat}>
            <h3 className="text-xs font-bold text-grafite/40 uppercase tracking-[0.3em] mb-6 border-b border-grafite/10 pb-2">{cat}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.filter(item => item.category === cat).map(item => (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id as DocType)}
                  className="group bg-white p-6 rounded-2xl border border-salvia/10 shadow-sm hover:shadow-xl hover:border-petroleo/30 transition-all text-left flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-offwhite rounded-xl flex items-center justify-center text-petroleo group-hover:bg-petroleo group-hover:text-white transition-colors shrink-0">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-grafite uppercase text-xs mb-1 group-hover:text-petroleo transition-colors">{item.label}</h4>
                    <p className="text-[10px] text-grafite/50 leading-tight">Acesse o módulo de {item.label.toLowerCase()} para gestão e preenchimento.</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function QuickLink({ icon: Icon, label, desc, onClick, color }: any) {
  return (
    <button onClick={onClick} className="bg-white p-6 rounded-3xl border border-salvia/10 shadow-sm hover:shadow-xl transition-all text-left flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}>
        <Icon size={24} />
      </div>
      <div>
        <h4 className="font-black text-grafite uppercase text-xs">{label}</h4>
        <p className="text-[10px] text-grafite/40 uppercase font-bold">{desc}</p>
      </div>
    </button>
  );
}
