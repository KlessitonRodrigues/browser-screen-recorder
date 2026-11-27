'use client';

import Link from 'next/link';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      {/* Navigation */}
      <nav className="navbar fixed top-0 left-0 right-0 z-50 bg-base-100/80 backdrop-blur-md px-6 border-b border-base-300">
        <div className="flex-1">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-primary-content rounded-full" />
            </div>
            <span className="text-lg font-bold">Screen Recorder</span>
          </Link>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#features" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity">Features</a>
          <a href="#how-it-works" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity">How it works</a>
          <a href="#faq" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity">FAQ</a>
          <Link href="/recorder" className="btn btn-primary btn-sm rounded-lg">
            Install app
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="badge badge-outline badge-primary py-3 px-4 gap-2 rounded-full">
            <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-xs font-bold">Works 100% offline</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
            Record your screen.<br />
            <span className="text-primary">No internet required.</span>
          </h1>
          <p className="text-lg opacity-70 max-w-xl leading-relaxed">
            A simple browser screen recorder that keeps your recordings private, on your device. 
            Unlimited recording time, pause when needed, and export as MP4 or GIF.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/recorder" className="btn btn-primary px-8 rounded-xl h-14 text-lg">
              Start recording
            </Link>
            <button className="btn btn-outline px-8 rounded-xl h-14 text-lg border-base-300">
              Install as app
            </button>
          </div>
          <p className="text-sm opacity-50 italic">Free, private and always available offline.</p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl group-hover:bg-primary/20 transition-colors" />
          <div className="relative bg-base-200 border border-base-300 rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-base-300 px-4 py-2 flex items-center gap-2 border-b border-base-300">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-error/50" />
                <div className="w-3 h-3 rounded-full bg-warning/50" />
                <div className="w-3 h-3 rounded-full bg-success/50" />
              </div>
              <div className="flex-1 text-center text-xs opacity-50 font-mono">recording-preview.app</div>
            </div>
            <div className="aspect-video bg-neutral p-4 flex items-center justify-center">
              <div className="w-full h-full bg-neutral-900 rounded-lg flex flex-col relative overflow-hidden">
                <div className="flex-1" />
                <div className="bg-base-300 px-4 py-2 flex items-center justify-between text-xs opacity-70">
                  <span className="badge badge-sm badge-ghost">Recording paused</span>
                  <span className="font-mono">12:48</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold">Everything you need to record</h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            No accounts. No uploads. Just press record and capture your screen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { 
              title: 'Works offline', 
              desc: 'Record without internet. Your video never leaves your device.', 
              icon: 'M12 6v6m0 0v6m0-6H6m6 0h6',
              color: 'bg-primary/10 text-primary'
            },
            { 
              title: 'Install as a web app', 
              desc: 'Add it to your home screen and launch it like any other app.', 
              icon: 'M4 6a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z',
              color: 'bg-success/10 text-success'
            },
            { 
              title: 'Unlimited recording time', 
              desc: 'No time limits and no watermarks. Record as long as you need.', 
              icon: 'M12 8v4l3 2-3 2-3-2 3-2z',
              color: 'bg-warning/10 text-warning'
            },
            { 
              title: 'Save as MP4 or GIF', 
              desc: 'Export high-quality MP4 videos or lightweight GIFs in one click.', 
              icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
              color: 'bg-info/10 text-info'
            },
            { 
              title: 'Pause and resume', 
              desc: 'Stop a recording and continue later without starting over.', 
              icon: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
              color: 'bg-error/10 text-error'
            },
            { 
              title: 'Private by design', 
              desc: 'Everything stays in your browser. We never see your recordings.', 
              icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
              color: 'bg-primary/10 text-primary'
            },
          ].map((feature, i) => (
            <div key={i} className="card bg-base-200 border border-base-300 p-8 rounded-2xl hover:border-primary transition-colors group">
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="opacity-70 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-base-200/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">Record in three simple steps</h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              From opening the app to exporting your video in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: '1', title: 'Choose your screen', desc: 'Pick a tab, window or your entire screen.' },
              { step: '2', title: 'Record and pause', desc: 'Start, pause when needed and resume anytime.' },
              { step: '3', title: 'Save and share', desc: 'Export as MP4 or GIF directly to your device.' },
            ].map((item, i) => (
              <div key={i} className="text-center space-y-6 group">
                <div className="w-16 h-16 bg-primary text-primary-content rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="opacity-70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Formats */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <div className="mb-16 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold">Export in the format you need</h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Share lightweight GIFs or full-quality MP4 videos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card bg-base-200 border border-base-300 p-10 rounded-3xl space-y-6 text-center">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold">MP4</h3>
            <p className="opacity-70 leading-relaxed">High-quality video for presentations, tutorials and sharing.</p>
          </div>
          <div className="card bg-base-200 border border-base-300 p-10 rounded-3xl space-y-6 text-center">
            <div className="w-16 h-16 bg-success/10 text-success rounded-2xl flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold">GIF</h3>
            <p className="opacity-70 leading-relaxed">Short, looping clips perfect for messages and documentation.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto bg-primary text-primary-content rounded-3xl p-12 text-center space-y-8 shadow-2xl">
          <h2 className="text-3xl lg:text-4xl font-bold">Ready to record?</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Open the recorder in your browser and start capturing your screen in seconds.
          </p>
          <Link href="/recorder" className="btn btn-lg bg-base-100 text-primary hover:bg-base-200 px-12 rounded-xl border-none h-16">
            Open recorder
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-base-300 py-16 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
               <div className="w-2 h-2 bg-primary-content rounded-full" />
            </div>
            <span className="font-bold">Screen Recorder</span>
          </div>
          <p className="text-sm opacity-60">A simple, private screen recorder that works offline.</p>
          <p className="text-xs opacity-40">© 2026 Screen Recorder. All rights reserved.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Product</h4>
          <ul className="space-y-2 text-sm opacity-60">
            <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
            <li><a href="#how-it-works" className="hover:text-primary transition-colors">How it works</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm opacity-60">
            <li><a href="#" className="hover:text-primary transition-colors">Installation</a></li>
            <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm opacity-60">
            <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
