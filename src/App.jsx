
import './App.css'
import { useEffect } from 'react'


function App() {

useEffect(() => {
  const elements = document.querySelectorAll(
    '.hero-content, .hero-art, .about, .projects, .contact'
  )

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15 }
  )

  elements.forEach((element) => {
    element.classList.add('reveal')
    observer.observe(element)
  })

  return () => observer.disconnect()
}, [])

  return (
    <main className="website">
      <header className="header">
        <a href="#" className="logo">АНАСТАСИЯ<span>.</span></a>

        <nav>
          <a href="#about">Обо мне</a>
          <a href="#projects">Проекты</a>
          <a href="#contact">Контакты</a>
        </nav>

        <div className="header-status">
          <span className="status-dot"></span>
          Открыта к проектам
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span>01</span>
            <span>ПЕРСОНАЛЬНЫЙ САЙТ</span>
          </div>

          <h1>
            Привет, я
            <br />
            <span>Анастасия</span>
            <span className="title-star">✳</span>
          </h1>

          <p className="hero-description">
            Создаю сайты и превращаю идеи
            <br />
            в цифровые продукты
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Смотреть проекты <span>↗</span>
            </a>
            <a href="#about" className="secondary-button">
              Обо мне
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-circle"></div>
          <div className="art-square"></div>
          <div className="art-outline"></div>
          <div className="art-star">✳</div>
          <div className="art-caption">DESIGN<br />MEETS CODE</div>
          <div className="art-number">2026</div>
        </div>

        <div className="hero-bottom">
          <span>ВЕБ-РАЗРАБОТКА · ДИЗАЙН · ИДЕИ</span>
          <span>ЛИСТАЙТЕ НИЖЕ ↓</span>
        </div>
      </section>

      <section className="about" id="about">
        <div className="section-label">02 / ОБО МНЕ</div>
        <h2>Люблю создавать<br />что-то <span>своё</span></h2>
        <p>
          Я начинающий веб-разработчик, изучаю современные технологии
          и создаю собственные проекты. Мне нравится превращать идеи
          в удобные, красивые и работающие сайты.
        </p>
      </section>

      <section className="projects" id="projects">
        <div className="section-label">03 / МОИ ПРОЕКТЫ</div>
        <h2>То, что я <span>создала</span></h2>

        <div className="project-list">
          <a
            href="https://wardrobe-tau-nine.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="project-card wardrobe"
          >
            <div className="project-number">01</div>
            <div>
              <h3>WARDROBE</h3>
              <p>Приложение для организации гардероба</p>
            </div>
            <span className="project-arrow">↗</span>
          </a>

          <a
            href="https://finance-tracker-virid-six-26.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="project-card finance"
          >
            <div className="project-number">02</div>
            <div>
              <h3>FINANCE TRACKER</h3>
              <p>Приложение для управления финансами</p>
            </div>
            <span className="project-arrow">↗</span>
          </a>
        </div>
      </section>

      
{/* CONTACT */}
<section className="contact" id="contacts">
  <p className="section-label">04 / CONTACT</p>

  <h2>
    Давай создадим
    <br />
    что-нибудь красивое
  </h2>

  <p className="contact-description">
    Открыта к интересным идеям, экспериментам
    и новым проектам
  </p>

  <div className="contact-links">
    <a href="https://t.me/hedetta" target="_blank" rel="noreferrer">
      <span>01</span>
      <span>Telegram</span>
      <span>@hedetta ↗</span>
    </a>

    <a href="https://github.com/hedetta" target="_blank" rel="noreferrer">
      <span>02</span>
      <span>GitHub</span>
      <span>hedetta ↗</span>
    </a>

    <a href="mailto:kurockinaa50@gmail.com">
      <span>03</span>
      <span>Email</span>
      <span>Написать ↗</span>
    </a>
  </div>
</section>


      <footer>
        <span>© 2026 АНАСТАСИЯ</span>
        <span>СОЗДАНО С ИНТЕРЕСОМ К ДЕТАЛЯМ ✳</span>
      </footer>
    </main>
  )
}

export default App
