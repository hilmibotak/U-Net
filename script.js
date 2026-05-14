const button = document.getElementById('animateBtn');

// Animation sequence defining which elements activate together
const sequence = [
  { elements: ['enc1'], delay: 0 },
  { elements: ['ad1'], delay: 1000 },
  
  { elements: ['enc2'], delay: 1500 },
  { elements: ['ad2'], delay: 2500 },
  
  { elements: ['enc3'], delay: 3000 },
  { elements: ['ad3'], delay: 4000 },
  
  { elements: ['bot'], delay: 4500 },
  
  { elements: ['au2'], delay: 5500 },
  { elements: ['dec3', 'skip3'], delay: 6000 },
  
  { elements: ['au1'], delay: 7500 },
  { elements: ['dec2', 'skip2'], delay: 8000 },
  
  { elements: ['dec1', 'skip1'], delay: 9500 },
];

let isAnimating = false;

button.addEventListener('click', () => {
  if (isAnimating) return;
  isAnimating = true;
  button.disabled = true;
  button.innerText = "Processing Tensor Flow...";
  button.style.color = "#c084fc";

  // Reset everything
  document.querySelectorAll('.block, .arrow-down, .arrow-up').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.skip-connection').forEach(n => {
    n.classList.remove('active-skip');
    n.classList.remove('animating');
  });

  // Run sequence
  sequence.forEach(step => {
    setTimeout(() => {
      step.elements.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          if (el.classList.contains('skip-connection')) {
            el.classList.add('active-skip');
            el.classList.add('animating');
          } else {
            el.classList.add('active');
          }
        }
      });
    }, step.delay);
  });

  // Reset button state after animation finishes
  setTimeout(() => {
    isAnimating = false;
    button.disabled = false;
    button.innerText = "Restart Architecture Flow";
    button.style.color = "#fff";
    
    // Stop skip connection pulsating balls but keep connections lit
    document.querySelectorAll('.skip-connection').forEach(n => {
      setTimeout(() => {
        n.classList.remove('animating');
      }, 1500); // let the last animation cycle finish
    });
  }, sequence[sequence.length - 1].delay + 2000);
});