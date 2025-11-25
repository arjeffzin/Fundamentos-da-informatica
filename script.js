// Variáveis de estado global
let quizData = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Referências aos elementos do DOM
const loadingMessage = document.getElementById('loading-message');
const quizContainer = document.getElementById('quiz-container');
const questionArea = document.getElementById('question-area');
const optionsContainer = document.getElementById('options-container');
const submitButton = document.getElementById('submit-button');
const resultArea = document.getElementById('result-area');

/**
 * Simula a obtenção de dados do quiz com latência de rede.
 * @returns {Promise<Array<Object>>} Uma Promise que resolve com os dados do quiz.
 */
function fetchQuizData() {
    return new Promise(resolve => {
        // Simulação de latência de 2000 ms (2 segundos)
        setTimeout(() => {
            const data = [
                {
                    question: "Qual palavra-chave é usada para declarar uma função assíncrona em JavaScript?",
                    options: ["function*", "await", "async", "promise"],
                    answer: "async"
                },
                {
                    question: "O que o método 'map' retorna em um Array?",
                    options: ["Um novo Array", "O Array original", "Um objeto", "Um booleano"],
                    answer: "Um novo Array"
                },
                {
                    question: "Qual o ano de lançamento do JavaScript ES6?",
                    options: ["2015", "2009", "2018", "2011"],
                    answer: "2015"
                },
                {
                    question: "Qual é o principal uso do 'await'?",
                    options: ["Pausar a execução da função assíncrona até que uma Promise seja resolvida", "Criar um loop infinito", "Forçar um erro", "Declarar uma variável"],
                    answer: "Pausar a execução da função assíncrona até que uma Promise seja resolvida"
                },
                {
                    question: "Qual destructuring é válido: `const [a] = [1, 2, 3]` ou `const {a} = {a: 1, b: 2}`?",
                    options: ["Apenas o primeiro", "Apenas o segundo", "Ambos", "Nenhum"],
                    answer: "Ambos"
                },
                {
                    question: "Em qual estrutura de dados o `spread operator (...)` pode ser usado?",
                    options: ["Apenas Objetos", "Apenas Arrays", "Arrays e Objetos", "Apenas Strings"],
                    answer: "Arrays e Objetos"
                },
                {
                    question: "Qual método Promise é usado para lidar com erros?",
                    options: [".then()", ".catch()", ".finally()", ".resolve()"],
                    answer: ".catch()"
                },
                {
                    question: "Qual é o valor de `typeof null` em JavaScript?",
                    options: ["'null'", "'undefined'", "'object'", "'string'"],
                    answer: "'object'"
                },
                {
                    question: "O que significa 'DOM'?",
                    options: ["Data Object Model", "Document Object Model", "Dynamic Object Model", "Digital Object Model"],
                    answer: "Document Object Model"
                },
                {
                    question: "Para que serve a função `bind()`?",
                    options: ["Executar uma função imediatamente", "Criar uma nova função com o `this` definido", "Mudar o valor de uma variável", "Exibir uma mensagem no console"],
                    answer: "Criar uma nova função com o `this` definido"
                }
            ];
            resolve(data);
        }, 2000);
    });
}

/**
 * Inicializa o quiz: carrega dados, reseta o estado e exibe a primeira pergunta.
 */
async function initializeQuiz() {
    try {
        // 1. Mostrar carregamento e ocultar quiz/resultado
        loadingMessage.textContent = '⏳ Carregando dados do quiz...';
        loadingMessage.style.display = 'block';
        quizContainer.style.display = 'none';
        resultArea.style.display = 'none';

        // 2. Obter dados (Obrigatório: await)
        quizData = await fetchQuizData();

        // 3. Resetar estado
        currentQuestionIndex = 0;
        score = 0;
        selectedAnswer = null;

        // 4. Ocultar carregamento e mostrar quiz
        loadingMessage.style.display = 'none';
        quizContainer.style.display = 'block';

        // 5. Renderizar a primeira pergunta
        renderQuestion(currentQuestionIndex);

    } catch (error) {
        // Exibir mensagem de erro
        loadingMessage.textContent = `❌ Erro ao carregar o quiz: ${error.message}. Por favor, tente recarregar a página.`;
        console.error('Erro na inicialização do quiz:', error);
    }
}

/**
 * Renderiza a pergunta e suas opções na tela.
 * @param {number} index O índice da pergunta a ser renderizada.
 */
function renderQuestion(index) {
    if (index >= quizData.length) {
        showResults();
        return;
    }

    const currentQuestion = quizData[index];

    // Limpar o conteúdo anterior
    optionsContainer.innerHTML = '';
    questionArea.textContent = `Pergunta ${index + 1}/10: ${currentQuestion.question}`;
    submitButton.disabled = true; // Desabilita o botão para a nova pergunta
    selectedAnswer = null; // Reseta a seleção

    // Criar botões de opção dinamicamente
    currentQuestion.options.forEach(option => {
        const optionButton = document.createElement('button');
        optionButton.textContent = option;
        
        // Adicionar event listener para seleção
        optionButton.addEventListener('click', function() {
            // Limpar seleção anterior
            document.querySelectorAll('#options-container button').forEach(btn => {
                btn.classList.remove('selected');
            });

            // Marcar a nova seleção
            this.classList.add('selected');
            selectedAnswer = option;
            submitButton.disabled = false; // Habilita o botão
        });

        optionsContainer.appendChild(optionButton);
    });
}

/**
 * Função utilitária para criar um delay (Obrigatório: Promise com setTimeout)
 * @param {number} ms Milissegundos de atraso.
 * @returns {Promise<void>}
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Processa a resposta do usuário, exibe feedback e avança para a próxima pergunta.
 */
async function processAnswer() {
    submitButton.disabled = true; // Desabilita o botão para evitar cliques múltiplos

    const currentQuestion = quizData[currentQuestionIndex];
    const optionButtons = document.querySelectorAll('#options-container button');
    
    // Feedback visual
    optionButtons.forEach(btn => {
        btn.disabled = true; // Desabilita todas as opções
        if (btn.textContent === currentQuestion.answer) {
            btn.style.backgroundColor = '#d4edda'; // Verde para a correta
            btn.style.borderColor = '#28a745';
        } else if (btn.textContent === selectedAnswer) {
            btn.style.backgroundColor = '#f8d7da'; // Vermelho para a errada selecionada
            btn.style.borderColor = '#dc3545';
        }
    });

    // 1. Verificar a resposta e incrementar o score
    if (selectedAnswer === currentQuestion.answer) {
        score++;
    }

    // 2. Implementar delay para feedback visual (Obrigatório: await)
    await delay(500);

    // 3. Incrementar o índice
    currentQuestionIndex++;

    // 4. Verificar se há mais perguntas ou se o quiz terminou
    if (currentQuestionIndex < quizData.length) {
        renderQuestion(currentQuestionIndex);
    } else {
        showResults();
    }
}

/**
 * Exibe a pontuação final e o botão para reiniciar o quiz.
 */
function showResults() {
    quizContainer.style.display = 'none';
    resultArea.style.display = 'block';

    const totalQuestions = quizData.length;
    resultArea.innerHTML = `
        <h2>🎉 Quiz Concluído!</h2>
        <p>Sua pontuação final é: <strong>${score} de ${totalQuestions}</strong>.</p>
    `;

    // Adiciona o botão de Reiniciar Quiz
    const restartButton = document.createElement('button');
    restartButton.id = 'restart-button';
    restartButton.textContent = 'Reiniciar Quiz';
    restartButton.addEventListener('click', initializeQuiz);

    resultArea.appendChild(restartButton);
}

// Associa a função processAnswer ao botão de submissão
submitButton.addEventListener('click', processAnswer);

// Inicia o quiz ao carregar a página
initializeQuiz();

// NOTA: A palavra-chave 'async' é obrigatória para a função processAnswer
// pois ela utiliza o 'await' para o delay de feedback.