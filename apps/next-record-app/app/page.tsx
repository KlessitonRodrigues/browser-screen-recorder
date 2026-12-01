'use client';

import { useLanguage } from '@/src/hooks/hooks.use.language';
import { usePwaInstall } from '@/src/hooks/hooks.use.pwa.install';
import {
  Button,
  Card,
  Column,
  IconProps,
  Icons,
  Page,
  Row,
  Text,
} from '@services/daisy-ui-storybook';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

type Feature = {
  titleKey: string;
  descriptionKey: string;
  icon: IconProps['iconType'];
  iconClassName: string;
};

type Step = {
  number: string;
  titleKey: string;
  descriptionKey: string;
};

type FooterColumn = {
  titleKey: string;
  links: { labelKey: string; href: string }[];
};

const navLinks = [
  { labelKey: 'nav_features', href: '#features' },
  { labelKey: 'nav_how_it_works', href: '#how-it-works' },
];

const features: Feature[] = [
  {
    titleKey: 'feature_offline_title',
    descriptionKey: 'feature_offline_description',
    icon: 'reload',
    iconClassName: 'bg-primary/10 text-primary',
  },
  {
    titleKey: 'feature_install_title',
    descriptionKey: 'feature_install_description',
    icon: 'download',
    iconClassName: 'bg-[#dcfce7] text-[#16a34a]',
  },
  {
    titleKey: 'feature_unlimited_title',
    descriptionKey: 'feature_unlimited_description',
    icon: 'calendar',
    iconClassName: 'bg-[#fef3c7] text-[#d97706]',
  },
  {
    titleKey: 'feature_formats_title',
    descriptionKey: 'feature_formats_description',
    icon: 'play',
    iconClassName: 'bg-[#dbeafe] text-[#2563eb]',
  },
  {
    titleKey: 'feature_pause_title',
    descriptionKey: 'feature_pause_description',
    icon: 'pause',
    iconClassName: 'bg-[#fee2e2] text-[#dc2626]',
  },
  {
    titleKey: 'feature_privacy_title',
    descriptionKey: 'feature_privacy_description',
    icon: 'lock',
    iconClassName: 'bg-primary/10 text-primary',
  },
];

const steps: Step[] = [
  {
    number: '1',
    titleKey: 'step_select_title',
    descriptionKey: 'step_select_description',
  },
  {
    number: '2',
    titleKey: 'step_record_title',
    descriptionKey: 'step_record_description',
  },
  {
    number: '3',
    titleKey: 'step_export_title',
    descriptionKey: 'step_export_description',
  },
];

const footerColumns: FooterColumn[] = [
  {
    titleKey: 'footer_product',
    links: [
      { labelKey: 'footer_features', href: '#features' },
      { labelKey: 'footer_how_it_works', href: '#how-it-works' },
    ],
  },
  {
    titleKey: 'footer_resources',
    links: [
      { labelKey: 'footer_installation', href: '#' },
      { labelKey: 'footer_faq', href: '#faq' },
    ],
  },
  {
    titleKey: 'footer_legal',
    links: [
      { labelKey: 'footer_privacy', href: '#' },
      { labelKey: 'footer_terms', href: '#' },
    ],
  },
];

const LandingPage = () => {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();
  const { canInstall, install } = usePwaInstall();
  const router = useRouter();

  const handleInstall = () => {
    if (!canInstall) {
      router.push('/recorder');
      return;
    }

    void install();
  };

  return (
    <Page className="min-h-screen max-w-none gap-0 bg-base-100 pb-0 text-base-content">
      <section className="w-full bg-base-100 px-4 pt-4">
        <div className="mx-auto w-full max-w-7xl rounded-[2rem] bg-primary px-6 pb-10 md:px-10">
          <nav className="flex flex-wrap items-center justify-between gap-4 py-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-content/90">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <Text bold className="text-primary-content" children={t('app_title')} />
            </Link>

            <Row gap={8} className="hidden w-auto md:flex">
              {navLinks.map(link => (
                <a key={link.labelKey} href={link.href}>
                  <Text size="sm" className="text-primary-content opacity-80 hover:opacity-100">
                    {t(link.labelKey)}
                  </Text>
                </a>
              ))}
            </Row>

            <Row gap={2} className="w-auto">
              <Button
                onClick={toggleLanguage}
                className="flex h-10 items-center gap-2 rounded-full border border-primary-content/60 bg-transparent px-4 text-sm font-semibold text-primary-content hover:bg-primary-content/10"
              >
                <Icons iconType="globe" iconSize="1rem" />
                {language.toUpperCase()}
              </Button>

              <Button
                onClick={handleInstall}
                className="h-10 rounded-full border-none bg-primary-content px-6 text-sm font-semibold text-primary hover:bg-primary-content/90"
              >
                {t('nav_install')}
              </Button>
            </Row>
          </nav>

          <Row responsive="lg" gap={10} flexY="center" className="pt-6">
            <Column flexX="start" gap={6} className="w-full lg:w-1/2">
              <span className="flex w-fit items-center gap-2 rounded-full bg-primary-content/15 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-primary-content/60" />
                <Text size="xs" bold className="text-primary-content" children={t('hero_badge')} />
              </span>

              <Text
                tag="h1"
                bold
                size="4xl"
                className="text-primary-content leading-tight lg:text-5xl"
                children={
                  <>
                    {t('hero_title')}
                    <br />
                    {t('hero_title_highlight')}
                  </>
                }
              />

              <Text
                className="max-w-xl text-lg leading-relaxed text-primary-content opacity-80"
                children={t('hero_description')}
              />

              <Row gap={4} className="w-auto flex-wrap">
                <Link href="/recorder">
                  <Button className="h-14 rounded-xl border-none bg-primary-content px-8 text-base font-semibold text-primary hover:bg-primary-content/90">
                    {t('hero_cta_primary')}
                  </Button>
                </Link>
                <Button
                  onClick={handleInstall}
                  className="h-14 rounded-xl border border-primary-content/60 bg-transparent px-8 text-base font-semibold text-primary-content hover:bg-primary-content/10"
                >
                  {t('hero_cta_secondary')}
                </Button>
              </Row>

              <Text size="sm" className="italic text-primary-content opacity-60">
                {t('hero_note')}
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

                    <Row
                      flexX="between"
                      gap={2}
                      className="rounded-full border border-base-200 px-4 py-2"
                    >
                      <Row gap={2} className="w-auto">
                        <span className="h-2 w-2 rounded-full bg-[#e11d48]" />
                        <Text size="xs" opacity="70" children={t('hero_preview_status')} />
                      </Row>
                      <Text
                        size="xs"
                        bold
                        className="font-mono"
                        children={t('hero_preview_timer')}
                      />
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
          <Text tag="h2" bold size="3xl" className="lg:text-4xl" children={t('features_title')} />
          <Text size="lg" opacity="70" children={t('features_description')} />
        </Column>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map(feature => (
            <Card
              key={feature.titleKey}
              className="rounded-2xl border-base-300 bg-base-100 p-8 text-center transition-colors hover:border-primary"
            >
              <span
                className={`mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.iconClassName}`}
              >
                <Icons iconType={feature.icon} iconSize="1.8rem" />
              </span>
              <Text tag="h3" bold size="xl" className="mb-3" children={t(feature.titleKey)} />
              <Text opacity="70" className="leading-relaxed" children={t(feature.descriptionKey)} />
            </Card>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="w-full px-4 py-4">
        <div className="mx-auto w-full max-w-7xl rounded-[2rem] bg-primary px-6 py-16 md:px-10">
          <Column gap={4} className="mx-auto mb-12 max-w-2xl text-center">
            <Text
              tag="h2"
              bold
              size="3xl"
              className="text-primary-content lg:text-4xl"
              children={t('how_title')}
            />
            <Text
              size="lg"
              className="text-primary-content opacity-80"
              children={t('how_description')}
            />
          </Column>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map(step => (
              <Card
                key={step.number}
                className="rounded-2xl border-none bg-base-100 p-8 text-center"
              >
                <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Text bold size="lg" className="text-primary" children={step.number} />
                </span>
                <Text tag="h3" bold size="xl" className="mb-3" children={t(step.titleKey)} />
                <Text opacity="70" className="leading-relaxed" children={t(step.descriptionKey)} />
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="w-full px-6 py-20">
        <Column gap={4} className="mx-auto mb-14 max-w-2xl text-center">
          <Text tag="h2" bold size="3xl" className="lg:text-4xl" children={t('formats_title')} />
          <Text size="lg" opacity="70" children={t('formats_description')} />
        </Column>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="rounded-2xl border-base-300 bg-base-100 p-10 text-center">
            <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2563eb]">
              <Icons iconType="play" iconSize="2rem" />
            </span>
            <Text tag="h3" bold size="2xl" className="mb-3" children={t('format_mp4_title')} />
            <Text opacity="70" className="leading-relaxed" children={t('format_mp4_description')} />
          </Card>

          <Card className="rounded-2xl border-base-300 bg-base-100 p-10 text-center">
            <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dcfce7] text-[#2563eb]">
              <Icons iconType="play" iconSize="2rem" />
            </span>
            <Text tag="h3" bold size="2xl" className="mb-3" children={t('format_webm_title')} />
            <Text
              opacity="70"
              className="leading-relaxed"
              children={t('format_webm_description')}
            />
          </Card>
        </div>
      </section>

      <section className="w-full px-4 pb-16">
        <div className="mx-auto w-full max-w-5xl rounded-[2rem] bg-gradient-to-br from-primary to-secondary px-6 py-14 text-center shadow-xl">
          <Column gap={6}>
            <Text
              tag="h2"
              bold
              size="3xl"
              className="text-primary-content lg:text-4xl"
              children={t('cta_title')}
            />
            <Text
              size="lg"
              className="mx-auto max-w-2xl text-primary-content opacity-90"
              children={t('cta_description')}
            />
            <Link href="/recorder">
              <Button className="h-14 rounded-xl border-none bg-primary-content px-10 text-base font-semibold text-primary hover:bg-primary-content/90">
                {t('cta_button')}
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
              <Text bold children={t('app_title')} />
            </Row>
            <Text size="sm" opacity="60" children={t('footer_tagline')} />
            <Text size="xs" opacity="40">
              {`© 2026 ${t('app_title')}. ${t('footer_rights')}`}
            </Text>
          </Column>

          {footerColumns.map(column => (
            <Column key={column.titleKey} flexX="start" gap={2} className="w-full">
              <Text bold className="mb-2" children={t(column.titleKey)} />
              {column.links.map(link => (
                <a key={link.labelKey} href={link.href}>
                  <Text
                    size="sm"
                    opacity="60"
                    className="hover:opacity-100"
                    children={t(link.labelKey)}
                  />
                </a>
              ))}
            </Column>
          ))}
        </div>
      </footer>
    </Page>
  );
};

export default LandingPage;
