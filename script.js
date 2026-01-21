document.addEventListener('DOMContentLoaded', function () {
  const scrollToTopBtn = document.querySelector('.scroll-to-top');

  function checkScroll() {
    if (window.scrollY > 200) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  window.addEventListener('scroll', checkScroll);
  scrollToTopBtn.addEventListener('click', scrollToTop);

  // Share functionality
  const shareBtn = document.getElementById('shareBtn');
  const shareModal = document.getElementById('shareModal');
  const closeShare = document.querySelector('.close-share');
  const copyLink = document.getElementById('copyLink');
  const toast = document.getElementById('toast');

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  }

  shareBtn.addEventListener('click', () => {
    shareModal.classList.add('show');
    document.body.style.overflow = 'hidden';
  });

  function closeShareModal() {
    shareModal.classList.remove('show');
    document.body.style.overflow = '';
  }

  closeShare.addEventListener('click', closeShareModal);

  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) {
      closeShareModal();
    }
  });

  copyLink.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('https://www.jiutiaonanwu.com/');
      showToast('链接已复制到剪贴板');
    } catch (err) {
      showToast('复制失败，请手动复制链接');
    }
  });
}); 