'use client';

import { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import html2canvas from 'html2canvas';

export default function Home() {
  const [url, setUrl] = useState('');
  const [qrValue, setQrValue] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [fgColor, setFgColor] = useState('#000000');
  const [size, setSize] = useState(256);
  const [level, setLevel] = useState<'L' | 'M' | 'Q' | 'H'>('H');
  const qrRef = useRef<HTMLDivElement>(null);

  const generateQR = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      setQrValue(url);
      setShowQR(true);
    }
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            QR Code Generator
          </h1>
          <p className="text-xl text-gray-600">
            Create beautiful, personalized QR codes for your links
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Input */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Create Your QR Code
            </h2>

            <form onSubmit={generateQR} className="space-y-6">
              {/* URL Input */}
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

              {/* QR Code Customization */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Customization
                </h3>

                {/* Colors */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="bgColor" className="block text-sm font-medium text-gray-700 mb-2">
                      Background Color
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="bgColor"
                        type="color"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="h-10 w-16 border-2 border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="fgColor" className="block text-sm font-medium text-gray-700 mb-2">
                      QR Code Color
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="fgColor"
                        type="color"
                        value={fgColor}
                        onChange={(e) => setFgColor(e.target.value)}
                        className="h-10 w-16 border-2 border-gray-300 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={fgColor}
                        onChange={(e) => setFgColor(e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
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

                {/* Error Correction Level */}
                <div>
                  <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-2">
                    Error Correction Level
                  </label>
                  <select
                    id="level"
                    value={level}
                    onChange={(e) => setLevel(e.target.value as 'L' | 'M' | 'Q' | 'H')}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                  >
                    <option value="L">Low (7%)</option>
                    <option value="M">Medium (15%)</option>
                    <option value="Q">Quartile (25%)</option>
                    <option value="H">High (30%)</option>
                  </select>
                </div>
              </div>

              {/* Generate Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition duration-200 transform hover:scale-105"
              >
                Generate QR Code
              </button>
            </form>
          </div>

          {/* Right Panel - Preview & Download */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              QR Code Preview
            </h2>

            {showQR && qrValue ? (
              <div className="space-y-6">
                {/* QR Code Display */}
                <div
                  ref={qrRef}
                  className="flex justify-center items-center p-8 bg-gray-50 rounded-lg border-2 border-gray-200"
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

                {/* QR Code Info */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Content:</span> {qrValue}
                  </p>
                </div>

                {/* Download Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => downloadQR('png')}
                    className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition duration-200 flex items-center justify-center gap-2"
                  >
                    ⬇️ Download as PNG
                  </button>
                  <button
                    onClick={() => downloadQR('jpg')}
                    className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition duration-200 flex items-center justify-center gap-2"
                  >
                    ⬇️ Download as JPG
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="w-full bg-purple-600 text-white font-semibold py-2 rounded-lg hover:bg-purple-700 transition duration-200 flex items-center justify-center gap-2"
                  >
                    📋 Copy to Clipboard
                  </button>
                </div>

                {/* Generate New */}
                <button
                  onClick={() => setShowQR(false)}
                  className="w-full bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg hover:bg-gray-400 transition duration-200"
                >
                  Generate Another
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 text-center">
                <div className="text-6xl mb-4">📱</div>
                <p className="text-gray-500 text-lg">
                  Enter a URL and click "Generate QR Code" to see your preview here
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Customize Colors
            </h3>
            <p className="text-gray-600">
              Choose custom foreground and background colors to match your brand
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-3">📏</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Adjust Size
            </h3>
            <p className="text-gray-600">
              Scale your QR code from 128px to 512px for any use case
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-3">⬇️</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Download & Share
            </h3>
            <p className="text-gray-600">
              Export as PNG or JPG, or copy directly to your clipboard
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
