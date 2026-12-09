
import { useState } from 'react'
import {
  MessageSquare, Target, Trophy, ArrowRight, RotateCcw,
  CheckCircle2, AlertCircle, UserRound, Star, Send,
  Lock, ChevronLeft
} from 'lucide-react'

const beginner = [
  ['Primeiro contato', 'Bom dia. Estou procurando um produto, mas não sei exatamente onde encontrar.', 'Receber bem e identificar a necessidade.'],
  ['Cliente com pressa', 'Estou com muita pressa. Preciso ser atendido rapidamente!', 'Ser objetivo sem perder a qualidade.'],
  ['Cliente indeciso', 'Não sei qual dessas opções escolher. Você pode me ajudar?', 'Entender a necessidade antes de apresentar opções.'],
  ['Cliente econômico', 'Estou procurando algo que não pese no meu orçamento.', 'Respeitar o orçamento do cliente.'],
  ['Cliente reservado', 'Só estou olhando, obrigado.', 'Respeitar o espaço e deixar a ajuda disponível.'],
  ['Dúvida sobre estoque', 'Vocês têm esse produto disponível?', 'Verificar a disponibilidade corretamente.'],
  ['Cliente insatisfeito', 'Não gostei muito do atendimento que recebi da última vez.', 'Ouvir e acolher a reclamação.'],
  ['Cliente comparador', 'Na outra farmácia encontrei um preço diferente.', 'Responder com transparência.'],
  ['Pedido de informação', 'Pode me explicar melhor como funciona essa promoção?', 'Explicar condições sem inventar benefícios.'],
  ['Cliente com receita', 'Tenho uma receita e gostaria de saber se vocês têm esses produtos.', 'Consultar estoque e respeitar a orientação farmacêutica.'],
  ['Compra complementar', 'Já encontrei o que precisava. Vou levar somente isso.', 'Identificar necessidades adicionais sem insistência.'],
  ['Cliente desconfiado', 'Como sei que essa informação está correta?', 'Demonstrar transparência e segurança.'],
  ['Atendimento pelo telefone', 'Estou ligando para saber o preço de um produto.', 'Conduzir um atendimento telefônico claro.'],
  ['Cliente que reclama do preço', 'Nossa, achei esse valor muito caro!', 'Acolher a objeção e verificar alternativas.'],
  ['Cliente com dúvida', 'Não entendi muito bem o que você explicou.', 'Explicar novamente com clareza.'],
  ['Produto indisponível', 'Esse produto está em falta? E agora?', 'Oferecer ajuda sem prometer disponibilidade.'],
  ['Cliente acompanhado', 'Estou ajudando outra pessoa a fazer essa compra.', 'Ouvir e entender quem utilizará o produto.'],
  ['Cliente que pede desconto', 'Consegue fazer um descontinho para mim?', 'Consultar condições reais da empresa.'],
  ['Cliente que não quer esperar', 'Tem alguém que possa me atender agora?', 'Organizar o atendimento com educação.'],
  ['Finalização da compra', 'Acho que é só isso mesmo.', 'Finalizar com cordialidade.'],
  ['Cliente com reclamação', 'Comprei um produto e tive um problema com ele.', 'Encaminhar corretamente a reclamação.'],
  ['Cliente que pede indicação', 'O que você recomenda para mim?', 'Entender os limites da própria função.'],
  ['Cliente que mudou de ideia', 'Pensando melhor, não quero mais esse produto.', 'Respeitar a decisão sem pressionar.'],
  ['Cliente recorrente', 'Já sou cliente daqui há bastante tempo.', 'Valorizar o relacionamento.'],
  ['Atendimento completo', 'Quero resolver tudo de uma vez, mas não sei por onde começar.', 'Organizar o atendimento e identificar prioridades.']
]

const intermediate = [
  ['Objeção de preço', 'Gostei da opção, mas encontrei algo mais barato em outro lugar.', 'Argumentação transparente e respeito ao orçamento.'],
  ['Cliente impaciente', 'Já estou esperando há bastante tempo. Isso é um absurdo!', 'Desescalar a situação e oferecer encaminhamento.'],
  ['Cliente indeciso', 'Você me mostrou várias opções e agora estou ainda mais confuso.', 'Simplificar a escolha com perguntas.'],
  ['Concorrência', 'A outra farmácia sempre me atende melhor que vocês.', 'Evitar confronto e recuperar a confiança.'],
  ['Desconto impossível', 'Só compro se você conseguir pelo menos 20% de desconto.', 'Negociar apenas dentro das condições autorizadas.'],
  ['Reclamação anterior', 'Na última vez prometeram uma coisa e não cumpriram.', 'Reconhecer a experiência e buscar solução.'],
  ['Compra incompleta', 'Acho que esqueci alguma coisa, mas não lembro o quê.', 'Investigar necessidades sem empurrar produtos.'],
  ['Cliente desconfiado', 'Você está tentando me vender isso porque ganha comissão?', 'Demonstrar ética e transparência.'],
  ['Produto em falta', 'Preciso desse produto hoje. Não aceito ouvir que está em falta.', 'Apresentar caminhos possíveis sem inventar estoque.'],
  ['Comparação de marcas', 'Por que eu deveria escolher essa marca e não a outra?', 'Explicar informações verificáveis sem fazer alegações indevidas.'],
  ['Cliente que interrompe', 'Não precisa explicar tudo. Eu já sei como funciona!', 'Manter objetividade e escuta ativa.'],
  ['Venda adicional', 'Não quero levar mais nada. Só quero pagar.', 'Respeitar a decisão e encerrar bem.'],
  ['Cliente irritado', 'Vocês nunca resolvem nada! Sempre tenho problemas aqui.', 'Acolher sem discutir e buscar solução.'],
  ['Pedido fora da política', 'Abre uma exceção para mim. Ninguém vai descobrir.', 'Manter a integridade e explicar limites.'],
  ['Dúvida técnica', 'Você tem certeza de que essa informação está correta?', 'Reconhecer limites e consultar o profissional responsável.'],
  ['Cliente silencioso', '...', 'Conduzir a conversa sem pressionar.'],
  ['Cliente que muda o pedido', 'Na verdade, quero trocar tudo o que escolhi.', 'Reorganizar o atendimento com paciência.'],
  ['Urgência comercial', 'Tenho apenas dois minutos para resolver isso.', 'Priorizar informações e agir com clareza.'],
  ['Reclamação sobre promoção', 'Vi uma oferta anunciada, mas ela não aparece no caixa.', 'Verificar regras e encaminhar a divergência.'],
  ['Cliente que exige garantia', 'Você garante que vou conseguir o resultado que espero?', 'Evitar promessas e explicar limites.'],
  ['Cliente acompanhado por familiar', 'Meu familiar quer uma coisa, mas eu acho que deveria comprar outra.', 'Respeitar a autonomia e esclarecer necessidades.'],
  ['Cliente que questiona tudo', 'Por que você está perguntando tanta coisa?', 'Explicar o motivo das perguntas com naturalidade.'],
  ['Compra de alto valor', 'Não tenho certeza se vale a pena gastar tudo isso.', 'Ajudar a avaliar opções sem pressionar.'],
  ['Atendimento interrompido', 'Você começou a me atender e agora está falando com outra pessoa.', 'Reconhecer a falha e retomar o atendimento.'],
  ['Recuperação de confiança', 'Quero continuar comprando aqui, mas preciso voltar a confiar em vocês.', 'Reconstruir o relacionamento com atitudes concretas.']
]

const advanced = [
  ['Cliente que ameaça sair', 'Se você não resolver isso agora, vou comprar tudo na concorrência.', 'Recuperar a oportunidade sem prometer o impossível.'],
  ['Objeções consecutivas', 'Está caro. Não conheço essa marca. Não sei se vale a pena.', 'Responder por prioridades e investigar a objeção principal.'],
  ['Cliente agressivo verbalmente', 'Você não sabe trabalhar? Chama alguém que entenda!', 'Manter profissionalismo e estabelecer limites respeitosos.'],
  ['Meta sob pressão', 'Você precisa aumentar suas vendas, mas o movimento está baixo.', 'Planejar ações comerciais éticas e mensuráveis.'],
  ['Cliente que exige vantagem', 'Quero o preço promocional, mesmo que a promoção já tenha terminado.', 'Explicar regras e buscar alternativas autorizadas.'],
  ['Falha de comunicação', 'Um funcionário me informou uma coisa e você está dizendo outra.', 'Reconhecer a divergência e confirmar os fatos.'],
  ['Cliente muito experiente', 'Conheço esse mercado há anos. Não tente me ensinar.', 'Valorizar a experiência e manter uma conversa consultiva.'],
  ['Cliente que quer substituição', 'Não tem esse medicamento? Então me venda outro parecido.', 'Encaminhar a avaliação ao farmacêutico.'],
  ['Reclamação pública', 'Vou contar nas redes sociais como vocês me trataram.', 'Resolver o problema com respeito e transparência.'],
  ['Venda perdida', 'Depois de tudo isso, decidi não comprar.', 'Preservar o relacionamento e aprender com a objeção.'],
  ['Cliente que exige prioridade', 'Tenho pressa. Passe minha compra na frente de todo mundo.', 'Explicar a organização da fila e as prioridades aplicáveis.'],
  ['Conflito de informações', 'Pesquisei na internet e encontrei informações diferentes das suas.', 'Consultar fontes confiáveis e reconhecer incertezas.'],
  ['Cliente que culpa o vendedor', 'Você é responsável por esse problema e vai resolver sozinho.', 'Assumir o que cabe à função e envolver responsáveis.'],
  ['Cliente que pede algo inadequado', 'Eu sei que não é indicado, mas quero comprar mesmo assim.', 'Respeitar os limites profissionais e encaminhar adequadamente.'],
  ['Pressão por resultado', 'Seu gerente quer números. Como você vai vender mais sem pressionar?', 'Equilibrar metas e necessidades reais.'],
  ['Cliente que não aceita explicação', 'Não quero ouvir justificativa. Quero uma solução!', 'Ser objetivo e apresentar próximos passos concretos.'],
  ['Atendimento com erro', 'Você registrou meu pedido errado e agora estou prejudicado.', 'Reconhecer, corrigir e acompanhar a solução.'],
  ['Cliente que testa conhecimento', 'Me explique a diferença entre esses produtos sem consultar ninguém.', 'Não improvisar informações técnicas.'],
  ['Negociação difícil', 'Só fecho negócio se você fizer uma condição que não está disponível.', 'Negociar dentro da política comercial.'],
  ['Cliente que desvaloriza o serviço', 'Atendimento é tudo igual. Qualquer pessoa faz isso.', 'Demonstrar valor por meio de atitudes.'],
  ['Reclamações acumuladas', 'Tenho três problemas diferentes e ninguém resolveu nenhum.', 'Organizar prioridades e registrar cada questão.'],
  ['Cliente que ameaça cancelar', 'Vou cancelar meu cadastro e nunca mais volto.', 'Entender a causa e oferecer solução realista.'],
  ['Equipe sob pressão', 'Seu colega me passou para você porque não conseguiu resolver.', 'Assumir a continuidade sem culpar colegas.'],
  ['Oportunidade delicada', 'Quero comprar mais coisas, mas não sei se realmente preciso.', 'Investigar a necessidade e evitar excessos.'],
  ['Negociação final', 'Você tem uma última chance de me convencer a comprar.', 'Apresentar valor sem manipulação ou pressão.']
]

const expert = [
  ['O cliente impossível', 'Estou esperando há meia hora. O preço está errado, ninguém resolve nada e ainda querem que eu tenha paciência!', 'Administrar várias reclamações, estabelecer prioridades e apresentar um plano de solução.'],
  ['O cliente ranzinza', 'Você parece não entender nada. Já expliquei três vezes e não vou repetir!', 'Manter a calma, demonstrar escuta e reconstruir o diálogo.'],
  ['O cliente provocador', 'Quero ver se você é realmente bom ou se só decorou um discurso de vendas.', 'Demonstrar competência sem entrar em disputa de ego.'],
  ['O cliente que ameaça expor a loja', 'Tenho tudo registrado e vou publicar cada erro de vocês na internet!', 'Tratar a reclamação com seriedade e seguir os canais adequados.'],
  ['O cliente que exige o impossível', 'Quero o produto agora, pelo preço antigo e com entrega imediata. Não aceito outra resposta.', 'Separar o que pode ser resolvido do que depende de confirmação.'],
  ['O cliente que não confia em ninguém', 'Não acredito no que você diz. Não acredito no gerente e muito menos nessa empresa.', 'Reconstruir confiança com evidências e ações verificáveis.'],
  ['O cliente que humilha', 'Você é incompetente. Quero falar com alguém melhor preparado.', 'Manter respeito, estabelecer limites e oferecer encaminhamento.'],
  ['O cliente que compara tudo', 'A concorrência tem preço menor, entrega melhor e funcionários mais preparados. O que vocês têm de especial?', 'Diferenciar o serviço sem desmerecer concorrentes.'],
  ['O cliente que muda as regras', 'Agora não quero mais aquilo que pedi. Quero outra coisa e quero que resolva sem demora.', 'Gerenciar mudanças com clareza e confirmar cada decisão.'],
  ['O cliente que exige um favor', 'Você pode ignorar essa regra só hoje. Eu sou cliente antigo!', 'Manter a política sem desvalorizar o relacionamento.'],
  ['O cliente que desafia o conhecimento', 'Se você não consegue responder tudo de cabeça, não deveria estar trabalhando aqui.', 'Reconhecer limites e buscar informação confiável.'],
  ['O cliente que mistura problemas', 'Meu pedido atrasou, o preço mudou, fui mal atendido e ninguém me deu satisfação!', 'Separar problemas, definir responsáveis e combinar retorno.'],
  ['O cliente que quer uma promessa', 'Diga agora que isso vai resolver meu problema. Quero sua garantia pessoal.', 'Evitar garantias indevidas e explicar o que pode ser confirmado.'],
  ['O cliente que tenta manipular', 'Se você realmente se importasse comigo, faria essa exceção.', 'Demonstrar empatia sem abandonar regras e ética.'],
  ['O cliente que rejeita tudo', 'Não gostei dessa opção. Também não gostei da outra. Nenhuma serve!', 'Descobrir critérios reais antes de apresentar novas opções.'],
  ['O cliente que quer substituir medicamento', 'Não quero falar com farmacêutico. Você trabalha aqui, então escolha outro medicamento para mim.', 'Não ultrapassar atribuições e encaminhar ao farmacêutico.'],
  ['O cliente que culpa a equipe', 'Todo mundo aqui é igual. Ninguém tem capacidade de resolver nada.', 'Evitar generalizações e focar em ações concretas.'],
  ['O cliente que exige atendimento exclusivo', 'Quero que você pare tudo e cuide somente de mim.', 'Explicar limites operacionais e organizar o atendimento.'],
  ['O cliente que ameaça desistir', 'Estou indo embora agora. Se quiser me manter como cliente, faça alguma coisa!', 'Identificar a necessidade central e propor uma solução viável.'],
  ['O cliente que questiona a honestidade', 'Você está escondendo alguma coisa para conseguir fechar essa venda?', 'Apresentar informações com transparência e sem pressão.'],
  ['O cliente que quer desconto fora da regra', 'Se você não conseguir esse desconto, vou comprar no concorrente e a culpa será sua.', 'Manter firmeza e apresentar somente condições autorizadas.'],
  ['O cliente que desafia a liderança', 'Quero falar com o dono. Você não tem autoridade para resolver nada.', 'Reconhecer limites e fazer uma transferência bem conduzida.'],
  ['O cliente que reclama do atendimento anterior', 'O outro funcionário me tratou mal e ainda disse que eu estava errado.', 'Acolher sem julgar colegas e buscar os fatos.'],
  ['O cliente que não sabe o que quer', 'Quero uma solução completa, mas não sei explicar o que preciso. E não tenho paciência para perguntas.', 'Conduzir uma investigação breve, respeitosa e objetiva.'],
  ['O desafio final: tudo ao mesmo tempo', 'Estou irritado, com pressa, não confio na loja, achei o preço absurdo e quero uma solução agora. Se não resolver, acabou!', 'Combinar escuta, controle emocional, negociação ética e resolução de problemas.']
]

const levels = [
  { name: 'Iniciante', color: '#22c55e', questions: beginner },
  { name: 'Intermediário', color: '#38bdf8', questions: intermediate },
  { name: 'Avançado', color: '#f59e0b', questions: advanced },
  { name: 'Especialista', color: '#f97316', questions: expert }
]

const beginnerAnswers = [
  {
    text: 'Vou entender melhor o que você precisa e verificar as informações para ajudar com segurança.',
    points: 10,
    feedback: 'Excelente! Você demonstrou escuta, iniciativa e responsabilidade.'
  },
  {
    text: 'Vou escolher qualquer opção para resolver isso rapidamente.',
    points: 0,
    feedback: 'Evite decidir pelo cliente sem compreender sua necessidade.'
  },
  {
    text: 'Não sei. Você precisa procurar outra pessoa.',
    points: 3,
    feedback: 'Mesmo quando não souber, você pode procurar quem tenha a informação correta.'
  },
  {
    text: 'Vou tentar convencer você a levar o produto mais caro.',
    points: 0,
    feedback: 'O foco deve ser a necessidade do cliente, não o preço mais alto.'
  }
]

function evaluateDemo(value) {
  const text = value.trim().toLowerCase()
  const positive = [
    'entendo', 'compreendo', 'posso', 'ajudar', 'verificar',
    'consultar', 'confirmar', 'necessidade', 'opção',
    'alternativa', 'respeito', 'explicar', 'ouvir',
    'desculpa', 'resolver', 'farmacêutico', 'obrigado',
    'senhor', 'senhora', 'solução', 'entender'
  ]

  const negative = [
    'qualquer coisa', 'não me importa', 'problema seu',
    'tem que comprar', 'é obrigatório'
  ]

  let score = 2
  if (text.length >= 40) score += 2
  if (text.length >= 100) score += 1

  positive.forEach(word => {
    if (text.includes(word)) score += 0.5
  })

  negative.forEach(word => {
    if (text.includes(word)) score -= 2
  })

  score = Math.max(0, Math.min(10, Math.round(score * 10) / 10))

  const suggestions = []
  if (text.length < 40) suggestions.push('Desenvolva melhor sua resposta e explique como pretende ajudar.')
  if (!/entendo|compreendo|ouvir/.test(text)) suggestions.push('Demonstre que ouviu e compreendeu a situação do cliente.')
  if (!/verificar|consultar|confirmar|explicar/.test(text)) suggestions.push('Apresente uma ação concreta para resolver a situação.')
  if (!/necessidade|ajudar|solução|opção/.test(text)) suggestions.push('Conecte sua resposta à necessidade real do cliente.')
  if (!suggestions.length) suggestions.push('Continue praticando para tornar sua comunicação ainda mais clara e natural.')

  return {
    score,
    suggestions,
    message: 'Esta é uma estimativa demonstrativa baseada em critérios simples de texto. A avaliação contextual por inteligência artificial será conectada posteriormente.'
  }
}

function Simulator() {
  const [levelIndex, setLevelIndex] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [response, setResponse] = useState('')
  const [result, setResult] = useState(null)
  const [scores, setScores] = useState({})
  const [finished, setFinished] = useState({})

  const level = levels[levelIndex]
  const question = level.questions[questionIndex]
  const isBeginner = levelIndex === 0
  const completed = finished[levelIndex] || false
  const currentScore = scores[levelIndex] || 0
  const progress = completed ? 100 : Math.round((questionIndex / 25) * 100)

  function chooseAnswer(index) {
    if (selected !== null) return
    setSelected(index)
    setScores(prev => ({
      ...prev,
      [levelIndex]: (prev[levelIndex] || 0) + beginnerAnswers[index].points
    }))
  }

  function submitResponse() {
    if (!response.trim()) return
    const evaluation = evaluateDemo(response)
    setResult(evaluation)
    setScores(prev => ({
      ...prev,
      [levelIndex]: (prev[levelIndex] || 0) + evaluation.score
    }))
  }

  function nextQuestion() {
    if (questionIndex === 24) {
      setFinished(prev => ({ ...prev, [levelIndex]: true }))
      return
    }
    setQuestionIndex(index => index + 1)
    setSelected(null)
    setResponse('')
    setResult(null)
  }

  function changeLevel(index) {
    setLevelIndex(index)
    setQuestionIndex(0)
    setSelected(null)
    setResponse('')
    setResult(null)
  }

  function restartLevel() {
    setQuestionIndex(0)
    setSelected(null)
    setResponse('')
    setResult(null)
    setScores(prev => ({ ...prev, [levelIndex]: 0 }))
    setFinished(prev => ({ ...prev, [levelIndex]: false }))
  }

  const answered = isBeginner ? selected !== null : result !== null
  const beginnerAnswer = selected !== null ? beginnerAnswers[selected] : null

  const page = {
    minHeight: '100%',
    padding: '28px 22px',
    color: '#f8fafc',
    background: '#0b1020'
  }

  const card = {
    background: '#111b31',
    border: '1px solid #26344f',
    borderRadius: 16,
    padding: 20
  }

  const button = {
    background: '#f97316',
    color: '#fff',
    border: 0,
    borderRadius: 10,
    padding: '13px 18px',
    fontWeight: 700,
    cursor: 'pointer'
  }

  return (
    <div style={page}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ display: