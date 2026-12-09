
import { useState } from 'react'
import {
  LayoutDashboard,
  GraduationCap,
  MessageSquare,
  Trophy,
  UserRound,
  Target,
  Flame,
  ArrowRight,
  Star,
  Menu,
  X
} from 'lucide-react'

import Simulator from './pages/Simulator.jsx'

function App() {
  const [active, setActive] = useState('Início')
  const [menuOpen, setMenuOpen] = useState(false)

  const navigation = [
    { name: 'Início', icon: LayoutDashboard },
    { name: 'Treinamentos', icon: GraduationCap },
    { name: 'Simulador IA', icon: MessageSquare },
    { name: 'Ranking', icon: Trophy },
    { name: 'Meu perfil', icon: UserRound }
  ]

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">V</div>
          <div>
            <h2>Vende<span>Pro</span></h2>
            <small>ACADEMIA DE VENDAS</small>
          </div>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X />
          </button>
        </div>

        <p className="menu-label">MENU PRINCIPAL</p>

        <nav>
          {navigation.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? 'selected' : ''}`}
                onClick={() => {
                  setActive(item.name)
                  setMenuOpen(false)
                }}
              >
                <Icon size={19} />
                {item.name}
                {item.name === 'Simulador IA' && <span className="new">IA</span>}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="pro-card">
            <Star size={20} />
            <strong>Seu potencial não tem limites.</strong>
            <p>Treine todos os dias e evolua profissionalmente.</p>
          </div>
          <small>VENDEPRO © 2026</small>
        </div>
      </aside>

      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)} />
      )}

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)}>
            <Menu />
          </button>
          <div>
            <span className="online-dot" />
            <span className="top-label">PLATAFORMA DE TREINAMENTO</span>
          </div>
          <div className="avatar">VP</div>
        </header>

        {active === 'Simulador IA' ? (
          <Simulator />
        ) : (
          <section className="content">
            <div className="welcome">
              <div>
                <span className="eyebrow">SUA EVOLUÇÃO COMEÇA AQUI</span>
                <h1>Bem-vindo ao <span>VendePro.</span></h1>
                <p>Prepare-se para desenvolver habilidades de vendas extraordinárias.</p>
              </div>
              <div className="welcome-icon">
                <GraduationCap size={55} />
              </div>
            </div>

            <div className="stats">
              <div className="stat-card">
                <div className="stat-icon orange"><Target /></div>
                <div><small>Treinamentos</small><strong>00</strong><span>Concluídos</span></div>
              </div>
              <div className="stat-card">
                <div className="stat-icon blue"><Star /></div>
                <div><small>Pontuação</small><strong>000</strong><span>Pontos conquistados</span></div>
              </div>
              <div className="stat-card">
                <div className="stat-icon yellow"><Flame /></div>
                <div><small>Sequência</small><strong>00</strong><span>Dias treinando</span></div>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <span className="eyebrow">SUA JORNADA</span>
                <h2>Central de treinamento</h2>
              </div>
            </div>

            <div className="training-grid">
              <article className="training-card featured">
                <div className="card-tag">TREINAMENTO PRINCIPAL</div>
                <div className="training-icon"><MessageSquare size={28} /></div>
                <h3>Simulador de clientes IA</h3>
                <p>Enfrente clientes em situações de atendimento. Aprenda a negociar, argumentar e fechar vendas.</p>
                <button onClick={() => setActive('Simulador IA')}>
                  Entrar no simulador <ArrowRight size={17} />
                </button>
              </article>

              <article className="training-card">
                <div className="training-icon blue-bg"><GraduationCap size={28} /></div>
                <h3>Escola de vendas</h3>
                <p>Aprenda técnicas profissionais de comunicação, negociação e atendimento.</p>
                <button className="secondary-btn" onClick={() => setActive('Treinamentos')}>
                  Explorar aulas <ArrowRight size={17} />
                </button>
              </article>

              <article className="training-card">
                <div className="training-icon purple-bg"><Trophy size={28} /></div>
                <h3>Desafios profissionais</h3>
                <p>Supere situações difíceis e conquiste novos níveis de habilidade.</p>
                <button className="secondary-btn" onClick={() => setActive('Ranking')}>
                  Ver desafios <ArrowRight size={17} />
                </button>
              </article>
            </div>

            <div className="bottom-banner">
              <div>
                <span className="eyebrow">MENTALIDADE DE CAMPEÃO</span>
                <h2>Grandes vendedores são construídos.</h2>
                <p>Conhecimento, prática e consistência. Esse é o caminho.</p>
              </div>
              <Star size={42} />
            </div>

            <footer>VENDEPRO • DOMINE A ARTE DE VENDER.</footer>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
