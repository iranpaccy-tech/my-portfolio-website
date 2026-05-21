const menu = document.getElementById('menuToggle');
const nav = document.getElementById('navList');

menu.addEventListener('click', function () {

    nav.classList.toggle('active');

});

const links = document.querySelectorAll('#navList a');

links.forEach(function(link){

    link.addEventListener('click', function(){

        nav.classList.remove('active');

    });

});

const form = document.getElementById('contactForm');

form.addEventListener('submit', function(e){

    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    if(name == '' || email == '' || subject == '' || message == ''){

        alert('Fill all inputs');

    }else{

        alert('Message sent');

        form.reset();

    }

});

const anchors = document.querySelectorAll('a');

anchors.forEach(function(anchor){

    anchor.addEventListener('click', function(e){

        const section = anchor.getAttribute('href');

        if(section.startsWith('#')){

            e.preventDefault();

            document.querySelector(section).scrollIntoView({
                behavior:'smooth'
            });

        }

    });

});

const btns = document.querySelectorAll('.btn');

btns.forEach(function(btn){

    btn.addEventListener('mouseover', function(){

        btn.style.transform = 'translateY(-2px)';

    });

    btn.addEventListener('mouseout', function(){

        btn.style.transform = 'translateY(0px)';

    });

});