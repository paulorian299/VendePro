
import { useState, useEffect } from 'react'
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
  X,
  Save,
  Clock,
  Award
} from 'lucide-react'

import Simulator from './pages/Simulator.jsx'

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function App() {
  const [active, setActive] = useState('Início')
  const [menuOpen, setMenuOpen] = useState(false)

  const [profile, setProfile] = useState(() =>
    readStorage('vendepro_profile', {
      name: '',
      segment: ''
    })
  )

  const [results, setResults] = useState(() =>
    readStorage('vendepro_results', [])
  )

  const [saved, setSaved] = useState(false)

  useEffect(() => {
    localStorage.setItem('vendepro_profile', JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    localStorage.setItem('vendepro_results', JSON.stringify(results))
  }, [results])

  // Atualiza o histórico quando o simulador conclui um nível
  useEffect(() => {
    function updateResults() {
      setResults(readStorage('vendepro_results', []))
    }

    window.addEventListener(
      'vendepro_results_updated',
      updateResults
    )

    return () => {
      window.removeEventListener(
        'vendepro_results_updated',
        updateResults
      )
    }
  }, [])

  const navigation = [
    { name: 'Início', icon: LayoutDashboard },
    { name: 'Treinamentos', icon: GraduationCap },
    { name: 'Simulador IA', icon: MessageSquare },
    { name: 'Ranking', icon: Trophy },
    { name: 'Meu perfil', icon: UserRound }
  ]

  const totalTrainings = results.length

  const totalPoints = results.reduce(
    (total, item) => total + Number(item.score ?? item.nota ?? 0),
    0
  )

  const average = totalTrainings
    ? (totalPoints / totalTrainings).toFixed(1)
    : '0.0'

  function saveProfile() {
    localStorage.setItem('vendepro_profile', JSON.stringify(profile))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  function openPage(page) {
    setActive(page)
    setMenuOpen(false)
  }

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
                onClick={() => openPage(item.name)}
              >
                <Icon size={19} />
                {item.name}
                {item.name === 'Simulador IA' && (
                  <span className="new">IA</span>
                )}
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

          <button
            className="avatar"
            onClick={() => openPage('Meu perfil')}
            title="Meu perfil"
          >
            {profile.name ? profile.name.charAt(0).toUpperCase() : 'VP'}
          </button>
        </header>

        {active === 'Simulador IA' ? (
          <Simulator />
        ) : active === 'Meu perfil' ? (

          <section className="content">
            <div className="welcome">
              <div>
                <span className="eyebrow">SUA IDENTIDADE PROFISSIONAL</span>
                <h1>Meu <span>perfil.</span></h1>
                <p>Acompanhe sua trajetória e seus resultados no VendePro.</p>
              </div>
              <div className="welcome-icon">
                <UserRound size={55} />
              </div>
            </div>

            <div className="training-card">
              <div className="training-icon">
                <UserRound size={28} />
              </div>

              <h3>Informações pessoais</h3>
              <p>Personalize seu perfil de treinamento.</p>

              <div style={{ marginTop: 24 }}>
                <label>Seu nome</label>
                <input
                  type="text"
                  placeholder="Digite seu nome"
                  value={profile.name}
                  onChange={e =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: 14,
                    margin: '8px 0 20px',
                    borderRadius: 10,
                    border: '1px solid #444',
                    background: '#181818',
                    color: '#fff',
                    boxSizing: 'border-box'
                  }}
                />

                <label>Seu segmento profissional</label>
                <select
                  value={profile.segment}
                  onChange={e =>
                    setProfile({ ...profile, segment: e.target.value })
                  }
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: 14,
                    margin: '8px 0 20px',
                    borderRadius: 10,
                    border: '1px solid #444',
                    background: '#181818',
                    color: '#fff',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="">Selecione seu segmento</option>
                  <option value="Farmácia">Farmácia</option>
                  <option value="Varejo">Varejo</option>
                  <option value="Alimentação">Alimentação</option>
                  <option value="Tecnologia">Tecnologia</option>
                  <option value="Imobiliário">Imobiliário</option>
                  <option value="Outros">Outros</option>
                </select>

                <button onClick={saveProfile}>
                  <Save size={17} />
                  {saved ? 'Perfil salvo!' : 'Salvar perfil'}
                </button>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <span className="eyebrow">SEU DESEMPENHO</span>
                <h2>Minha evolução</h2>
              </div>
            </div>

            <div className="stats">
              <div className="stat-card">
                <div className="stat-icon orange"><Target /></div>
                <div>
                  <small>Treinamentos</small>
                  <strong>{totalTrainings}</strong>
                  <span>Concluídos</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue"><Star /></div>
                <div>
                  <small>Nota média</small>
                  <strong>{average}</strong>
                  <span>De 0 a 10</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon yellow"><Award /></div>
                <div>
                  <small>Pontuação</small>
                  <strong>{totalPoints.toFixed(1)}</strong>
                  <span>Pontos acumulados</span>
                </div>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <span className="eyebrow">SUA TRAJETÓRIA</span>
                <h2>Histórico de treinamentos</h2>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="training-card">
                <Clock size={30} />
                <h3>Nenhum treinamento registrado ainda.</h3>
                <p>
                  Complete seu primeiro desafio no simulador e seus
                  resultados aparecerão aqui.
                </p>
                <button onClick={() => openPage('Simulador IA')}>
                  Começar treinamento <ArrowRight size={17} />
                </button>
              </div>
            ) : (
              <div className="training-grid">
                {[...results].reverse().map((item, index) => (
                  <article className="training-card" key={item.id || index}>
                    <div className="training-icon">
                      <Trophy size={25} />
                    </div>
                    <h3>{item.title || item.challenge || 'Treinamento'}</h3>
                    <p>
                      Nota: {Number(item.score ?? item.nota ?? 0).toFixed(1)}
                      /10
                    </p>
                    <small>
                      {item.date
                        ? new Date(item.date).toLocaleDateString('pt-BR')
                        : 'Data não informada'}
                    </small>
                  </article>
                ))}
              </div>
            )}

            <footer>VENDEPRO • DOMINE A ARTE DE VENDER.</footer>
          </section>

        ) : (
          <section className="content">
            <div className="welcome">
              <div>
                <span className="eyebrow">SUA EVOLUÇÃO COMEÇA AQUI</span>
                <h1>
                  Bem-vindo{profile.name ? `, ${profile.name}` : ' ao'}{' '}
                  <span>VendePro.</span>
                </h1>
                <p>
                  Prepare-se para desenvolver habilidades de vendas
                  extraordinárias.
                </p>
              </div>
              <div className="welcome-icon">
                <GraduationCap size={55} />
              </div>
            </div>

            <div className="stats">
              <div className="stat-card">
                <div className="stat-icon orange"><Target /></div>
                <div>
                  <small>Treinamentos</small>
                  <strong>{totalTrainings}</strong>
                  <span>Concluídos</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon blue"><Star /></div>
                <div>
                  <small>Pontuação</small>
                  <strong>{totalPoints.toFixed(1)}</strong>
                  <span>Pontos conquistados</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon yellow"><Flame /></div>
                <div>
                  <small>Nota média</small>
                  <strong>{average}</strong>
                  <span>De 0 a 10</span>
                </div>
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
                <div className="training-icon">
                  <MessageSquare size={28} />
                </div>
                <h3>Simulador de clientes IA</h3>
                <p>
                  Enfrente clientes em situações de atendimento. Aprenda a
                  negociar, argumentar e fechar vendas.
                </p>
                <button onClick={() => openPage('Simulador IA')}>
                  Entrar no simulador <ArrowRight size={17} />
                </button>
              </article>

              <article className="training-card">
                <div className="training-icon blue-bg">
                  <GraduationCap size={28} />
                </div>
                <h3>Escola de vendas</h3>
                <p>
                  Aprenda técnicas profissionais de comunicação, negociação e
                  atendimento.
                </p>
                <button
                  className="secondary-btn"
                  onClick={() => openPage('Treinamentos')}
                >
                  Explorar aulas <ArrowRight size={17} />
                </button>
              </article>

              <article className="training-card">
                <div className="training-icon purple-bg">
                  <Trophy size={28} />
                </div>
                <h3>Desafios profissionais</h3>
                <p>
                  Supere situações difíceis e conquiste novos níveis de
                  habilidade.
                </p>
                <button
                  className="secondary-btn"
                  onClick={() => openPage('Ranking')}
                >
                  Ver desafios <ArrowRight size={17} />
                </button>
              </article>
            </div>

            <div className="bottom-banner">
              <div>
                <span className="eyebrow">MENTALIDADE DE CAMPEÃO</span>
                <h2>Grandes vendedores são construídos.</h2>
                <p>
                  Conhecimento, prática e consistência. Esse é o caminho.
                </p>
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
