import React from 'react';
import { FileSpreadsheet, Download, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Reports & AI Model Evaluations</h1>
        <p className="text-xs text-slate-400">
          Export verified match summaries as ReportLab PDF or raw CSV. Evaluate YOLO and ByteTrack precision, recall, and MOTA metrics.
        </p>
      </div>

      {/* Model Evaluation Metrics Card */}
      <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-sm font-semibold text-white">Computer Vision Model Benchmarks</h2>
          <span className="text-xs font-mono text-cyan-400">Validated on Labeled Sports Datasets</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-900/60 p-3.5 rounded-lg border border-slate-800">
            <span className="text-[11px] text-slate-400 block mb-1">YOLO mAP@50</span>
            <span className="text-xl font-bold text-emerald-400 font-mono">92.4%</span>
          </div>

          <div className="bg-slate-900/60 p-3.5 rounded-lg border border-slate-800">
            <span className="text-[11px] text-slate-400 block mb-1">Detection Precision</span>
            <span className="text-xl font-bold text-white font-mono">94.1%</span>
          </div>

          <div className="bg-slate-900/60 p-3.5 rounded-lg border border-slate-800">
            <span className="text-[11px] text-slate-400 block mb-1">IDF1 Tracking Score</span>
            <span className="text-xl font-bold text-cyan-400 font-mono">87.6%</span>
          </div>

          <div className="bg-slate-900/60 p-3.5 rounded-lg border border-slate-800">
            <span className="text-[11px] text-slate-400 block mb-1">HOTA Metric</span>
            <span className="text-xl font-bold text-white font-mono">81.3%</span>
          </div>
        </div>
      </div>

      {/* Downloadable Reports Table */}
      <div className="bg-navy-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800">
          <h2 className="text-sm font-semibold text-white">Generated Match Reports</h2>
        </div>
        <div className="divide-y divide-slate-800/60 text-xs">
          <div className="p-4 flex items-center justify-between hover:bg-slate-800/20">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 text-red-400 rounded-lg">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <div className="font-medium text-white">Kho-Kho_State_Finals_Performance_Report.pdf</div>
                <div className="text-[11px] text-slate-400">PDF Document • 3.2 MB • Generated today</div>
              </div>
            </div>
            <button className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium flex items-center gap-1.5 border border-slate-700">
              <Download className="w-3.5 h-3.5" /> Download PDF
            </button>
          </div>

          <div className="p-4 flex items-center justify-between hover:bg-slate-800/20">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <div>
                <div className="font-medium text-white">Kho-Kho_State_Finals_Player_Telemetry.csv</div>
                <div className="text-[11px] text-slate-400">Raw Tracking Coordinates • 1.1 MB • Generated today</div>
              </div>
            </div>
            <button className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium flex items-center gap-1.5 border border-slate-700">
              <Download className="w-3.5 h-3.5" /> Download CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
