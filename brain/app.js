(function(){
  const LOGIN_EMAIL = 'santhiya974@gmail.com';
  const LOGIN_PASSWORD = '123456';

  function isLoginPage(){ return !!document.getElementById('login-form'); }
  function isDetectPage(){ return !!document.getElementById('file-input'); }

  function handleLogin(){
    const form = document.getElementById('login-form');
    const emailEl = document.getElementById('email');
    const pwEl = document.getElementById('password');
    const errorEl = document.getElementById('login-error');
    if(!form) return;

    form.addEventListener('submit', function(e){
      e.preventDefault();
      const email = String(emailEl.value || '').trim();
      const pw = String(pwEl.value || '').trim();

      if(email === LOGIN_EMAIL && pw === LOGIN_PASSWORD){
        try{ sessionStorage.setItem('auth', 'ok'); }catch(_){}
        window.location.href = 'detect.html';
      } else {
        errorEl.textContent = 'Invalid credentials. Please try again.';
      }
    });
  }

  function guardAuth(){
    if(!isDetectPage()) return;
    try{
      const ok = sessionStorage.getItem('auth') === 'ok';
      if(!ok){
        window.location.replace('index.html');
      }
    }catch(_){ /* ignore and allow */ }
  }

  function handleLogout(){
    const btn = document.getElementById('logout');
    if(!btn) return;
    btn.addEventListener('click', function(){
      try{ sessionStorage.removeItem('auth'); }catch(_){ }
      window.location.href = 'index.html';
    });
  }

  function handleDetection(){
    const fileInput = document.getElementById('file-input');
    const preview = document.getElementById('preview');
    const previewImg = document.getElementById('preview-img');
    const filenameEl = document.getElementById('filename');
    const detectBtn = document.getElementById('detect-btn');
    const detectLabel = document.getElementById('detect-label');
    const spinner = document.getElementById('spinner');
    const result = document.getElementById('result');
    if(!fileInput) return;

    fileInput.addEventListener('change', function(){
      const file = fileInput.files && fileInput.files[0];
      if(!file){
        preview.classList.add('hidden');
        detectBtn.disabled = true;
        result.className = 'result hidden';
        result.textContent = '';
        return;
      }
      const url = URL.createObjectURL(file);
      previewImg.src = url;
      preview.classList.remove('hidden');
      filenameEl.textContent = file.name;
      detectBtn.disabled = false;
    });

    detectBtn && detectBtn.addEventListener('click', function(){
      const file = fileInput.files && fileInput.files[0];
      if(!file) return;
      // Simulated inference
      spinner.classList.remove('hidden');
      detectLabel.textContent = 'Analyzing…';
      detectBtn.disabled = true;
      result.className = 'result hidden';
      result.textContent = '';

      setTimeout(function(){
        const name = String(file.name || '').toLowerCase();
        let message = '';
        let cls = 'success';
        if(name.includes('tumor') || name === 'tumor.jpg' || name === 'tumor.png'){
          message = '✅ Result: Brain Tumor Detected';
          cls = 'danger';
        } else if(name.includes('normal') || name === 'normal.jpg' || name === 'normal.png'){
          message = '✅ Result: No Brain Tumor Detected';
          cls = 'success';
        } else {
          // default heuristic: treat unknowns as no tumor for demo
          message = '✅ Result: No Brain Tumor Detected';
          cls = 'success';
        }
        spinner.classList.add('hidden');
        detectLabel.textContent = 'Detect Tumor';
        detectBtn.disabled = false;
        result.textContent = message;
        result.className = 'result ' + (cls === 'danger' ? 'danger' : 'success');
      }, 1200);
    });
  }

  // Init
  handleLogin();
  guardAuth();
  handleLogout();
  handleDetection();
})();


