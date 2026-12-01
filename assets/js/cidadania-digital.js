(() => {
    const questions = [
        {
            scenario: 'Você recebe no WhatsApp uma mensagem dizendo que ganhou um prêmio. Para resgatar, precisa abrir um link e informar seus dados pessoais.',
            answer: 'suspeito',
            feedback: 'Prêmios inesperados que pedem dados por um link podem ser tentativas de golpe. Não clique: procure a promoção nos canais oficiais da empresa.'
        },
        {
            scenario: 'Uma pessoa que diz ser do banco liga e pede o código que acabou de chegar por SMS para “confirmar sua identidade”.',
            answer: 'suspeito',
            feedback: 'Isso é suspeito. Códigos de SMS são pessoais e não devem ser compartilhados, nem com alguém que diga ser do banco. Desligue e ligue para o número oficial do cartão ou aplicativo.'
        },
        {
            scenario: 'Você recebe um e-mail sobre sua conta bancária. Em vez de clicar em um link da mensagem, abre o aplicativo oficial do banco que já usa para conferir.',
            answer: 'seguro',
            feedback: 'Esse é um hábito mais seguro: acessar o serviço pelo aplicativo oficial que você já conhece reduz o risco de cair em um link falso. Ainda assim, desconfie de pedidos incomuns e confirme com o banco.'
        }
    ];

    const progress = document.getElementById('quiz-progresso');
    const scenario = document.getElementById('quiz-situacao');
    const options = document.getElementById('quiz-opcoes');
    const feedback = document.getElementById('quiz-feedback');
    const message = document.getElementById('quiz-mensagem');
    const nextButton = document.getElementById('quiz-proximo');
    const restartButton = document.getElementById('quiz-reiniciar');

    if (!progress || !scenario || !options || !feedback || !message || !nextButton || !restartButton) {
        throw new Error('Estrutura do simulador de cidadania digital incompleta.');
    }

    let questionIndex = 0;
    let score = 0;

    function showQuestion() {
        const question = questions[questionIndex];
        progress.textContent = `Situação ${questionIndex + 1} de ${questions.length}`;
        scenario.textContent = question.scenario;
        options.hidden = false;
        feedback.hidden = true;
        restartButton.hidden = true;
        nextButton.textContent = questionIndex === questions.length - 1 ? 'Ver resultado' : 'Próxima situação';
    }

    options.addEventListener('click', event => {
        const button = event.target.closest('button[data-answer]');
        if (!button || options.hidden) return;

        const question = questions[questionIndex];
        const isCorrect = button.dataset.answer === question.answer;
        if (isCorrect) score += 1;

        const classification = question.answer === 'suspeito'
            ? 'Essa situação é suspeita.'
            : 'Essa atitude é mais segura.';
        message.textContent = `${isCorrect ? 'Isso mesmo.' : 'Não exatamente.'} ${classification} ${question.feedback}`;
        feedback.dataset.correct = String(isCorrect);
        feedback.hidden = false;
        options.hidden = true;
        nextButton.focus();
    });

    nextButton.addEventListener('click', () => {
        questionIndex += 1;
        if (questionIndex < questions.length) {
            showQuestion();
            scenario.focus();
            return;
        }

        progress.textContent = `Simulador concluído. Você acertou ${score} de ${questions.length} situações.`;
        scenario.textContent = `Você acertou ${score} de ${questions.length} situações. Continue usando essas dicas para navegar com mais segurança.`;
        feedback.hidden = true;
        options.hidden = true;
        restartButton.hidden = false;
        restartButton.focus();
    });

    restartButton.addEventListener('click', () => {
        questionIndex = 0;
        score = 0;
        showQuestion();
        options.querySelector('button').focus();
    });

    showQuestion();
})();
