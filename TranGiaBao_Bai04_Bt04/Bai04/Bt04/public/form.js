const sample = document.getElementById('sample');
sample.addEventListener('click', () => {
  const inputs = { hoten: 'Trần Gia Bảo', tx: '8', gk: '7', ck: '9' };
  for (const [key,value] of Object.entries(inputs)) {
    const input = document.getElementById(key);
    input.value = value;
    input.setAttribute('aria-invalid','false');
  }
  document.querySelectorAll('.error, .alert').forEach(node => node.remove());
  document.querySelector('button.primary').focus();
});
if (window.matchMedia('(max-width: 760px)').matches && document.querySelector('#rank')) {
  document.getElementById('result').scrollIntoView();
}
