
const images = document.querySelectorAll('.coverflow img');
let activeIndex = 2; // الصورة في المنتصف

function updateCoverflow() {
  images.forEach((img, i) => {
    img.classList.remove('active', 'left', 'right');
    if (i === activeIndex) img.classList.add('active');
    else if (i < activeIndex) img.classList.add('left');
    else img.classList.add('right');
  });
}

updateCoverflow();

// التحكم بزر الماوس أو الأسهم
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' && activeIndex < images.length - 1) {
    activeIndex++;
    updateCoverflow();
  } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
    activeIndex--;
    updateCoverflow();
  }
});

images.forEach((img, i) => {
  img.addEventListener('click', () => {
    activeIndex = i;
    updateCoverflow();
  });
});

document.getElementById('year').textContent = new Date().getFullYear();