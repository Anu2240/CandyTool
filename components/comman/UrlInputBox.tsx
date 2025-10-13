"use client";
import { Play, Download, Clipboard, PlayCircle } from 'lucide-react';
import { useState } from 'react';

export default function UrlInputBox() {
  const [videoLink, setVideoLink] = useState('');

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setVideoLink(text);
    } catch (err) {
      console.error('Failed to read clipboard:', err);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4 sm:px-6 lg:px-8">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Heading Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Candy Video Player & Downloader Online
            </span>
          </h1>
          <p className="text-slate-400 text-lg sm:text-xl max-w-3xl mx-auto">
            Login to enjoy unlimited features and video plays - Free registration available!
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6 sm:p-8 lg:p-12 mb-8">
          {/* Input Field with Paste Button */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                value={videoLink}
                onChange={(e) => setVideoLink(e.target.value)}
                placeholder="Paste TeraBox video link here..."
                className="w-full bg-slate-900/80 text-white placeholder-slate-500 rounded-xl px-6 py-4 pr-32 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-700/50 transition-all duration-200"
              />
              <button
                onClick={handlePaste}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-lg shadow-blue-600/20"
              >
                <Clipboard className="w-4 h-4" />
                <span className="font-medium text-sm">PASTE</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Play Button */}
            <button className="group relative bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl px-8 py-4 font-semibold text-lg shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
              <div className="flex items-center justify-center space-x-3">
                <Play className="w-6 h-6 fill-current" />
                <span>Play</span>
              </div>
              <div className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/10 transition-all duration-300"></div>
            </button>

            {/* Download Button */}
            <button className="group relative bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-400 hover:to-orange-300 text-white rounded-xl px-8 py-4 font-semibold text-lg shadow-lg shadow-orange-500/30 hover:shadow-orange-400/40 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
              <div className="flex items-center justify-center space-x-3">
                <Download className="w-6 h-6" />
                <span>Download</span>
              </div>
              <div className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/10 transition-all duration-300"></div>
            </button>
          </div>
        </div>

        {/* Daily Limit Badge */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-3 shadow-lg">
            <PlayCircle className="w-5 h-5 text-purple-400" />
            <span className="text-white font-medium">
              Daily Limit: <span className="text-purple-400">0/5</span> videos played{' '}
              <span className="text-emerald-400">(5 remaining)</span>
            </span>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Fast Download */}
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/30 hover:border-blue-500/50 transition-all duration-300 group">
            <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Download className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Fast Download</h3>
            <p className="text-slate-400 text-sm">Download videos at maximum speed with no restrictions</p>
          </div>

          {/* HD Quality */}
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/30 hover:border-purple-500/50 transition-all duration-300 group">
            <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <PlayCircle className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">HD Quality</h3>
            <p className="text-slate-400 text-sm">Stream and download videos in highest quality available</p>
          </div>

          {/* Free Access */}
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/30 hover:border-pink-500/50 transition-all duration-300 group">
            <div className="w-12 h-12 bg-pink-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Free Access</h3>
            <p className="text-slate-400 text-sm">Register for free and unlock unlimited features today</p>
          </div>
        </div>
      </div>
    </div>
  );
}
