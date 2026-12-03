const form = document.querySelector('form[data-endpoint]');
const status = document.querySelector('#status');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const endpoint = form.dataset.endpoint.trim();
  if (!endpoint) {
    status.textContent = 'O envio de inscrições ainda está indisponível.';
    return;
  }

  button.disabled = true;
  status.textContent = 'Enviando seus dados…';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
    });

    if (!response.ok) {
      throw new Error('Falha no envio');
    }

    form.reset();
    status.textContent = 'Dados enviados. A equipe de pós-graduação da Ulbra entrará em contato com você.';
  } catch {
    status.textContent = 'Não foi possível enviar os dados. Tente novamente.';
  } finally {
    button.disabled = false;
  }
});
