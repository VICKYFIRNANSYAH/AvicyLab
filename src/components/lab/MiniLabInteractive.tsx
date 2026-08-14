'use client';

import React, { useState } from 'react';
import {
  FlaskConical,
  Beaker,
  Sparkles,
  RotateCcw,
  Info,
  Droplets,
  CheckCircle2,
  AlertTriangle,
  Play
} from 'lucide-react';

interface SolutionItem {
  id: string;
  name: string;
  chemicalFormula: string;
  type: 'ASAM_KUAT' | 'ASAM_LEMAH' | 'NETRAL' | 'BASA_LEMAH' | 'BASA_KUAT';
  ph: number;
  colorHex: string;
  description: string;
  litmusRed: 'Merah' | 'Biru';
  litmusBlue: 'Merah' | 'Biru';
  phenolphthalein: 'Tak Berwarna' | 'Merah Muda Pucat' | 'Merah Muda Pekat';
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: 'hcl',
    name: 'Asam Klorida (HCl 0.1 M)',
    chemicalFormula: 'HCl',
    type: 'ASAM_KUAT',
    ph: 1.0,
    colorHex: '#ef4444',
    description: 'Asam kuat yang terionisasi sempurna dalam air. Menghasilkan konsentrasi ion H+ sangat tinggi.',
    litmusRed: 'Merah',
    litmusBlue: 'Merah',
    phenolphthalein: 'Tak Berwarna',
  },
  {
    id: 'ch3cooh',
    name: 'Asam Cuka Dapur (CH3COOH)',
    chemicalFormula: 'CH3COOH',
    type: 'ASAM_LEMAH',
    ph: 2.9,
    colorHex: '#f97316',
    description: 'Asam lemah organik yang terionisasi sebagian (alfa < 1). Mengubah lakmus biru menjadi merah.',
    litmusRed: 'Merah',
    litmusBlue: 'Merah',
    phenolphthalein: 'Tak Berwarna',
  },
  {
    id: 'jeruk',
    name: 'Perasan Jeruk Nipis (Asam Sitrat)',
    chemicalFormula: 'C6H8O7',
    type: 'ASAM_LEMAH',
    ph: 2.4,
    colorHex: '#fb923c',
    description: 'Mengandung asam sitrat alami dengan rasa masam segar dan pH asam.',
    litmusRed: 'Merah',
    litmusBlue: 'Merah',
    phenolphthalein: 'Tak Berwarna',
  },
  {
    id: 'air',
    name: 'Air Murni (Aquades)',
    chemicalFormula: 'H2O',
    type: 'NETRAL',
    ph: 7.0,
    colorHex: '#10b981',
    description: 'Zat netral di mana konsentrasi [H+] = [OH-] = 10^-7 M pada suhu 25°C.',
    litmusRed: 'Merah',
    litmusBlue: 'Biru',
    phenolphthalein: 'Tak Berwarna',
  },
  {
    id: 'darah',
    name: 'Cairan Darah Manusia',
    chemicalFormula: 'H2CO3 / HCO3-',
    type: 'BASA_LEMAH',
    ph: 7.4,
    colorHex: '#06b6d4',
    description: 'Sedikit basa dengan sistem larutan penyangga (buffer) ketat antara 7.35 - 7.45.',
    litmusRed: 'Biru',
    litmusBlue: 'Biru',
    phenolphthalein: 'Tak Berwarna',
  },
  {
    id: 'sabun',
    name: 'Air Sabun Mandi',
    chemicalFormula: 'C17H35COONa',
    type: 'BASA_LEMAH',
    ph: 9.5,
    colorHex: '#3b82f6',
    description: 'Garam dari asam lemak dan basa kuat yang terhidrolisis parsial menghasilkan suasana basa (pH > 7).',
    litmusRed: 'Biru',
    litmusBlue: 'Biru',
    phenolphthalein: 'Merah Muda Pucat',
  },
  {
    id: 'naoh',
    name: 'Natrium Hidroksida (NaOH 0.1 M)',
    chemicalFormula: 'NaOH',
    type: 'BASA_KUAT',
    ph: 13.0,
    colorHex: '#8b5cf6',
    description: 'Basa kuat kaustik yang terionisasi sempurna menghasilkan konsentrasi ion OH- sangat tinggi.',
    litmusRed: 'Biru',
    litmusBlue: 'Biru',
    phenolphthalein: 'Merah Muda Pekat',
  },
];

export default function MiniLabInteractive() {
  const [activeTab, setActiveTab] = useState<'PH_SCALE' | 'LITMUS' | 'TITRATION'>('PH_SCALE');
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem>(SOLUTIONS[0]);

  // Titration simulator state
  const [titrantAdded, setTitrantAdded] = useState<number>(0); // in mL
  const titrantEquivalence = 20; // 20 mL equivalence point

  const handleAddDrop = (amount: number) => {
    setTitrantAdded((prev) => Math.min(30, Math.round((prev + amount) * 10) / 10));
  };

  const handleResetTitration = () => {
    setTitrantAdded(0);
  };

  const getTitrationColor = () => {
    if (titrantAdded < titrantEquivalence - 0.5) return 'bg-emerald-50/60 border-emerald-200 text-slate-700'; // Uncolored
    if (titrantAdded < titrantEquivalence) return 'bg-pink-100/80 border-pink-300 text-pink-700 animate-pulse'; // Approaching
    if (titrantAdded === titrantEquivalence) return 'bg-pink-200 border-pink-400 text-pink-900 font-bold'; // Exact Equivalence
    return 'bg-pink-400/90 border-pink-600 text-white font-bold'; // Excess base
  };

  return (
    <div className="bg-white rounded-3xl border border-emerald-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-emerald-800 to-emerald-700 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 text-xs font-bold uppercase tracking-wider">
              AvicyLab Virtual Lab
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight flex items-center gap-2.5">
            <FlaskConical className="w-6 h-6 text-emerald-300" />
            Laboratorium Mini Asam-Basa Interaktif
          </h2>
          <p className="text-emerald-100/90 text-sm mt-1">
            Uji coba simulasi derajat keasaman ($pH$), kertas lakmus, dan titrasi netralisasi secara virtual.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex bg-emerald-950/40 p-1.5 rounded-2xl shrink-0 gap-1">
          <button
            onClick={() => setActiveTab('PH_SCALE')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'PH_SCALE' ? 'bg-white text-emerald-900 shadow-sm' : 'text-emerald-200 hover:text-white'
            }`}
          >
            1. Uji Skala pH
          </button>
          <button
            onClick={() => setActiveTab('LITMUS')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'LITMUS' ? 'bg-white text-emerald-900 shadow-sm' : 'text-emerald-200 hover:text-white'
            }`}
          >
            2. Uji Kertas Lakmus
          </button>
          <button
            onClick={() => setActiveTab('TITRATION')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'TITRATION' ? 'bg-white text-emerald-900 shadow-sm' : 'text-emerald-200 hover:text-white'
            }`}
          >
            3. Simulasi Titrasi
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="p-6 md:p-8">
        {/* TAB 1: PH SCALE TEST */}
        {activeTab === 'PH_SCALE' && (
          <div className="grid md:grid-cols-12 gap-8">
            {/* Left: Solution Selector */}
            <div className="md:col-span-5 space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Pilih Larutan Sampel:
              </label>
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {SOLUTIONS.map((sol) => (
                  <button
                    key={sol.id}
                    onClick={() => setSelectedSolution(sol)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                      selectedSolution.id === sol.id
                        ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                        : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-800">{sol.name}</p>
                      <p className="text-xs text-slate-500">Rumus: {sol.chemicalFormula}</p>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-black text-white"
                      style={{ backgroundColor: sol.colorHex }}
                    >
                      pH {sol.ph}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: pH Meter Display & Beaker */}
            <div className="md:col-span-7 bg-slate-50 rounded-3xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider">
                    Digital pH Meter Sensor
                  </span>
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800">
                    Kategori: {selectedSolution.type.replace('_', ' ')}
                  </span>
                </div>

                {/* Digital Readout */}
                <div className="bg-slate-900 rounded-2xl p-6 text-center text-white shadow-inner mb-6 relative overflow-hidden">
                  <div className="absolute top-2 left-3 text-[10px] font-mono text-emerald-400">SENSOR READOUT</div>
                  <div className="text-5xl font-black tracking-tight text-emerald-400 font-mono my-2">
                    {selectedSolution.ph.toFixed(1)}
                  </div>
                  <p className="text-xs text-slate-300 font-medium">
                    {selectedSolution.ph < 7 ? 'Sifat: ASAM (Acidic)' : selectedSolution.ph > 7 ? 'Sifat: BASA (Alkaline)' : 'Sifat: NETRAL (Neutral)'}
                  </p>
                </div>

                {/* pH Spectrum Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1.5">
                    <span className="text-red-600">0 (Asam Kuat)</span>
                    <span className="text-emerald-600">7 (Netral)</span>
                    <span className="text-purple-600">14 (Basa Kuat)</span>
                  </div>
                  <div className="h-4 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-cyan-400 to-purple-600 relative p-0.5">
                    {/* Indicator pointer */}
                    <div
                      className="w-4 h-6 bg-slate-900 rounded-md border-2 border-white absolute -top-1 transition-all shadow-md"
                      style={{ left: `calc(${(selectedSolution.ph / 14) * 100}% - 8px)` }}
                    />
                  </div>
                </div>

                {/* Solution Chemistry Explanation */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200">
                  <p className="text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-emerald-600" /> Analisis Kimiawi:
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{selectedSolution.description}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LITMUS TEST */}
        {activeTab === 'LITMUS' && (
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Pilih Larutan untuk Uji Kertas Lakmus:
              </label>
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {SOLUTIONS.map((sol) => (
                  <button
                    key={sol.id}
                    onClick={() => setSelectedSolution(sol)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                      selectedSolution.id === sol.id
                        ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                        : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-800">{sol.name}</p>
                      <p className="text-xs text-slate-500">Rumus: {sol.chemicalFormula}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-600">pH {sol.ph}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Litmus Paper Reaction Chamber */}
            <div className="md:col-span-7 bg-slate-50 rounded-3xl p-6 border border-slate-200 space-y-6">
              <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                Reaksi Indikator Kertas Lakmus
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Lakmus Merah */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200 text-center shadow-xs">
                  <p className="text-xs font-bold text-slate-500 mb-3">Kertas Lakmus Merah (Awal)</p>
                  <div className="h-28 w-16 mx-auto rounded-lg bg-red-400 border border-red-500 shadow-sm flex flex-col justify-end p-1 relative overflow-hidden">
                    <div
                      className={`h-16 w-full rounded-md transition-colors duration-500 flex items-center justify-center text-[10px] font-bold text-white ${
                        selectedSolution.litmusRed === 'Biru' ? 'bg-blue-600 shadow-inner' : 'bg-red-600'
                      }`}
                    >
                      {selectedSolution.litmusRed}
                    </div>
                  </div>
                  <p className="text-xs font-bold text-slate-800 mt-3">
                    Hasil Celup: <span className={selectedSolution.litmusRed === 'Biru' ? 'text-blue-600' : 'text-red-600'}>{selectedSolution.litmusRed}</span>
                  </p>
                </div>

                {/* Lakmus Biru */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200 text-center shadow-xs">
                  <p className="text-xs font-bold text-slate-500 mb-3">Kertas Lakmus Biru (Awal)</p>
                  <div className="h-28 w-16 mx-auto rounded-lg bg-blue-400 border border-blue-500 shadow-sm flex flex-col justify-end p-1 relative overflow-hidden">
                    <div
                      className={`h-16 w-full rounded-md transition-colors duration-500 flex items-center justify-center text-[10px] font-bold text-white ${
                        selectedSolution.litmusBlue === 'Merah' ? 'bg-red-600 shadow-inner' : 'bg-blue-600'
                      }`}
                    >
                      {selectedSolution.litmusBlue}
                    </div>
                  </div>
                  <p className="text-xs font-bold text-slate-800 mt-3">
                    Hasil Celup: <span className={selectedSolution.litmusBlue === 'Merah' ? 'text-red-600' : 'text-blue-600'}>{selectedSolution.litmusBlue}</span>
                  </p>
                </div>
              </div>

              {/* Summary rule */}
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                <p className="font-bold">Kaedah Dasar Indikator Lakmus:</p>
                <p>• <strong>Larutan Asam:</strong> Memerahkan lakmus biru, lakmus merah tetap merah.</p>
                <p>• <strong>Larutan Basa:</strong> Membirukan lakmus merah, lakmus biru tetap biru.</p>
                <p>• <strong>Larutan Netral:</strong> Tidak mengubah warna kedua kertas lakmus.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TITRATION SIMULATOR */}
        {activeTab === 'TITRATION' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              {/* Left: Titration Setup Info & Controls */}
              <div className="md:col-span-6 space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Parameter Praktikum:</h4>
                  <ul className="text-xs text-slate-700 space-y-1.5">
                    <li>• <strong>Titran (Buret):</strong> NaOH 0.1 M (Basa Kuat Standar)</li>
                    <li>• <strong>Titrat (Erlenmeyer):</strong> 20 mL HCl (Asam Klorida konsentrasi misterius)</li>
                    <li>• <strong>Indikator:</strong> Fenolftalein / PP (Trayek 8.3 - 10.0)</li>
                    <li>• <strong>Target Titik Ekuivalen:</strong> 20.0 mL NaOH</li>
                  </ul>
                </div>

                {/* Controls */}
                <div className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-3">
                  <p className="text-xs font-bold text-emerald-900">Tambahkan Titran NaOH dari Buret:</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleAddDrop(0.5)}
                      disabled={titrantAdded >= 30}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-emerald-600 hover:text-white border border-emerald-300 text-emerald-800 transition-all shadow-xs"
                    >
                      + 0.5 mL (Tetes Lambat)
                    </button>
                    <button
                      onClick={() => handleAddDrop(2.0)}
                      disabled={titrantAdded >= 30}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-emerald-600 hover:text-white border border-emerald-300 text-emerald-800 transition-all shadow-xs"
                    >
                      + 2.0 mL
                    </button>
                    <button
                      onClick={() => handleAddDrop(5.0)}
                      disabled={titrantAdded >= 30}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-emerald-600 hover:text-white border border-emerald-300 text-emerald-800 transition-all shadow-xs"
                    >
                      + 5.0 mL (Cepat)
                    </button>
                    <button
                      onClick={handleResetTitration}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-200 hover:bg-slate-300 text-slate-700 transition-all flex items-center gap-1 ml-auto"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                  </div>
                </div>

                {/* Calculation box */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200">
                  <p className="text-xs font-bold text-slate-800 mb-1">Perhitungan Molaritas HCl Saat Ini:</p>
                  <p className="text-xs text-slate-600">
                    Va × Ma = Vb × Mb ⟹ 20 mL × M_HCl = {titrantAdded.toFixed(1)} mL × 0.1 M
                  </p>
                  <p className="text-xs font-extrabold text-emerald-700 mt-1">
                    Estimasi M_HCl = {((titrantAdded * 0.1) / 20).toFixed(3)} M
                  </p>
                </div>
              </div>

              {/* Right: Virtual Buret & Erlenmeyer Flask */}
              <div className="md:col-span-6 bg-slate-900 rounded-3xl p-6 text-white text-center flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-full flex justify-between items-center text-xs text-slate-400 font-mono mb-4">
                  <span>BURET LEVEL</span>
                  <span className="text-emerald-400 font-bold">{titrantAdded.toFixed(1)} / 50.0 mL</span>
                </div>

                {/* Simulated Flask */}
                <div className="my-4 relative">
                  {/* Buret Tip */}
                  <div className="w-4 h-12 bg-slate-700 mx-auto rounded-t-sm relative">
                    {/* Droplet */}
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-300 mx-auto absolute -bottom-2 left-0.5 animate-bounce" />
                  </div>

                  {/* Flask Body */}
                  <div
                    className={`w-36 h-40 mt-4 mx-auto rounded-b-3xl border-4 transition-all duration-500 flex flex-col justify-end p-2 shadow-2xl ${getTitrationColor()}`}
                  >
                    <div className="text-center pb-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider">Erlenmeyer</p>
                      <p className="text-xs font-extrabold">
                        {titrantAdded >= titrantEquivalence ? 'TITIK AKHIR TERCAPAI!' : 'Suasana Asam'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status Announcement */}
                <div className="mt-2 text-xs">
                  {titrantAdded === titrantEquivalence ? (
                    <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Sempurna! Titik ekuivalen tercapai tepat pada 20.0 mL (Molaritas HCl = 0.100 M).
                    </div>
                  ) : titrantAdded > titrantEquivalence ? (
                    <div className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 flex items-center justify-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      Kelebihan Basa! Titran melebihi titik ekuivalen ({titrantAdded.toFixed(1)} mL).
                    </div>
                  ) : (
                    <p className="text-slate-400">
                      Tambahkan NaOH setetes demi setetes hingga larutan berubah merah muda stabil.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
