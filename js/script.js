window.addEventListener('DOMContentLoaded', function() {
    const correctAnswers = {
        beso: 'plaza',
        cumple: 'enero',
        universidad: 'catolica',
        comida: 'sopa',
        enamorados: 'enero',
        cumpleDia: '10'
    };

    const labels = {
        beso: {
            parque: 'En el parque',
            cine: 'En el cine',
            plaza: 'En una discoteca',
            playa: 'En la playa'
        },
        cumple: {
            enero: 'Enero',
            marzo: 'Marzo',
            junio: 'Junio',
            septiembre: 'Septiembre'
        },
        universidad: {
            catolica: 'Universidad de Lima',
            nacional: 'Universidad del Pacifico',
            privada: 'Universidad Nacional de Ingenieria',
            tecnica: 'Universidad Tecnologica del Peru'
        },
        comida: {
            saltenas: 'Saltenas',
            picante: 'Picante',
            sopa: 'Pique Macho',
            pescado: 'Parrilla'
        },
        enamorados: {
            enero: '12 de abril',
            febrero: '15 de febrero',
            marzo: '15 de abril',
            abril: '14 de marzo'
        },
        cumpleDia: {
            '5': '5',
            '10': '10',
            '15': '15',
            '20': '20'
        }
    };

    const rewardArea = document.getElementById('rewardArea');
    const results = document.getElementById('results');

    function getCorrectAnswer(question) {
        return labels[question] ? labels[question][correctAnswers[question]] : '';
    }

    function showCorrectAnswer(question) {
        const answer = getCorrectAnswer(question);
        if (answer) {
            alert('Respuesta correcta: ' + answer);
        }
    }

    window.showAnswer1 = function() { showCorrectAnswer('beso'); };
    window.showAnswer2 = function() { showCorrectAnswer('cumple'); };
    window.showAnswer3 = function() { showCorrectAnswer('universidad'); };
    window.showAnswer4 = function() { showCorrectAnswer('comida'); };
    window.showAnswer5 = function() { showCorrectAnswer('enamorados'); };
    window.showAnswer6 = function() { showCorrectAnswer('cumpleDia'); };

    const form = document.getElementById('quizForm');
    if (!form) return;

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        results.innerHTML = '';
        let score = 0;
        const keys = Object.keys(correctAnswers);

        for (const key of keys) {
            const selected = document.querySelector(`input[name="${key}"]:checked`);
            const userAnswer = selected ? selected.value : null;
            const isCorrect = userAnswer === correctAnswers[key];

            const questionResult = document.createElement('p');
            questionResult.style.marginBottom = '0.5rem';
            questionResult.innerHTML = `<strong>${labels[key][correctAnswers[key]]}</strong>: ${isCorrect ? 'Correcto' : 'Incorrecto'}${userAnswer ? '' : ' (sin respuesta)'}.`;
            results.appendChild(questionResult);

            if (!isCorrect && userAnswer) {
                const correctText = document.createElement('p');
                correctText.style.margin = '0 0 1rem 1rem';
                correctText.textContent = `Respuesta correcta: ${labels[key][correctAnswers[key]]}`;
                results.appendChild(correctText);
            }

            if (isCorrect) score += 1;
        }

        const scoreSummary = document.createElement('h3');
        scoreSummary.textContent = `Obtuviste ${score} de ${keys.length} respuestas correctas.`;
        results.prepend(scoreSummary);

        if (score === keys.length && rewardArea) {
            rewardArea.style.display = 'flex';
        } else if (rewardArea) {
            rewardArea.style.display = 'none';
        }
    });
});
