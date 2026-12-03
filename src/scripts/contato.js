// Contato: junta o e-mail (para dificultar robôs de spam) e faz o formulário
// abrir o WhatsApp ou o e-mail da pessoa com a mensagem pronta. Nada é enviado a servidor.

const email = document.querySelector('a.email');
let endereco = '';
if (email) {
  endereco = `${email.dataset.u}@${email.dataset.d}`;
  email.href = `mailto:${endereco}`;
  email.querySelector('.canal-valor').textContent = endereco;
}

const form = document.getElementById('form-contato');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const nome = form.nome.value.trim();
  const msg = form.mensagem.value.trim();
  const canal = e.submitter?.value || 'whatsapp';
  const texto = `Oi, Mateus! Meu nome é ${nome}.\n\n${msg}`;

  if (canal === 'email' && endereco) {
    location.href = `mailto:${endereco}?subject=${encodeURIComponent('Site - ' + nome)}&body=${encodeURIComponent(texto)}`;
  } else {
    window.open(`https://wa.me/${form.dataset.whats}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  }
});
