<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

const root = ref(null)

const metrics = [
  {
    value: '12 tyg.',
    label: 'Program immersyjny',
    detail: 'Sesje live, shadowing mentorów i hackdays z realnymi protokołami.',
  },
  {
    value: '4 projekty',
    label: 'Portfolio Web3',
    detail: 'Budujesz DAO treasury, DeFi vault, prototyp dApp i lab zero-knowledge.',
  },
  {
    value: '18 mentorów',
    label: 'Eksperci protokołów',
    detail: 'Aave, Polygon, Aleph Zero, Ramp – konsultacje 1:1 i code review.',
  },
  {
    value: '∞ społeczność',
    label: 'Lifetime access',
    detail: 'Zamyślona sieć founders, VC i rezydentów researchowych.',
  },
]

const marqueeItems = [
  'Zero-knowledge proof',
  'Modular blockchain',
  'Smart contract security',
  'DeFi engineering',
  'Tokenomics design',
  'On-chain analytics',
  'Cross-chain bridges',
  'AI x Web3',
]

const pillars = [
  {
    title: 'Architektura i protokoły',
    excerpt: 'Projektujesz modularny stos – od konsensusu po rollupy i warstwę danych.',
    points: ['EVM, Move, Rust', 'Rollupy, DA, danksharding', 'Systemy płatności real-time'],
  },
  {
    title: 'Produkt i tokenomia',
    excerpt: 'Łączysz design produktu, modele tokenów i governance w skalowalnej dApp.',
    points: ['Mechanizmy motywacyjne', 'Token engineering', 'Growth & community playbooks'],
  },
  {
    title: 'Bezpieczeństwo i audyt',
    excerpt: 'Budujesz proces secure-by-default dla kontraktów i infrastruktury.',
    points: ['Threat modeling', 'Formal verification basics', 'Warsztaty z top audytorami'],
  },
]

const modules = [
  {
    id: '01',
    name: 'Foundations α',
    theme: 'Systemy rozproszone i kryptografia',
    description:
      'Wchodzisz głęboko w mechanizmy konsensusu, architekturę EVM i kryptografię stosowaną w Web3.',
    topics: ['Mechanika konsensusu PoS/PoS+', 'Głębokie EVM & opcodes', 'Warsztat: Audyt prostego kontraktu'],
  },
  {
    id: '02',
    name: 'Builder β',
    theme: 'Smart kontrakty i prototypowanie',
    description:
      'Projektujesz produkcyjne smart kontrakty, wykorzystujesz narzędzia testowe i CI dla Web3.',
    topics: ['Hardhat + Foundry toolchain', 'Patterny upgradeowalności', 'Warsztat: DAO Treasury MVP'],
  },
  {
    id: '03',
    name: 'Economy γ',
    theme: 'Model biznesowy, tokenomia i growth',
    description:
      'Łączysz produkt, komunikację i modele tokenów, aby zbudować przyrost wartości i retencję.',
    topics: ['Token utility & wartościowanie', 'Design systemów governance', 'Warsztat: DeFi Vault strategy'],
  },
  {
    id: '04',
    name: 'Scale δ',
    theme: 'Security, compliance i scaling operacyjny',
    description:
      'Przygotowujesz audyty, procesy bezpieczeństwa oraz plan scalingu zespołu i infrastruktury.',
    topics: ['Bestie bezpieczeństwa L2', 'Incident response i monitoring', 'Warsztat: Security war-room simulation'],
  },
]

const labs = [
  {
    title: 'On-chain Investment DAO',
    focus: 'Strategia & governance',
    description:
      'Projektujesz system zarządzania skarbem, mechanizmy głosowania i zestaw dashboardów kontrolnych.',
    deliverable: 'Kompletny smart kontrakt DAO + governance playbook.',
  },
  {
    title: 'DeFi Yield Matrix',
    focus: 'Ekonomia & ryzyko',
    description:
      'Budujesz multi-chain vault z dynamicznym hedgingiem oraz raportowaniem metryk w czasie rzeczywistym.',
    deliverable: 'Deploy vaultu + moduł analityczny z alertami ryzyka.',
  },
  {
    title: 'ZK Identity Layer',
    focus: 'Kryptografia stosowana',
    description:
      'Prototypujesz warstwę tożsamości wykorzystującą zk-SNARK i integrujesz z istniejącym protokołem.',
    deliverable: 'Proof of concept + manual bezpieczeństwa i integracji.',
  },
]

const mentors = [
  {
    initials: 'OW',
    name: 'Olga Wysocka',
    title: 'Lead Smart Contract Engineer · Aleph Zero',
    bio: 'Projektuje i audytuje protokoły L1/L2, odpowiadała za wdrożenie privacy layer i framework compliance.',
  },
  {
    initials: 'MK',
    name: 'Marek Kowalski',
    title: 'DeFi Architect · Aave Companies',
    bio: 'Buduje zaawansowane strategie płynnościowe oraz procesy risk managementu dla największych protokołów DeFi.',
  },
  {
    initials: 'AL',
    name: 'Anna Lis',
    title: 'Head of Token Design · Ramp Network',
    bio: 'Łączy product discovery z token engineering, prowadziła kilkanaście projektów tokenizacji aktywów real-world.',
  },
  {
    initials: 'JP',
    name: 'Jan Ptak',
    title: 'Security Researcher · Trail of Bits',
    bio: 'Specjalista od formalnej weryfikacji i incident response, mentoruje zespoły w zabezpieczaniu kontraktów.',
  },
]

const faq = [
  {
    question: 'Dla kogo jest Blockchain Camp?',
    answer:
      'Dla mid/senior developerów oraz product builderów, którzy chcą projektować i skalować produkty Web3 – wymagamy swobody w JS/TS lub Rust oraz gotowości na intensywny rytm pracy.',
  },
  {
    question: 'Czy program jest zdalny?',
    answer:
      'Tak. Sesje live odbywają się w trybie online, a raz na moduł organizujemy hybrydowe summity w Warszawie i Berlinie. Wszystkie materiały pozostają dostępne on-demand.',
  },
  {
    question: 'Jak wygląda proces rekrutacji?',
    answer:
      '1) Aplikacja online, 2) Rozmowa z mentorem technicznym, 3) Krótki challenge produktowy. Odpowiadamy w 72h od zgłoszenia.',
  },
  {
    question: 'Czy zapewniacie wsparcie po ukończeniu?',
    answer:
      'Absolwenci otrzymują dożywotni dostęp do społeczności, dedykowanych kanałów z VC i grantami oraz wsparcie w pozyskaniu audytów i partnerstw.',
  },
]

let gsapContext

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)

  gsapContext = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } })

    tl.from('.nav-pill', { y: -20, opacity: 0 })
      .from('.hero-badge', { y: 24, opacity: 0 }, 0.1)
      .from('.hero-title span', { y: 80, opacity: 0, stagger: 0.12 }, 0.2)
      .from('.hero-paragraph', { y: 40, opacity: 0 }, 0.4)
      .from('.hero-cta', { y: 40, opacity: 0, stagger: 0.08 }, 0.5)
      .from('.hero-visual-card', { opacity: 0, y: 60, rotateX: 15 }, 0.3)

    gsap.to('.hero-visual-orb', {
      yPercent: 18,
      repeat: -1,
      yoyo: true,
      duration: 6,
      ease: 'sine.inOut',
    })

    gsap.to('.hero-visual-ring', {
      rotation: 360,
      repeat: -1,
      duration: 18,
      ease: 'none',
    })

    gsap.to('.marquee-track', {
      xPercent: -50,
      repeat: -1,
      ease: 'none',
      duration: 22,
    })

    gsap.utils.toArray('.reveal-on-scroll').forEach((element) => {
      gsap.fromTo(
        element,
        { y: 72, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    })
  }, root.value)
})

onBeforeUnmount(() => {
  gsapContext?.revert()
})
</script>

<template>
  <div
    ref="root"
    class="relative min-h-screen overflow-hidden bg-gradient-to-br from-midnight via-slate to-black text-white"
  >
    <div class="pointer-events-none absolute inset-0">
      <div
        class="absolute left-1/2 top-[-15%] h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-gradient-to-br from-aurora/40 via-neon/20 to-transparent blur-3xl"
      ></div>
      <div class="absolute inset-0 bg-grid bg-[size:140px_140px] opacity-10"></div>
      <div class="absolute bottom-[-20%] right-[-10%] h-[420px] w-[420px] rounded-full bg-gradient-to-br from-flame/30 via-transparent to-transparent blur-3xl"></div>
    </div>

    <header class="relative z-20 flex items-center justify-between px-6 py-6 md:px-16">
      <div class="nav-pill inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium">
        <span class="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full bg-aurora shadow-glow"></span>
        <span class="uppercase tracking-[0.3em] text-white/80">Blockchain Camp</span>
      </div>
      <nav class="hidden gap-9 text-sm font-medium text-white/60 md:flex">
        <a href="#program" class="transition hover:text-white">Program</a>
        <a href="#labs" class="transition hover:text-white">Projekty</a>
        <a href="#mentors" class="transition hover:text-white">Mentorzy</a>
        <a href="#faq" class="transition hover:text-white">FAQ</a>
      </nav>
      <a
        href="#apply"
        class="hero-cta hidden rounded-full border border-aurora/40 bg-gradient-to-r from-aurora/40 via-transparent to-neon/30 px-6 py-2.5 text-sm font-semibold tracking-wide text-white shadow-soft transition hover:border-aurora/80 hover:shadow-glow md:inline-flex"
      >
        Zarezerwuj rozmowę
      </a>
    </header>

    <main class="relative z-10">
      <section id="start" class="relative px-6 pb-20 pt-16 md:px-16 md:pb-32 md:pt-20">
  <div class="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/10 px-6 py-12 backdrop-blur-3xl md:px-12">
          <div class="absolute right-20 top-10 hidden h-32 w-32 rounded-full bg-gradient-to-br from-aurora/40 via-neon/20 to-transparent blur-2xl lg:block"></div>
          <div class="flex flex-col items-center gap-16 lg:flex-row lg:items-start">
            <div class="w-full space-y-10 lg:w-1/2">
              <span class="hero-badge inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-white/70">
                Cohort Σ • Start: marzec 2026
              </span>
              <h1 class="hero-title space-y-3 text-center text-4xl font-semibold leading-tight md:text-left md:text-6xl">
                <span class="block text-white/90">Poznaj elitarny program</span>
                <span class="block bg-gradient-to-r from-aurora via-white to-neon bg-clip-text text-transparent">
                  tworzenia produktów Web3
                </span>
                <span class="block text-lg font-normal text-white/60 md:text-xl">
                  12 tygodni pracując ramię w ramię z liderami rynku blockchain
                </span>
              </h1>
              <p class="hero-paragraph max-w-2xl text-center text-base text-white/70 md:text-left md:text-lg">
                Blockchain Camp to immersyjny accelerator, w którym łączymy inżynierię smart kontraktów,
                tokenomię i design produktu. Tworzysz portfolio projektów z prawdziwymi protokołami i otrzymujesz
                wsparcie mentorów z topowych organizacji Web3.
              </p>
              <div class="flex flex-col items-center gap-4 sm:flex-row sm:justify-start">
                <a
                  href="#apply"
                  class="hero-cta inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-aurora via-neon to-flame px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-midnight shadow-glow transition hover:brightness-110"
                >
                  Dołącz do listy oczekujących
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#labs"
                  class="hero-cta inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
                >
                  Zobacz projekty lab
                </a>
              </div>
            </div>

            <div class="hero-visual-card relative w-full lg:w-1/2">
              <div class="absolute inset-0 -translate-y-6 blur-3xl">
                <div class="mx-auto h-64 w-64 rounded-full bg-gradient-to-br from-aurora/40 via-neon/20 to-transparent"></div>
              </div>
              <div class="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/20 p-8 backdrop-blur-2xl">
                <div class="hero-visual-orb absolute -right-20 top-16 h-48 w-48 rounded-full bg-gradient-to-br from-aurora via-neon to-transparent opacity-80 blur-2xl"></div>
                <div class="hero-visual-ring absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"></div>
                <div class="relative space-y-8">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="text-xs uppercase tracking-[0.4em] text-white/40">Cohort insights</p>
                      <p class="mt-2 text-3xl font-semibold">03.2026</p>
                    </div>
                    <div class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60">
                      live • 120 seats
                    </div>
                  </div>

                  <div class="relative h-px w-full overflow-hidden bg-white/10">
                    <span class="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-aurora/60 via-neon/40 to-transparent"></span>
                    <span class="absolute left-0 top-0 h-full w-1/2 animate-pulseLine bg-gradient-to-r from-white via-aurora to-transparent opacity-60"></span>
                  </div>

                  <div class="grid gap-6 md:grid-cols-2">
                    <div class="rounded-2xl border border-white/10 bg-white/10 p-5">
                      <p class="text-sm uppercase tracking-[0.35em] text-white/40">Live Masterclass</p>
                      <p class="mt-3 text-lg font-semibold">Wtorki & Czwartki</p>
                      <p class="mt-2 text-sm text-white/60">Mentorzy z Aave, Aleph Zero, Starknet Foundation.</p>
                    </div>
                    <div class="rounded-2xl border border-white/10 bg-gradient-to-br from-aurora/10 via-transparent to-neon/20 p-5">
                      <p class="text-sm uppercase tracking-[0.35em] text-white/40">Product Studio</p>
                      <p class="mt-3 text-lg font-semibold">Weekendy builderskie</p>
                      <p class="mt-2 text-sm text-white/60">Shadowing + code reviews, roadmapy fundraisingowe.</p>
                    </div>
                  </div>

                  <div class="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-5 py-4">
                    <div>
                      <p class="text-xs uppercase tracking-[0.4em] text-white/40">Access pass</p>
                      <p class="mt-2 text-lg font-semibold">Community, dealflow, grants</p>
                    </div>
                    <span class="rounded-full border border-aurora/50 bg-aurora/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-aurora">
                      Lifetime
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <article
              v-for="metric in metrics"
              :key="metric.label"
              class="hero-metric reveal-on-scroll group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <div class="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div class="h-full w-full bg-gradient-to-br from-aurora/20 via-transparent to-neon/20"></div>
              </div>
              <div class="relative space-y-4">
                <p class="text-3xl font-semibold">{{ metric.value }}</p>
                <p class="text-sm font-medium uppercase tracking-[0.3em] text-white/50">{{ metric.label }}</p>
                <p class="text-sm text-white/60">{{ metric.detail }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

  <section aria-label="Inspiracje" class="border-y border-white/5 bg-white/10 py-8">
        <div class="marquee relative overflow-hidden">
          <div class="marquee-track flex min-w-[200%] items-center gap-16 text-sm uppercase tracking-[0.6em] text-white/30">
            <template v-for="item in marqueeItems" :key="`marquee-a-${item}`">
              <span>{{ item }}</span>
            </template>
            <template v-for="item in marqueeItems" :key="`marquee-b-${item}`">
              <span>{{ item }}</span>
            </template>
          </div>
        </div>
      </section>

      <section id="program" class="px-6 py-24 md:px-16">
        <div class="mx-auto max-w-6xl space-y-14">
          <div class="reveal-on-scroll text-center md:text-left">
            <span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
              Program filary
            </span>
            <h2 class="mt-6 text-3xl font-semibold md:text-4xl">Trzy filary, które budują twoją przewagę</h2>
            <p class="mt-4 max-w-3xl text-base text-white/70">
              Każdy moduł kończy się warsztatem produktowym i sesją code review. Pracujesz w małych teamach (
              1:5 mentor:builder) nad realnymi briefami od protokołów partnerskich.
            </p>
          </div>

          <div class="grid gap-8 lg:grid-cols-3">
            <article
              v-for="pillar in pillars"
              :key="pillar.title"
              class="reveal-on-scroll rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <h3 class="text-2xl font-semibold">{{ pillar.title }}</h3>
              <p class="mt-4 text-sm text-white/70">{{ pillar.excerpt }}</p>
              <ul class="mt-6 space-y-3 text-sm text-white/60">
                <li v-for="point in pillar.points" :key="point" class="flex items-center gap-3">
                  <span class="h-1.5 w-1.5 rounded-full bg-aurora"></span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="modules" class="px-6 pb-24 md:px-16">
  <div class="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-white/10 p-10 backdrop-blur-2xl">
          <div class="reveal-on-scroll flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
                Curriculum 12 tygodni
              </span>
              <h2 class="mt-6 text-3xl font-semibold md:text-4xl">Ścieżka od fundamentów do skalowania produktu</h2>
            </div>
            <p class="max-w-xl text-sm text-white/60">
              Każdy moduł kończymy publikacją projektu, panelem z VC i partnerami oraz sesją deep dive z mentorem
              technicznym.
            </p>
          </div>

          <div class="mt-12 grid gap-8 md:grid-cols-2">
            <article
              v-for="module in modules"
              :key="module.id"
              class="reveal-on-scroll rounded-[28px] border border-white/10 bg-black/40 p-8"
            >
              <div class="flex items-center justify-between text-white/40">
                <span class="text-xs uppercase tracking-[0.35em]">{{ module.id }}</span>
                <span class="text-xs uppercase tracking-[0.35em]">{{ module.name }}</span>
              </div>
              <h3 class="mt-4 text-2xl font-semibold text-white">{{ module.theme }}</h3>
              <p class="mt-4 text-sm text-white/60">{{ module.description }}</p>
              <ul class="mt-6 space-y-3 text-sm text-white/60">
                <li v-for="topic in module.topics" :key="topic" class="flex items-center gap-3">
                  <span class="h-1.5 w-6 rounded-full bg-gradient-to-r from-aurora via-neon to-flame"></span>
                  <span>{{ topic }}</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="labs" class="px-6 pb-24 md:px-16">
        <div class="mx-auto max-w-6xl space-y-12">
          <div class="reveal-on-scroll text-center md:text-left">
            <span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
              Venture labs
            </span>
            <h2 class="mt-6 text-3xl font-semibold md:text-4xl">Budujesz projekty, które można pokazać inwestorom</h2>
            <p class="mt-4 max-w-3xl text-base text-white/70">
              Przez 12 tygodni przechodzisz przez trzy laboratoria produktowe. Każde kończy się demo day, feedbackiem od
              partnerów i przygotowaniem materiałów pitch deck + tokenomics memo.
            </p>
          </div>

          <div class="grid gap-8 lg:grid-cols-3">
            <article
              v-for="lab in labs"
              :key="lab.title"
              class="reveal-on-scroll flex h-full flex-col rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 via-black/30 to-black/60 p-8"
            >
              <div class="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/40">
                <span>{{ lab.focus }}</span>
                <span>Lab</span>
              </div>
              <h3 class="mt-4 text-2xl font-semibold">{{ lab.title }}</h3>
              <p class="mt-4 text-sm text-white/70">{{ lab.description }}</p>
              <div class="mt-auto pt-6 text-sm text-aurora/90">
                {{ lab.deliverable }}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="mentors" class="px-6 pb-24 md:px-16">
        <div class="mx-auto max-w-6xl">
          <div class="reveal-on-scroll flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
                Mentorzy i rezydenci
              </span>
              <h2 class="mt-6 text-3xl font-semibold md:text-4xl">Pracujesz z ludźmi, którzy budują rynek</h2>
            </div>
            <p class="max-w-xl text-sm text-white/60">
              Sesje 1:1, code review, shadowing podczas warsztatów i dedykowany kanał z ekspertami security, token design
              i growth.
            </p>
          </div>

          <div class="mt-12 grid gap-8 md:grid-cols-2">
            <article
              v-for="mentor in mentors"
              :key="mentor.name"
              class="reveal-on-scroll flex flex-col gap-6 rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div class="flex items-center gap-4">
                <div class="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-aurora/20 via-neon/10 to-transparent text-lg font-semibold">
                  {{ mentor.initials }}
                </div>
                <div>
                  <p class="text-lg font-semibold">{{ mentor.name }}</p>
                  <p class="text-sm text-white/60">{{ mentor.title }}</p>
                </div>
              </div>
              <p class="text-sm text-white/70">
                {{ mentor.bio }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="faq" class="px-6 pb-24 md:px-16">
        <div class="mx-auto max-w-5xl rounded-[32px] border border-white/10 bg-black/40 p-10">
          <div class="reveal-on-scroll">
            <span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
              Najczęstsze pytania
            </span>
            <h2 class="mt-6 text-3xl font-semibold md:text-4xl">Co musisz wiedzieć zanim do nas dołączysz</h2>
          </div>

          <div class="mt-10 space-y-6">
            <article
              v-for="item in faq"
              :key="item.question"
              class="reveal-on-scroll rounded-[24px] border border-white/10 bg-white/5 p-6"
            >
              <h3 class="text-lg font-semibold text-white">{{ item.question }}</h3>
              <p class="mt-3 text-sm text-white/70">{{ item.answer }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="apply" class="px-6 pb-32 md:px-16">
        <div class="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-aurora/40 bg-gradient-to-br from-aurora/20 via-neon/10 to-transparent p-12 text-center backdrop-blur-2xl">
          <div class="pointer-events-none absolute -left-32 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-aurora/40 blur-3xl"></div>
          <div class="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-neon/30 blur-3xl"></div>
          <div class="relative space-y-6">
            <p class="text-sm uppercase tracking-[0.35em] text-midnight/80">Cohort Σ • Marzec 2026</p>
            <h2 class="text-4xl font-semibold text-midnight">Gotowy, by budować przyszłość Web3?</h2>
            <p class="text-base text-midnight/70">
              Zostaw nam kontakt, wyślemy zaproszenie do rozmowy discovery i dopasujemy ścieżkę mentorską do twoich
              celów.
            </p>
            <div class="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="mailto:hi@blockchaincamp.xyz"
                class="inline-flex items-center justify-center gap-3 rounded-full bg-midnight px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-midnight/90"
              >
                hi@blockchaincamp.xyz
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://cal.com"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center justify-center gap-3 rounded-full border border-midnight/30 bg-white/20 px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-midnight transition hover:border-midnight/60"
              >
                Zarezerwuj rozmowę 15 min
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="relative z-10 border-t border-white/10 bg-black/60 px-6 py-10 text-center text-xs text-white/50 md:px-16">
      © {{ new Date().getFullYear() }} Blockchain Camp. Wszelkie prawa zastrzeżone. Made by builders dla builderów.
    </footer>
  </div>
</template>

<style scoped>
.animate-pulseLine {
  animation: pulseLine 8s linear infinite;
}

@keyframes pulseLine {
  0% {
    transform: translateX(-100%);
  }
  60%,
  100% {
    transform: translateX(120%);
  }
}
</style>
