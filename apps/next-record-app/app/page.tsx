'use client';

import Link from 'next/link';

import { Button, Card, Column, IconProps, Icons, Page, Row, Text } from '@services/daisy-ui-storybook';

type Feature = {
  title: string;
  description: string;
  icon: IconProps['iconType'];
  iconClassName: string;
};

type Step = {
  number: string;
  title: string;
  description: string;
};

type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
];

const features: Feature[] = [
  {
    title: 'Works offline',
    description: 'Record without internet. Your video never leaves your device.',
    icon: 'reload',
    iconClassName: 'bg-primary/10 text-primary',
  },
  {
    title: 'Install as a web app',
    description: 'Add it to your home screen and launch it like any other app.',
    icon: 'download',
    iconClassName: 'bg-[#dcfce7] text-[#16a34a]',
  },
  {
    title: 'Unlimited recording time',
    description: 'No time limits and no watermarks. Record as long as you need.',
    icon: 'calendar',
    iconClassName: 'bg-[#fef3c7] text-[#d97706]',
  },
  {
    title: 'Save as MP4 or GIF',
    description: 'Export high-quality MP4 videos or lightweight GIFs in one click.',
    icon: 'play',
    iconClassName: 'bg-[#dbeafe] text-[#2563eb]',
  },
  {
    title: 'Pause and resume',
    description: 'Stop a recording and continue later without starting over.',
    icon: 'pause',
    iconClassName: 'bg-[#fee2e2] text-[#dc2626]',
  },
  {
    title: 'Private by design',
    description: 'Everything stays in your browser. We never see your recordings.',
    icon: 'lock',
    iconClassName: 'bg-primary/10 text-primary',
  },
];

const steps: Step[] = [
  {
    number: '1',
    title: 'Choose your screen',
    description: 'Pick a tab, window or your entire screen.',
  },
  {
    number: '2',
    title: 'Record and pause',
    description: 'Start, pause when needed and resume anytime.',
  },
  {
    number: '3',
    title: 'Save and share',
    description: 'Export as MP4 or GIF directly to your device.',
  },
];

const footerColumns: FooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'How it works', href: '#how-it-works' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Installation', href: '#' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
];

const LandingPage = () => (
  <Page className="min-h-screen max-w-none gap-0 bg-base-100 pb-0 text-base-content">
    <section className="w-full bg-base-100 px-4 pt-4">
      <div className="mx-auto w-full max-w-7xl rounded-[2rem] bg-primary px-6 pb-10 md:px-10">
        <nav className="flex flex-wrap items-center justify-between gap-4 py-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-content/90">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            <Text bold className="text-primary-content" children="Screen Recorder" />
          </Link>

          <Row gap={8} className="hidden w-auto md:flex">
            {navLinks.map(link => (
              <a key={link.label} href={link.href}>
                <Text size="sm" className="text-primary-content opacity-80 hover:opacity-100">
                  {link.label}
                </Text>
              </a>
            ))}
          </Row>

          <Link href="/recorder">
            <Button className="h-10 rounded-full border-none bg-primary-content px-6 text-sm font-semibold text-primary hover:bg-primary-content/90">
              Install app
            </Button>
          </Link>
        </nav>

        <Row responsive="lg" gap={10} flexY="center" className="pt-6">
          <Column flexX="start" gap={6} className="w-full lg:w-1/2">
            <span className="flex w-fit items-center gap-2 rounded-full bg-primary-content/15 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-primary-content/60" />
              <Text size="xs" bold className="text-primary-content" children="Works 100% offline" />
            </span>

            <Text
              tag="h1"
              bold
              size="4xl"
              className="text-primary-content leading-tight lg:text-5xl"
              children={
                <>
                  Record your screen.
                  <br />
                  No internet required.
                </>
              }
            />

            <Text
              className="max-w-xl text-lg leading-relaxed text-primary-content opacity-80"
              children="A simple browser screen recorder that keeps your recordings private, on your device. Unlimited recording time, pause when needed, and export as MP4 or GIF."
            />

            <Row gap={4} className="w-auto flex-wrap">
              <Link href="/recorder">
                <Button className="h-14 rounded-xl border-none bg-primary-content px-8 text-base font-semibold text-primary hover:bg-primary-content/90">
                  Start recording
                </Button>
              </Link>
              <Button className="h-14 rounded-xl border border-primary-content/60 bg-transparent px-8 text-base font-semibold text-primary-content hover:bg-primary-content/10">
                Install as app
              </Button>
            </Row>

            <Text size="sm" className="italic text-primary-content opacity-60">
              Free, private and always available offline.
            </Text>
          </Column>

          <div className="w-full lg:w-1/2">
            <div className="w-full rounded-[2rem] bg-primary/10 p-6 md:p-10">
              <div className="overflow-hidden rounded-2xl border border-primary-content/70 bg-primary-content shadow-xl">
                <div className="flex items-center gap-2 border-b border-base-200 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fca5a5]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fcd34d]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#86efac]" />
                </div>

                <div className="space-y-6 p-6">
                  <Row flexX="between" flexY="start" gap={4}>
                    <svg
                      className="h-24 w-1/2 text-primary"
                      viewBox="0 0 200 80"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={4}
                      strokeLinecap="round"
                    >
                      <path d="M4 40c10-30 18 30 28 0s18-30 28 0 18 30 28 0 18-30 28 0 18 30 28 0 18-30 28 0" />
                    </svg>

                    <Column gap={4} className="w-auto">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                        <Icons iconType="user" iconSize="1.6rem" />
                      </span>
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e11d48] text-primary-content">
                        <Icons iconType="stop" iconSize="1.2rem" />
                      </span>
                    </Column>
                  </Row>

                  <Row flexX="between" gap={2} className="rounded-full border border-base-200 px-4 py-2">
                    <Row gap={2} className="w-auto">
                      <span className="h-2 w-2 rounded-full bg-[#e11d48]" />
                      <Text size="xs" opacity="70" children="Recording in progress..." />
                    </Row>
                    <Text size="xs" bold className="font-mono" children="00:12" />
                  </Row>
                </div>
              </div>
            </div>
          </div>
        </Row>
      </div>
    </section>

    <section id="features" className="w-full px-6 py-20">
      <Column gap={4} className="mx-auto mb-14 max-w-2xl text-center">
        <Text tag="h2" bold size="3xl" className="lg:text-4xl" children="Everything you need to record" />
        <Text size="lg" opacity="70" children="No accounts. No uploads. Just press record and capture your screen." />
      </Column>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map(feature => (
          <Card
            key={feature.title}
            className="rounded-2xl border-base-300 bg-base-100 p-8 text-center transition-colors hover:border-primary"
          >
            <span
              className={`mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.iconClassName}`}
            >
              <Icons iconType={feature.icon} iconSize="1.8rem" />
            </span>
            <Text tag="h3" bold size="xl" className="mb-3" children={feature.title} />
            <Text opacity="70" className="leading-relaxed" children={feature.description} />
          </Card>
        ))}
      </div>
    </section>

    <section id="how-it-works" className="w-full px-4 py-4">
      <div className="mx-auto w-full max-w-7xl rounded-[2rem] bg-primary px-6 py-16 md:px-10">
        <Column gap={4} className="mx-auto mb-12 max-w-2xl text-center">
          <Text tag="h2" bold size="3xl" className="text-primary-content lg:text-4xl" children="Record in three simple steps" />
          <Text size="lg" className="text-primary-content opacity-80" children="From opening the app to exporting your video in under a minute." />
        </Column>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map(step => (
            <Card key={step.number} className="rounded-2xl border-none bg-base-100 p-8 text-center">
              <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Text bold size="lg" className="text-primary" children={step.number} />
              </span>
              <Text tag="h3" bold size="xl" className="mb-3" children={step.title} />
              <Text opacity="70" className="leading-relaxed" children={step.description} />
            </Card>
          ))}
        </div>
      </div>
    </section>

    <section id="faq" className="w-full px-6 py-20">
      <Column gap={4} className="mx-auto mb-14 max-w-2xl text-center">
        <Text tag="h2" bold size="3xl" className="lg:text-4xl" children="Export in the format you need" />
        <Text size="lg" opacity="70" children="Share lightweight GIFs or full-quality MP4 videos." />
      </Column>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="rounded-2xl border-base-300 bg-base-100 p-10 text-center">
          <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2563eb]">
            <Icons iconType="play" iconSize="2rem" />
          </span>
          <Text tag="h3" bold size="2xl" className="mb-3" children="MP4" />
          <Text opacity="70" className="leading-relaxed" children="High-quality video for presentations, tutorials and sharing." />
        </Card>

        <Card className="rounded-2xl border-base-300 bg-base-100 p-10 text-center">
          <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dcfce7]">
            <Text bold size="xl" className="text-[#16a34a]" children="GIF" />
          </span>
          <Text tag="h3" bold size="2xl" className="mb-3" children="GIF" />
          <Text opacity="70" className="leading-relaxed" children="Short, looping clips perfect for messages and documentation." />
        </Card>
      </div>
    </section>

    <section className="w-full px-4 pb-16">
      <div className="mx-auto w-full max-w-5xl rounded-[2rem] bg-gradient-to-br from-primary to-secondary px-6 py-14 text-center shadow-xl">
        <Column gap={6}>
          <Text tag="h2" bold size="3xl" className="text-primary-content lg:text-4xl" children="Ready to record?" />
          <Text size="lg" className="mx-auto max-w-2xl text-primary-content opacity-90" children="Open the recorder in your browser and start capturing your screen in seconds." />
          <Link href="/recorder">
            <Button className="h-14 rounded-xl border-none bg-primary-content px-10 text-base font-semibold text-primary hover:bg-primary-content/90">
              Open recorder
            </Button>
          </Link>
        </Column>
      </div>
    </section>

    <footer className="w-full border-t border-base-300 px-6 py-14">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <Column flexX="start" gap={3} className="w-full">
          <Row gap={2} className="w-auto">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <span className="h-2 w-2 rounded-full bg-primary-content" />
            </span>
            <Text bold children="Screen Recorder" />
          </Row>
          <Text size="sm" opacity="60" children="A simple, private screen recorder that works offline." />
          <Text size="xs" opacity="40" children="© 2026 Screen Recorder. All rights reserved." />
        </Column>

        {footerColumns.map(column => (
          <Column key={column.title} flexX="start" gap={2} className="w-full">
            <Text bold className="mb-2" children={column.title} />
            {column.links.map(link => (
              <a key={link.label} href={link.href}>
                <Text size="sm" opacity="60" className="hover:opacity-100" children={link.label} />
              </a>
            ))}
          </Column>
        ))}
      </div>
    </footer>
  </Page>
);

export default LandingPage;
