import React from 'react';
import { DiagramId } from '../types/game';

interface ScienceDiagramProps {
  diagramId: DiagramId;
}

export const ScienceDiagram: React.FC<ScienceDiagramProps> = ({ diagramId }) => {
  switch (diagramId) {
    case 'solid_vs_liquid':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          {/* Benda Padat */}
          <rect x="20" y="20" width="170" height="110" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="105" y="42" textAnchor="middle" fill="#FBBF24" fontSize="12" fontWeight="700">
            Benda Padat (Kedelai)
          </text>
          <circle cx="75" cy="76" r="14" fill="#EAB308" />
          <circle cx="108" cy="72" r="13" fill="#CA8A04" />
          <circle cx="135" cy="84" r="14" fill="#EAB308" />
          <text x="105" y="116" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            Bentuk & ukuran TETAP
          </text>

          {/* Benda Cair */}
          <rect x="230" y="20" width="170" height="110" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="315" y="42" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="700">
            Benda Cair (Air)
          </text>
          <path d="M265 62 L275 96 L355 96 L365 62 Z" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
          <path d="M269 74 Q315 68 361 74 L354 95 L276 95 Z" fill="#0284C7" opacity="0.85" />
          <text x="315" y="116" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            Mengikuti bentuk WADAH
          </text>
        </svg>
      );

    case 'soybean_soaking':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <text x="88" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="600">
            Kedelai Kering
          </text>
          <ellipse cx="88" cy="76" rx="16" ry="12" fill="#CA8A04" />
          <text x="88" y="118" textAnchor="middle" fill="#94A3B8" fontSize="11">
            Kecil & Keras
          </text>

          <path d="M145 75 L255 75" stroke="#38BDF8" strokeWidth="3" strokeDasharray="5 4" />
          <polygon points="255,70 267,75 255,80" fill="#38BDF8" />
          <text x="205" y="60" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">
            + Direndam Air (4 Jam)
          </text>

          <text x="330" y="34" textAnchor="middle" fill="#FBBF24" fontSize="12" fontWeight="600">
            Kedelai Basah
          </text>
          <ellipse cx="330" cy="76" rx="30" ry="22" fill="#FDE047" stroke="#0284C7" strokeWidth="2.5" />
          <text x="330" y="118" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            Mengembang & Lunak
          </text>
        </svg>
      );

    case 'grinding_shape':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <circle cx="80" cy="74" r="10" fill="#FACC15" />
          <circle cx="102" cy="84" r="10" fill="#EAB308" />
          <circle cx="88" cy="96" r="10" fill="#CA8A04" />
          <text x="90" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="600">
            Biji Padat Utuh
          </text>

          <rect x="165" y="42" width="84" height="58" rx="8" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
          <text x="207" y="68" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">
            Gaya Tekan
          </text>
          <text x="207" y="84" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">
            & Gesekan
          </text>

          <path d="M275 88 Q325 60 375 88 L375 108 L275 108 Z" fill="#FEF3C7" />
          <text x="325" y="34" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="600">
            Bubur Kedelai Halus
          </text>
          <text x="325" y="130" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            Perubahan Bentuk Benda
          </text>
        </svg>
      );

    case 'grinder_energy':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <rect x="28" y="42" width="136" height="66" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="96" y="70" textAnchor="middle" fill="#FBBF24" fontSize="12" fontWeight="700">
            Energi Listrik
          </text>
          <text x="96" y="89" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            (Motor Penggiling)
          </text>

          <path d="M174 75 L236 75" stroke="#38BDF8" strokeWidth="4" />
          <polygon points="236,68 250,75 236,82" fill="#38BDF8" />

          <rect x="256" y="42" width="136" height="66" rx="8" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="324" y="70" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="700">
            Energi Gerak
          </text>
          <text x="324" y="89" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            (Memutar Batu Giling)
          </text>
        </svg>
      );

    case 'stove_heat_energy':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <rect x="26" y="42" width="138" height="66" rx="8" fill="#1E293B" stroke="#A8A29E" strokeWidth="2" />
          <text x="95" y="70" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">
            Energi Kimia
          </text>
          <text x="95" y="89" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            (Kayu Bakar / Gas)
          </text>

          <path d="M174 75 L236 75" stroke="#FB7185" strokeWidth="4" />
          <polygon points="236,68 250,75 236,82" fill="#FB7185" />

          <rect x="256" y="42" width="138" height="66" rx="8" fill="#1E293B" stroke="#FB7185" strokeWidth="2" />
          <text x="325" y="70" textAnchor="middle" fill="#FDA4AF" fontSize="12" fontWeight="700">
            Energi Panas + Cahaya
          </text>
          <text x="325" y="89" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            (Mendidihkan Kuali)
          </text>
        </svg>
      );

    case 'boiling_evaporation':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <rect x="135" y="92" width="150" height="34" rx="4" fill="#0284C7" />
          <text x="210" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
            Cair (Air Sari Mendidih)
          </text>
          {/* Steam arrows up */}
          <path d="M170 86 Q160 66 172 48" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
          <path d="M210 86 Q220 66 208 48" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
          <path d="M250 86 Q240 66 252 48" fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
          <rect x="120" y="22" width="180" height="14" rx="4" fill="#64748B" />
          <text x="72" y="64" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">
            MENGUAP
          </text>
          <text x="72" y="79" textAnchor="middle" fill="#CBD5E1" fontSize="10">
            Cair → Gas
          </text>
          <text x="352" y="34" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">
            MENGEMBUN
          </text>
          <text x="352" y="49" textAnchor="middle" fill="#CBD5E1" fontSize="10">
            Gas → Tetes Cair
          </text>
        </svg>
      );

    case 'filtering_separation':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <text x="210" y="26" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700">
            Kain Saring Memisahkan Wujud Zat
          </text>
          <line x1="90" y1="68" x2="330" y2="68" stroke="#F8FAFC" strokeWidth="4" strokeDasharray="6 4" />
          <circle cx="170" cy="54" r="7" fill="#FACC15" />
          <circle cx="205" cy="54" r="7" fill="#EAB308" />
          <circle cx="240" cy="54" r="7" fill="#FACC15" />
          <text x="342" y="54" fill="#FBBF24" fontSize="11" fontWeight="700">
            Ampas (Padat)
          </text>

          <path d="M180 78 L180 105 M210 78 L210 105 M240 78 L240 105" stroke="#38BDF8" strokeWidth="3" />
          <rect x="135" y="106" width="150" height="28" rx="4" fill="#FEF9C3" />
          <text x="210" y="124" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
            Sari Kedelai (Cair)
          </text>
        </svg>
      );

    case 'coagulation_curd':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <rect x="26" y="42" width="130" height="66" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="91" y="70" textAnchor="middle" fill="#FEF9C3" fontSize="12" fontWeight="700">
            Sari Kedelai Cair
          </text>
          <text x="91" y="88" textAnchor="middle" fill="#38BDF8" fontSize="11">
            + Cuka / Biang Asam
          </text>

          <path d="M168 75 L234 75" stroke="#A78BFA" strokeWidth="4" />
          <polygon points="234,68 248,75 234,82" fill="#A78BFA" />
          <text x="206" y="60" textAnchor="middle" fill="#C4B5FD" fontSize="11" fontWeight="700">
            Koagulasi
          </text>

          <rect x="256" y="42" width="138" height="66" rx="8" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
          <text x="325" y="70" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="700">
            Dadih Tahu
          </text>
          <text x="325" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="11">
            Gumpalan Padat Lunak
          </text>
        </svg>
      );

    case 'pressing_molding':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <rect x="155" y="20" width="110" height="24" rx="4" fill="#64748B" />
          <text x="210" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
            Batu Pemberat
          </text>
          <path d="M210 46 L210 66" stroke="#F59E0B" strokeWidth="4" />
          <polygon points="204,64 216,64 210,73" fill="#F59E0B" />

          <rect x="135" y="76" width="150" height="44" rx="4" fill="#FEFCE8" stroke="#92400E" strokeWidth="4" />
          <text x="210" y="102" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="700">
            Balok Tahu Padat
          </text>

          <text x="68" y="100" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">
            ← Sisa Air Keluar
          </text>
          <text x="352" y="100" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">
            Sisa Air Keluar →
          </text>
        </svg>
      );

    case 'full_tofu_chain':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 rounded-lg bg-slate-900 border border-slate-700">
          <rect x="16" y="48" width="84" height="52" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="58" y="71" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="700">
            Listrik → Gerak
          </text>
          <text x="58" y="86" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
            Giling Kedelai
          </text>

          <path d="M104 74 L120 74" stroke="#94A3B8" strokeWidth="2.5" />

          <rect x="122" y="48" width="86" height="52" rx="6" fill="#1E293B" stroke="#FB7185" strokeWidth="1.5" />
          <text x="165" y="71" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontWeight="700">
            Kimia → Panas
          </text>
          <text x="165" y="86" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
            Cair → Uap Gas
          </text>

          <path d="M212 74 L228 74" stroke="#94A3B8" strokeWidth="2.5" />

          <rect x="230" y="48" width="84" height="52" rx="6" fill="#1E293B" stroke="#A78BFA" strokeWidth="1.5" />
          <text x="272" y="71" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontWeight="700">
            Cair → Padat
          </text>
          <text x="272" y="86" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
            Gumpal Dadih
          </text>

          <path d="M318 74 L334 74" stroke="#94A3B8" strokeWidth="2.5" />

          <rect x="336" y="48" width="68" height="52" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
          <text x="370" y="71" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="700">
            Gaya Tekan
          </text>
          <text x="370" y="86" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
            Balok Tahu
          </text>
        </svg>
      );
  }
};
