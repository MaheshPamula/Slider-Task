let current = 0;

const slides = document.querySelectorAll('.slide');


function change(n) {
 
    slides[current].classList.remove('active');
    
  
    current += n;
    
    if (current >= slides.length) { current = 0; }
    if (current < 0) { current = slides.length - 1; }
    

    slides[current].classList.add('active');
}