import { useEffect, useRef, useState } from 'react';
import {
  IconBarcode,
  IconBuildingWarehouse,
  IconChartBar,
  IconChevronDown,
  IconChecklist,
  IconClipboardData,
  IconDeviceDesktopAnalytics,
  IconFileAnalytics,
  IconLayoutGrid,
  IconMail,
  IconMapPin,
  IconPhone,
  IconRoute,
  IconSchool,
  IconSettingsAutomation,
  IconShieldCheck,
  IconSparkles,
  IconTruckDelivery,
} from '@tabler/icons-react';

type Lang = 'ru' | 'uz' | 'en';
type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

const languages: { code: Lang; label: string; flag: string }[] = [
  { code: 'ru', label: 'RU', flag: '🇷🇺' },
  { code: 'uz', label: 'UZ', flag: '🇺🇿' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
];

const serviceIcons = [
  IconClipboardData,
  IconBuildingWarehouse,
  IconRoute,
  IconSettingsAutomation,
  IconSchool,
  IconLayoutGrid,
];

const benefitIcons = [IconChecklist, IconBarcode, IconFileAnalytics, IconTruckDelivery];
const processIcons = [
  IconDeviceDesktopAnalytics,
  IconClipboardData,
  IconBarcode,
  IconChartBar,
  IconShieldCheck,
];

const copy = {
  ru: {
    nav: ['Услуги', 'Odoo', 'Процесс', 'Контакты'],
    heroEyebrow: 'odoo.inventory.uz',
    heroTitle: 'От аудита склада до автоматизации Odoo ERP.',
    heroLead:
      'Inventory.uz проводит инвентаризацию складов, аудит процессов, WMS/ERP интеграцию и контроль остатков через Odoo по всему Узбекистану.',
    partnerText: 'Inventory.uz и Odoo работают вместе для автоматизации складов в Узбекистане',
    primaryCta: 'Получить консультацию',
    secondaryCta: 'Посмотреть услуги',
    trust: [
      'Официальная работа и стандарты',
      'Инвентаризация без остановки бизнеса',
      'Прозрачная смета без скрытых затрат',
      'Пост-поддержка после результата',
    ],
    stats: [
      ['10+ лет', 'опыта в складах'],
      ['1 час', 'ответ в рабочее время'],
      ['UZ', 'по всему Узбекистану'],
    ],
    servicesKicker: 'Услуги',
    servicesTitle: 'Услуги Inventory.uz становятся сильнее с Odoo.',
    servicesLead:
      'Сначала фиксируем реальное состояние склада, затем наводим порядок в процессах и закрепляем результат через Odoo/WMS автоматизацию.',
    services: [
      ['Инвентаризация складов', 'Stock count', 'Проверяем фактические остатки, сверяем с учетной системой, выявляем недостачи, излишки и пересортицу, готовим итоговый отчет.'],
      ['Аудит складских процессов', 'Warehouse audit', 'Диагностируем приемку, хранение, комплектацию, отгрузку, SKU-учет и адресное хранение, находим причины потерь.'],
      ['Оптимизация и внедрение', 'Process design', 'Перестраиваем зоны, стеллажи, маршруты, picking-правила и barcode-процессы, чтобы снизить время и ошибки.'],
      ['WMS и ERP интеграция', 'Automation', 'Настраиваем WMS/Odoo модули, синхронизируем остатки, движения, продажи, закупки и бухгалтерию.'],
      ['Обучение и сопровождение', 'Enablement', 'Готовим инструкции, обучаем складских сотрудников, контролируем KPI и поддерживаем после запуска.'],
      ['Стеллажи и адресное хранение', 'Layout', 'Помогаем спланировать зоны, стеллажи и ячейки так, чтобы склад был готов к точному учету и сканированию.'],
    ],
    odooKicker: 'Партнерство с Odoo',
    odooTitle: 'Результат инвентаризации превращаем в управляемую систему Odoo.',
    odooLead:
      'Через модули Odoo Inventory, Barcode, Sales, Purchase и Accounting переводим складской учет из разовой проверки в постоянный контроль.',
    odooCta: 'Демо по Odoo',
    benefits: [
      'Сверка фактических остатков с модулем Odoo Inventory',
      'Быстрая инвентаризация через barcode/QR',
      'Прозрачные отчеты по недостачам, излишкам и движениям',
      'Единый ERP-поток с Sales, Purchase и Accounting',
    ],
    processKicker: 'Как работаем',
    processTitle: 'Проверка, отчет и автоматизация в одной методологии.',
    process: [
      ['Диагностика и бриф', 'Определяем состояние склада, SKU, филиалы, учетную систему и ключевые проблемные зоны.'],
      ['План и смета', 'Готовим пошаговый план по инвентаризации, аудиту, настройке Odoo/WMS и обучению.'],
      ['Инвентаризация / аудит', 'Команда выезжает на объект, проводит подсчет, сверку, наблюдение процессов и фиксацию доказательств.'],
      ['Отчет и рекомендации', 'Передаем отчет по расхождениям, системным ошибкам, KPI и конкретным мерам улучшения.'],
      ['Support и контроль', 'Следим за работой Odoo/WMS процессов, обучаем сотрудников и закрепляем результат.'],
    ],
    resultKicker: 'Результат',
    resultTitle: 'Порядок на складе, точность в учете, управление в Odoo.',
    contactKicker: 'Контакты',
    contactTitle: 'Посмотрим состояние склада и предложим правильный путь.',
    contactLead:
      'Ответим в течение 1 часа в рабочее время. Можно связаться через Telegram, телефон или email.',
    formName: 'Имя',
    formNamePlaceholder: 'Например, Javohir',
    formPhone: 'Телефон',
    formComment: 'Комментарий',
    formCommentPlaceholder: 'Что нужно сделать по складу?',
    formSubmit: 'Оставить заявку',
    formSending: 'Отправляем...',
    formSuccess: 'Заявка отправлена. Мы скоро свяжемся.',
    formError: 'Не получилось отправить заявку. Попробуйте еще раз.',
    footerText: 'Инвентаризация, аудит, WMS/ERP и интеграция Odoo.',
    visual: {
      top: 'Odoo Inventory / Audit board',
      location: 'Склад в Ташкенте',
      title: 'Сверка остатков',
      sync: 'Odoo Sync',
      kpis: [['Проверено SKU', '4,820'], ['Точность', '99.4%'], ['Расхождения', '12']],
      activity: 'Активность аудита',
      lines: ['ячейка A-12 посчитана', 'WH/IN/1842 сверено с Odoo', '248 SKU через barcode'],
      report: 'Отчет',
      ready: 'Готов',
      variance: 'Недостача / излишек',
    },
  },
  uz: {
    nav: ['Xizmatlar', 'Odoo', 'Jarayon', 'Aloqa'],
    heroEyebrow: 'odoo.inventory.uz',
    heroTitle: 'Ombor auditidan Odoo ERP avtomatlashtirishgacha.',
    heroLead:
      'Inventory.uz ombor inventarizatsiyasi, sklad auditi, WMS/ERP integratsiya va Odoo orqali qoldiq nazoratini O‘zbekiston bo‘ylab joriy qiladi.',
    partnerText: 'Inventory.uz va Odoo O‘zbekistondagi omborlarni avtomatlashtirish uchun hamkorlik qiladi',
    primaryCta: 'Konsultatsiya olish',
    secondaryCta: 'Xizmatlarni ko‘rish',
    trust: [
      'Rasmiy ishlash va standartlarga rioya',
      'Biznesni to‘xtatmasdan inventarizatsiya',
      'Shaffof smeta va yashirin xarajatlarsiz narx',
      'Natija bo‘yicha post-support',
    ],
    stats: [
      ['10+ yil', 'ombor tajribasi'],
      ['1 soat', 'ish vaqtida javob'],
      ['UZ', 'butun O‘zbekiston'],
    ],
    servicesKicker: 'Xizmatlar',
    servicesTitle: 'Inventory.uz qiladigan ishlar endi Odoo bilan kuchayadi.',
    servicesLead:
      'Avval ombordagi real holatni aniqlaymiz, keyin jarayonni to‘g‘rilab, avtomatlashtirishni Odoo/WMS orqali mustahkamlaymiz.',
    services: [
      ['Ombor inventarizatsiyasi', 'Stock count', 'Fakt qoldiqlarni sanaymiz, учетdagi ma’lumot bilan solishtiramiz, недостача, излишек va пересортица bo‘yicha yakuniy hisobot beramiz.'],
      ['Sklad jarayonlari auditi', 'Warehouse audit', 'Qabul, saqlash, komplektatsiya, отгрузка, SKU hisobi va adresli saqlashdagi yo‘qotish sabablarini topamiz.'],
      ['Optimizatsiya va внедрение', 'Process design', 'Zonalar, стеллаж, marshrutlar, picking qoidalari va barcode oqimlarini qayta tuzib, vaqt va xatolarni kamaytiramiz.'],
      ['WMS va ERP integratsiya', 'Automation', 'WMS/Odoo modullarini sozlaymiz, qoldiq, harakat, purchase, sales va accounting ma’lumotlarini sinxron qilamiz.'],
      ['Trening va support', 'Enablement', 'Ombor xodimlari uchun instruktsiya, trening, KPI nazorati va ishga tushirilgandan keyingi supportni olib boramiz.'],
      ['Stеллаж va adresli saqlash', 'Layout', 'Ombor maydoni, стеллаж joylashuvi va ячейка tizimini inventarizatsiya hamda skanerlashga tayyorlaymiz.'],
    ],
    odooKicker: 'Odoo hamkorligi',
    odooTitle: 'Inventarizatsiya natijasini Odoo’da boshqariladigan tizimga aylantiramiz.',
    odooLead:
      'Odoo Inventory, Barcode, Sales, Purchase va Accounting modullari orqali ombor hisobini bir martalik tekshiruvdan doimiy nazoratga olib chiqamiz.',
    odooCta: 'Odoo bo‘yicha demo',
    benefits: [
      'Fakt qoldiqni Odoo Inventory moduli bilan сверка qilish',
      'Barcode/QR orqali tezkor inventarizatsiya jarayoni',
      'Недостача, излишек va movement bo‘yicha shaffof hisobot',
      'Sales, Purchase va Accounting bilan yagona ERP oqimi',
    ],
    processKicker: 'Qanday ishlaymiz',
    processTitle: 'Tekshiruv, hisobot va avtomatlashtirish bitta metodologiyada.',
    process: [
      ['Diagnostika va brif', 'Ombor holati, SKU, filiallar, mavjud учет tizimi va og‘riqli nuqtalarni aniqlaymiz.'],
      ['Plan va smeta', 'Inventarizatsiya, audit, Odoo/WMS sozlash va trening bo‘yicha bosqichma-bosqich reja tuzamiz.'],
      ['Inventarizatsiya / audit', 'Jamoa joyiga chiqadi, sanash, сверка, jarayon kuzatuvi va dalillarni hujjatlashtiradi.'],
      ['Hisobot va tavsiyalar', 'Qoldiq farqlari, tizimli xatolar, KPI va yaxshilash choralari bo‘yicha aniq report topshiramiz.'],
      ['Support va nazorat', 'Odoo/WMS jarayonlari ishlashini kuzatamiz, xodimlarni o‘rgatamiz va natijani mustahkamlaymiz.'],
    ],
    resultKicker: 'Natija',
    resultTitle: 'Omborda tartib, учетda aniqlik, Odoo’da boshqaruv.',
    contactKicker: 'Aloqa',
    contactTitle: 'Sklad holatini ko‘rib, eng to‘g‘ri yo‘lni aytamiz.',
    contactLead:
      'Ish vaqtida 1 soat ichida javob beramiz. Telegram, telefon yoki email orqali bog‘lanishingiz mumkin.',
    formName: 'Ismingiz',
    formNamePlaceholder: 'Masalan, Javohir',
    formPhone: 'Telefon',
    formComment: 'Kommentariya',
    formCommentPlaceholder: 'Ombor bo‘yicha nima qilish kerak?',
    formSubmit: 'Ariza qoldirish',
    formSending: 'Yuborilmoqda...',
    formSuccess: 'Ariza yuborildi. Tez orada bog‘lanamiz.',
    formError: 'Ariza yuborilmadi. Qayta urinib ko‘ring.',
    footerText: 'Inventarizatsiya, audit, WMS/ERP va Odoo integratsiya.',
    visual: {
      top: 'Odoo Inventory / Audit board',
      location: 'Toshkent warehouse',
      title: 'Stock reconciliation',
      sync: 'Odoo Sync',
      kpis: [['SKU checked', '4,820'], ['Accuracy', '99.4%'], ['Variance', '12']],
      activity: 'Audit activity',
      lines: ['A-12 ячейка sanaldi', 'WH/IN/1842 Odoo bilan сверка', 'Barcode orqali 248 SKU'],
      report: 'Report',
      ready: 'Ready',
      variance: 'Недостача / излишек',
    },
  },
  en: {
    nav: ['Services', 'Odoo', 'Process', 'Contact'],
    heroEyebrow: 'odoo.inventory.uz',
    heroTitle: 'From warehouse audit to Odoo ERP automation.',
    heroLead:
      'Inventory.uz delivers stock counts, warehouse process audits, WMS/ERP integration, and Odoo-based inventory control across Uzbekistan.',
    partnerText: 'Inventory.uz and Odoo work together to automate warehouses in Uzbekistan',
    primaryCta: 'Get consultation',
    secondaryCta: 'View services',
    trust: [
      'Official work and clear standards',
      'Inventory counts without stopping business',
      'Transparent estimate with no hidden costs',
      'Post-launch support after delivery',
    ],
    stats: [
      ['10+ yrs', 'warehouse expertise'],
      ['1 hour', 'response during worktime'],
      ['UZ', 'across Uzbekistan'],
    ],
    servicesKicker: 'Services',
    servicesTitle: 'Inventory.uz services become stronger with Odoo.',
    servicesLead:
      'We first capture the real warehouse state, then improve the process and lock the result into Odoo/WMS automation.',
    services: [
      ['Warehouse inventory count', 'Stock count', 'We count actual stock, reconcile it with accounting data, identify shortages, surplus and mismatches, then prepare the final report.'],
      ['Warehouse process audit', 'Warehouse audit', 'We diagnose receiving, storage, picking, dispatch, SKU accounting and bin-location processes to find loss drivers.'],
      ['Optimization and rollout', 'Process design', 'We redesign zones, racks, routes, picking rules and barcode flows to reduce time and errors.'],
      ['WMS and ERP integration', 'Automation', 'We configure WMS/Odoo modules and synchronize stock, movements, sales, purchases and accounting data.'],
      ['Training and support', 'Enablement', 'We prepare instructions, train warehouse teams, monitor KPIs and support the team after launch.'],
      ['Racking and address storage', 'Layout', 'We help plan warehouse zones, racks and bin locations so the warehouse is ready for accurate counting and scanning.'],
    ],
    odooKicker: 'Odoo partnership',
    odooTitle: 'We turn inventory count results into a managed Odoo system.',
    odooLead:
      'With Odoo Inventory, Barcode, Sales, Purchase and Accounting modules, warehouse accounting moves from a one-time check to continuous control.',
    odooCta: 'Odoo demo',
    benefits: [
      'Reconcile actual stock with Odoo Inventory',
      'Fast inventory count through barcode/QR',
      'Transparent shortage, surplus and movement reports',
      'Unified ERP flow with Sales, Purchase and Accounting',
    ],
    processKicker: 'How we work',
    processTitle: 'Audit, reporting and automation in one methodology.',
    process: [
      ['Diagnostics and brief', 'We define the warehouse state, SKU structure, branches, accounting system and key pain points.'],
      ['Plan and estimate', 'We prepare a step-by-step plan for counting, audit, Odoo/WMS setup and training.'],
      ['Inventory / audit', 'The team visits the site, performs counting, reconciliation, process observation and evidence capture.'],
      ['Report and recommendations', 'We deliver a report on variances, systemic errors, KPIs and concrete improvement steps.'],
      ['Support and control', 'We monitor Odoo/WMS process adoption, train staff and reinforce the result.'],
    ],
    resultKicker: 'Outcome',
    resultTitle: 'Order in the warehouse, accuracy in accounting, control in Odoo.',
    contactKicker: 'Contact',
    contactTitle: 'We review your warehouse state and suggest the right path.',
    contactLead:
      'We respond within 1 hour during business hours. You can contact us by Telegram, phone or email.',
    formName: 'Name',
    formNamePlaceholder: 'For example, Javohir',
    formPhone: 'Phone',
    formComment: 'Comment',
    formCommentPlaceholder: 'What should we do for your warehouse?',
    formSubmit: 'Submit request',
    formSending: 'Sending...',
    formSuccess: 'Request sent. We will contact you soon.',
    formError: 'Could not send the request. Please try again.',
    footerText: 'Inventory count, audit, WMS/ERP and Odoo integration.',
    visual: {
      top: 'Odoo Inventory / Audit board',
      location: 'Tashkent warehouse',
      title: 'Stock reconciliation',
      sync: 'Odoo Sync',
      kpis: [['SKU checked', '4,820'], ['Accuracy', '99.4%'], ['Variance', '12']],
      activity: 'Audit activity',
      lines: ['A-12 bin counted', 'WH/IN/1842 reconciled with Odoo', '248 SKU through barcode'],
      report: 'Report',
      ready: 'Ready',
      variance: 'Shortage / surplus',
    },
  },
};

const sectionIds = ['#services', '#odoo', '#process', '#contact'];
const statIcons = [IconBuildingWarehouse, IconPhone, IconMapPin];

function App() {
  const [lang, setLang] = useState<Lang>('ru');
  const [form, setForm] = useState({ name: '', phone: '', comment: '' });
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const t = copy[lang];

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitStatus('sending');

    try {
      const response = await fetch('/.netlify/functions/send-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Telegram request failed');
      }

      setForm({ name: '', phone: '', comment: '' });
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    }
  }

  return (
    <main>
      <Header lang={lang} setLang={setLang} nav={t.nav} />

      <section className="hero" id="home">
        <div className="heroPattern" aria-hidden="true" />
        <div className="heroShell">
          <div className="heroCopy">
            <div className="eyebrow"><span /> {t.heroEyebrow}</div>
            <p className="partnerText">{t.partnerText}</p>
            <h1>{t.heroTitle}</h1>
            <p className="lead">{t.heroLead}</p>
            <div className="heroActions">
              <a className="button primary" href="#contact"><IconPhone size={18} /> {t.primaryCta}</a>
              <a className="button secondary" href="#services"><IconSparkles size={18} /> {t.secondaryCta}</a>
            </div>
            <div className="trustRow">
              {t.trust.slice(0, 3).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <PartnershipVisual />
        </div>
      </section>

      <section className="stats" aria-label="Inventory.uz">
        {t.stats.map(([value, label], index) => {
          const Icon = statIcons[index];
          return (
            <article key={label}>
              <Icon size={24} />
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          );
        })}
      </section>

      <section className="section" id="services">
        <div className="sectionHead">
          <p>{t.servicesKicker}</p>
          <h2>{t.servicesTitle}</h2>
          <span>{t.servicesLead}</span>
        </div>
        <div className="serviceGrid">
          {t.services.map(([title, tag, serviceCopy], index) => {
            const Icon = serviceIcons[index];
            return (
              <article className="serviceCard" key={title}>
                <div className="serviceTop">
                  <span className="iconBox"><Icon size={24} /></span>
                  <small>{tag}</small>
                </div>
                <h3>{title}</h3>
                <p>{serviceCopy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="odooSection" id="odoo">
        <div className="odooPanel">
          <div className="odooCopy">
            <p>{t.odooKicker}</p>
            <h2>{t.odooTitle}</h2>
            <span>{t.odooLead}</span>
            <a className="button primary" href="#contact"><IconDeviceDesktopAnalytics size={18} /> {t.odooCta}</a>
          </div>
          <div className="benefitList">
            {t.benefits.map((benefit, index) => {
              const Icon = benefitIcons[index];
              return (
                <article key={benefit}>
                  <i><Icon size={21} /></i>
                  <span>{benefit}</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="process section" id="process">
        <div className="sectionHead">
          <p>{t.processKicker}</p>
          <h2>{t.processTitle}</h2>
        </div>
        <div className="processRail">
          {t.process.map(([title, stepCopy], index) => {
            const Icon = processIcons[index];
            return (
              <article key={title}>
                <strong><Icon size={24} /></strong>
                <div>
                  <small>{String(index + 1).padStart(2, '0')}</small>
                  <h3>{title}</h3>
                  <p>{stepCopy}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="ctaBand">
        <div>
          <p>{t.resultKicker}</p>
          <h2>{t.resultTitle}</h2>
        </div>
        <div className="credGrid">
          {t.trust.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contactCard">
          <div className="contactCopy">
            <p>{t.contactKicker}</p>
            <h2>{t.contactTitle}</h2>
            <span>{t.contactLead}</span>
            <div className="contactInfo">
              <a href="tel:+998916440702"><IconPhone size={17} /> +998 (91) 644-07-02</a>
              <a href="mailto:info@inventory.uz"><IconMail size={17} /> info@inventory.uz</a>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <label>
              <span>{t.formName}</span>
              <input
                aria-label={t.formName}
                onChange={(event) => setForm((value) => ({ ...value, name: event.target.value }))}
                placeholder={t.formNamePlaceholder}
                required
                value={form.name}
              />
            </label>
            <label>
              <span>{t.formPhone}</span>
              <input
                aria-label={t.formPhone}
                onChange={(event) => setForm((value) => ({ ...value, phone: event.target.value }))}
                placeholder="+998 90 000 00 00"
                required
                type="tel"
                value={form.phone}
              />
            </label>
            <label>
              <span>{t.formComment}</span>
              <textarea
                aria-label={t.formComment}
                onChange={(event) => setForm((value) => ({ ...value, comment: event.target.value }))}
                placeholder={t.formCommentPlaceholder}
                value={form.comment}
              />
            </label>
            <button disabled={submitStatus === 'sending'} type="submit">
              <IconMail size={18} /> {submitStatus === 'sending' ? t.formSending : t.formSubmit}
            </button>
            {submitStatus === 'success' && <p className="formStatus success">{t.formSuccess}</p>}
            {submitStatus === 'error' && <p className="formStatus error">{t.formError}</p>}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footerBrand">
          <img src="/logos/inventory-logo.svg" alt="Inventory.uz" />
          <div>
            <strong>Inventory.uz</strong>
            <p>{t.footerText}</p>
          </div>
        </div>
        <div className="footerLinks">
          {t.nav.map((label, index) => (
            <a key={label} href={sectionIds[index]}>{label}</a>
          ))}
        </div>
      </footer>
    </main>
  );
}

function Header({
  lang,
  setLang,
  nav,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  nav: string[];
}) {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(sectionIds[0]);
  const languageRef = useRef<HTMLDivElement>(null);
  const activeLanguage = languages.find((language) => language.code === lang) ?? languages[0];

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!languageRef.current?.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  useEffect(() => {
    function updateActiveSection() {
      const offset = 120;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const element = document.querySelector(id);
        if (element && element.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      setActiveSection(current);
    }

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Inventory.uz">
        <img src="/logos/inventory-logo.svg" alt="Inventory.uz" />
        <span className="brandDivider" />
        <img className="brandOdoo" src="/logos/odoo-logo.svg" alt="Odoo" />
      </a>

      <div className="navRight">
        <nav aria-label="Primary navigation">
          {nav.map((label, index) => (
            <a
              className={activeSection === sectionIds[index] ? 'active' : ''}
              key={label}
              href={sectionIds[index]}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="languageDropdown" ref={languageRef}>
          <button
            aria-expanded={isLanguageOpen}
            aria-haspopup="listbox"
            className="languageTrigger"
            onClick={() => setIsLanguageOpen((value) => !value)}
            type="button"
          >
            <span className="flag">{activeLanguage.flag}</span>
            <span className="languageTitle">{activeLanguage.label}</span>
            <IconChevronDown className={isLanguageOpen ? 'chevron open' : 'chevron'} size={16} />
          </button>
          <div className={isLanguageOpen ? 'languageMenu open' : 'languageMenu'} role="listbox">
            {languages.map((language) => (
              <button
                aria-selected={language.code === lang}
                className={language.code === lang ? 'active' : ''}
                key={language.code}
                onClick={() => {
                  setLang(language.code);
                  setIsLanguageOpen(false);
                }}
                role="option"
                type="button"
              >
                <span className="flag">{language.flag}</span>
                <b>{language.label}</b>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function PartnershipVisual() {
  return (
    <div className="visual partnershipVisual" aria-label="Inventory.uz and Odoo partnership visual">
      <div className="partnerCanvas">
        <div className="logoNode inventoryNode">
          <small>Warehouse expertise</small>
          <img src="/logos/inventory-logo.svg" alt="Inventory.uz" />
        </div>

        <div className="syncCore">
          <span><IconSettingsAutomation size={34} /></span>
          <strong>ERP sync</strong>
        </div>

        <div className="logoNode odooNode">
          <small>ERP platform</small>
          <img src="/logos/odoo-logo.svg" alt="Odoo" />
        </div>

        <div className="flowLine top" aria-hidden="true" />
        <div className="flowLine bottom" aria-hidden="true" />

        <div className="processPill pillAudit">
          <IconClipboardData size={20} />
          <span>Audit</span>
        </div>
        <div className="processPill pillBarcode">
          <IconBarcode size={20} />
          <span>Barcode</span>
        </div>
        <div className="processPill pillReport">
          <IconFileAnalytics size={20} />
          <span>Report</span>
        </div>
        <div className="processPill pillControl">
          <IconChartBar size={20} />
          <span>Control</span>
        </div>

        <div className="warehouseMini">
          {Array.from({ length: 18 }).map((_, index) => (
            <i key={index} className={index % 7 === 0 ? 'accent' : ''} />
          ))}
        </div>
      </div>

      <div className="visualCaption">
        <IconShieldCheck size={20} />
        <span>Inventory audit data becomes a managed Odoo workflow</span>
      </div>
    </div>
  );
}

export default App;
