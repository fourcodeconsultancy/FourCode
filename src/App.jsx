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
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Menu,
  MessageSquare,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  Workflow,
  X,
} from 'lucide-react'

const navItems = [
  { label: 'Solucoes', href: '#servicos' },
  { label: 'Como Funciona', href: '#como-funciona' },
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
    title: 'Diagnostico',
    text: 'Mapeamos objetivo, restricoes, integracoes e pontos de risco antes de propor arquitetura.',
    icon: Target,
  },
  {
    title: 'Plano de execucao',
    text: 'Quebramos o produto em ciclos curtos, com backlog, criterios de aceite e marcos tecnicos.',
    icon: GitBranch,
  },
  {
    title: 'Squad em movimento',
    text: 'Desenvolvimento, IA, QA e DevOps avancam juntos com demos, metricas e comunicacao clara.',
    icon: Workflow,
  },
  {
    title: 'Operacao e escala',
    text: 'Entregamos documentacao, observabilidade e sustentacao para o produto crescer sem atrito.',
    icon: Rocket,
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
    area: 'Plataforma SaaS',
    title: 'MVP B2B com billing, painel admin e API publica',
    text: 'Arquitetura modular, autenticacao, planos de assinatura e telemetria desde o primeiro release.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    result: 'Primeira versao pronta para pilotos comerciais em 8 semanas.',
  },
  {
    area: 'Automacao com IA',
    title: 'Triagem inteligente para operacao de atendimento',
    text: 'Classificacao automatica, busca semantica e fila priorizada conectadas ao CRM existente.',
    stack: ['OpenAI', 'Python', 'Vector DB', 'APIs'],
    result: 'Reducao de gargalos operacionais e base pronta para agentes autonomos.',
  },
  {
    area: 'Modernizacao',
    title: 'Desacoplamento progressivo de sistema legado',
    text: 'Novas APIs, testes de contrato e observabilidade para evoluir sem interromper a rotina do time.',
    stack: ['.NET', 'Docker', 'Azure', 'CI/CD'],
    result: 'Menos risco em deploys e evolucao por dominios independentes.',
  },
]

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

function Process() {
  return (
    <section className="section process-section" id="como-funciona">
      <div className="container process-layout">
        <Reveal className="section-heading sticky-heading">
          <span className="section-eyebrow">Como funciona</span>
          <h2>Um processo direto, com engenharia participando desde o inicio.</h2>
          <p>
            A execucao fica visivel em todas as etapas: backlog, decisoes
            tecnicas, riscos, demos e proximos passos.
          </p>
        </Reveal>

        <div className="process-list">
          {processSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <Reveal className="process-item" key={step.title} delay={index * 0.06}>
                <span className="step-number">0{index + 1}</span>
                <Icon aria-hidden="true" />
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            )
          })}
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

  const goTo = (direction) => {
    setActive((value) => (value + direction + cases.length) % cases.length)
  }

  return (
    <section className="section cases-section" id="cases">
      <div className="container">
        <Reveal className="section-heading">
          <span className="section-eyebrow">Cases</span>
          <h2>Exemplos de entregas que uma fabrica moderna precisa dominar.</h2>
        </Reveal>

        <Reveal className="case-carousel">
          <div className="case-selector" role="tablist" aria-label="Selecionar case">
            {cases.map((item, index) => (
              <button
                key={item.area}
                type="button"
                role="tab"
                aria-selected={active === index}
                className={active === index ? 'active' : ''}
                onClick={() => setActive(index)}
              >
                {item.area}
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
            <span>{current.area}</span>
            <h3>{current.title}</h3>
            <p>{current.text}</p>
            <div className="case-stack">
              {current.stack.map((item) => (
                <small key={item}>{item}</small>
              ))}
            </div>
            <div className="case-result">
              <Sparkles aria-hidden="true" />
              <strong>{current.result}</strong>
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
