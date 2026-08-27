import React, { useState } from 'react';
import { Sparkles, Check, ShoppingBag, Phone, RotateCcw, Palette, ShieldCheck, Clock, Layers } from 'lucide-react';
import { CustomBagConfig } from '../types';

interface BagCustomizerProps {
  onAddCustomToCart: (config: CustomBagConfig) => void;
}

const MODELS = [
  {
    id: 'tote',
    name: 'Tote Maya',
    tagline: 'Espaçosa, estruturada e ideal para o dia a dia',
    basePrice: 580,
    days: 6,
    shape: 'tote',
    defaultCrochet: '#E6DCBF',
    defaultLeather: '#9E5B32',
  },
  {
    id: 'crossbody',
    name: 'Tiracolo Luna',
    tagline: 'Compacta, sofisticada e com alça transversal regulável',
    basePrice: 490,
    days: 5,
    shape: 'crossbody',
    defaultCrochet: '#1F4E3B',
    defaultLeather: '#4A2E1B',
  },
  {
    id: 'bucket',
    name: 'Bolsa Saco Serena',
    tagline: 'Silhueta bucket bag fluida com cordão de puxar',
    basePrice: 540,
    days: 6,
    shape: 'bucket',
    defaultCrochet: '#B85D38',
    defaultLeather: '#B26B38',
  },
  {
    id: 'clutch',
    name: 'Clutch Aurora',
    tagline: 'Chic, delicada e perfeita para noites e eventos',
    basePrice: 430,
    days: 4,
    shape: 'clutch',
    defaultCrochet: '#D1C2A5',
    defaultLeather: '#1C1917',
  },
];

const CROCHET_COLORS = [
  { id: 'areia', name: 'Areia Natural / Cru', hex: '#EDE5D8', textColor: '#2C241E' },
  { id: 'esmeralda', name: 'Verde Esmeralda', hex: '#1B4D3E', textColor: '#FFFFFF' },
  { id: 'terracota', name: 'Terracota Solar', hex: '#B85D38', textColor: '#FFFFFF' },
  { id: 'preto', name: 'Preto Ônix Profundo', hex: '#1A1817', textColor: '#FFFFFF' },
  { id: 'champagne', name: 'Champagne Metalizado', hex: '#D1C2A5', textColor: '#2C241E' },
  { id: 'azul', name: 'Azul Petróleo Nobre', hex: '#1C3F4D', textColor: '#FFFFFF' },
  { id: 'blush', name: 'Rosa Blush Suave', hex: '#D9B5A8', textColor: '#2C241E' },
  { id: 'mostarda', name: 'Mostarda Vintage', hex: '#C28B38', textColor: '#FFFFFF' },
];

const LEATHER_COLORS = [
  { id: 'cognac', name: 'Caramelo Cognac Clássico', hex: '#9E5B32' },
  { id: 'cafe', name: 'Marrom Café Escuro', hex: '#3E2519' },
  { id: 'preto', name: 'Preto Nobre Polido', hex: '#171514' },
  { id: 'nude', name: 'Nude Areia Acetinado', hex: '#C9B6A3' },
  { id: 'castanho', name: 'Castanho Rústico Cera', hex: '#703D20' },
];

const HARDWARE_FINISHES = [
  { id: 'ouro', name: 'Ouro Polido Brilhante (com Verniz Cataforético)', hex: '#D4AF37' },
  { id: 'prata', name: 'Prata Nobre Acetinada', hex: '#C0C0C0' },
  { id: 'ouro-velho', name: 'Ouro Velho / Latão Vintage', hex: '#A38048' },
  { id: 'grafite', name: 'Grafite Ônix Escovado', hex: '#4A4A4A' },
];

const LININGS = [
  { id: 'linho', name: 'Linho Puro Cru Natural', desc: 'Respirável, elegante e com toque rústico chique' },
  { id: 'cetim', name: 'Cetim Champagne Aveludado', desc: 'Toque sedoso para uma experiência sensorial de luxo' },
  { id: 'sarja', name: 'Sarja Estruturada com Bolsos', desc: 'Máxima durabilidade para rotinas intensas' },
];

export const BagCustomizer: React.FC<BagCustomizerProps> = ({ onAddCustomToCart }) => {
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  const [crochetColor, setCrochetColor] = useState(CROCHET_COLORS[0]);
  const [leatherColor, setLeatherColor] = useState(LEATHER_COLORS[0]);
  const [hardware, setHardware] = useState(HARDWARE_FINISHES[0]);
  const [lining, setLining] = useState(LININGS[0]);
  const [monogram, setMonogram] = useState('');
  const [customTagAdded, setCustomTagAdded] = useState(true);

  const totalPrice = selectedModel.basePrice + (customTagAdded && monogram ? 35 : 0);

  const handleReset = () => {
    setSelectedModel(MODELS[0]);
    setCrochetColor(CROCHET_COLORS[0]);
    setLeatherColor(LEATHER_COLORS[0]);
    setHardware(HARDWARE_FINISHES[0]);
    setLining(LININGS[0]);
    setMonogram('');
  };

  const handleAddToCart = () => {
    const config: CustomBagConfig = {
      modelId: selectedModel.id,
      modelName: selectedModel.name,
      crochetColor,
      leatherColor,
      hardwareFinish: hardware,
      liningPattern: lining,
      monogramText: monogram.toUpperCase(),
      strapOption: 'Alças em Couro Legítimo',
      basePrice: totalPrice,
      estimatedDays: selectedModel.days,
    };
    onAddCustomToCart(config);
  };

  const whatsappCustomMessage = encodeURIComponent(
    `Olá! Acabei de personalizar uma bolsa no simulador do site:\n\n` +
    `• Modelo: ${selectedModel.name}\n` +
    `• Cor do Crochê: ${crochetColor.name}\n` +
    `• Cor do Couro: ${leatherColor.name}\n` +
    `• Ferragens: ${hardware.name}\n` +
    `• Forro: ${lining.name}\n` +
    `• Monograma no Couro: ${monogram || 'Sem monograma'}\n` +
    `• Valor Estimado: R$ ${totalPrice.toFixed(2)}\n\n` +
    `Gostaria de confirmar a encomenda sob medida!`
  );

  return (
    <section id="personalizador" className="py-16 sm:py-20 bg-[#0B0B0B] border-y border-white/5 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/30 px-3.5 py-1 rounded-full text-xs font-bold text-[#C5A059] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Ateliê Sob Medida</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EAEAEA]">
            Simulador de Bolsa Personalizada
          </h2>
          <p className="text-sm sm:text-base text-white/60 mt-3 font-light leading-relaxed">
            Escolha cada elemento da sua peça: a modelagem, a cor da trama de crochê, o tom do couro legítimo, os metais nobres e grave suas iniciais.
          </p>
        </div>

        {/* Main Customizer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Visual Simulator Render */}
          <div className="lg:col-span-5 bg-[#151515] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl sticky top-28 flex flex-col items-center">
            
            <div className="w-full flex items-center justify-between pb-4 border-b border-white/10 text-xs">
              <span className="font-bold text-[#EAEAEA] uppercase tracking-wider flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-[#C5A059]" />
                Simulação em Tempo Real
              </span>
              <button
                onClick={handleReset}
                className="text-white/50 hover:text-[#C5A059] flex items-center gap-1 transition-colors cursor-pointer"
                title="Redefinir escolhas"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="text-[11px]">Restaurar</span>
              </button>
            </div>

            {/* Dynamic Bag SVG Render Box */}
            <div className="w-full aspect-square max-w-[340px] my-6 relative flex items-center justify-center bg-gradient-to-b from-[#1C1C1C] to-[#121212] rounded-2xl border border-white/10 p-4 shadow-inner">
              
              <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-2xl transition-all duration-300">
                {/* Background Shadow */}
                <ellipse cx="150" cy="275" rx="80" ry="12" fill="#000000" opacity="0.4" />

                {/* Model Specific SVG rendering */}
                {selectedModel.shape === 'tote' && (
                  <g id="svg-tote-model">
                    {/* Leather Straps behind */}
                    <path
                      d="M 100 130 C 100 40, 130 40, 130 130"
                      fill="none"
                      stroke={leatherColor.hex}
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 170 130 C 170 40, 200 40, 200 130"
                      fill="none"
                      stroke={leatherColor.hex}
                      strokeWidth="12"
                      strokeLinecap="round"
                    />

                    {/* Metal rings for straps */}
                    <circle cx="100" cy="130" r="8" fill="none" stroke={hardware.hex} strokeWidth="3" />
                    <circle cx="130" cy="130" r="8" fill="none" stroke={hardware.hex} strokeWidth="3" />
                    <circle cx="170" cy="130" r="8" fill="none" stroke={hardware.hex} strokeWidth="3" />
                    <circle cx="200" cy="130" r="8" fill="none" stroke={hardware.hex} strokeWidth="3" />

                    {/* Main Crochet Body */}
                    <path
                      d="M 70 120 Q 150 125 230 120 L 220 245 Q 150 255 80 245 Z"
                      fill={crochetColor.hex}
                      stroke="#00000015"
                      strokeWidth="2"
                    />

                    {/* Crochet Stitch Texture Simulation Lines */}
                    <path d="M 78 145 Q 150 150 222 145" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />
                    <path d="M 80 170 Q 150 175 220 170" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />
                    <path d="M 82 195 Q 150 200 218 195" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />
                    <path d="M 84 220 Q 150 225 216 220" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />

                    {/* Leather Base Reinforcement */}
                    <path
                      d="M 83 235 Q 150 245 217 235 L 220 250 Q 150 258 80 250 Z"
                      fill={leatherColor.hex}
                    />

                    {/* Front Leather Straps Anchors */}
                    <rect x="94" y="125" width="12" height="40" rx="3" fill={leatherColor.hex} />
                    <rect x="194" y="125" width="12" height="40" rx="3" fill={leatherColor.hex} />
                    <circle cx="100" cy="155" r="2.5" fill={hardware.hex} />
                    <circle cx="200" cy="155" r="2.5" fill={hardware.hex} />
                  </g>
                )}

                {selectedModel.shape === 'crossbody' && (
                  <g id="svg-crossbody-model">
                    {/* Long Leather Shoulder Strap */}
                    <path
                      d="M 60 160 C 50 30, 250 30, 240 160"
                      fill="none"
                      stroke={leatherColor.hex}
                      strokeWidth="9"
                      strokeLinecap="round"
                    />

                    {/* Metal Clasps */}
                    <circle cx="60" cy="160" r="7" fill="none" stroke={hardware.hex} strokeWidth="3" />
                    <circle cx="240" cy="160" r="7" fill="none" stroke={hardware.hex} strokeWidth="3" />

                    {/* Crochet Main Body */}
                    <rect x="65" y="140" width="170" height="115" rx="18" fill={crochetColor.hex} stroke="#00000015" strokeWidth="2" />
                    
                    {/* Crochet pattern */}
                    <path d="M 75 160 Q 150 163 225 160" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />
                    <path d="M 75 185 Q 150 188 225 185" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />
                    <path d="M 75 210 Q 150 213 225 210" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />

                    {/* Leather Flap Cover */}
                    <path
                      d="M 65 140 L 235 140 L 230 190 Q 150 205 70 190 Z"
                      fill={leatherColor.hex}
                    />

                    {/* Golden Metal Twist Lock */}
                    <circle cx="150" cy="188" r="8" fill={hardware.hex} />
                    <rect x="146" y="184" width="8" height="8" rx="1" fill="#2C241E" opacity="0.3" />
                  </g>
                )}

                {selectedModel.shape === 'bucket' && (
                  <g id="svg-bucket-model">
                    {/* Leather Handle */}
                    <path
                      d="M 85 130 C 85 50, 215 50, 215 130"
                      fill="none"
                      stroke={leatherColor.hex}
                      strokeWidth="10"
                      strokeLinecap="round"
                    />

                    {/* Rings */}
                    <circle cx="85" cy="130" r="7" fill="none" stroke={hardware.hex} strokeWidth="3" />
                    <circle cx="215" cy="130" r="7" fill="none" stroke={hardware.hex} strokeWidth="3" />

                    {/* Bucket Crochet Body */}
                    <path
                      d="M 95 125 Q 150 120 205 125 L 225 240 Q 150 255 75 240 Z"
                      fill={crochetColor.hex}
                    />

                    {/* Texture */}
                    <path d="M 90 155 Q 150 152 210 155" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />
                    <path d="M 85 185 Q 150 182 215 185" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />
                    <path d="M 80 215 Q 150 212 220 215" stroke="#00000020" strokeWidth="2" strokeDasharray="4 3" fill="none" />

                    {/* Top Leather Rim */}
                    <path
                      d="M 92 122 Q 150 118 208 122 L 206 134 Q 150 130 94 134 Z"
                      fill={leatherColor.hex}
                    />

                    {/* Leather Drawstring */}
                    <path d="M 120 135 Q 150 160 180 135" fill="none" stroke={leatherColor.hex} strokeWidth="4" />
                    <circle cx="140" cy="165" r="4" fill={hardware.hex} />
                    <circle cx="160" cy="165" r="4" fill={hardware.hex} />
                  </g>
                )}

                {selectedModel.shape === 'clutch' && (
                  <g id="svg-clutch-model">
                    {/* Gold Chain Strap */}
                    <path
                      d="M 50 170 C 40 40, 260 40, 250 170"
                      fill="none"
                      stroke={hardware.hex}
                      strokeWidth="4"
                      strokeDasharray="4 2"
                    />

                    {/* Clutch Body */}
                    <rect x="50" y="150" width="200" height="100" rx="14" fill={crochetColor.hex} />
                    <path d="M 60 175 L 240 175" stroke="#00000015" strokeWidth="2" strokeDasharray="3 2" />
                    <path d="M 60 200 L 240 200" stroke="#00000015" strokeWidth="2" strokeDasharray="3 2" />
                    <path d="M 60 225 L 240 225" stroke="#00000015" strokeWidth="2" strokeDasharray="3 2" />

                    {/* Leather Frame Stripe */}
                    <rect x="50" y="150" width="200" height="24" rx="8" fill={leatherColor.hex} />

                    {/* Metal Clasp */}
                    <rect x="135" y="145" width="30" height="14" rx="3" fill={hardware.hex} />
                  </g>
                )}

                {/* Monogram Tag Hanging (if entered) */}
                {monogram && (
                  <g id="svg-monogram-tag" transform="translate(185, 140)">
                    <line x1="10" y1="0" x2="10" y2="15" stroke={hardware.hex} strokeWidth="2" />
                    <rect x="0" y="15" width="22" height="32" rx="4" fill={leatherColor.hex} stroke={hardware.hex} strokeWidth="1" />
                    <text
                      x="11"
                      y="35"
                      textAnchor="middle"
                      fill={hardware.hex}
                      fontSize="9"
                      fontWeight="bold"
                      fontFamily="serif"
                    >
                      {monogram.toUpperCase().slice(0, 3)}
                    </text>
                  </g>
                )}
              </svg>

              {/* Monogram Live pill */}
              {monogram && (
                <div className="absolute top-2 right-2 bg-[#1E1E1E]/90 backdrop-blur-xs px-2 py-0.5 rounded-full border border-white/10 text-[10px] font-bold text-[#C5A059]">
                  Tag: {monogram.toUpperCase().slice(0, 3)}
                </div>
              )}
            </div>

            {/* Spec summary bullet points */}
            <div className="w-full bg-[#1A1A1A] p-4 rounded-xl text-xs space-y-2 border border-white/10">
              <div className="flex justify-between items-center text-white/80">
                <span>Modelo Escolhido:</span>
                <span className="font-bold text-[#EAEAEA]">{selectedModel.name}</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>Cor do Crochê:</span>
                <span className="font-bold text-[#EAEAEA] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: crochetColor.hex }} />
                  {crochetColor.name}
                </span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>Couro Legítimo:</span>
                <span className="font-bold text-[#EAEAEA] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: leatherColor.hex }} />
                  {leatherColor.name}
                </span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>Banho dos Metais:</span>
                <span className="font-bold text-[#EAEAEA]">{hardware.name.split(' ')[0]} {hardware.name.split(' ')[1]}</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span>Tempo de Confecção:</span>
                <span className="font-bold text-[#C5A059] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {selectedModel.days} dias úteis
                </span>
              </div>
            </div>

            {/* Price & Action Button */}
            <div className="w-full pt-4 mt-4 border-t border-white/10">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-xs text-white/50 font-medium">Investimento da Peça:</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-[#EAEAEA]">
                    R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                  <span className="block text-[10px] text-white/40">em até 6x de R$ {(totalPrice / 6).toFixed(2)} sem juros</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  id="btn-add-custom-cart"
                  onClick={handleAddToCart}
                  className="w-full bg-[#C5A059] hover:bg-[#D4B475] text-black py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-black" />
                  <span>Adicionar Personalizada à Sacola</span>
                </button>

                <a
                  href={`https://wa.me/5511999999999?text=${whatsappCustomMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Enviar Projeto para Artesã no WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Customization Controls (Steps) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Model Selection */}
            <div className="bg-[#151515] p-5 sm:p-6 rounded-2xl border border-white/10 shadow-md">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-[#C5A059] text-black text-xs font-bold flex items-center justify-center">1</span>
                <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">Escolha a Modelagem</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedModel(m)}
                    className={`p-3.5 text-left rounded-xl border transition-all flex flex-col justify-between cursor-pointer ${
                      selectedModel.id === m.id
                        ? 'border-[#C5A059] bg-[#C5A059]/15 ring-1 ring-[#C5A059]'
                        : 'border-white/10 hover:border-white/20 bg-[#1A1A1A]'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-[#EAEAEA] text-sm">{m.name}</span>
                        <span className="text-xs font-bold text-[#C5A059]">R$ {m.basePrice}</span>
                      </div>
                      <p className="text-[11px] text-white/50 mt-1 leading-snug">{m.tagline}</p>
                    </div>
                    {selectedModel.id === m.id && (
                      <span className="text-[10px] text-[#C5A059] font-bold mt-2 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Selecionado
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Crochet Color Selection */}
            <div className="bg-[#151515] p-5 sm:p-6 rounded-2xl border border-white/10 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#C5A059] text-black text-xs font-bold flex items-center justify-center">2</span>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">Cor do Fio da Trama</h3>
                </div>
                <span className="text-xs font-semibold text-[#C5A059]">{crochetColor.name}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CROCHET_COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCrochetColor(c)}
                    className={`p-2 rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
                      crochetColor.id === c.id
                        ? 'border-[#C5A059] bg-[#C5A059]/15 ring-1 ring-[#C5A059]'
                        : 'border-white/10 hover:border-white/20 bg-[#1A1A1A]'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-white/20 shrink-0 shadow-inner"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-xs font-medium text-[#EAEAEA] truncate">{c.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Leather Tone Selection */}
            <div className="bg-[#151515] p-5 sm:p-6 rounded-2xl border border-white/10 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#C5A059] text-black text-xs font-bold flex items-center justify-center">3</span>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">Tom do Couro Legítimo</h3>
                </div>
                <span className="text-xs font-semibold text-[#C5A059]">{leatherColor.name}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {LEATHER_COLORS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLeatherColor(l)}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all cursor-pointer ${
                      leatherColor.id === l.id
                        ? 'border-[#C5A059] bg-[#C5A059]/15 ring-1 ring-[#C5A059]'
                        : 'border-white/10 hover:border-white/20 bg-[#1A1A1A]'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-white/20 shrink-0 shadow-inner"
                      style={{ backgroundColor: l.hex }}
                    />
                    <span className="text-xs font-medium text-[#EAEAEA] truncate">{l.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Hardware Finish Selection */}
            <div className="bg-[#151515] p-5 sm:p-6 rounded-2xl border border-white/10 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#C5A059] text-black text-xs font-bold flex items-center justify-center">4</span>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">Banho dos Metais e Ferragens</h3>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {HARDWARE_FINISHES.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setHardware(h)}
                    className={`p-3 rounded-xl border flex items-center gap-3 transition-all text-left cursor-pointer ${
                      hardware.id === h.id
                        ? 'border-[#C5A059] bg-[#C5A059]/15 ring-1 ring-[#C5A059]'
                        : 'border-white/10 hover:border-white/20 bg-[#1A1A1A]'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-white/20 shrink-0 shadow-sm"
                      style={{ backgroundColor: h.hex }}
                    />
                    <div>
                      <span className="text-xs font-bold text-[#EAEAEA] block">{h.name.split('(')[0]}</span>
                      <span className="text-[10px] text-white/50">Verniz cataforético protetor</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Lining selection */}
            <div className="bg-[#151515] p-5 sm:p-6 rounded-2xl border border-white/10 shadow-md">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-[#C5A059] text-black text-xs font-bold flex items-center justify-center">5</span>
                <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">Forro Interno</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {LININGS.map((lin) => (
                  <button
                    key={lin.id}
                    onClick={() => setLining(lin)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      lining.id === lin.id
                        ? 'border-[#C5A059] bg-[#C5A059]/15 ring-1 ring-[#C5A059]'
                        : 'border-white/10 hover:border-white/20 bg-[#1A1A1A]'
                    }`}
                  >
                    <span className="text-xs font-bold text-[#EAEAEA] block mb-1">{lin.name}</span>
                    <span className="text-[10px] text-white/50 leading-tight block">{lin.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 6: Monogram Personalization on Leather Tag */}
            <div className="bg-[#151515] p-5 sm:p-6 rounded-2xl border border-white/10 shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-full bg-[#C5A059] text-black text-xs font-bold flex items-center justify-center">6</span>
                <h3 className="font-serif-luxury text-xl font-bold text-[#EAEAEA]">Gravação de Iniciais no Couro (Monograma)</h3>
              </div>
              <p className="text-xs text-white/60 mb-3">
                Adicione um chaveiro tag de couro legítimo com hot stamping dourado das suas iniciais (ex: "M.V." ou "ANA").
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  id="monogram-input"
                  type="text"
                  maxLength={3}
                  placeholder="Ex: ABC"
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value.toUpperCase())}
                  className="w-32 uppercase tracking-widest text-center font-bold text-sm bg-[#1A1A1A] border border-white/10 text-[#EAEAEA] rounded-lg py-2 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] focus:outline-hidden"
                />
                <span className="text-xs text-white/50">
                  {monogram ? `Tag com gravação: "${monogram}" (+ R$ 35)` : 'Deixe em branco se não desejar gravação'}
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
