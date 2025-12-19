'use client';

import { useState, useRef, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import html2canvas from 'html2canvas';
import { QR_PRESETS } from '@/lib/qr-utils';

interface HistoryItem {
  id: string;
  value: string;
  timestamp: number;
  colors: { bg: string; fg: string };
  size: number;
}

export default function Home() {
  const [url, setUrl] = useState('');
  const [qrValue, setQrValue] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [fgColor, setFgColor] = useState('#000000');
  const [size, setSize] = useState(256);
  const [level, setLevel] = useState<'L' | 'M' | 'Q' | 'H'>('H');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [batchMode, setBatchMode] = useState(false);
  const [batchUrls, setBatchUrls] = useState('');
  const [activeTab, setActiveTab] = useState<'basic' | 'batch'>('basic');
  const qrRef = useRef<HTMLDivElement>(null);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('qr_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to load history:', err);
      }
    }
  }, []);

  const generateQR = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      setQrValue(url);
      setShowQR(true);
      addToHistory(url);
    }
  };

  const addToHistory = (value: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      value,
      timestamp: Date.now(),
      colors: { bg: bgColor, fg: fgColor },
      size,
    };

    setHistory((prev) => {
      const updated = [newItem, ...prev];
      localStorage.setItem('qr_history', JSON.stringify(updated.slice(0, 20)));
      return updated.slice(0, 20);
    });
  };

  const restoreFromHistory = (item: HistoryItem) => {
    setUrl(item.value);
    setBgColor(item.colors.bg);
    setFgColor(item.colors.fg);
    setSize(item.size);
    setQrValue(item.value);
    setShowQR(true);
    setShowHistory(false);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('qr_history');
  };

  const downloadQR = async (format: 'png' | 'jpg') => {
    if (!qrRef.current) return;

    try {
      const canvas = await html2canvas(qrRef.current, {
        backgroundColor: null,
        scale: 2,
      });

      const link = document.createElement('a');
      link.href = canvas.toDataURL(`image/${format}`);
      link.download = `qr-code-${new Date().getTime()}.${format}`;
      link.click();
    } catch (err) {
      console.error('Failed to download QR code:', err);
    }
  };

  const copyToClipboard = async () => {
    if (!qrRef.current) return;

    try {
      const canvas = await html2canvas(qrRef.current, {
        backgroundColor: null,
        scale: 2,
      });

      canvas.toBlob((blob) => {
        if (blob) {
          navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob }),
          ]);
          alert('QR Code copied to clipboard!');
        }
      });
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const generateBatchQRs = async () => {
    const urls = batchUrls
      .split('\n')
      .map((u) => u.trim())
      .filter((u) => u);

    if (urls.length === 0) {
      alert('Please enter at least one URL');
      return;
    }

    alert(`Generating ${urls.length} QR codes. Files will download automatically.`);

    for (const batchUrl of urls) {
      // Create temporary element
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      document.body.appendChild(tempDiv);

      // Use setTimeout to allow rendering
      await new Promise((resolve) => {
        setTimeout(async () => {
          try {
            const canvas = await html2canvas(tempDiv, {
              backgroundColor: null,
              scale: 2,
            });

            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = `qr-${batchUrl.replace(/[^a-z0-9]/gi, '_')}-${Date.now()}.png`;
            link.click();
          } catch (err) {
            console.error('Failed to download batch QR:', err);
          }

          document.body.removeChild(tempDiv);
          resolve(null);
        }, 100);
      });

      await new Promise((resolve) => setTimeout(resolve, 800));
    }
  };

  const copyShareLink = () => {
    const encodedUrl = encodeURIComponent(qrValue);
    const shareUrl = `${window.location.origin}?qr=${encodedUrl}&bg=${bgColor.slice(1)}&fg=${fgColor.slice(1)}&size=${size}`;
    navigator.clipboard.writeText(shareUrl);
    alert('Share link copied to clipboard!');
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            QR Code Generator Pro
          </h1>
          <p className="text-xl text-gray-600">
            Create stunning, personalized QR codes instantly
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Input */}
          <div className="lg:col-span-1 space-y-8">
            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex gap-2 mb-6 border-b-2 border-gray-200">
                <button
                  onClick={() => setActiveTab('basic')}
                  className={`pb-3 px-4 font-semibold transition ${
                    activeTab === 'basic'
                      ? 'text-indigo-600 border-b-2 border-indigo-600 -mb-2'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  ✨ Basic
                </button>
                <button
                  onClick={() => setActiveTab('batch')}
                  className={`pb-3 px-4 font-semibold transition ${
                    activeTab === 'batch'
                      ? 'text-indigo-600 border-b-2 border-indigo-600 -mb-2'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  📦 Batch
                </button>
              </div>

              {/* Basic Mode */}
              {activeTab === 'basic' && (
                <form onSubmit={generateQR} className="space-y-6">
                  <div>
                    <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
                      URL or Text
                    </label>
                    <input
                      id="url"
                      type="text"
                      placeholder="https://example.com"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">🎨 Customization</h3>

                    {/* Color Presets */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quick Presets
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {QR_PRESETS.slice(0, 4).map((preset) => (
                          <button
                            key={preset.name}
                            type="button"
                            onClick={() => {
                              setBgColor(preset.bgColor);
                              setFgColor(preset.fgColor);
                            }}
                            className="p-2 rounded-lg border-2 border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition text-sm font-medium text-gray-700"
                          >
                            <div className="flex items-center gap-2 justify-center">
                              <div
                                className="w-4 h-4 rounded border"
                                style={{
                                  backgroundColor: preset.bgColor,
                                  borderColor: preset.fgColor,
                                }}
                              />
                              {preset.name}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Colors */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="bgColor" className="block text-sm font-medium text-gray-700 mb-2">
                          Background
                        </label>
                        <div className="flex gap-2">
                          <input
                            id="bgColor"
                            type="color"
                            value={bgColor}
                            onChange={(e) => setBgColor(e.target.value)}
                            className="h-10 w-14 border-2 border-gray-300 rounded cursor-pointer"
                          />
                          <input
                            type="text"
                            value={bgColor}
                            onChange={(e) => setBgColor(e.target.value)}
                            className="flex-1 px-2 py-2 border border-gray-300 rounded text-sm font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="fgColor" className="block text-sm font-medium text-gray-700 mb-2">
                          QR Code
                        </label>
                        <div className="flex gap-2">
                          <input
                            id="fgColor"
                            type="color"
                            value={fgColor}
                            onChange={(e) => setFgColor(e.target.value)}
                            className="h-10 w-14 border-2 border-gray-300 rounded cursor-pointer"
                          />
                          <input
                            type="text"
                            value={fgColor}
                            onChange={(e) => setFgColor(e.target.value)}
                            className="flex-1 px-2 py-2 border border-gray-300 rounded text-sm font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Size */}
                    <div className="mb-4">
                      <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-2">
                        Size: {size}px
                      </label>
                      <input
                        id="size"
                        type="range"
                        min="128"
                        max="512"
                        step="32"
                        value={size}
                        onChange={(e) => setSize(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Error Correction */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Error Correction Level
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {(['L', 'M', 'Q', 'H'] as const).map((lvl) => {
                          const labels = { L: '7%', M: '15%', Q: '25%', H: '30%' };
                          const descriptions = {
                            L: 'Low',
                            M: 'Medium',
                            Q: 'Quartile',
                            H: 'High',
                          };
                          return (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setLevel(lvl)}
                              className={`py-2 px-3 rounded-lg font-medium transition ${
                                level === lvl
                                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                              title={descriptions[lvl]}
                            >
                              <div className="text-sm font-bold">{lvl}</div>
                              <div className="text-xs">{labels[lvl]}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition duration-200 transform hover:scale-105 shadow-lg"
                  >
                    Generate QR Code
                  </button>
                </form>
              )}

              {/* Batch Mode */}
              {activeTab === 'batch' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    generateBatchQRs();
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label htmlFor="batchUrls" className="block text-sm font-medium text-gray-700 mb-2">
                      URLs (one per line)
                    </label>
                    <textarea
                      id="batchUrls"
                      value={batchUrls}
                      onChange={(e) => setBatchUrls(e.target.value)}
                      placeholder="https://example.com&#10;https://another.com&#10;https://third.com"
                      rows={6}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 font-mono text-sm"
                    />
                  </div>
                  <p className="text-sm text-gray-600">
                    📝 Enter multiple URLs (one per line) to generate QR codes in batch
                  </p>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold py-3 rounded-lg hover:from-green-700 hover:to-emerald-700 transition duration-200 shadow-lg"
                  >
                    Generate {batchUrls.split('\n').filter((u) => u.trim()).length} QR Codes
                  </button>
                </form>
              )}
            </div>

            {/* History */}
            {history.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">📋 Recent QR Codes</h3>
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    {showHistory ? 'Hide' : 'Show'}
                  </button>
                </div>

                {showHistory && (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {history.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => restoreFromHistory(item)}
                        className="w-full text-left p-3 bg-gray-50 hover:bg-indigo-50 rounded-lg transition border border-gray-200 hover:border-indigo-300"
                      >
                        <p className="text-sm font-mono text-gray-800 truncate">{item.value}</p>
                        <p className="text-xs text-gray-500">{formatDate(item.timestamp)}</p>
                      </button>
                    ))}
                  </div>
                )}

                {showHistory && (
                  <button
                    onClick={clearHistory}
                    className="w-full mt-4 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-medium text-sm"
                  >
                    Clear History
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:col-span-2 space-y-8">
            {/* Preview Card */}
            <div className="bg-white rounded-2xl shadow-xl p-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">👀 QR Preview</h2>

              {showQR && qrValue ? (
                <div className="space-y-8">
                  {/* QR Code Display */}
                  <div className="flex justify-center">
                    <div
                      ref={qrRef}
                      className="flex justify-center items-center p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border-2 border-gray-200 shadow-inner"
                    >
                      <QRCodeCanvas
                        value={qrValue}
                        size={size}
                        bgColor={bgColor}
                        fgColor={fgColor}
                        level={level}
                        includeMargin={true}
                      />
                    </div>
                  </div>

                  {/* QR Info */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-6 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold block text-gray-900 mb-2">Content:</span>
                      <code className="bg-white px-3 py-2 rounded block overflow-auto text-xs text-indigo-600">
                        {qrValue}
                      </code>
                    </p>
                  </div>

                  {/* Download & Share Buttons */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => downloadQR('png')}
                      className="bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition duration-200 flex items-center justify-center gap-2 shadow-lg"
                    >
                      ⬇️ Download PNG
                    </button>
                    <button
                      onClick={() => downloadQR('jpg')}
                      className="bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition duration-200 flex items-center justify-center gap-2 shadow-lg"
                    >
                      ⬇️ Download JPG
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className="bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition duration-200 flex items-center justify-center gap-2 shadow-lg"
                    >
                      📋 Copy Image
                    </button>
                    <button
                      onClick={copyShareLink}
                      className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center gap-2 shadow-lg"
                    >
                      🔗 Share Link
                    </button>
                  </div>

                  {/* Generate Another */}
                  <button
                    onClick={() => setShowQR(false)}
                    className="w-full bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg hover:bg-gray-400 transition"
                  >
                    Generate Another
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="text-7xl mb-6 animate-bounce">📱</div>
                  <p className="text-gray-600 text-lg max-w-sm">
                    Enter a URL and click "Generate QR Code" to see your personalized QR code here
                  </p>
                </div>
              )}
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="text-3xl mb-2">🎨</div>
                <h3 className="font-bold text-gray-900 mb-1">8 Presets</h3>
                <p className="text-gray-600 text-xs">Color combinations</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="text-3xl mb-2">📏</div>
                <h3 className="font-bold text-gray-900 mb-1">Flexible Size</h3>
                <p className="text-gray-600 text-xs">128px to 512px</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="text-3xl mb-2">📦</div>
                <h3 className="font-bold text-gray-900 mb-1">Batch Mode</h3>
                <p className="text-gray-600 text-xs">Multiple at once</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="text-3xl mb-2">📋</div>
                <h3 className="font-bold text-gray-900 mb-1">History</h3>
                <p className="text-gray-600 text-xs">Last 20 codes</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="text-3xl mb-2">⬇️</div>
                <h3 className="font-bold text-gray-900 mb-1">Export</h3>
                <p className="text-gray-600 text-xs">PNG & JPG</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="text-3xl mb-2">🔗</div>
                <h3 className="font-bold text-gray-900 mb-1">Share</h3>
                <p className="text-gray-600 text-xs">Via URL link</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="text-3xl mb-2">🛡️</div>
                <h3 className="font-bold text-gray-900 mb-1">4 Levels</h3>
                <p className="text-gray-600 text-xs">Error correction</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
                <div className="text-3xl mb-2">📱</div>
                <h3 className="font-bold text-gray-900 mb-1">Responsive</h3>
                <p className="text-gray-600 text-xs">All devices</p>
              </div>
            </div>
          </div>
        </div>

        {/* Developer Footer */}
        <div className="fixed bottom-6 right-6 z-50">
          <a
            href="https://github.com/Rahul90-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-full hover:from-gray-900 hover:to-black transition duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            title="Developer GitHub Profile"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <span className="text-sm font-medium">Rahul90-lab</span>
          </a>
        </div>
      </div>
    </div>
  );
}
