import Link from 'next/link';

export default function PresetsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-block mb-8 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          ← Back to Generator
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Feature Roadmap
          </h1>
          <p className="text-xl text-gray-600">
            Exciting features coming soon to QR Code Generator Pro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Color Presets */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-4xl mb-4">🎨</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Color Presets</h2>
            <p className="text-gray-600 mb-6">
              8+ beautiful pre-designed color schemes to choose from:
            </p>
            <div className="space-y-3">
              {['Classic', 'Elegant', 'Ocean', 'Forest', 'Sunset', 'Midnight', 'Purple Dream', 'Rose Gold'].map(
                (preset) => (
                  <div key={preset} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-500 rounded"></div>
                    <span className="font-medium text-gray-700">{preset}</span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Logo Embedding */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-4xl mb-4">🖼️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Logo Embedding</h2>
            <p className="text-gray-600 mb-6">
              Upload your logo or image to place in the center of QR codes:
            </p>
            <div className="space-y-3">
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
                <p className="text-sm text-blue-900">✓ Support for PNG, JPG, SVG</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                <p className="text-sm text-green-900">✓ Automatic background removal</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
                <p className="text-sm text-purple-900">✓ Adjustable size and opacity</p>
              </div>
            </div>
          </div>

          {/* Advanced Styling */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-4xl mb-4">✨</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Advanced Styling</h2>
            <p className="text-gray-600 mb-6">
              Take customization to the next level:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Gradient backgrounds
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Pattern fills
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Border styles
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Rounded QR modules
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Custom corner styles
              </li>
            </ul>
          </div>

          {/* Analytics & Tracking */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-4xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Analytics</h2>
            <p className="text-gray-600 mb-6">
              Track QR code performance:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Scan tracking
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Device analytics
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Geographic data
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Time-based stats
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Custom dashboards
              </li>
            </ul>
          </div>

          {/* API Integration */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-4xl mb-4">🔌</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">API & Integration</h2>
            <p className="text-gray-600 mb-6">
              Integrate with your applications:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> REST API
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Webhooks
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Zapier support
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Make.com integration
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Custom plugins
              </li>
            </ul>
          </div>

          {/* Team Collaboration */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-4xl mb-4">👥</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Collaboration</h2>
            <p className="text-gray-600 mb-6">
              Work together seamlessly:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Team projects
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Shared libraries
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Permission management
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Audit logs
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600">→</span> Activity history
              </li>
            </ul>
          </div>
        </div>

        {/* Status Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Current Status</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-green-50 border-l-4 border-green-500 rounded">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-semibold text-green-900">Basic QR Generation</p>
                <p className="text-sm text-green-700">Full support for custom colors, sizes, and error correction</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-green-50 border-l-4 border-green-500 rounded">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-semibold text-green-900">Batch Generation</p>
                <p className="text-sm text-green-700">Generate multiple QR codes from a list of URLs</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-green-50 border-l-4 border-green-500 rounded">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-semibold text-green-900">History Tracking</p>
                <p className="text-sm text-green-700">Access your last 20 generated QR codes</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
              <span className="text-2xl">🚀</span>
              <div>
                <p className="font-semibold text-blue-900">Coming Soon</p>
                <p className="text-sm text-blue-700">Color presets, logo embedding, and advanced styling</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
