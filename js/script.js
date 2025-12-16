// Simple button hover feedback
const btn = document.querySelector('.hero-text button');

btn.addEventListener('mouseenter', () => {
  btn.style.background = '#234c46';
  btn.style.color = '#fff';
});

btn.addEventListener('mouseleave', () => {
  btn.style.background = '#fff';
  btn.style.color = '#000';
});
// Bestseller tab interaction
const tabs = document.querySelectorAll('.bestseller-tabs .tab');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Placeholder logic for product swap
    console.log(`Category selected: ${tab.innerText}`);
  });
});
