import React, { useState, useEffect } from "react";
import { BrandProfile } from "../types";
import { Copy, ExternalLink, MapPin, Globe, Palette, PenTool, LayoutTemplate, Check, Code, ChevronDown, RefreshCw } from "lucide-react";

interface BrandDisplayProps {
  data: BrandProfile;
  onRegenerate: () => void;
}

// Reusable Copy Button
const CopyButton: React.FC<{ text: string; label?: string; className?: string }> = ({ text, label, className }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className={`group flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors ${className}`}
      title="Copy to clipboard"
    >
      {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
      {label && <span className="text-xs font-medium">{copied ? "Copied!" : label}</span>}
    </button>
  );
};

// Collapsible Card Component
const CollapsibleCard: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}> = ({ title, icon, children, className }) => {
  // Default to open on desktop (md), closed on mobile
  const [isOpen, setIsOpen] = useState(true);
  
  // Effect to handle initial state based on width if needed, but defaulting to true is usually better for UX on generating results
  // For this specific prompt "Collapse cards by default for compact view" in Mobile UX rules:
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  }, []);

  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden ${className}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors text-left"
      >
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-400 uppercase tracking-wider">
          {icon}
          {title}
        </h3>
        <ChevronDown className={`text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} size={20} />
      </button>
      
      <div 
        className={`px-6 pb-6 transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 max-h-[2000px]" : "opacity-0 max-h-0 hidden"
        }`}
      >
        {children}
      </div>
    </div>
  );
};

export const BrandDisplay: React.FC<BrandDisplayProps> = ({ data, onRegenerate }) => {
  const primaryColor = data.colorPalette[0]?.hex || "#4F46E5";
  const secondaryColor = data.colorPalette[1]?.hex || "#E0E7FF";
  
  const [copiedJson, setCopiedJson] = useState(false);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Header Section */}
      <div className="relative text-center space-y-4 py-8">
        <div className="flex items-center justify-center gap-3 group">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 group-hover:text-indigo-900 transition-colors">
            {data.brandName}
            </h1>
            <CopyButton text={data.brandName} className="opacity-0 group-hover:opacity-100 p-2 bg-white rounded-full shadow-sm border border-slate-200" />
        </div>
        <div className="flex items-center justify-center gap-2 text-xl md:text-2xl text-slate-500 font-medium group">
          <p>{data.tagline}</p>
          <CopyButton text={data.tagline} className="opacity-0 group-hover:opacity-100" />
        </div>
      </div>

      {/* Hero Preview - "The Website Look" */}
      <div 
        className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-slate-900/5 transition-transform hover:scale-[1.01] duration-500 relative group"
        style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
      >
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <CopyButton text={`${data.heroCopy.headline}\n${data.heroCopy.subheadline}`} className="bg-white/20 backdrop-blur-md p-2 rounded-lg text-white hover:bg-white/30 hover:text-white" />
        </div>
        <div className="p-12 md:p-24 text-center space-y-6 relative overflow-hidden">
            {/* Abstract decorative circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-black opacity-10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>

            <span className="relative inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold tracking-widest uppercase">
                Website Hero Preview
            </span>
            <h2 className="relative text-4xl md:text-6xl font-bold text-white drop-shadow-sm max-w-4xl mx-auto leading-tight">
                {data.heroCopy.headline}
            </h2>
            <p className="relative text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                {data.heroCopy.subheadline}
            </p>
            <div className="relative pt-6 flex justify-center gap-4 flex-wrap">
                <button className="px-8 py-3 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-100 transition shadow-lg">
                    Get Started
                </button>
                <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition">
                    Learn More
                </button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* About Card */}
        <CollapsibleCard title="Brand Identity" icon={<LayoutTemplate size={16} />} className="lg:col-span-2">
            <div className="space-y-6">
                <div className="group relative rounded-lg hover:bg-slate-50 p-2 -m-2 transition-colors">
                    <div className="flex justify-between items-start">
                        <h4 className="text-lg font-semibold text-slate-900 mb-1">Short Description</h4>
                        <CopyButton text={data.shortDescription} className="opacity-0 group-hover:opacity-100" />
                    </div>
                    <p className="text-slate-600 leading-relaxed">{data.shortDescription}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 group relative rounded-lg hover:bg-slate-50 p-2 -m-2 transition-colors">
                    <div className="flex justify-between items-start">
                         <h4 className="text-lg font-semibold text-slate-900 mb-1">Extended Vision</h4>
                         <CopyButton text={data.longDescription} className="opacity-0 group-hover:opacity-100" />
                    </div>
                    <p className="text-slate-600 leading-relaxed">{data.longDescription}</p>
                </div>
            </div>
        </CollapsibleCard>

        {/* Contact & Social Card */}
        <CollapsibleCard title="Digital Presence" icon={<Globe size={16} />}>
             <ul className="space-y-4">
                <li className="flex items-center justify-between group">
                    <div className="flex items-center gap-3 text-slate-600 overflow-hidden">
                        <Globe className="shrink-0 text-slate-400" size={18} />
                        <span className="truncate hover:text-indigo-600 underline decoration-slate-300 underline-offset-4">{data.website}</span>
                    </div>
                    <CopyButton text={data.website} className="opacity-0 group-hover:opacity-100" />
                </li>
                <li className="flex items-center justify-between group">
                    <div className="flex items-center gap-3 text-slate-600">
                        <MapPin className="shrink-0 text-slate-400" size={18} />
                        <span className="truncate">{data.address}</span>
                    </div>
                    <CopyButton text={data.address} className="opacity-0 group-hover:opacity-100" />
                </li>
             </ul>

             <div className="pt-6 mt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Social Handles</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                    {data.socialHandles.map((social, idx) => (
                        <div key={idx} className="group flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200 text-sm text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 transition-colors">
                            <span className="font-semibold text-slate-800">{social.platform}:</span>
                            <span>{social.handle}</span>
                            <CopyButton text={social.handle} className="opacity-0 group-hover:opacity-100 ml-1" />
                        </div>
                    ))}
                </div>
             </div>
        </CollapsibleCard>

        {/* Color Palette Card */}
        <CollapsibleCard title="Color Palette" icon={<Palette size={16} />} className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {data.colorPalette.map((color, idx) => (
                    <div key={idx} className="group relative cursor-pointer" onClick={() => navigator.clipboard.writeText(color.hex)}>
                        <div 
                            className="h-24 md:h-32 rounded-xl shadow-inner mb-3 transition-transform group-hover:scale-105 flex items-end justify-end p-2"
                            style={{ backgroundColor: color.hex }}
                        >
                            <span className="bg-black/10 backdrop-blur-md text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                Click to copy
                            </span>
                        </div>
                        <div className="flex justify-between items-center px-1">
                            <div>
                                <p className="font-semibold text-slate-900 text-sm">{color.name}</p>
                                <p className="text-xs text-slate-500 font-mono uppercase">{color.hex}</p>
                            </div>
                            <CopyButton text={color.hex} />
                        </div>
                    </div>
                ))}
            </div>
        </CollapsibleCard>

        {/* Logo Prompts Card */}
        <CollapsibleCard title="Logo Design Prompts" icon={<PenTool size={16} />} className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.logoPrompts.map((prompt, idx) => (
                    <div key={idx} className="bg-slate-50 rounded-xl p-5 border border-slate-200 relative group hover:border-indigo-200 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <span className="inline-block px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 text-xs font-bold">
                                Option {idx + 1}
                            </span>
                            <CopyButton text={prompt} label="Copy Prompt" />
                        </div>
                        <p className="text-slate-700 text-sm leading-relaxed">
                            "{prompt}"
                        </p>
                    </div>
                ))}
            </div>
        </CollapsibleCard>

      </div>

      {/* Footer Actions */}
      <div className="flex flex-col md:flex-row gap-4 pt-4">
        <button
            onClick={handleCopyJson}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all active:scale-[0.99]"
        >
            {copiedJson ? <Check size={20} className="text-green-600" /> : <Code size={20} />}
            {copiedJson ? "Copied All JSON!" : "Copy All as JSON"}
        </button>
        <button
            onClick={onRegenerate}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-indigo-200 transition-all active:scale-[0.99]"
        >
            <RefreshCw size={20} />
            Generate Again
        </button>
      </div>

    </div>
  );
};
