// const para = document.querySelector('body > div:nth-child(2) > p:nth-child(1)');
// console.log(para);

// const paras = document.querySelectorAll('p');
// const errors = document.querySelectorAll('.error');
// console.log(errors);
// // console.log(paras[2]);
// // paras.forEach(function(tag){
// //     console.log(tag);
// // })

//get an element by id
// const title = document.getElementById('page-title');
// console.log(title);

//get element by their class name
// const errors= document.getElementsByClassName('error');
// console.log(errors);
// console.log(errors[0]);

//get elements by their tag name
// const paras = document.getElementsByTagName('p');
// console.log(paras);
// console.log(paras[1]);

// const para = document.querySelector('p');
// //console.log(para.innerText);
// // para.innerText += ' Ninjas are awesome';

// const paras = document.querySelectorAll('p');
// paras.forEach(para => {
//     console.log(para.innerText);
//     para.innerText += ' new Text';
// })

// const content = document.querySelector('.content');
// //console.log(content.innerHTML);
// // content.innerHTML += '<h2>This is a new H2</h2>';

// const people = ['mario','luigi','yoshi'];
// people.forEach(person => {
//     content.innerHTML += `<p>${person}</p>`
// })

// const link = document.querySelector('a');
// console.log(link.getAttribute('href'));
// link.setAttribute('href','https://www.thenetninja.co.uk');
// link.innerText = 'The Net Ninja Website';

// const mssg = document.querySelector('p');
// console.log(mssg.getAttribute('class'));
// mssg.setAttribute('class','success');

// mssg.setAttribute('style','color:green');

// const title = document.querySelector('h1');
// //title.setAttribute('style','margin: 50px;');
// console.log(title.style);
// title.style.margin = '50px';
// title.style.color = 'crimson';
// title.style.fontSize = '60px';
// title.style.margin = '';

// const content = document.querySelector('p');
// console.log(content.classList);
// content.classList.add('error');
// content.classList.remove('error');
// content.classList.add('success');

// const paras = document.querySelectorAll('p');
// console.log(paras[0].textContent);
// paras.forEach(function(para){
//     if(para.innerText.includes('success')){
//         para.classList.add('success');
//     } else if(para.innerText.includes('error')){
//         para.classList.add('error');
//     }
// })

// const title = document.querySelector('.title');
// title.classList.toggle('test');

// const article = document.querySelector('article');
// // console.log(article.children);
// // console.log(Array.from(article.children));

// // Array.from(article.children).forEach((child)=> {
// // child.classList.add('article-element');
// // });

// const title = document.querySelector('h2');
// console.log(title.parentElement);
// console.log(title.parentElement.parentElement);
// console.log(title.nextElementSibling);
// console.log(title.previousElementSibling);
// console.log(title.nextElementSibling.parentElement.children);

// const ul = document.querySelector('ul');

// const button = document.querySelector('button');
// button.addEventListener('click', ()=> {
//     // ul.innerHTML += '<li>Something New </li>';
//     const li = document.createElement('li');
//     li.textContent = 'Something new to do';
//     //ul.append(li);
//     ul.prepend(li);

// })

// ul.addEventListener('click', e=> {
//     // console.log("Event in UL");
//     // console.log(e.target)
//     if(e.target.tagName === 'LI'){
//         e.target.remove();
//     }
// })
// ul.remove();

// const items = document.querySelectorAll('li');
// items.forEach(item => {
//     item.addEventListener('click', (e)=>{
//         //console.log('Item clicked');
//         // console.log(e);
//         // console.log(e.target);
//         // console.log(item);
//         //e.target.style.textDecoration = 'line-through';
//         e.stopPropagation();
//         console.log('event in LI');
//         e.target.remove();
//     });
// });

// const copy = document.querySelector('.copy-me');
// copy.addEventListener('copy', ()=>{
// console.log('OI!, My content is copy-righted');
// })

// const box = document.querySelector('.box');
// box.addEventListener('mousemove', e=> {
//     // console.log(e);
//     // console.log(e.offsetX, e.offsetY);
//     box.textContent = `x pos = ${e.offsetX}, y pos = ${e.offsetY}`;
// });

// document.addEventListener('wheel', e => {
//     console.log(e.pageX, e.pageY);
// })

const popup_wrapper = document.querySelector('.popup-wrapper');
const close = document.querySelector('.popup-close');
const button = document.querySelector('button');
button.addEventListener('click', ()=> {
    popup_wrapper.style.display = 'block';
})

close.addEventListener('click', (e) => {
    popup_wrapper.style.display = 'none'; 
})

popup_wrapper.addEventListener('click',()=>{
    popup_wrapper.style.display = 'none';
})