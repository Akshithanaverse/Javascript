const correctAnswers = ['B','B','B','B'];
const form = document.querySelector('.quiz-form');
const result = document.querySelector('.result');
const span = document.querySelector('span');

form.addEventListener('submit', e => {
    e.preventDefault();
    let score = 0;
    const userAnswers = [form.q1.value, form.q2.value, form.q3.value, form.q4.value];

    //Check Answers
    userAnswers.forEach((answer, index) => {
       if(answer=== correctAnswers[index]) score+=25;
    });
    console.log(score);

    //Displaying the Score as Percentage
    window.scrollTo(0,0);
    result.classList.remove('d-none');
    // span.textContent = `${score}%`;
    //Animating the score
    let i=0;
    const timer = setInterval(()=>{
       result.querySelector('span').textContent = `${i}%`;
       if(i=== (score)) {
        clearInterval(timer);
       }
       i++;
    },20);
    


});

//Window object (Global object)
// console.log('hello');
// window.console.log('hello');

// console.log(document.querySelector('form'));

// setTimeout(()=> {
// alert('Hello, ninjas');
// }, 3000);

// let i =0;
// const timer = setInterval(()=> {
//     console.log('hello');
//     i++;
//     if(i==5) {
// clearInterval(timer);
//     }
// }, 3000);



