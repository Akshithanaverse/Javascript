const form = document.querySelector('.signup-form');
const username = document.querySelector('#username');
const feedback = document.querySelector('.feedback');
const usernamePattern = /^[a-zA-Z0-9]{6,10}$/;

form.addEventListener('submit', (e) => {
    e.preventDefault();
    // console.log(username.value);
    // console.log(form.username.value); 

    //validation
    const username = form.username.value;
    if(usernamePattern.test(username)) {
        //feedback
        feedback.textContent = 'Username is valid';
    } else  {
        feedback.textContent = 'Username must be atleast 6 letters';
    }

});

form.username.addEventListener('keyup', e => {
    // console.log(e.target.value, form.username.value);
    if(usernamePattern.test(e.target.value)) {
        // username.classList.remove('error');
        // username.classList.add('success');
        form.username.setAttribute('class','success');
    } else {
        // username.classList.remove('success');
        // username.classList.add('error');
        form.username.setAttribute('class','error');
    }
})

// const username = 'shaunhg';
// const pattern = /^[a-z]{6,}$/;

// // let result = pattern.test(username);
// // console.log(result);

// let result = username.search(pattern);
// console.log(result);