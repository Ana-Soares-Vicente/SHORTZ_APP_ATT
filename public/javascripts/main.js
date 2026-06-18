document.addEventListener('DOMContentLoaded', () => {
  const followBtn = document.getElementById('follow-btn');
  if (!followBtn) return;

  followBtn.addEventListener('click', async () => {
    const userId = followBtn.dataset.userId;
    try {
      const response = await fetch(`/user/${userId}/follow`, { method: 'POST' });
      const data = await response.json();
      if (data.following) {
        followBtn.textContent = 'Seguindo';
        followBtn.classList.remove('btn-primary');
        followBtn.classList.add('btn-outline-secondary');
      } else {
        followBtn.textContent = 'Seguir';
        followBtn.classList.remove('btn-outline-secondary');
        followBtn.classList.add('btn-primary');
      }
    } catch (err) {
      console.error('Erro ao alterar follow:', err);
    }
  });
});
