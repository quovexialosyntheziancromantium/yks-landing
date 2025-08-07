(function(){
  // Mobile menu toggle
  var toggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    // Close on Escape
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && nav.classList.contains('open')){
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Year in footer
  var y = document.getElementById('year');
  if(y){ y.textContent = new Date().getFullYear(); }

  // Fake form submission for demo; replace with real endpoint
  var form = document.querySelector('.signup');
  var status = document.getElementById('form-status');
  if(form){
    form.addEventListener('submit', function(){
      var email = document.getElementById('email');
      if(email && email.checkValidity()){
        if(status){ status.textContent = 'Teşekkürler! Davet linki e-posta adresinize gönderilecek.'; }
        form.reset();
      } else {
        if(status){ status.textContent = 'Lütfen geçerli bir e-posta girin.'; }
      }
    });
  }
})();

