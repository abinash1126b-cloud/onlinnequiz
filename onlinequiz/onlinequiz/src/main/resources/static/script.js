fetch("/questions")
.then(res=>res.json())
.then(data=>{

let html="";

data.forEach((q,i)=>{

html+=`
<h3>${i+1}. ${q.question}</h3>

<input type="radio" name="q${i}" value="${q.option1}">${q.option1}<br>

<input type="radio" name="q${i}" value="${q.option2}">${q.option2}<br>

<input type="radio" name="q${i}" value="${q.option3}">${q.option3}<br>

<input type="radio" name="q${i}" value="${q.option4}">${q.option4}<br><br>
`;

});

document.getElementById("quiz").innerHTML=html;

window.questions=data;

});

function submitQuiz() {

    let score = 0;
    let resultDetails = [];

    questions.forEach((q, i) => {

        let ans = document.querySelector('input[name="q' + i + '"]:checked');

        let userAnswer = ans ? ans.value : "Not Answered";

        if (userAnswer == q.answer) {
            score++;
        }

        resultDetails.push({
            question: q.question,
            userAnswer: userAnswer,
            correctAnswer: q.answer
        });

    });

    localStorage.setItem("score", score);
    localStorage.setItem("resultDetails", JSON.stringify(resultDetails));

    window.location = "result.html";
}