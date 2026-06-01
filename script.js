const questions = [
    // --- FÁCEIS (1 a 3) ---
    {
        question: "Qual recurso natural é o mais essencial e precisa de manejo rigoroso para a irrigação sustentável na agricultura?",
        options: ["Petróleo", "Água doce", "Carvão mineral", "Gás natural"],
        answer: 1
    },
    {
        question: "Qual das seguintes práticas agrícolas ajuda diretamente a evitar a erosão do solo provocada pela chuva e pelo vento?",
        options: ["Desmatamento das margens de rios", "Queimada controlada anual", "Plantio em curvas de nível", "Uso intensivo de tratores pesados"],
        answer: 2
    },
    {
        question: "Substituir defensivos químicos por insetos benéficos que combatem pragas naturalmente é uma prática conhecida como:",
        options: ["Controle biológico", "Modificação genética externa", "Fertilização mineral", "Monocultura intensiva"],
        answer: 0
    },
    // --- MÉDIAS (4 a 6) ---
    {
        question: "O que caracteriza o sistema de Plantio Direto, uma das maiores forças da agricultura sustentável?",
        options: ["A aração profunda do solo antes de cada semeadura", "O plantio da semente diretamente sobre a palhada da cultura anterior, sem revolver o solo", "A retirada total dos restos vegetais para limpar o terreno", "O cultivo de plantas exclusivamente em ambientes hidropônicos"],
        answer: 1
    },
    {
        question: "A integração Lavoura-Pecuária-Floresta (iLPF) busca otimizar a produção. Qual é um dos principais benefícios ecológicos desse sistema?",
        options: ["Acelerar o esgotamento de nutrientes em camadas profundas", "Maximizar as emissões de gases poluentes para a atmosfera", "Neutralizar emissões de carbono e melhorar o conforto térmico dos animais", "Reduzir a diversidade de microrganismos benéficos no solo"],
        answer: 2
    },
    {
        question: "De que maneira a tecnologia de Drones auxilia diretamente o 'Agro Forte' a ser mais sustentável?",
        options: ["Substituindo completamente a necessidade de luz solar nas plantações", "Mapeando falhas e pragas para aplicar insumos apenas onde é realmente necessário", "Aumentando o consumo necessário de água por metro quadrado", "Garantindo o isolamento total da propriedade contra agentes da natureza"],
        answer: 1
    },
    // --- DIFÍCEIS (7 a 10) ---
    {
        question: "Na bioeconomia do ecossistema agrícola, o termo 'Fixação Biológica de Nitrogênio' (FBN) refere-se a qual processo?",
        options: ["Captura de nitrogênio do ar por bactérias simbiontes nas raízes de plantas como as leguminosas", "Adição manual de ureia granulada sintética diretamente nas folhas das culturas", "Processo químico industrial de fabricação de fertilizantes altamente concentrados", "Evaporação induzida do nitrogênio excessivo presente em águas subterrâneas"],
        answer: 0
    },
    {
        question: "O conceito de 'Rastreabilidade Total' na cadeia de suprimentos agrícola sustentável serve primariamente para:",
        options: ["Garantir que os preços dos produtos agrícolas flutuem diariamente na bolsa", "Permitir ao consumidor final verificar a origem socioambiental e o histórico de produção do alimento", "Monitorar a velocidade exata dos caminhões de entrega nas rodovias", "Impedir a venda de produtos agrícolas para o mercado externo"],
        answer: 1
    },
    {
        question: "O que preceitua a técnica da 'Agricultura de Precisão' em relação ao uso de recursos no campo?",
        options: ["Aplicar a mesma quantidade exata de água e fertilizante de forma homogênea em toda a extensão da fazenda", "Eliminar o uso de qualquer tipo de maquinário mecânico ou digital no campo", "Trabalhar com a variabilidade espacial e temporal da lavoura, aplicando insumos na dose certa e no local correto", "Focar a produção exclusivamente em sementes crioulas sem monitoramento de dados"],
        answer: 2
    },
    {
        question: "No contexto do mercado internacional e crédito verde, o que representam os chamados 'Créditos de Carbono' gerados pelo agronegócio?",
        options: ["Impostos cobrados de produtores que utilizam fontes de energia renováveis", "Certificados concedidos a propriedades que comprovadamente evitam emissões ou sequestram gases de efeito estufa", "Multas aplicadas a fazendas que ultrapassam o limite de desmatamento permitido por lei", "Subsídios do governo para a compra exclusiva de combustíveis fósseis"],
        answer: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionTextElement = document.getElementById("question-text");
const optionsContainerElement = document.getElementById("options-container");
const nextButtonElement = document.getElementById("next-btn");
const questionNumberElement = document.getElementById("question-number");
const progressBarElement = document.getElementById("progress");
const resultScreenElement = document.getElementById("result-screen");
const quizBodyElement = document.getElementById("quiz-body");
const scoreTextElement = document.getElementById("score-text");
const feedbackTextElement = document.getElementById("feedback-text");
const restartButtonElement = document.getElementById("restart-btn");

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizBodyElement.classList.remove("hidden");
    resultScreenElement.classList.add("hidden");
    nextButtonElement.classList.add("hidden");
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    
    // Atualiza número da pergunta e barra de progresso
    questionNumberElement.innerText = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBarElement.style.width = `${progressPercent}%`;

    // Define o texto da pergunta
    questionTextElement.innerText = currentQuestion.question;

    // Cria os botões das alternativas
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(index, button));
        optionsContainerElement.appendChild(button);
    });
}

function resetState() {
    nextButtonElement.classList.add("hidden");
    while (optionsContainerElement.firstChild) {
        optionsContainerElement.removeChild(optionsContainerElement.firstChild);
    }
}

function selectOption(selectedIndex, selectedButton) {
    const currentQuestion = questions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;
    const allButtons = optionsContainerElement.querySelectorAll(".option-btn");

    // Desabilita todos os botões após o clique
    allButtons.forEach(button => button.disabled = true);

    if (selectedIndex === correctIndex) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
        // Mostra a alternativa correta mesmo se errou
        allButtons[correctIndex].classList.add("correct");
    }

    nextButtonElement.classList.remove("hidden");
}

nextButtonElement.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizBodyElement.classList.add("hidden");
    resultScreenElement.classList.remove("hidden");
    scoreTextElement.innerText = `Você acertou ${score} de ${questions.length} perguntas.`;

    // Feedback personalizado com base no desempenho
    if (score === 10) {
        feedbackTextElement.innerText = "Excelente! Você domina completamente o conceito de um agronegócio moderno, forte e focado na sustentabilidade do nosso futuro.";
    } else if (score >= 7) {
        feedbackTextElement.innerText = "Muito bom! Você possui um ótimo conhecimento sobre as práticas ecológicas e tecnológicas do campo.";
    } else if (score >= 5) {
        feedbackTextElement.innerText = "Bom trabalho! Você conhece a base do assunto, mas vale a pena ler um pouco mais sobre biotecnologia e práticas avançadas de preservação.";
    } else {
        feedbackTextElement.innerText = "O agro é um setor em constante evolução. Que tal revisar os conceitos do Plantio Direto e iLPF e tentar novamente?";
    }
}

restartButtonElement.addEventListener("click", startQuiz);

// Inicializa o quiz quando a página carregar
window.onload = startQuiz;

