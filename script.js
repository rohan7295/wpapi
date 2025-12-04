const card = document.getElementById('tilt-card');
const layers = document.querySelectorAll('.layer');

function handleMove(e) {
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;

  const rotateX = y * -12;
  const rotateY = x * 20;

  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  layers.forEach((layer, index) => {
    const depth = (index + 1) * 18;
    const translateX = -x * depth;
    const translateY = -y * depth;

    layer.style.transform = `translate3d(${translateX}px, ${translateY}px, ${(index + 1) * 30}px)`;
  });
}

function resetTilt() {
  card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  layers.forEach((layer, index) => {
    layer.style.transform = `translate3d(0,0,${(index + 1) * 30}px)`;
  });
}

card.addEventListener('mousemove', handleMove);
card.addEventListener('mouseleave', resetTilt);
