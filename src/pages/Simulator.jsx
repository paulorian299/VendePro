
import { useState } from 'react'
import {
  MessageSquare,
  Target,
  Trophy,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  UserRound
} from 'lucide-react'

const scenarios = [
  {
    title: 'O cliente com uma receita',
    level: 'Iniciante',
    customer: 'Olá! Tenho uma receita e gostaria de saber se vocês têm o produto disponível. Também queria saber se existe uma opção equivalente.',
    objective: 'Atender com segurança e demonstrar profissionalismo.',
    answers: [
      {
        text: 'Vou verificar a disponibilidade e consultar nosso farmacêutico sobre a possibilidade de uma opção equivalente.',
        points: 100,
        feedback: 'Excelente! Você demonstrou atenção, iniciativa e respeitou a responsabilidade do farmacêutico.'
      },
      {
        text: 'Pode deixar que vou escolher outro produto parecido para você.',
        points: 0,
        feedback: 'Não escolha ou substitua medicamentos por conta própria. Essa avaliação deve envolver o farmacêutico.'
      },
      {
        text: 'Não sei. Você precisa procurar outra farmácia.',
        points: 10,
        feedback: 'Você poderia oferecer ajuda para verificar o estoque e encaminhar a dúvida ao profissional responsável.'
      },
      {
        text: 'Temos várias opções. Vou oferecer a mais cara.',
        points: 0,
        feedback: 'O atendimento deve considerar a necessidade do cliente, nunca priorizar o preço mais alto.'
      }
    ]
  },
  {
    title: 'O cliente preocupado com o preço',
    level: 'Intermediário',
    customer: 'Gostei do atendimento, mas achei o valor um pouco alto. Não queria gastar tanto hoje.',
    objective: 'Trabalhar a objeção sem pressionar o cliente.',
    answers: [
      {
        text: 'Entendo! Posso verificar as condições disponíveis e apresentar alternativas permitidas, respeitando sua necessidade.',
        points: 100,
        feedback: 'Muito bom! Você acolheu a objeção e ofereceu ajuda sem pressionar ou prometer algo que não verificou.'
      },
      {
        text: 'Se não comprar agora, vai acabar perdendo essa oportunidade.',
        points: 0,
        feedback: 'Evite criar pressão artificial. Respeite o orçamento e a decisão do cliente.'
      },
      {
        text: 'Esse é o preço. Não tem o que fazer.',
        points: 20,
        feedback: 'A resposta é pouco consultiva. Você poderia verificar condições ou opções disponíveis.'
      },
      {
        text: 'Vou garantir um desconto especial, mesmo sem consultar o sistema.',
        points: 0,
        feedback: 'Nunca prometa descontos sem confirmar as condições reais.'
      }
    ]
  },
  {
    title: 'A oportunidade de complementar a compra',
    level: 'Avançado',
    customer: 'Pronto, já escolhi o produto que precisava. É só isso mesmo.',
    objective: 'Identificar oportunidades sem empurrar produtos.',
    answers: [
      {
        text: 'Perfeito! Antes de finalizar, gostaria de verificar se precisa de algum item de higiene ou cuidado pessoal?',
        points: 100,
        feedback: 'Ótimo! Você abriu espaço para uma necessidade adicional sem insistência.'
      },
      {
        text: 'Você deveria levar mais três produtos para aproveitar a compra.',
        points: 0,
        feedback: 'Não recomende produtos sem entender se existe uma necessidade real.'
      },
      {
        text: 'Vou adicionar alguns itens e depois você decide.',
        points: 0,
        feedback: 'Nunca inclua produtos sem autorização do cliente.'
      },
      {
        text: 'Certo, vou finalizar. Obrigado pela preferência!',
        points: 60,
        feedback: 'Atendimento educado! Você respeitou o cliente, mas deixou de explorar uma oportunidade de forma consultiva.'
      }
    ]
  }
]

function Simulator() {
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [totalPoints, setTotalPoints] = useState(0)
  const [completed, setCompleted] = useState([])

  const scenario = scenarios[scenarioIndex]
  const finished = selected !== null
  const answer = finished ? scenario.answers[selected] : null
  const allFinished = completed.length === scenarios.length

  function chooseAnswer(index) {
    if (finished) return

    setSelected(index)
    setTotalPoints(points => points + scenario.answers[index].points)
    setCompleted(items => [...items, scenarioIndex])
  }

  function nextScenario() {
    if (scenarioIndex < scenarios.length - 1) {
      setScenarioIndex(index => index + 1)
      setSelected(null)
    }
  }

  function restart() {
    setScenarioIndex(0)
    setSelected(null)
    setTotalPoints(0)
    setCompleted([])
  }

  return (
    <div className="simulator-page">
      <div className="simulator-header">
        <div>
          <span className="simulator-eyebrow">TREINAMENTO PRÁTICO</span>
          <h1>Simulador de clientes</h1>
          <p>Aprenda a transformar atendimentos em experiências positivas.</p>
        </div>
        <div className="simulator-score">
          <Trophy size={21} />
          <div>
            <small>SUA PONTUAÇÃO</small>
            <strong>{totalPoints}</strong>
          </div>
        </div>
      </div>

      {allFinished ? (
        <section className="simulator-result">
          <Trophy size={55} />
          <span className="simulator-eyebrow">TREINAMENTO CONCLUÍDO</span>
          <h2>Você terminou os desafios!</h2>
          <strong className="final-score">{totalPoints} / 300 pontos</strong>
          <p>Continue praticando para desenvolver suas habilidades de atendimento e vendas.</p>
          <button onClick={restart}>
            <RotateCcw size={17} /> Refazer treinamento
          </button>
        </section>
      ) : (
        <>
          <div className="simulator-progress">
            <div>
              <span>DESAFIO {scenarioIndex + 1} DE {scenarios.length}</span>
              <strong>{Math.round((completed.length / scenarios.length) * 100)}% concluído</strong>
            </div>
            <div className="progress-track">
              <div style={{ width: `${(completed.length / scenarios.length) * 100}%` }} />
            </div>
          </div>

          <section className="scenario-card">
            <div className="scenario-top">
              <span className="scenario-level">{scenario.level}</span>
              <span><Target size={15} /> {scenario.title}</span>
            </div>

            <div className="customer-message">
              <div className="customer-avatar">
                <UserRound size={23} />
              </div>
              <div className="customer-content">
                <small>CLIENTE VIRTUAL</small>
                <p>{scenario.customer}</p>
              </div>
            </div>

            <div className="scenario-objective">
              <Target size={18} />
              <div>
                <strong>Seu objetivo</strong>
                <p>{scenario.objective}</p>
              </div>
            </div>
          </section>

          <section className="answer-section">
            <div className="answer-heading">
              <MessageSquare size={19} />
              <h2>Como você responderia?</h2>
            </div>

            <div className="answer-list">
              {scenario.answers.map((item, index) => (
                <button
                  key={index}
                  className={`answer-option ${
                    selected === index ? 'answer-selected' : ''
                  } ${
                    finished && item.points === 100 ? 'answer-correct' : ''
                  }`}
                  onClick={() => chooseAnswer(index)}
                  disabled={finished}
                >
                  <span className="answer-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{item.text}</span>
                  {finished && selected === index && (
                    <CheckCircle2 size={19} />
                  )}
                </button>
              ))}
            </div>
          </section>

          {finished && (
            <section className="answer-feedback">
              {answer.points === 100 ? (
                <CheckCircle2 size={23} />
              ) : (
                <AlertCircle size={23} />
              )}
              <div>
                <strong>{answer.points} pontos conquistados</strong>
                <p>{answer.feedback}</p>
              </div>
            </section>
          )}

          {finished && (
            <button className="next-challenge" onClick={nextScenario}>
              Próximo desafio <ArrowRight size={18} />
            </button>
          )}
        </>
      )}
    </div>
  )
}

export default Simulator
