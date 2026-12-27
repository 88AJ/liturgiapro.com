import React, { useEffect, useState } from 'react';
import { 
  Baby, 
  Flame, 
  Heart, 
  ShieldCheck, 
  Cross, 
  Award, 
  Sparkles, 
  Users, 
  Printer, 
  Sliders, 
  Check, 
  Download,
  BookOpen,
  Wine
} from 'lucide-react';
import { 
  SacramentoType, 
  BautismoParams, 
  PrimeraComunionParams,
  MatrimonioParams, 
  ExequiasParams, 
  XVAñosParams, 
  ConfirmacionParams 
} from '../../types/liturgia';
import { MatrimonioRitualView } from './MatrimonioRitualView';
import { XVAñosRitualView } from './XVAñosRitualView';
import { ConfirmacionRitualView } from './ConfirmacionRitualView';
import { PrimeraComunionRitualView } from './PrimeraComunionRitualView';

interface SacramentosViewProps {
  initialType?: SacramentoType;
  onOpenImpresor: () => void;
}

export const SacramentosView: React.FC<SacramentosViewProps> = ({
  initialType = 'bautismo',
  onOpenImpresor
}) => {
  const [activeSacramento, setActiveSacramento] = useState<SacramentoType>(initialType);
  const [showForm, setShowForm] = useState<boolean>(true);

  useEffect(() => {
    setActiveSacramento(initialType);
  }, [initialType]);

  // Form State - Inicializados limpios para personalización
  const [bautismoData, setBautismoData] = useState<BautismoParams>({
    nombreBebe: '',
    nombrePadres: '',
    nombrePadrinos: '',
    nombreCelebrante: '',
    nombreParroquia: '',
    fecha: new Date().toISOString().split('T')[0],
    enMisa: false
  });

  const [matrimonioData, setMatrimonioData] = useState<MatrimonioParams>({
    nombreEsposo: '',
    nombreEsposa: '',
    nombrePadresNovio: '',
    nombrePadresNovia: '',
    nombrePadrinosAnillos: '',
    nombrePadrinosArras: '',
    nombrePadrinosLazo: '',
    nombrePadrinosFlores: '',
    nombreAmigosNovio: '',
    nombreAmigasNovia: '',
    nombreCelebrante: '',
    nombreParroquia: '',
    ciudadLugar: '',
    nombreMusicos: '',
    fecha: ''
  });

  const [exequiasData, setExequiasData] = useState<ExequiasParams>({
    nombreDifunto: '',
    esAdulto: true,
    nombreFamiliares: '',
    nombreCelebrante: '',
    nombreParroquia: '',
    fecha: new Date().toISOString().split('T')[0],
    incluyeSepulcro: true
  });

  const [xvAnosData, setXvAnosData] = useState<XVAñosParams>({
    nombreQuinceanera: '',
    nombrePadres: '',
    nombrePadrinosBibliaRosario: '',
    nombrePadrinosFlores: '',
    nombreCelebrante: '',
    nombreParroquia: '',
    ciudadLugar: '',
    nombreMusicos: '',
    fecha: ''
  });

  const [confirmacionData, setConfirmacionData] = useState<ConfirmacionParams>({
    nombreObispo: '',
    nombrePastor: '',
    nombreVicario: '',
    nombreDiaconos: '',
    nombreCRE: '',
    nombreCatequistas: '',
    nombreCoro: '',
    nombreLectores: '',
    nombreMonaguillos: '',
    cantidadConfirmandos: '',
    nombreParroquia: '',
    parroquiaDireccion: '',
    ciudadLugar: '',
    parroquiaTelefono: '',
    fecha: '',
    idiomaModo: 'bilingue'
  });

  const [primeraComunionData, setPrimeraComunionData] = useState<PrimeraComunionParams>({
    nombreParroquia: '',
    parroquiaDireccion: '',
    ciudadLugar: '',
    parroquiaTelefono: '',
    nombreCelebrante: '',
    nombreDiaconos: '',
    nombreCRE: '',
    nombreCatequistas: '',
    nombreCoro: '',
    nombreLectores: '',
    nombreMonaguillos: '',
    nombreHospitalidad: '',
    cantidadNinos: '',
    generacion: '',
    fecha: '',
    idiomaModo: 'bilingue'
  });

  const sacramentosList = [
    { id: 'bautismo' as SacramentoType, label: 'Bautismo', icon: Baby },
    { id: 'primeracomunion' as SacramentoType, label: '1ª Comunión', icon: Wine },
    { id: 'confirmacion' as SacramentoType, label: 'Confirmación', icon: Flame },
    { id: 'matrimonio' as SacramentoType, label: 'Matrimonio', icon: Heart },
    { id: 'reconciliacion' as SacramentoType, label: 'Reconciliación', icon: ShieldCheck },
    { id: 'uncion' as SacramentoType, label: 'Unción Enfermos', icon: Cross },
    { id: 'orden' as SacramentoType, label: 'Orden Sagrado', icon: Award },
    { id: 'xvanos' as SacramentoType, label: 'XV Años', icon: Sparkles },
    { id: 'exequias' as SacramentoType, label: 'Exequias', icon: Users },
  ];

  return (
    <div className="space-y-8 font-serif">
      {/* Header Banner — Lux Nova */}
      <div
        className="lux-pointed-arch lux-cathedral-pattern rounded-2xl p-6 sm:p-8 text-[#FFF8E6] flex flex-col md:flex-row md:items-end justify-between gap-5 no-print"
        style={{ background: 'linear-gradient(155deg, #1E0E24 0%, #3E1832 50%, #14121C 100%)' }}
      >
        <div>
          <span className="uppercase font-cinzel text-[10px] tracking-[0.28em] text-[#E8C36A] font-bold block mb-1.5">
            Rituale Romanum · Sacramentos y Bendiciones
          </span>
          <h1 className="font-cinzel-decorative text-2xl sm:text-4xl font-bold leading-tight text-[#FFF9EA]">
            Rituales y Sacramentos
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#E7D7B7] mt-1">
            Guiones completos con personalización de nombres e impresión limpia.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-sans">
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-[#FFF8E6] border border-[#E8C36A]/40 transition cursor-pointer"
          >
            <Sliders size={13} className="text-[#E8C36A]" />
            <span>{showForm ? 'Ocultar Datos' : 'Personalizar Nombres'}</span>
          </button>
          <button
            onClick={onOpenImpresor}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm text-xs font-bold bg-[#800020] hover:bg-[#660019] text-[#F9F7F2] transition shadow-xs"
          >
            <Printer size={13} />
            <span>Imprimir Ritual</span>
          </button>
        </div>
      </div>

      {/* Sacrament Selector Tabs - Editorial Style */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 font-sans">
        {sacramentosList.map((s) => {
          const Icon = s.icon;
          const isActive = activeSacramento === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setActiveSacramento(s.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs whitespace-nowrap transition border ${
                isActive
                  ? 'bg-[#800020] text-[#F9F7F2] border-[#800020] font-bold shadow-xs'
                  : 'bg-[#F0EDE6] text-[#444] border-[#D9D1C3] hover:bg-[#EAE5DC] hover:text-[#2D2926]'
              }`}
            >
              <Icon size={14} className={isActive ? 'text-[#F9F7F2]' : 'text-[#777]'} />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Data Customizer Form */}
      {showForm && (
        <div className="bg-[#F0EDE6] p-6 rounded-md border border-[#D9D1C3] shadow-xs space-y-4 font-sans text-xs animate-in fade-in duration-150">
          <div className="flex items-center justify-between border-b border-[#D9D1C3] pb-2">
            <h3 className="font-bold text-[#800020] uppercase tracking-[0.2em] text-[10px]">
              Datos Parroquiales para el Guión
            </h3>
            <span className="text-[#666] text-[11px]">Se insertan automáticamente en las oraciones y rúbricas</span>
          </div>

          {activeSacramento === 'bautismo' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Nombre del Bautizando:</label>
                <input
                  type="text"
                  value={bautismoData.nombreBebe}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombreBebe: e.target.value })}
                  placeholder="Ej. Mateo Alejandro"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padres:</label>
                <input
                  type="text"
                  value={bautismoData.nombrePadres}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombrePadres: e.target.value })}
                  placeholder="Ej. Carlos Daniel Sánchez y María Elena Rivera"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padrinos:</label>
                <input
                  type="text"
                  value={bautismoData.nombrePadrinos}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombrePadrinos: e.target.value })}
                  placeholder="Ej. Roberto Mendoza y Patricia Gómez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Celebrante:</label>
                <input
                  type="text"
                  value={bautismoData.nombreCelebrante}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombreCelebrante: e.target.value })}
                  placeholder="Ej. Pbro. Francisco Javier Morales"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia:</label>
                <input
                  type="text"
                  value={bautismoData.nombreParroquia}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombreParroquia: e.target.value })}
                  placeholder="Ej. Parroquia San Juan Bautista"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
            </div>
          )}

          {activeSacramento === 'primeracomunion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Sacerdote Celebrante:</label>
                <input
                  type="text"
                  value={primeraComunionData.nombreCelebrante}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, nombreCelebrante: e.target.value })}
                  placeholder="Ej. Rev. Alan Sánchez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Diáconos:</label>
                <input
                  type="text"
                  value={primeraComunionData.nombreDiaconos || ''}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, nombreDiaconos: e.target.value })}
                  placeholder="Ej. Rev. Mr. Gene Corrigan, Rev. Mr. Juan Gallegos"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">CRE (Coordinador Catequesis):</label>
                <input
                  type="text"
                  value={primeraComunionData.nombreCRE || ''}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, nombreCRE: e.target.value })}
                  placeholder="Ej. Yolanda García (CRE)"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia / Iglesia:</label>
                <input
                  type="text"
                  value={primeraComunionData.nombreParroquia}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, nombreParroquia: e.target.value })}
                  placeholder="Ej. St. Joseph Catholic Church"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Dirección:</label>
                <input
                  type="text"
                  value={primeraComunionData.parroquiaDireccion || ''}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, parroquiaDireccion: e.target.value })}
                  placeholder="Ej. 620 W. Benson St."
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Ciudad / Lugar:</label>
                <input
                  type="text"
                  value={primeraComunionData.ciudadLugar || ''}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, ciudadLugar: e.target.value })}
                  placeholder="Ej. La Pryor, TX"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Teléfono:</label>
                <input
                  type="text"
                  value={primeraComunionData.parroquiaTelefono || ''}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, parroquiaTelefono: e.target.value })}
                  placeholder="Ej. (830) 365-4107"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Generación (Class):</label>
                <input
                  type="text"
                  value={primeraComunionData.generacion || ''}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, generacion: e.target.value })}
                  placeholder="Ej. 2024-2025"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Fecha / Año:</label>
                <input
                  type="text"
                  value={primeraComunionData.fecha}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, fecha: e.target.value })}
                  placeholder="Ej. 2025"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Modo de Idioma:</label>
                <select
                  value={primeraComunionData.idiomaModo || 'bilingue'}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, idiomaModo: e.target.value as any })}
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                >
                  <option value="bilingue">Bilingüe (Parallel 2 Col)</option>
                  <option value="espanol">Solo Español</option>
                  <option value="ingles">English Only</option>
                </select>
              </div>
            </div>
          )}

          {activeSacramento === 'matrimonio' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Novio / Esposo:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreEsposo}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreEsposo: e.target.value })}
                  placeholder="Ej. Eduardo De La Miyar Jr."
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Novia / Esposa:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreEsposa}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreEsposa: e.target.value })}
                  placeholder="Ej. Samantha Sinaí Sánchez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padres del Novio:</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadresNovio || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadresNovio: e.target.value })}
                  placeholder="Ej. Eduardo De La Miyar y Sra."
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padres de la Novia:</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadresNovia || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadresNovia: e.target.value })}
                  placeholder="Ej. Padres de la Novia"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padrinos de Anillos:</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadrinosAnillos || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadrinosAnillos: e.target.value })}
                  placeholder="Ej. Padrinos de Anillos"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padrinos de Arras:</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadrinosArras || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadrinosArras: e.target.value })}
                  placeholder="Ej. Padrinos de Arras"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padrinos de Lazo:</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadrinosLazo || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadrinosLazo: e.target.value })}
                  placeholder="Ej. Padrinos de Lazo"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Flores para la Virgen:</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadrinosFlores || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadrinosFlores: e.target.value })}
                  placeholder="Ej. Padrinos de Flores para la Virgen"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Amigos del Novio (Groomsmen):</label>
                <input
                  type="text"
                  value={matrimonioData.nombreAmigosNovio || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreAmigosNovio: e.target.value })}
                  placeholder="Ej. Amigos del Novio (Groomsmen)"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Amigas de la Novia (Bridesmaids):</label>
                <input
                  type="text"
                  value={matrimonioData.nombreAmigasNovia || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreAmigasNovia: e.target.value })}
                  placeholder="Ej. Amigas de la Novia (Bridesmaids)"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Sacerdote Celebrante:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreCelebrante}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreCelebrante: e.target.value })}
                  placeholder="Ej. Fr. Alan Sánchez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia / Iglesia:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreParroquia}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreParroquia: e.target.value })}
                  placeholder="Ej. Our Lady of Guadalupe"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Ciudad / Lugar:</label>
                <input
                  type="text"
                  value={matrimonioData.ciudadLugar || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, ciudadLugar: e.target.value })}
                  placeholder="Ej. Laredo, TX"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Músicos / Coro:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreMusicos || ''}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreMusicos: e.target.value })}
                  placeholder="Ej. Coro Parroquial"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Fecha de Celebración:</label>
                <input
                  type="text"
                  value={matrimonioData.fecha}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, fecha: e.target.value })}
                  placeholder="Ej. 5 de Octubre de 2025"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
            </div>
          )}

          {activeSacramento === 'exequias' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Nombre del Difunto(a):</label>
                <input
                  type="text"
                  value={exequiasData.nombreDifunto}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreDifunto: e.target.value })}
                  placeholder="Ej. Don Fernando Alberto Martínez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Familiares:</label>
                <input
                  type="text"
                  value={exequiasData.nombreFamiliares}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreFamiliares: e.target.value })}
                  placeholder="Ej. Familia Martínez López"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia:</label>
                <input
                  type="text"
                  value={exequiasData.nombreParroquia}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreParroquia: e.target.value })}
                  placeholder="Ej. Parroquia Nuestra Señora de Guadalupe"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
            </div>
          )}

          {activeSacramento === 'xvanos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Nombre de la Quinceañera:</label>
                <input
                  type="text"
                  value={xvAnosData.nombreQuinceanera}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreQuinceanera: e.target.value })}
                  placeholder="Ej. Mariana Guadalupe Ramírez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padres:</label>
                <input
                  type="text"
                  value={xvAnosData.nombrePadres}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombrePadres: e.target.value })}
                  placeholder="Ej. Héctor Ramírez y Guadalupe Hernández"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padrinos de Biblia y Rosario:</label>
                <input
                  type="text"
                  value={xvAnosData.nombrePadrinosBibliaRosario || ''}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombrePadrinosBibliaRosario: e.target.value })}
                  placeholder="Ej. Ernesto Torres y Mónica Del Valle"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padrinos de Flores (Virgen):</label>
                <input
                  type="text"
                  value={xvAnosData.nombrePadrinosFlores || ''}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombrePadrinosFlores: e.target.value })}
                  placeholder="Ej. Padrinos de Flores para la Virgen"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Sacerdote Celebrante:</label>
                <input
                  type="text"
                  value={xvAnosData.nombreCelebrante}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreCelebrante: e.target.value })}
                  placeholder="Ej. Fr. Alan Sánchez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia / Iglesia:</label>
                <input
                  type="text"
                  value={xvAnosData.nombreParroquia}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreParroquia: e.target.value })}
                  placeholder="Ej. Our Lady of Guadalupe"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Ciudad / Lugar:</label>
                <input
                  type="text"
                  value={xvAnosData.ciudadLugar || ''}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, ciudadLugar: e.target.value })}
                  placeholder="Ej. Laredo, TX"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Músicos / Coro:</label>
                <input
                  type="text"
                  value={xvAnosData.nombreMusicos || ''}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreMusicos: e.target.value })}
                  placeholder="Ej. Coro Parroquial"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Fecha:</label>
                <input
                  type="text"
                  value={xvAnosData.fecha}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, fecha: e.target.value })}
                  placeholder="Ej. 15 de Octubre de 2025"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
            </div>
          )}

          {activeSacramento === 'confirmacion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Obispo Celebrante:</label>
                <input
                  type="text"
                  value={confirmacionData.nombreObispo}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreObispo: e.target.value })}
                  placeholder="Ej. Most. Rev. James A. Tamayo, D. D."
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Párroco (Pastor):</label>
                <input
                  type="text"
                  value={confirmacionData.nombrePastor}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombrePastor: e.target.value })}
                  placeholder="Ej. Rev. Leszek Waclawik"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Vicario Parroquial:</label>
                <input
                  type="text"
                  value={confirmacionData.nombreVicario}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreVicario: e.target.value })}
                  placeholder="Ej. Rev. Alan Sánchez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Diáconos:</label>
                <input
                  type="text"
                  value={confirmacionData.nombreDiaconos || ''}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreDiaconos: e.target.value })}
                  placeholder="Ej. Rev. Mr. Juan Zamarripa, Rev. Mr. Ignacio Valdez"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">CRE (Director Catequesis):</label>
                <input
                  type="text"
                  value={confirmacionData.nombreCRE || ''}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreCRE: e.target.value })}
                  placeholder="Ej. Amanda Cantú (CRE)"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Coro / Director Musical:</label>
                <input
                  type="text"
                  value={confirmacionData.nombreCoro || ''}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreCoro: e.target.value })}
                  placeholder="Ej. Daniel Castillo / Coro Parroquial"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia / Iglesia:</label>
                <input
                  type="text"
                  value={confirmacionData.nombreParroquia}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreParroquia: e.target.value })}
                  placeholder="Ej. Our Lady of Guadalupe Catholic Church"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Dirección:</label>
                <input
                  type="text"
                  value={confirmacionData.parroquiaDireccion || ''}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, parroquiaDireccion: e.target.value })}
                  placeholder="Ej. 1718 San Jorge Ave."
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Ciudad / Lugar:</label>
                <input
                  type="text"
                  value={confirmacionData.ciudadLugar || ''}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, ciudadLugar: e.target.value })}
                  placeholder="Ej. Laredo, Texas"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Teléfono:</label>
                <input
                  type="text"
                  value={confirmacionData.parroquiaTelefono || ''}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, parroquiaTelefono: e.target.value })}
                  placeholder="Ej. (956) 723-6954"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Fecha / Año:</label>
                <input
                  type="text"
                  value={confirmacionData.fecha}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, fecha: e.target.value })}
                  placeholder="Ej. 2025"
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Modo de Idioma:</label>
                <select
                  value={confirmacionData.idiomaModo || 'bilingue'}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, idiomaModo: e.target.value as any })}
                  className="w-full bg-[#F9F7F2] border border-[#D9D1C3] rounded-sm px-3 py-1.5 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
                >
                  <option value="bilingue">Bilingüe (Parallel 2 Col)</option>
                  <option value="espanol">Solo Español</option>
                  <option value="ingles">English Only</option>
                </select>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Liturgical Ritual Content Canvas */}
      <div className="bg-[#FDFBF7] rounded-md p-6 sm:p-12 border border-[#D9D1C3] shadow-xs space-y-12 max-w-4xl mx-auto text-[#2D2926] text-lg leading-relaxed">
        
        {/* RITUAL DE BAUTISMO */}
        {activeSacramento === 'bautismo' && (
          <div className="space-y-8">
            <div className="border-b border-[#D9D1C3] pb-4 text-center">
              <div className="text-xs font-sans text-[#800020] uppercase tracking-[0.25em] font-bold mb-1">
                Ritual de Bautismo de Niños
              </div>
              <h2 className="text-3xl sm:text-4xl font-light font-serif italic text-[#2D2926]">
                Recepción y Bautismo de {bautismoData.nombreBebe || <span className="rubric not-italic font-semibold">N.</span>}
              </h2>
              <p className="text-xs font-sans text-[#666] mt-1">
                {bautismoData.nombreParroquia || 'la Parroquia'} • Celebrante: {bautismoData.nombreCelebrante || 'el Celebrante'}
              </p>
            </div>

            {/* I. Recepción */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  I. Rito de Acogida
                </h3>
              </div>
              <div className="rubric">El sacerdote se dirige a los padres:</div>
              <p className="priest-voice">
                ¿Qué nombre han elegido para este niño(a)?
              </p>
              <p className="assembly-response pl-4">
                Padres: <span className="font-bold text-[#800020]">{bautismoData.nombreBebe || 'N.'}</span>.
              </p>
              <p className="priest-voice pt-2">
                ¿Qué piden a la Iglesia de Dios para {bautismoData.nombreBebe || 'este niño(a)'}?
              </p>
              <p className="assembly-response pl-4">
                Padres: El Bautismo / La fe / La gracia de Cristo.
              </p>

              <div className="rubric pt-2">El celebrante hace la señal de la cruz en la frente del niño:</div>
              <p className="priest-voice">
                {bautismoData.nombreBebe || 'Querido niño(a)'}, la comunidad cristiana te recibe con gran alegría. En su nombre yo te signo con la señal de la cruz, y después de mí tus padres y padrinos harán lo mismo.
              </p>
            </section>

            {/* II. Unción Prebautismal */}
            <section className="space-y-4 pt-4 border-t border-[#D9D1C3]">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  II. Oración de Exorcismo y Óleo de los Catecúmenos
                </h3>
              </div>
              <p className="priest-voice">
                Dios todopoderoso y eterno, que has enviado a tu Hijo al mundo para librarnos del poder del demonio... Te pedimos por {bautismoData.nombreBebe || 'este siervo tuyo'}: líbrale del pecado original, haz de él templo de tu gloria y envía sobre él tu Santo Espíritu.
              </p>
              <div className="rubric">El sacerdote unge en el pecho al niño con el óleo de los catecúmenos:</div>
              <p className="priest-voice">
                Te ungimos con el óleo de salvación en el nombre de Cristo, Salvador nuestro; que él te fortalezca con su poder, él que vive y reina por los siglos de los siglos.
              </p>
              <p className="assembly-response pl-4"><span className="rubric font-sans">R.</span> Amén.</p>
            </section>

            {/* III. Bautismo */}
            <section className="space-y-4 pt-4 border-t border-[#D9D1C3]">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  III. Bendición del Agua e Invocación Trinitaria
                </h3>
              </div>
              <div className="bg-[#F5F2EB] p-6 rounded-sm border-2 border-[#800020] text-center space-y-3">
                <div className="rubric text-xs font-sans">El sacerdote derrama el agua tres veces diciendo:</div>
                <p className="text-2xl sm:text-3xl font-cinzel font-bold text-[#800020] tracking-wide">
                  {(bautismoData.nombreBebe || 'N.').toUpperCase()}, YO TE BAUTIZO EN EL NOMBRE DEL PADRE, Y DEL HIJO, Y DEL ESPÍRITU SANTO.
                </p>
                <p className="assembly-response font-bold text-lg pt-1">
                  <span className="rubric font-sans text-sm">R.</span> ¡AMÉN!
                </p>
              </div>
            </section>

            {/* IV. Crisma, Vestidura y Luz */}
            <section className="space-y-4 pt-4 border-t border-[#D9D1C3]">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  IV. Ritos Explicativos (Santo Crisma, Vestidura Blanca y Cirio Pascual)
                </h3>
              </div>
              <div className="rubric">Unción con el Santo Crisma en la coronilla:</div>
              <p className="priest-voice">
                Dios todopoderoso, Padre de nuestro Señor Jesucristo, que te ha librado del pecado y te ha dado nueva vida por el agua y el Espíritu Santo, te unge con el Crisma de salvación para que entres a formar parte de su pueblo y seas para siempre miembro de Cristo, sacerdote, profeta y rey.
              </p>
              <div className="rubric pt-2">Entrega de la vestidura blanca e iluminación con el Cirio:</div>
              <p className="priest-voice">
                Reciban la luz de Cristo. A ustedes, padres y padrinos ({bautismoData.nombrePadres || 'padres'} y {bautismoData.nombrePadrinos || 'padrinos'}), se les confía el cuidado de esta luz para que este niño(a), iluminado por Cristo, camine siempre como hijo de la luz.
              </p>
            </section>
          </div>
        )}

        {/* RITUAL DE PRIMERA COMUNIÓN (ESQUEMA CANÓNICO BILINGÜE DE 52 PÁGINAS) */}
        {activeSacramento === 'primeracomunion' && (
          <PrimeraComunionRitualView data={primeraComunionData} />
        )}

        {/* RITUAL DE MATRIMONIO (ESQUEMA CANÓNICO COMPLETO DE 23 PÁGINAS) */}
        {activeSacramento === 'matrimonio' && (
          <MatrimonioRitualView data={matrimonioData} />
        )}

        {/* RITUAL DE EXEQUIAS */}
        {activeSacramento === 'exequias' && (
          <div className="space-y-8">
            <div className="border-b border-[#D9D1C3] pb-4 text-center">
              <div className="text-xs font-sans text-[#800020] uppercase tracking-[0.25em] font-bold mb-1">
                Ordo Exsequiarum
              </div>
              <h2 className="text-3xl sm:text-4xl font-light font-serif italic text-[#2D2926]">
                Misa Exequial por el eterno descanso de {exequiasData.nombreDifunto || <span className="rubric not-italic font-semibold">N.</span>}
              </h2>
              <p className="text-xs font-sans text-[#666] mt-1">
                {exequiasData.nombreParroquia || 'la Parroquia'} • Intención por: {exequiasData.nombreFamiliares || 'sus Familiares'}
              </p>
            </div>

            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  Último Adiós y Encomendación del Alma
                </h3>
              </div>
              <p className="priest-voice">
                Al despedir a nuestro hermano(a) {exequiasData.nombreDifunto || <span className="rubric not-italic font-semibold">N.</span>}, cumplimos con el piadoso deber de orar por él(ella). Encomendémoslo(a) con fe a Dios nuestro Padre, para que lo(a) acoja en su paz.
              </p>
              
              <div className="bg-[#F5F2EB] p-6 rounded-sm border border-[#D9D1C3] space-y-3">
                <p className="priest-voice font-bold">
                  Santos de Dios, salgan a su encuentro; vengan a su encuentro, ángeles del Señor.
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric font-sans">R.</span> Reciban su alma y preséntenla ante el Altísimo.
                </p>
                <p className="priest-voice">
                  Cristo que te llamó, te reciba en su reino, y los ángeles te lleven a descansar en el seno de Abraham.
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric font-sans">R.</span> Reciban su alma y preséntenla ante el Altísimo.
                </p>
              </div>

              <div className="rubric">Aspersión del féretro con agua bendita e incensación:</div>
              <p className="priest-voice">
                Dale, Señor, el descanso eterno. <span className="assembly-response font-bold">R. Y brille para él (ella) la luz perpetua.</span>
              </p>
              <p className="priest-voice">
                Descanse en paz. <span className="assembly-response font-bold">R. Amén.</span>
              </p>
            </section>
          </div>
        )}

        {/* RITUAL DE XV AÑOS (ESQUEMA CANÓNICO COMPLETO DE 11 PÁGINAS) */}
        {activeSacramento === 'xvanos' && (
          <XVAñosRitualView data={xvAnosData} />
        )}

        {/* RITUAL DE CONFIRMACIÓN (ESQUEMA PONTIFICAL BILINGÜE COMPLETO DE 56 PÁGINAS) */}
        {activeSacramento === 'confirmacion' && (
          <ConfirmacionRitualView data={confirmacionData} />
        )}

        {/* RITUAL DE UNCIÓN DE LOS ENFERMOS */}
        {activeSacramento === 'uncion' && (
          <div className="space-y-8">
            <div className="border-b border-[#D9D1C3] pb-4 text-center">
              <div className="text-xs font-sans text-[#800020] uppercase tracking-[0.25em] font-bold mb-1">
                Ritual de la Sagrada Unción de los Enfermos y Viático
              </div>
              <h2 className="text-3xl sm:text-4xl font-light font-serif italic text-[#2D2926]">
                Santa Unción y Encomendación de la Salud
              </h2>
              <p className="text-xs font-sans text-[#666] mt-1">
                Consuelo de Cristo para el alma y el cuerpo
              </p>
            </div>

            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  I. Imposición de Manos en Silencio
                </h3>
              </div>
              <div className="rubric">El sacerdote impone en silencio sus manos sobre la cabeza del enfermo, invocando la presencia consoladora del Señor.</div>
            </section>

            <section className="space-y-4 pt-4 border-t border-[#D9D1C3]">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  II. Sagrada Unción en Frente y Manos
                </h3>
              </div>
              <div className="rubric">El sacerdote unge con el Óleo de los Enfermos la frente diciendo:</div>
              <div className="bg-[#F5F2EB] p-6 rounded-sm border-l-3 border-[#800020] space-y-2">
                <p className="font-serif text-[18px] leading-relaxed text-[#800020] font-bold">
                  «POR ESTA SANTA UNCIÓN Y POR SU BONDADOSA MISERICORDIA, TE AYUDE EL SEÑOR CON LA GRACIA DEL ESPÍRITU SANTO.»
                </p>
                <p className="assembly-response pl-4"><span className="rubric font-sans">R.</span> Amén.</p>
              </div>

              <div className="rubric pt-2">Luego unge las palmas de las manos diciendo:</div>
              <div className="bg-[#F5F2EB] p-6 rounded-sm border-l-3 border-[#800020] space-y-2">
                <p className="font-serif text-[18px] leading-relaxed text-[#800020] font-bold">
                  «PARA QUE, LIBRE DE TUS PECADOS, TE CONCEDA LA SALVACIÓN Y TE RECONFORTA EN TU ENFERMEDAD.»
                </p>
                <p className="assembly-response pl-4"><span className="rubric font-sans">R.</span> Amén.</p>
              </div>
            </section>
          </div>
        )}

        {/* RITUAL DE RECONCILIACIÓN (CONFESIÓN) */}
        {activeSacramento === 'reconciliacion' && (
          <div className="space-y-8">
            <div className="border-b border-[#D9D1C3] pb-4 text-center">
              <div className="text-xs font-sans text-[#800020] uppercase tracking-[0.25em] font-bold mb-1">
                Ordo Paenitentiae • Sacramento de la Reconciliación
              </div>
              <h2 className="text-3xl sm:text-4xl font-light font-serif italic text-[#2D2926]">
                Fórmula Canónica de la Absolución Sacramental
              </h2>
              <p className="text-xs font-sans text-[#666] mt-1">
                Fórmula canónica oficial del Rito Romano
              </p>
            </div>

            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  Fórmula Solemne de Absolución
                </h3>
              </div>
              <div className="rubric">El confesor extiende las manos hacia el penitente y dice:</div>
              <div className="bg-[#F5F2EB] p-6 rounded-sm border-l-3 border-[#800020] space-y-3">
                <p className="font-serif text-[17px] leading-relaxed text-[#2D2926]">
                  «Dios, Padre misericordioso, que reconcilió consigo al mundo por la muerte y la resurrección de su Hijo y derramó el Espíritu Santo para la remisión de los pecados, te conceda, por el ministerio de la Iglesia, el perdón y la paz.»
                </p>
                <p className="font-serif text-[19px] leading-relaxed text-[#800020] font-bold pt-2">
                  «Y YO TE ABSUELVO DE TUS PECADOS EN EL NOMBRE DEL PADRE, Y DEL HIJO, ✠ Y DEL ESPÍRITU SANTO.»
                </p>
                <p className="assembly-response pl-4"><span className="rubric font-sans">El penitente responde:</span> <strong>Amén.</strong></p>
              </div>

              <div className="rubric pt-2">Alabanza y despedida en la paz de Cristo:</div>
              <p className="priest-voice">
                «Den gracias al Señor porque es bueno.»
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric font-sans">R.</span> Porque es eterna su misericordia.
              </p>
              <p className="priest-voice pt-1">
                «El Señor ha perdonado tus pecados. Vete en paz.»
              </p>
            </section>
          </div>
        )}

        {/* RITUAL DE ORDEN SAGRADO / MINISTERIOS */}
        {activeSacramento === 'orden' && (
          <div className="space-y-8">
            <div className="border-b border-[#D9D1C3] pb-4 text-center">
              <div className="text-xs font-sans text-[#800020] uppercase tracking-[0.25em] font-bold mb-1">
                Pontificale Romanum • Ordenación y Ministerios Eclesiales
              </div>
              <h2 className="text-3xl sm:text-4xl font-light font-serif italic text-[#2D2926]">
                Liturgia de la Ordenación y Promesa Sacerdotal
              </h2>
              <p className="text-xs font-sans text-[#666] mt-1">
                Diaconado, Presbiterado y Ministerios Laicales
              </p>
            </div>

            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#800020]"></span>
                <h3 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                  Promesa de Obediencia y Plegaria de Consagración
                </h3>
              </div>
              <div className="rubric">El ordenando pone sus manos entre las manos del Obispo:</div>
              <div className="bg-[#F5F2EB] p-6 rounded-sm border-l-3 border-[#800020] space-y-3">
                <p className="priest-voice font-bold">
                  «¿Prometes respeto y obediencia a mí y a mis sucesores?»
                </p>
                <p className="assembly-response pl-4"><span className="rubric font-sans">El Elegido:</span> <strong>Prometo.</strong></p>
                <p className="priest-voice pt-2">
                  «Dios, que comenzó en ti la obra buena, Él mismo la lleve a término.»
                </p>
              </div>

              <div className="rubric pt-3">Entrega de las Ofrendas y del Cáliz:</div>
              <p className="priest-voice">
                «Recibe la ofrenda del pueblo santo para presentarla a Dios. Considera lo que realizas, imita lo que conmemoras y conforma tu vida con el misterio de la cruz del Señor.»
              </p>
            </section>
          </div>
        )}

      </div>
    </div>
  );
};
