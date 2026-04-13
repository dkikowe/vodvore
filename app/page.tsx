"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Metric = {
  value: number;
  suffix: string;
  label: string;
};

const brands = [
  "Лавка Фермеров",
  "MilkLab",
  "Baker Street",
  "Local Roasters",
  "Sweet Bloom",
  "Craft Beans",
];

const benefits = [
  {
    title: "Авторская кухня",
    description: "Сезонное меню от шефа с локальными продуктами и яркой подачей.",
    icon: "A",
  },
  {
    title: "Кофе спешелти",
    description: "Зерно свежей обжарки и настройка вкуса под ваш профиль.",
    icon: "K",
  },
  {
    title: "Уютный интерьер",
    description: "Мягкий свет, тактильные материалы и простор для комфортных встреч.",
    icon: "U",
  },
  {
    title: "Быстрый сервис",
    description: "Продуманные процессы и внимательная команда без суеты.",
    icon: "S",
  },
  {
    title: "События и бранчи",
    description: "Музыкальные вечера, дегустации и тематические выходные.",
    icon: "E",
  },
  {
    title: "Забота о гостях",
    description: "Персональные рекомендации и честная обратная связь каждый день.",
    icon: "G",
  },
];

const metrics: Metric[] = [
  { value: 1200, suffix: "+", label: "Постоянных гостей" },
  { value: 4.9, suffix: "/5", label: "Средний рейтинг" },
  { value: 36, suffix: " мин", label: "До готового заказа" },
  { value: 18, suffix: "", label: "Авторских позиций меню" },
];

const steps = [
  {
    number: "01",
    title: "Бронируете столик",
    text: "Оставляете заявку онлайн или в мессенджере за пару минут.",
  },
  {
    number: "02",
    title: "Выбираете настроение",
    text: "Команда подбирает меню, напитки и удобный формат посадки.",
  },
  {
    number: "03",
    title: "Получаете идеальный вечер",
    text: "Наслаждаетесь атмосферой, вкусом и сервисом без компромиссов.",
  },
];

const testimonials = [
  {
    text: "Редкое место, где качество кухни и сервис одинаково сильные. Каждый визит как маленький праздник.",
    name: "Ирина К.",
    initials: "ИК",
  },
  {
    text: "Лучший капучино в районе и очень стильный интерьер. Для встреч с клиентами теперь выбираю только Vo Dvore.",
    name: "Алексей М.",
    initials: "АМ",
  },
  {
    text: "Понравилась забота о деталях: музыка, свет, подача. Чувствуется высокий уровень во всем.",
    name: "София Т.",
    initials: "СТ",
  },
];

const faqItems = [
  {
    question: "Нужно ли бронировать стол заранее?",
    answer:
      "Рекомендуем бронирование в вечерние часы и выходные. В будни днем почти всегда есть свободные места.",
  },
  {
    question: "Есть ли меню для завтраков и поздних бранчей?",
    answer:
      "Да, завтраки подаем с 08:00 до 12:00, а расширенное бранч-меню доступно по выходным до 15:00.",
  },
  {
    question: "Можно ли провести у вас день рождения или камерное событие?",
    answer:
      "Конечно. Мы предлагаем персональный сценарий, отдельную зону и помощь с декором и авторским меню.",
  },
  {
    question: "Есть ли опции для вегетарианцев и безлактозные напитки?",
    answer:
      "Да, в меню есть вегетарианские блюда, а также альтернативное молоко и десерты без лактозы.",
  },
  {
    question: "Доступна ли доставка фирменных блюд?",
    answer:
      "Да, доставка работает по ближайшим районам ежедневно. Среднее время доставки составляет 35-45 минут.",
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [startCounters, setStartCounters] = useState(false);
  const [counterValues, setCounterValues] = useState<number[]>(metrics.map(() => 0));
  const metricsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const section = metricsRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStartCounters(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!startCounters) return;

    const animationDuration = 1700;
    const startTime = performance.now();

    const tick = (time: number) => {
      const progress = Math.min((time - startTime) / animationDuration, 1);
      setCounterValues(
        metrics.map((metric) => {
          const value = metric.value * progress;
          return metric.value % 1 === 0 ? Math.round(value) : Number(value.toFixed(1));
        })
      );

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [startCounters]);

  const repeatedBrands = useMemo(() => [...brands, ...brands], []);

  return (
    <div className="relative overflow-hidden bg-[#111113]">
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "border-b border-white/10 bg-[#111113]/85 py-3 shadow-lg backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#top" className="text-xl font-bold tracking-tight text-[#f4e7d6]">
            Vo <span className="text-accent-gradient">Dvore</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-[#cabaa8] md:flex">
            <a href="#advantages" className="transition-colors duration-300 hover:text-[#fff3e4]">
              Преимущества
            </a>
            <a href="#how" className="transition-colors duration-300 hover:text-[#fff3e4]">
              Как это работает
            </a>
            <a href="#faq" className="transition-colors duration-300 hover:text-[#fff3e4]">
              FAQ
            </a>
          </nav>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-[#e6d8c6] transition-colors hover:bg-white/5 md:hidden"
            aria-label="Открыть меню"
            onClick={() => setMobileMenuOpen((current) => !current)}
          >
            <span className="relative flex h-3.5 w-5 flex-col justify-between">
              <span
                className={`block h-[2px] w-5 rounded-full bg-[#e6d8c6] transition-all duration-300 ${
                  mobileMenuOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-[#e6d8c6] transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-[#e6d8c6] transition-all duration-300 ${
                  mobileMenuOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
        <div
          className={`grid transition-all duration-300 md:hidden ${
            mobileMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-4 border-t border-white/10 bg-[#1a1a1d]/95 px-6 py-5 backdrop-blur-xl">
              <div className="flex flex-col gap-4 text-sm font-medium text-[#d7c9b7]">
                <a
                  href="#advantages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="transition-colors hover:text-[#fff3e4]"
                >
                  Преимущества
                </a>
                <a
                  href="#how"
                  onClick={() => setMobileMenuOpen(false)}
                  className="transition-colors hover:text-[#fff3e4]"
                >
                  Как это работает
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="transition-colors hover:text-[#fff3e4]"
                >
                  FAQ
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="dot-grid relative min-h-screen overflow-hidden px-6 py-16 lg:px-10 lg:py-24">
          <div className="blob blob-top" />
          <div className="blob blob-bottom" />
          <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f3a66f]/35 bg-[#1f1f24]/90 px-4 py-2 text-sm font-medium text-[#e4d7c7] shadow-sm">
                <span className="pulse-dot" />
                Industrial Chic Collection: новый вечерний сет
              </div>
              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-[#f7ecdf] md:text-7xl">
                Атмосферный <span className="text-accent-gradient">Industrial Chic</span> в сердце
                города
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#bba993] md:text-xl">
                Кирпич, металл, теплый свет Эдисона и авторская гастрономия.
                <br />
                Vo Dvore создает вечер с кинематографичным настроением.
              </p>
              <ul className="mt-8 space-y-3 text-[#d5c5b3]">
                {[
                  "Свежие ингредиенты и авторские рецепты",
                  "Теплая атмосфера для встреч и отдыха",
                  "Безупречный сервис в каждой детали",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-base md:text-lg">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent-gradient text-white">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current stroke-[2.5]">
                        <path d="M3 8.3 6.4 11.7 13 5.2" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center rounded-full bg-accent-gradient px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#d58f5f]/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Забронировать столик
                </a>
                <a
                  href="#advantages"
                  className="inline-flex items-center justify-center rounded-full border border-[#a47d5f] bg-[#18181b] px-8 py-3.5 text-base font-semibold text-[#e8dac8] transition hover:border-[#d38a56] hover:text-white"
                >
                  Посмотреть меню
                </a>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {["АН", "МК", "ЕП"].map((avatar) => (
                    <span
                      key={avatar}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#25252a] bg-[#2f2f35] text-sm font-semibold text-[#f0e4d5]"
                    >
                      {avatar}
                    </span>
                  ))}
                </div>
                <p className="text-sm font-medium text-[#bca993]">
                  <span className="font-bold text-[#fff1e0]">1200+</span> довольных клиентов
                </p>
              </div>
            </div>

            <div className="relative z-10">
              <div className="floating-card rounded-[2rem] bg-[#1d1d22] p-1 shadow-[0_30px_90px_rgba(0,0,0,0.48)]">
                <div className="rounded-[1.7rem] bg-accent-gradient p-1">
                  <div
                    className="h-[560px] rounded-[1.45rem] bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80')",
                    }}
                  />
                </div>
              </div>
              <div className="absolute -left-4 top-14 rounded-2xl border border-[#2ce6c6]/30 bg-[#0f1214]/88 px-5 py-4 shadow-xl backdrop-blur neon-glow">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8cead8]">
                  Neon Vibe
                </p>
                <p className="mt-1 text-2xl font-bold text-[#dffff8]">4.9/5</p>
              </div>
              <div className="absolute -bottom-8 right-4 h-44 w-44 rounded-full bg-[#d85d43]/30 blur-3xl" />
            </div>
          </div>
        </section>

        <section className="overflow-hidden border-y border-white/10 bg-[#141418] py-8">
          <div className="marquee-track text-sm font-semibold uppercase tracking-[0.28em] text-[#8d847b]">
            {repeatedBrands.map((brand, index) => (
              <span key={`${brand}-${index}`} className="mx-8">
                {brand}
              </span>
            ))}
          </div>
        </section>

        <section id="advantages" className="bg-[#121216] px-6 py-20 lg:px-10 lg:py-24">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#9f8e7b]">
                Почему выбирают нас
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#f6eadb] md:text-5xl">
                Всё, что делает отдых в <span className="text-accent-gradient">Vo Dvore</span> особенным
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {benefits.map((item, index) => (
                <article
                  key={item.title}
                  className="group metal-panel rounded-3xl p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_55px_rgba(214,101,58,0.28)]"
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-gradient text-base font-bold text-white">
                    {item.icon}
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-[#f5e8d8]">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#b7a694]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section ref={metricsRef} className="bg-[#121216] px-6 py-8 lg:px-10">
          <div className="mx-auto grid w-full max-w-7xl gap-6 rounded-[2rem] bg-accent-gradient p-10 text-white md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric, index) => (
              <div key={metric.label}>
                <p className="text-4xl font-bold md:text-5xl">
                  {counterValues[index]}
                  {metric.suffix}
                </p>
                <p className="mt-2 text-sm text-white/80">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="bg-[#151519] px-6 py-20 lg:px-10">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#9f8e7b]">
                Как это работает
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#f6eadb] md:text-5xl">
                Три простых шага к вашему идеальному визиту
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.number} className="metal-panel relative rounded-3xl p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-gradient text-sm font-bold text-white">
                    {step.number}
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-[#f5e8d8]">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#b7a694]">{step.text}</p>
                  {index < steps.length - 1 && (
                    <span className="pointer-events-none absolute -right-6 top-1/2 hidden h-0.5 w-12 -translate-y-1/2 bg-gradient-to-r from-[#b8833b] to-[#d66d4b] md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#121216] px-6 py-20 lg:px-10">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#9f8e7b]">Отзывы гостей</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#f6eadb] md:text-5xl">
                Нас рекомендуют друзьям и коллегам
              </h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {testimonials.map((item) => (
                <article key={item.name} className="metal-panel rounded-3xl p-8">
                  <p className="text-6xl leading-none text-[#c4834e]">“</p>
                  <p className="mt-3 leading-relaxed text-[#b7a694]">{item.text}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#303036] text-sm font-semibold text-[#f0e2d1]">
                        {item.initials}
                      </span>
                      <p className="font-semibold text-[#f5e8d8]">{item.name}</p>
                    </div>
                    <p className="text-sm tracking-[0.2em] text-[#c4834e]">★★★★★</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-[#151519] px-6 py-20 lg:px-10">
          <div className="mx-auto w-full max-w-4xl">
            <div className="mb-10 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#9f8e7b]">FAQ</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#f6eadb] md:text-5xl">
                Частые вопросы о кафе Vo Dvore
              </h2>
            </div>
            <div className="space-y-4">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <article key={item.question} className="metal-panel overflow-hidden rounded-2xl">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between px-6 py-5 text-left text-lg font-semibold text-[#f5e8d8]"
                    >
                      {item.question}
                      <span className={`text-2xl text-[#c4834e] transition ${isOpen ? "rotate-45" : ""}`}>+</span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden px-6 pb-6 leading-relaxed text-[#b7a694]">{item.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="booking" className="bg-[#121216] px-6 pb-20 lg:px-10">
          <div className="mx-auto grid w-full max-w-7xl gap-8 rounded-[2rem] bg-accent-gradient px-8 py-12 text-white md:grid-cols-[1.1fr_1fr] md:px-12">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Бронирование стола</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Забронируйте столик в Vo Dvore за 1 минуту</h2>
              <p className="mt-4 text-white/85">
                Укажите удобное время, количество гостей и контакты. Мы свяжемся с вами для подтверждения брони.
              </p>
              <a
                href="https://api.whatsapp.com/send/?phone=77020512712&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%0A%0A%D0%9F%D0%B8%D1%88%D1%83+%D0%B8%D0%B7+%D0%BF%D1%80%D0%B8%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D1%8F+2%D0%93%D0%98%D0%A1.%0A%0A&type=phone_number&app_absent=0"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#bb7a45] transition hover:bg-slate-100"
              >
                Написать в WhatsApp
              </a>
            </div>
            <form className="grid gap-3 rounded-3xl bg-[#17181c]/95 p-5 text-[#f2e6d8] shadow-xl border border-white/10">
              <input
                type="text"
                placeholder="Ваше имя"
                className="h-12 rounded-xl border border-white/15 bg-[#23242a] px-4 text-sm outline-none placeholder:text-[#9d9186] focus:border-[#c4834e]"
              />
              <input
                type="tel"
                placeholder="Телефон для связи"
                className="h-12 rounded-xl border border-white/15 bg-[#23242a] px-4 text-sm outline-none placeholder:text-[#9d9186] focus:border-[#c4834e]"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="date"
                  className="h-12 rounded-xl border border-white/15 bg-[#23242a] px-4 text-sm outline-none focus:border-[#c4834e]"
                />
                <input
                  type="time"
                  className="h-12 rounded-xl border border-white/15 bg-[#23242a] px-4 text-sm outline-none focus:border-[#c4834e]"
                />
              </div>
              <input
                type="number"
                min={1}
                placeholder="Количество гостей"
                className="h-12 rounded-xl border border-white/15 bg-[#23242a] px-4 text-sm outline-none placeholder:text-[#9d9186] focus:border-[#c4834e]"
              />
              <button className="h-12 rounded-xl bg-accent-gradient px-6 text-sm font-semibold text-white transition hover:opacity-95">
                Отправить заявку
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#0d0d10] px-6 py-14 lg:px-10 border-t border-white/10">
        <div className="mx-auto grid w-full max-w-7xl gap-10 md:grid-cols-4">
          <div>
            <a href="#top" className="text-2xl font-bold text-[#f5e8d8]">
              Vo <span className="text-accent-gradient">Dvore</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#aa9988]">
              Городское кафе нового формата: авторская кухня, свежая выпечка и кофе спешелти каждый день.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8f8275]">Навигация</p>
            <div className="mt-4 space-y-2 text-sm text-[#b8a898]">
              <a href="#advantages" className="block hover:text-[#fff0de]">
                Преимущества
              </a>
              <a href="#how" className="block hover:text-[#fff0de]">
                Как это работает
              </a>
              <a href="#booking" className="block hover:text-[#fff0de]">
                Бронирование
              </a>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8f8275]">Контакты</p>
            <div className="mt-4 space-y-2 text-sm text-[#b8a898]">
              <p>Проспект Мангилик Ел, 47 (3 филиала)</p>
              <p>Есиль район, Астана, 010000/Z05T8C4</p>
              <p>Открыто ежедневно с 12:00 до 02:00</p>
              <a href="tel:+77020512712" className="block hover:text-[#fff0de]">
                +7-702-051-27-12
              </a>
              <a href="mailto:icabekova@mail.ru" className="block hover:text-[#fff0de]">
                icabekova@mail.ru
              </a>
              <a href="mailto:kafe.vodvore@mail.ru" className="block hover:text-[#fff0de]">
                kafe.vodvore@mail.ru
              </a>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8f8275]">Соцсети</p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://api.whatsapp.com/send/?phone=77020512712&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%0A%0A%D0%9F%D0%B8%D1%88%D1%83+%D0%B8%D0%B7+%D0%BF%D1%80%D0%B8%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D1%8F+2%D0%93%D0%98%D0%A1.%0A%0A&type=phone_number&app_absent=0"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 px-4 text-xs font-bold text-[#cfbfad] transition hover:border-[#c4834e] hover:text-[#ffd9b8]"
              >
                WhatsApp
              </a>
              <a
                href="https://www.instagram.com/vo_dvore_astana"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 px-4 text-xs font-bold text-[#cfbfad] transition hover:border-[#c4834e] hover:text-[#ffd9b8]"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 w-full max-w-7xl border-t border-white/10 pt-6 text-sm text-[#8f8275]">
          © 2026 Vo Dvore. Все права защищены.
        </div>
      </footer>
    </div>
  );
}
