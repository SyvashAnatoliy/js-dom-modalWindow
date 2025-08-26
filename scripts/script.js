const modalBtn = document.createElement('button');
modalBtn.innerText = 'Open Modal';
document.body.appendChild(modalBtn);

const modal = document.createElement('dialog');
modal.innerHTML = `
  <form method="dialog">
    <p>This is a modal window.</p>
    <button>Close</button>
  </form>
`;
modal.style.padding = '20px';
modal.style.border = '1px solid #000';
modal.style.borderRadius = '10px';

modalBtn.addEventListener('click', () => {
  document.body.appendChild(modal);
  modal.showModal();
});