import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'
import { ReactLenis } from 'lenis/react'
import * as THREE from 'three'
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Headset,
  Layers,
  Menu,
  MessageSquare,
  MonitorSmartphone,
  SearchCheck,
  ShieldCheck,
  TestTube2,
  TimerReset,
  Workflow,
  X,
} from 'lucide-react'

const navItems = [
  { label: 'Solucoes', href: '#servicos' },
  { label: 'Processo', href: '#como-funciona' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Cases', href: '#cases' },
]

const services = [
  {
    icon: Code2,
    title: 'Engenharia',
    text: 'Produtos web, APIs, plataformas internas e integracoes com arquitetura pronta para evoluir.',
    tag: '01',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: BrainCircuit,
    title: 'Dados & IA',
    text: 'Copilotos, agentes, automacoes inteligentes, busca semantica e analises conectadas ao negocio.',
    tag: '02',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Cloud,
    title: 'Infraestrutura & Nuvem',
    text: 'Cloud, observabilidade, pipelines, containers e bases escalaveis para operacao continua.',
    tag: '03',
    image: 'https://images.unsplash.com/photo-1667984390527-850f63192709?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: ShieldCheck,
    title: 'Ciberseguranca',
    text: 'Hardening, controles, revisao de arquitetura, seguranca de APIs e reducao de superficie de risco.',
    tag: '04',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: TestTube2,
    title: 'Quality Engineering',
    text: 'Testes automatizados, performance, contratos e confiabilidade incorporados ao ciclo de desenvolvimento.',
    tag: '05',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: MonitorSmartphone,
    title: 'Produtos Digitais',
    text: 'UX, front-end, apps multiplataforma e experiencias responsivas para uso diario.',
    tag: '06',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Layers,
    title: 'Squads Dedicados',
    text: 'Times enxutos com produto, engenharia, QA e arquitetura trabalhando por entregas semanais.',
    tag: '07',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Database,
    title: 'Modernizacao',
    text: 'Desacoplamento gradual, evolucao de legados e migracoes sem paralisar a operacao.',
    tag: '08',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
]

const processSteps = [
  {
    title: 'Discovery',
    text: 'Entendemos o negocio, priorizamos processos e definimos o escopo do sistema customizavel.',
    detail: 'Mapeamos regras, usuarios, integracoes e pontos de suporte para transformar a demanda em arquitetura executavel.',
    icon: SearchCheck,
    visual: 'discovery',
  },
  {
    title: 'Arquitetura',
    text: 'Desenhamos modulos, permissoes, dados e fluxos para a fabrica construir com previsibilidade.',
    detail: 'A base nasce preparada para personalizacao por cliente, evolucao de funcionalidades e controle de qualidade.',
    icon: Workflow,
    visual: 'architecture',
  },
  {
    title: 'Sprint',
    text: 'Construimos em ciclos curtos com validacao, testes e entregas incrementais do sistema.',
    detail: 'Cada sprint gera uma parte utilizavel: telas, automacoes, APIs, ajustes de regra e demonstracoes para tomada de decisao.',
    icon: TimerReset,
    visual: 'sprint',
  },
  {
    title: 'Suporte',
    text: 'Publicamos, monitoramos e sustentamos a solucao para o cliente operar com seguranca.',
    detail: 'Depois do go-live, mantemos evolucao, atendimento, observabilidade e melhorias continuas conforme o uso real.',
    icon: Headset,
    visual: 'support',
  },
]

const metrics = [
  { value: 4, suffix: 'x', label: 'ciclos de validacao por mes' },
  { value: 40, suffix: '%', label: 'menos retrabalho com discovery tecnico' },
  { value: 8, suffix: ' sem.', label: 'para um MVP operacional' },
  { value: 99, suffix: '%', label: 'foco em rastreabilidade de entrega' },
]

const cases = [
  {
    client: 'Santander',
    initials: 'SA',
    area: 'Plataforma de Capitalização',
    category: 'Fintech',
    year: '2026',
    title: 'Santander Capitalização',
    text: 'Redesenhamos a jornada de contratação e gestão de títulos com uma arquitetura modular, segura e preparada para alto volume transacional.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=82',
    logo: 'https://www.google.com/s2/favicons?domain=santander.com.br&sz=128',
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    metrics: [
      { value: '-38%', label: 'tempo de contratacao' },
      { value: '2.4x', label: 'mais conversao' },
      { value: '99.99%', label: 'disponibilidade' },
    ],
  },
  {
    client: 'Porto',
    initials: 'PO',
    area: 'Meios de pagamento',
    category: 'Payments',
    year: '2025',
    title: 'Meios de pagamento para jornadas digitais',
    text: 'Estruturamos integrações, conciliação e experiência de checkout para uma operação financeira com alta disponibilidade e rastreabilidade.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=82',
    logo: 'https://www.google.com/s2/favicons?domain=portoseguro.com.br&sz=128',
    stack: ['TypeScript', 'Node.js', 'Redis', 'Azure'],
    metrics: [
      { value: '-29%', label: 'falhas operacionais' },
      { value: '3.1x', label: 'mais velocidade no fluxo' },
      { value: '99.95%', label: 'disponibilidade' },
    ],
  },
  {
    client: 'SolarShare',
    initials: 'SS',
    area: 'Blockchain com Marketplace',
    category: 'Energytech',
    year: '2024',
    title: 'Blockchain para marketplace de energia',
    text: 'Criamos a experiência de compra, gestão e rastreio de ativos solares tokenizados, conectando marketplace, carteira e operação de energia.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=82',
    logo: 'https://www.google.com/s2/favicons?domain=solarshare.io&sz=128',
    stack: ['Next.js', 'Solidity', 'GraphQL', 'AWS'],
    metrics: [
      { value: '6 sem.', label: 'primeiro MVP' },
      { value: '+41%', label: 'conversao no marketplace' },
      { value: '12k', label: 'ativos monitorados' },
    ],
  },
  {
    client: 'ExoWorlds',
    initials: 'EX',
    area: 'NFT Game',
    category: 'GameFi',
    year: '2023',
    title: 'Ecossistema NFT para game online',
    text: 'Desenvolvemos módulos de inventário, marketplace e autenticação Web3 para conectar experiência de jogo, comunidade e economia digital.',
    image: 'https://images.unsplash.com/photo-1614680376739-414d95ff43df?auto=format&fit=crop&w=1200&q=82',
    logo: 'https://cdn1.epicgames.com/spt-assets/ef8b93fe96e148f68c3f915c286c1e6e/exoworlds-5b1rn.png',
    stack: ['React', 'Web3', 'Node.js', 'MongoDB'],
    metrics: [
      { value: '18k', label: 'itens digitais' },
      { value: '2.7x', label: 'mais retenção' },
      { value: '9', label: 'contratos integrados' },
    ],
  },
  {
    client: 'Sírio Libanês',
    initials: 'SL',
    area: 'Arquitetura FHIR',
    category: 'Healthtech',
    year: '2023',
    title: 'Arquitetura FHIR para interoperabilidade',
    text: 'Estruturamos integrações clínicas com padrões FHIR, governança de dados e serviços preparados para evolução segura da jornada hospitalar.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=82',
    logo: 'https://www.google.com/s2/favicons?domain=hospitalsiriolibanes.org.br&sz=128',
    stack: ['FHIR', 'Java', 'PostgreSQL', 'Kubernetes'],
    metrics: [
      { value: '32%', label: 'menos retrabalho' },
      { value: '4.8/5', label: 'satisfação interna' },
      { value: '99.9%', label: 'uptime do fluxo' },
    ],
  },
  {
    client: 'Techware',
    initials: 'TW',
    area: 'Plataforma com AI',
    category: 'IA',
    year: '2022',
    title: 'Plataforma operacional com inteligência artificial',
    text: 'Conectamos automações, indicadores e modelos de IA em uma plataforma para reduzir tarefas manuais e apoiar decisões recorrentes.',
    image: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=82',
    logo: 'https://www.google.com/s2/favicons?domain=techware.com.br&sz=128',
    stack: ['Python', 'OpenAI', 'TensorFlow', 'Docker'],
    metrics: [
      { value: '71%', label: 'automação de rotinas' },
      { value: '-63%', label: 'tempo de resposta' },
      { value: '92%', label: 'precisão assistida' },
    ],
  },
  {
    client: 'Gaviões',
    initials: 'GA',
    area: 'AI Facial',
    category: 'Visão computacional',
    year: '2026',
    title: 'Reconhecimento facial com IA',
    text: 'Criamos um fluxo de validação facial com cadastro, auditoria e monitoramento para apoiar operações de acesso com mais controle.',
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=1200&q=82',
    logo: 'https://www.google.com/s2/favicons?domain=lojagavioes.com.br&sz=128',
    stack: ['Python', 'OpenCV', 'React', 'PostgreSQL'],
    metrics: [
      { value: '94%', label: 'acurácia assistida' },
      { value: '-48%', label: 'tempo de validação' },
      { value: '24/7', label: 'monitoramento' },
    ],
  },
]

const makeLogoFallback = (initials) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="14" fill="#151522"/><text x="48" y="56" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="800" fill="#ffffff">${initials}</text></svg>`,
  )}`

const heroTechRows = [
  [
    ['MySQL', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'],
    ['PostgreSQL', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'],
    ['Java', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg'],
    ['Python', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'],
    ['JavaScript', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'],
    ['TypeScript', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg'],
    ['C#', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg'],
    ['React', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'],
    ['Angular', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg'],
    ['Vue.js', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg'],
    ['Node.js', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg'],
    ['Next.js', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg'],
    ['NestJS', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg'],
    ['Go', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg'],
  ],
  [
    ['Docker', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg'],
    ['Kubernetes', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg'],
    ['Jenkins', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg'],
    ['Git', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'],
    ['GitHub', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'],
    ['GitLab', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg'],
    ['MongoDB', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg'],
    ['Redis', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg'],
    ['Terraform', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg'],
    ['Salesforce', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg'],
    ['Oracle', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg'],
    ['AWS', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg'],
    ['Azure', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg'],
    ['Google Cloud', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg'],
  ],
  [
    ['Kafka', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg'],
    ['GraphQL', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg'],
    ['TensorFlow', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg'],
    ['OpenAI', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/openapi/openapi-original.svg'],
    ['Pandas', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg'],
    ['PyTorch', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg'],
    ['Flutter', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg'],
    ['Swift', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg'],
    ['Android', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg'],
    ['Figma', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'],
    ['Tailwind', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'],
    ['Sass', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg'],
    ['Linux', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg'],
    ['Nginx', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg'],
  ],
]

const companyLogos = [
  ['GitHub', 'https://cdn.simpleicons.org/github/8a8a8a'],
  ['Nike', 'https://cdn.simpleicons.org/nike/8a8a8a'],
  ['Lemon Squeezy', 'https://cdn.simpleicons.org/lemonsqueezy/8a8a8a'],
  ['Laravel', 'https://cdn.simpleicons.org/laravel/8a8a8a'],
  ['OpenAI', null],
  ['NVIDIA', 'https://cdn.simpleicons.org/nvidia/8a8a8a'],
  ['Google Cloud', 'https://cdn.simpleicons.org/googlecloud/8a8a8a'],
  ['Microsoft', null],
  ['Amazon AWS', null],
  ['Salesforce', null],
]

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 48)
        ticking = false
      })
      ticking = true
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="site-header" data-open={isOpen} data-scrolled={scrolled}>
      <nav className="nav-shell" aria-label="Principal">
        <a className="brand-link" href="#top" aria-label="FourCode home" onClick={closeMenu}>
          <img src="/fourcode-logo.svg" alt="FourCode" className="brand-logo" />
        </a>

        <div className="nav-center" aria-label="Secoes">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a className="nav-cta" href="#contato" onClick={closeMenu}>
            Contato
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <Menu className="menu-icon menu-open" aria-hidden="true" />
            <X className="menu-icon menu-close" aria-hidden="true" />
          </button>
        </div>

        <div className="mobile-menu">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="mobile-cta" href="#contato" onClick={closeMenu}>
            Conversar com especialista
          </a>
        </div>
      </nav>
    </header>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedMetric({ metric }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.7 })
  const value = useMotionValue(0)
  const rounded = useTransform(value, (latest) => {
    const formatted = Math.round(latest).toLocaleString('pt-BR')
    return `${formatted}${metric.suffix}`
  })

  useEffect(() => {
    if (!isInView) return undefined
    const controls = animate(value, metric.value, {
      duration: 1.2,
      ease: 'easeOut',
    })
    return () => controls.stop()
  }, [isInView, metric.value, value])

  return (
    <div className="metric-card" ref={ref}>
      <motion.strong>{rounded}</motion.strong>
      <span>{metric.label}</span>
    </div>
  )
}

function HeroTechPreview() {
  return (
    <div className="hero-tech-preview">
      <div className="hero-tech-fade left" aria-hidden="true" />
      <div className="hero-tech-fade right" aria-hidden="true" />
      {heroTechRows.map((row, rowIndex) => {
        const repeated = Array.from({ length: 4 }, () => row).flat()

        return (
          <div
            className="hero-tech-track"
            data-direction={rowIndex === 1 ? 'right' : 'left'}
            key={`tech-row-${rowIndex}`}
            aria-label={rowIndex === 0 ? 'Tecnologias usadas pela FourCode' : undefined}
            aria-hidden={rowIndex !== 0}
          >
            {repeated.map(([name, icon], index) => (
              <div className="hero-tech-card" key={`${name}-${rowIndex}-${index}`} aria-hidden={index >= row.length}>
                <img src={icon} alt="" loading="lazy" />
                <span>{name}</span>
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-scan" aria-hidden="true" />
      <div className="container hero-content">
        <Reveal className="hero-copy">
          <a className="announcement" href="#servicos">
            <span>Novo: Code Units - Squads de Elite com IA Integrada</span>
            <span className="announcement-separator" />
            <span className="announcement-icon" aria-hidden="true">
              <ArrowRight />
              <ArrowRight />
            </span>
          </a>

          <h1>Software, IA e especialistas de elite para acelerar seu projeto</h1>
          <p>
            Mais do que software e mais do que equipes. A FourCode entrega
            inteligencia de execucao. Combinamos especialistas de elite com IA
            integrada para transformar seus projetos em resultados com maxima
            qualidade, eficiencia e controle.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#contato">
              Fale com um especialista
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <HeroTechPreview />
      </div>
    </section>
  )
}

function CompanyTrust() {
  const repeated = [...companyLogos, ...companyLogos]

  return (
    <section className="company-trust-section" aria-label="Empresas de referencia">
      <div className="container">
        <p>Confiança das principais empresas do mercado</p>
      </div>
      <div className="company-logo-marquee">
        <div className="company-logo-track">
          {repeated.map(([name, logo], index) => (
            <div className="company-logo" key={`${name}-${index}`} aria-hidden={index >= companyLogos.length}>
              {logo ? <img src={logo} alt="" loading="lazy" /> : null}
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const progressRef = useRef(null)
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: 'start',
      containScroll: 'trimSnaps',
      dragFree: true,
      duration: 26,
      skipSnaps: true,
    },
  )

  const updateProgress = () => {
    const progressNode = progressRef.current
    if (!emblaApi || !progressNode) return
    const progress = Math.min(1, Math.max(0, emblaApi.scrollProgress()))
    progressNode?.style.setProperty('--progress', String(Math.max(progress, 0.08)))
  }

  useEffect(() => {
    if (!emblaApi) return undefined

    updateProgress()

    emblaApi
      .on('scroll', updateProgress)
      .on('select', updateProgress)
      .on('reInit', updateProgress)

    return () => {
      emblaApi
        .off('scroll', updateProgress)
        .off('select', updateProgress)
        .off('reInit', updateProgress)
    }
  }, [emblaApi])

  const handleWheel = (event) => {
    if (!emblaApi) return
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return

    const engine = emblaApi.internalEngine()
    const nextTarget = engine.limit.constrain(engine.target.get() - event.deltaY * 0.58)

    if (nextTarget === engine.target.get()) return

    event.preventDefault()
    engine.scrollBody.useBaseFriction().useDuration(13)
    engine.scrollTo.distance(nextTarget - engine.target.get(), false)
  }

  return (
    <section className="solutions-section" id="servicos">
      <div className="container solutions-container">
        <Reveal className="solutions-heading">
          <span className="solutions-pill"><span className="solutions-dot" aria-hidden="true" /> Soluções</span>
          <h2>Da estratégia à execução: tudo que seu projeto precisa</h2>
          <p>
            Para crescer com IA e engenharia especializada
          </p>
        </Reveal>
      </div>

      <div
        className="solutions-carousel"
        ref={emblaRef}
        onWheel={handleWheel}
        aria-label="Carrossel de soluções FourCode"
      >
        <div className="solutions-track">
          {services.map((service) => (
              <article className="solution-slide" key={service.title}>
                <img src={service.image} alt="" loading="lazy" />
                <div className="solution-overlay" />
                <div className="solution-content">
                  <span>{service.tag}</span>
                  <h3>{service.title}</h3>
                </div>
                <p>{service.text}</p>
              </article>
          ))}
        </div>
      </div>

      <div className="solutions-progress" ref={progressRef} aria-hidden="true">
        <span />
      </div>
      <p className="solutions-hint">Arraste para explorar todas as soluções</p>
    </section>
  )
}

function createProcessObject(step) {
  const group = new THREE.Group()
  const pink = new THREE.MeshStandardMaterial({ color: 0xff5ba8, roughness: 0.36, metalness: 0.34 })
  const violet = new THREE.MeshStandardMaterial({ color: 0x8b31ff, roughness: 0.32, metalness: 0.42 })
  const glass = new THREE.MeshStandardMaterial({
    color: 0xbdd9ff,
    roughness: 0.12,
    metalness: 0.1,
    transparent: true,
    opacity: 0.58,
  })
  const dark = new THREE.MeshStandardMaterial({ color: 0x0d1028, roughness: 0.48, metalness: 0.28 })
  const green = new THREE.MeshStandardMaterial({ color: 0x5ef0b0, roughness: 0.34, metalness: 0.24 })
  const softWhite = new THREE.MeshStandardMaterial({ color: 0xf5f4ff, roughness: 0.42, metalness: 0.08 })
  const mutedPanel = new THREE.MeshStandardMaterial({ color: 0x1a2048, roughness: 0.5, metalness: 0.2 })

  if (step.visual === 'discovery') {
    const document = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.12, 0.08), mutedPanel)
    document.position.set(-0.2, -0.04, -0.1)
    document.rotation.z = 0.08

    const documentFold = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.09), glass)
    documentFold.position.set(0.14, 0.44, -0.04)
    documentFold.rotation.z = 0.08

    ;[-0.2, 0.02, 0.24].forEach((y, index) => {
      const line = new THREE.Mesh(new THREE.BoxGeometry(index === 1 ? 0.52 : 0.42, 0.035, 0.08), softWhite)
      line.position.set(-0.22, y, 0.01)
      line.rotation.z = 0.08
      group.add(line)
    })

    const lensGlass = new THREE.Mesh(new THREE.CircleGeometry(0.5, 48), glass)
    lensGlass.position.set(0.18, 0.03, 0.12)
    const lens = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.065, 22, 88), pink)
    lens.position.set(0.18, 0.03, 0.16)
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.74, 24), pink)
    handle.rotation.z = -Math.PI / 4
    handle.position.set(0.68, -0.46, 0.14)
    group.add(document, documentFold, lensGlass, lens, handle)
  }

  if (step.visual === 'architecture') {
    const positions = [
      [-0.68, -0.18, 0],
      [0, 0.38, 0],
      [0.7, -0.12, 0],
      [0.1, -0.66, 0],
    ]
    positions.forEach((position, index) => {
      const module = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), index === 1 ? pink : glass)
      module.position.set(...position)
      group.add(module)
    })
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xff7dbd, transparent: true, opacity: 0.74 })
    const linePoints = positions.map(([x, y, z]) => new THREE.Vector3(x, y, z))
    group.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(linePoints), lineMaterial))
  }

  if (step.visual === 'sprint') {
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.92, 0.1), mutedPanel)
    board.position.set(0.14, -0.04, -0.08)

    ;[-0.26, 0.08, 0.42].forEach((x, column) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.68, 0.07), dark)
      rail.position.set(x, -0.04, 0.01)
      group.add(rail)

      ;[0.18, -0.04, -0.26].forEach((y, row) => {
        const card = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.08), row === column ? pink : glass)
        card.position.set(x, y, 0.1)
        group.add(card)
      })
    })

    const timerRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 22, 72), softWhite)
    timerRing.position.set(-0.62, 0.42, 0.18)
    const timerButton = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.08), pink)
    timerButton.position.set(-0.62, 0.79, 0.18)
    const timerHand = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.26, 0.05), green)
    timerHand.position.set(-0.52, 0.5, 0.22)
    timerHand.rotation.z = -0.82
    group.add(board, timerRing, timerButton, timerHand)
  }

  if (step.visual === 'support') {
    const chat = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.66, 0.08), mutedPanel)
    chat.position.set(0.12, 0.04, -0.18)
    const chatTail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.08), mutedPanel)
    chatTail.position.set(-0.24, -0.36, -0.18)
    chatTail.rotation.z = 0.68

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.065, 24, 88), violet)
    ring.position.set(0, 0.08, 0.08)
    const leftPad = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.46, 0.18), pink)
    const rightPad = leftPad.clone()
    leftPad.position.set(-0.58, -0.03, 0.15)
    rightPad.position.set(0.58, -0.03, 0.15)

    const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.52, 16), green)
    mic.rotation.z = Math.PI / 2.8
    mic.position.set(0.42, -0.43, 0.16)
    const micTip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 24, 24), green)
    micTip.position.set(0.16, -0.55, 0.16)
    group.add(chat, chatTail, ring, leftPad, rightPad, mic, micTip)
  }

  return group
}

function ProcessVisual({ activeStep }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0.15, 4.6)

    const group = createProcessObject(activeStep)
    group.rotation.x = -0.14
    scene.add(group)

    const ambient = new THREE.AmbientLight(0xffffff, 1.25)
    const key = new THREE.DirectionalLight(0xffd4ec, 2.4)
    key.position.set(2.8, 3.2, 4)
    const fill = new THREE.PointLight(0x35d7ff, 1.3, 7)
    fill.position.set(-2.4, -1, 2)
    scene.add(ambient, key, fill)

    const grid = new THREE.GridHelper(7, 14, 0x3a1659, 0x171124)
    grid.position.y = -1.18
    grid.material.transparent = true
    grid.material.opacity = 0.32
    scene.add(grid)

    const resize = () => {
      const { clientWidth, clientHeight } = canvas
      renderer.setSize(clientWidth, clientHeight, false)
      camera.aspect = clientWidth / clientHeight
      camera.updateProjectionMatrix()
    }

    let frame = 0
    const animateScene = () => {
      const elapsed = performance.now()
      group.rotation.y = Math.sin(elapsed * 0.001) * 0.16
      group.position.y = Math.sin(elapsed * 0.0014) * 0.05
      renderer.render(scene, camera)
      frame = window.requestAnimationFrame(animateScene)
    }

    resize()
    window.addEventListener('resize', resize)
    animateScene()

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        }
      })
      renderer.dispose()
    }
  }, [activeStep])

  return <canvas className="process-canvas" ref={canvasRef} aria-label={`Visual 3D da etapa ${activeStep.title}`} />
}

function Process() {
  const [active, setActive] = useState(0)
  const activeStep = processSteps[active]

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % processSteps.length)
    }, 3000)
    return () => window.clearTimeout(timer)
  }, [active])

  return (
    <section className="process-section" id="como-funciona">
      <div className="container process-container">
        <Reveal className="process-heading">
          <span className="solutions-pill"><span className="solutions-dot" aria-hidden="true" /> Processo</span>
          <h2>Metodologia ágil para criar sistemas customizáveis</h2>
          <p>Como a FourCode transforma necessidade em software sob medida com sustentação contínua.</p>
        </Reveal>

        <div className="process-steps" role="tablist" aria-label="Etapas do processo FourCode">
          {processSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <button
                className="process-step-card"
                data-active={active === index}
                key={step.title}
                onClick={() => setActive(index)}
                role="tab"
                type="button"
                aria-selected={active === index}
              >
                <span className="process-step-icon"><Icon aria-hidden="true" /></span>
                <strong>0{index + 1}</strong>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                {active === index && <span className="process-step-fill" />}
              </button>
            )
          })}
        </div>

        <div className="process-visual-panel">
          <ProcessVisual activeStep={activeStep} />
          <motion.div
            className="process-explanation"
            key={activeStep.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32 }}
          >
            <span>{activeStep.title}</span>
            <h3>{activeStep.text}</h3>
            <p>{activeStep.detail}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Results() {
  return (
    <section className="section dark-band results-section" id="resultados">
      <div className="container">
        <Reveal className="section-heading center">
          <span className="section-eyebrow">Resultados</span>
          <h2>Velocidade com controle tecnico e visibilidade de produto.</h2>
          <p>
            O foco e reduzir incerteza, entregar em ciclos curtos e manter a
            base pronta para crescer depois do primeiro release.
          </p>
        </Reveal>

        <div className="metrics-grid">
          {metrics.map((metric) => (
            <AnimatedMetric metric={metric} key={metric.label} />
          ))}
        </div>

        <Reveal className="results-panel">
          <div className="results-panel-copy">
            <span className="section-eyebrow">Controle executivo</span>
            <h3>Um painel claro para acompanhar decisao, entrega e risco.</h3>
            <p>
              Cada sprint conecta progresso de negocio com sinais tecnicos:
              cobertura de testes, estabilidade, custo cloud, uso real e
              prioridades da proxima semana.
            </p>
          </div>
          <div className="signal-grid" aria-hidden="true">
            <span className="signal active">Discovery</span>
            <span className="signal active">Arquitetura</span>
            <span className="signal active">Build</span>
            <span className="signal">QA</span>
            <span className="signal">Deploy</span>
            <span className="signal">Metricas</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Cases() {
  const [active, setActive] = useState(0)
  const current = cases[active]
  const currentCase = String(active + 1).padStart(2, '0')

  const goTo = (direction) => {
    setActive((value) => (value + direction + cases.length) % cases.length)
  }

  return (
    <section className="section cases-section" id="cases">
      <div className="container cases-container">
        <Reveal className="cases-header">
          <div>
            <span className="cases-eyebrow">
              <span aria-hidden="true" />
              Cases
              <small>/</small>
              Impacto em producao
            </span>
            <h2>Tecnologia que move negócios.</h2>
          </div>
        </Reveal>

        <Reveal className="case-carousel">
          <div className="case-selector" role="tablist" aria-label="Selecionar case">
            {cases.map((item, index) => (
              <button
                key={item.client}
                type="button"
                role="tab"
                aria-selected={active === index}
                className={`case-option${active === index ? ' active' : ''}`}
                onClick={() => setActive(index)}
              >
                <span className="case-option-logo">
                  <img
                    src={item.logo}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.onerror = null
                      event.currentTarget.src = makeLogoFallback(item.initials)
                    }}
                  />
                </span>
                <span className="case-option-copy">
                  <strong>{item.client}</strong>
                  <small>{item.area}</small>
                </span>
                <ArrowRight aria-hidden="true" />
              </button>
            ))}
          </div>

          <motion.article
            className="case-card"
            key={current.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="case-media">
              <img src={current.image} alt="" loading="lazy" />
              <div className="case-media-glow" aria-hidden="true" />
            </div>
            <div className="case-panel">
              <div className="case-meta">
                <span>{current.category}</span>
                <span>{current.year}</span>
                <span>Case {currentCase}</span>
              </div>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
              <div className="case-metrics">
                {current.metrics.map((metric) => (
                  <div className="case-metric" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
              <div className="case-stack">
                {current.stack.map((item) => (
                  <small key={item}>{item}</small>
                ))}
              </div>
            </div>
          </motion.article>

          <div className="case-controls">
            <button type="button" aria-label="Case anterior" onClick={() => goTo(-1)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Proximo case" onClick={() => goTo(1)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section contact-section" id="contato">
      <div className="container contact-layout">
        <Reveal className="contact-copy">
          <span className="section-eyebrow">Contato</span>
          <h2>Vamos transformar uma demanda em plano de execucao.</h2>
          <p>
            Conte o objetivo, o momento do produto e o que precisa sair do papel.
            A FourCode estrutura o caminho tecnico e o primeiro ciclo de entrega.
          </p>
          <div className="contact-checks">
            <span><CheckCircle2 aria-hidden="true" /> Diagnostico inicial</span>
            <span><CheckCircle2 aria-hidden="true" /> Roadmap de MVP</span>
            <span><CheckCircle2 aria-hidden="true" /> Estimativa de squad</span>
          </div>
          <div className="contact-legal">
            <span>CNPJ</span>
            <strong>56.635.004/0001-09</strong>
          </div>
        </Reveal>

        <Reveal className="contact-form-wrap" delay={0.1}>
          <form className="contact-form" onSubmit={onSubmit}>
            <label>
              Nome
              <input name="name" type="text" placeholder="Seu nome" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="voce@empresa.com" required />
            </label>
            <label>
              O que voce quer construir?
              <textarea
                name="message"
                rows="4"
                placeholder="Ex.: MVP SaaS, automacao com IA, modernizacao..."
                required
              />
            </label>
            <button className="primary-button full" type="submit">
              Enviar briefing
              <MessageSquare aria-hidden="true" />
            </button>
            {submitted && (
              <p className="form-success" role="status">
                Briefing registrado nesta interface. Conecte um endpoint para envio real quando quiser publicar.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <img src="/fourcode-logo.svg" alt="FourCode" />
        <span>Software, IA e squads para produtos digitais.</span>
        <a href="#top">Voltar ao topo</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <ReactLenis
      root
      options={{
        anchors: true,
        autoRaf: true,
        lerp: 0.12,
        smoothWheel: true,
        wheelMultiplier: 0.94,
        prevent: (node) => Boolean(node.closest?.('.solutions-carousel')),
      }}
    >
      <Header />
      <main>
        <Hero />
        <CompanyTrust />
        <Services />
        <Process />
        <Results />
        <Cases />
        <Contact />
      </main>
      <Footer />
    </ReactLenis>
  )
}
