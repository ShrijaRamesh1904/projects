const questions = [

{
    q:"20% of 250 = ?",
    A:"40",
    B:"50",
    C:"60",
    D:"70",
    answer:"50"
},

{
    q:"50% of 80 = ?",
    A:"20",
    B:"30",
    C:"40",
    D:"50",
    answer:"40"
},

{
    q:"25% of 200 = ?",
    A:"25",
    B:"50",
    C:"75",
    D:"100",
    answer:"50"
}

];

let currentQuestion = 0;

loadQuestion();

function loadQuestion(){

    document.getElementById("question").innerHTML =
    questions[currentQuestion].q;

    document.getElementById("btnA").innerHTML =
    questions[currentQuestion].A;

    document.getElementById("btnB").innerHTML =
    questions[currentQuestion].B;

    document.getElementById("btnC").innerHTML =
    questions[currentQuestion].C;

    document.getElementById("btnD").innerHTML =
    questions[currentQuestion].D;
}

function checkAnswer(ans){

    let selected;

    if(ans==="A")
        selected=questions[currentQuestion].A;

    if(ans==="B")
        selected=questions[currentQuestion].B;

    if(ans==="C")
        selected=questions[currentQuestion].C;

    if(ans==="D")
        selected=questions[currentQuestion].D;

    if(selected===questions[currentQuestion].answer){
        alert(" Correct Answer");
    }
    else{
        alert(" Wrong Answer");
    }
}

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    }
    else{
        alert("Quiz Finished");
    }
}