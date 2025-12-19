# 🎨 QR Code Generator Pro

A powerful, modern web application for creating personalized QR codes with advanced customization options, batch generation, and history tracking.

![License](https://img.shields.io/badge/license-MIT-green)
![Built with](https://img.shields.io/badge/built%20with-Next.js%20%2B%20React-blue)

## ✨ Features

### Core Features
- 🎯 **Create Custom QR Codes** - Generate QR codes for any URL or text
- 🎨 **Color Customization** - Personalize with unlimited color combinations
- 📏 **Size Control** - Adjust QR code size from 128px to 512px
- 🛡️ **Error Correction** - Choose from 4 error correction levels (7%-30%)
- ⬇️ **Multiple Export Formats** - Download as PNG or JPG
- 📋 **Clipboard Copy** - Copy QR code images directly to clipboard

### Advanced Features
- 📦 **Batch Generation** - Create multiple QR codes at once from a list of URLs
- 💾 **History Tracking** - Access your last 20 generated QR codes from localStorage
- 🔗 **Shareable Links** - Generate URLs that include all customization parameters
- 🎨 **Color Presets** - 8 built-in color schemes (Classic, Elegant, Ocean, Forest, Sunset, Midnight, Purple Dream, Rose Gold)
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- ⚡ **Real-time Preview** - See changes instantly as you customize

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
```bash
cd c:\Users\GUDU\Documents\qrp
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 How to Use

### Basic QR Code Generation
1. Enter a URL or text in the input field
2. Customize colors, size, and error correction level
3. Click "Generate QR Code" to create your code
4. Download as PNG/JPG or copy to clipboard

### Batch Generation
1. Switch to "Batch" tab
2. Enter multiple URLs (one per line)
3. Click "Generate [N] QR Codes"
4. Files will download automatically

### Using Color Presets
1. Click any preset button under "Quick Presets"
2. Colors will be applied instantly
3. Further customize as needed

### Accessing History
1. Look for "Recent QR Codes" section
2. Click "Show" to reveal history
3. Click any item to restore it with all original settings
4. Click "Clear History" to reset

## 🏗️ Project Structure

```
qrp/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main QR generator component
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles
│   │   └── roadmap/
│   │       └── page.tsx          # Feature roadmap page
│   └── lib/
│       └── qr-utils.ts           # Utility functions and presets
├── public/                        # Static assets
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── next.config.ts                # Next.js config
└── README.md                      # This file
```

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🎨 Customization Options

### Colors
- **Background Color** - Color behind the QR code (default: white)
- **QR Code Color** - Color of the QR code modules (default: black)
- **Quick Presets** - 8 pre-designed color combinations

### Size
- **Range**: 128px to 512px
- **Default**: 256px
- **Adjustable via**: Slider control

### Error Correction
- **L (Low)**: 7% data recovery
- **M (Medium)**: 15% data recovery
- **Q (Quartile)**: 25% data recovery
- **H (High)**: 30% data recovery (recommended)

## 📊 Export Options

### Download Formats
- **PNG** - Lossless, best for images with transparency
- **JPG** - Compressed, smaller file size

### Share Options
- **Copy to Clipboard** - Copy QR code image directly
- **Share Link** - Generate URL with all customization parameters

## 🗺️ Roadmap

### Coming Soon
- 🖼️ Logo/Image Embedding - Add your logo to QR codes
- 🎨 Advanced Styling - Gradients, patterns, rounded corners
- 📊 Analytics - Track QR code scans and visitor data
- 🔌 API Integration - REST API for programmatic generation
- 👥 Team Collaboration - Workspace sharing and permissions

View the full roadmap at [/roadmap](/roadmap)

## 🔧 Technology Stack

- **Framework**: Next.js 16+ with TypeScript
- **UI Framework**: React 19+
- **Styling**: Tailwind CSS
- **QR Generation**: qrcode.react
- **Image Export**: html2canvas
- **Runtime**: Node.js 18+

## 💾 Data Storage

- **History**: Stored in browser's localStorage (last 20 codes)
- **No Server**: All processing happens client-side
- **Privacy**: No data sent to external servers

## 🌐 Browser Support

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

## 💡 Tips & Best Practices

1. **Use High Error Correction** - Allows scanning even if QR code is partially damaged
2. **PNG for Web** - Better quality for digital use
3. **JPG for Print** - Smaller file size for physical media
4. **Test QR Codes** - Scan before sharing to ensure functionality
5. **Contrast Matters** - Ensure good contrast between colors for easy scanning

## 🚀 Performance

- **Fast Generation** - Real-time QR code creation
- **Optimized Images** - Efficient PNG/JPG export
- **Lightweight** - Minimal dependencies
- **No Uploads** - Process stays on your device

## 🔒 Privacy & Security

- ✅ All processing happens locally in your browser
- ✅ No data is stored on servers
- ✅ No tracking or analytics
- ✅ No personal information collected
- ✅ Open source and auditable

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📧 Support

For questions, issues, or suggestions, please open an issue on the project repository.

---

**Happy QR Code Generating! 🎉**

Built with ❤️ using Next.js and React
