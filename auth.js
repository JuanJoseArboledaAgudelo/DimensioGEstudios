// ─── DimencioG Auth System con Firebase ───────────────────────────────────────
// Integración con Firebase Authentication y Firestore
// Los objetos 'auth' y 'db' vienen de firebase-config.js

const AUTH_KEY = 'dimenciog_session';

function getSession() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY)); } catch { return null; }
}
function setSession(data) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(data));
}
function clearSession() {
    localStorage.removeItem(AUTH_KEY);
}

// ── Navbar user widget HTML ───────────────────────────────────────────────────
const USER_WIDGET_STYLE = `
<style>
.user-widget { position: relative; display: inline-block; }
.user-avatar-btn {
    width: 38px; height: 38px;
    border-radius: 50%;
    background: rgba(255,255,255,0.2);
    border: 2px solid rgba(255,255,255,0.6);
    color: white;
    font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    transition: all 0.25s ease;
    backdrop-filter: blur(6px);
}
.user-avatar-btn:hover {
    background: rgba(255,255,255,0.35);
    border-color: white;
    transform: scale(1.08);
    box-shadow: 0 0 0 4px rgba(255,255,255,0.15);
}
.user-dropdown {
    position: absolute; right: 0; top: calc(100% + 12px);
    width: 230px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(26,26,46,0.22), 0 2px 8px rgba(107,78,255,0.1);
    padding: 0;
    opacity: 0; visibility: hidden;
    transform: translateY(-8px);
    transition: all 0.22s cubic-bezier(.4,0,.2,1);
    z-index: 9999;
    overflow: hidden;
}
.user-dropdown.open {
    opacity: 1; visibility: visible;
    transform: translateY(0);
}
.user-dropdown-header {
    background: linear-gradient(135deg, #6B4EFF 0%, #FF6B9D 100%);
    padding: 18px 18px 16px;
    color: white;
}
.user-dropdown-header .user-fullname {
    font-family: 'Raleway', sans-serif;
    font-weight: 800; font-size: 15px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    margin-bottom: 3px;
}
.user-dropdown-header .user-email {
    font-size: 12px;
    opacity: 0.85;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.user-dropdown-header .user-role-badge {
    display: inline-block;
    background: rgba(255,255,255,0.2);
    border-radius: 20px;
    padding: 2px 10px;
    font-size: 11px;
    font-weight: 600;
    margin-top: 8px;
    backdrop-filter: blur(4px);
}
.user-dropdown-body { padding: 8px 0; }
.user-dropdown-body a, .user-dropdown-body button {
    display: flex; align-items: center; gap: 10px;
    width: 100%; padding: 10px 18px;
    font-family: 'Poppins', sans-serif;
    font-size: 13px; font-weight: 600;
    color: #2D2D44;
    text-decoration: none;
    background: transparent; border: none;
    cursor: pointer;
    transition: background 0.15s;
}
.user-dropdown-body a:hover, .user-dropdown-body button:hover {
    background: #f5f5ff;
    color: #6B4EFF;
}
.user-dropdown-body .logout-btn {
    color: #FF6B9D;
    border-top: 1px solid #f0f0f0;
    margin-top: 4px; padding-top: 14px;
}
.user-dropdown-body .logout-btn:hover {
    background: #fff0f4;
    color: #e0335a;
}
</style>`;

// ── Login modal HTML ──────────────────────────────────────────────────────────
const LOGIN_MODAL_STYLE = `
<style>
#authModal {
    display: none;
    position: fixed; inset: 0; z-index: 10000;
    background: rgba(26,26,46,0.75);
    backdrop-filter: blur(6px);
    align-items: center; justify-content: center;
    padding: 20px;
}
#authModal.show { display: flex; }
#authModal .modal-card {
    width: 100%; max-width: 460px;
    background: white;
    border-radius: 24px;
    box-shadow: 0 40px 100px rgba(26,26,46,0.4);
    overflow: hidden;
    animation: modalIn 0.35s cubic-bezier(.4,0,.2,1);
}
@keyframes modalIn {
    from { opacity:0; transform: scale(0.94) translateY(20px); }
    to   { opacity:1; transform: scale(1) translateY(0); }
}
#authModal .modal-header-grad {
    background: linear-gradient(135deg, #1A1A2E 0%, #6B4EFF 100%);
    padding: 28px 30px 22px;
    text-align: center; position: relative;
}
#authModal .modal-brand-icon {
    font-size: 44px;
    background: linear-gradient(135deg, #00D4FF 0%, #FF6B9D 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
    display: block; margin-bottom: 6px;
}
#authModal .modal-brand-name {
    font-family: 'Raleway', sans-serif;
    font-size: 22px; font-weight: 800;
    color: white; letter-spacing: 2px;
    text-transform: uppercase;
}
#authModal .modal-subtitle {
    color: rgba(255,255,255,0.65); font-size: 13px; margin-top: 2px;
}
#authModal .modal-close {
    position: absolute; top: 14px; right: 16px;
    background: rgba(255,255,255,0.12);
    border: none; color: white;
    width: 30px; height: 30px; border-radius: 50%;
    font-size: 16px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
}
#authModal .modal-close:hover { background: rgba(255,255,255,0.25); }
#authModal .auth-tabs-m {
    display: flex; background: #f5f5f5;
}
#authModal .auth-tab-m {
    flex: 1; padding: 14px;
    text-align: center; font-weight: 700;
    font-size: 14px; cursor: pointer;
    border: none; background: transparent;
    color: #999; transition: all 0.25s;
    font-family: 'Poppins', sans-serif;
}
#authModal .auth-tab-m.active {
    background: white; color: #6B4EFF;
    border-bottom: 3px solid #6B4EFF;
}
#authModal .modal-body-inner { padding: 28px 30px; }
#authModal .tab-p { display: none; }
#authModal .tab-p.active { display: block; }
#authModal .form-label-m {
    font-weight: 600; font-size: 13px;
    color: #2D2D44; display: block;
    margin-bottom: 7px; margin-top: 16px;
}
#authModal .form-label-m:first-child { margin-top: 0; }
#authModal .input-wrap { position: relative; }
#authModal .input-wrap i.fi {
    position: absolute; left: 13px; top: 50%;
    transform: translateY(-50%); color: #bbb;
    font-size: 14px; pointer-events: none;
    transition: color 0.2s;
}
#authModal .input-wrap:focus-within i.fi { color: #6B4EFF; }
#authModal input[type=email],
#authModal input[type=password],
#authModal input[type=text] {
    width: 100%; padding: 11px 14px 11px 38px;
    border: 2px solid #e8e8f0; border-radius: 11px;
    font-family: 'Poppins', sans-serif; font-size: 14px;
    background: #fafafa; transition: all 0.25s;
    outline: none;
}
#authModal input:focus {
    border-color: #6B4EFF;
    box-shadow: 0 0 0 3px rgba(107,78,255,0.1);
    background: white;
}
#authModal .role-sel { display: flex; gap: 10px; margin: 6px 0 4px; }
#authModal .role-b {
    flex: 1; padding: 10px 8px;
    border-radius: 11px; border: 2px solid #e8e8f0;
    background: #fafafa; cursor: pointer;
    text-align: center; font-family: 'Poppins', sans-serif;
    font-size: 12px; font-weight: 600; color: #999;
    transition: all 0.2s;
}
#authModal .role-b:hover { border-color: #6B4EFF; color: #6B4EFF; }
#authModal .role-b.sel { border-color: #6B4EFF; background: #6B4EFF; color: white; }
#authModal .role-b i { display: block; font-size: 20px; margin-bottom: 4px; }
#authModal .btn-submit {
    width: 100%; margin-top: 20px;
    background: linear-gradient(135deg, #6B4EFF 0%, #FF6B9D 100%);
    border: none; color: white; font-weight: 700;
    padding: 13px; border-radius: 11px;
    font-family: 'Poppins', sans-serif; font-size: 14px;
    letter-spacing: 0.5px; cursor: pointer;
    transition: all 0.25s;
}
#authModal .btn-submit:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(107,78,255,0.4);
}
#authModal .modal-alert {
    border-radius: 10px; padding: 10px 14px;
    font-size: 13px; font-weight: 600; margin-bottom: 12px;
    display: none;
}
#authModal .alert-s { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
#authModal .alert-e { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
#authModal .pass-toggle {
    position: absolute; right: 13px; top: 50%;
    transform: translateY(-50%); cursor: pointer;
    color: #bbb; font-size: 14px;
    transition: color 0.2s;
}
#authModal .pass-toggle:hover { color: #6B4EFF; }
#authModal .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
#authModal .remember-row {
    display: flex; justify-content: space-between;
    align-items: center; margin: 12px 0 4px;
    font-size: 13px;
}
#authModal .forgot-l { color: #6B4EFF; text-decoration: none; font-weight: 600; }
#authModal .forgot-l:hover { color: #FF6B9D; }
</style>`;

const LOGIN_MODAL_HTML = `
<div id="authModal">
  <div class="modal-card">
    <div class="modal-header-grad">
      <button class="modal-close" onclick="DG.closeModal()" title="Cerrar">×</button>
      <i class="fas fa-palette modal-brand-icon"></i>
      <div class="modal-brand-name">DimencioG</div>
      <div class="modal-subtitle">Estudios de Arte & Animación</div>
    </div>
    <div class="auth-tabs-m">
      <button class="auth-tab-m active" onclick="DG.switchModal('login')"><i class="fas fa-sign-in-alt me-1"></i>Iniciar Sesión</button>
      <button class="auth-tab-m" onclick="DG.switchModal('register')"><i class="fas fa-user-plus me-1"></i>Registrarse</button>
    </div>
    <div class="modal-body-inner">
      <div class="modal-alert alert-s" id="mAlertS"></div>
      <div class="modal-alert alert-e" id="mAlertE"></div>

      <!-- LOGIN -->
      <div class="tab-p active" id="mp-login">
        <label class="form-label-m">Tipo de Usuario</label>
        <div class="role-sel" id="modal-login-roles">
          <div class="role-b sel" data-role="cliente" onclick="DG.pickRole(this,'modal-login-roles','mLoginRole')">
            <i class="fas fa-user"></i>Cliente
          </div>
          <div class="role-b" data-role="administrador" onclick="DG.pickRole(this,'modal-login-roles','mLoginRole')">
            <i class="fas fa-shield-alt"></i>Administrador
          </div>
        </div>
        <input type="hidden" id="mLoginRole" value="cliente">
        <label class="form-label-m">Correo Electrónico</label>
        <div class="input-wrap">
          <i class="fas fa-envelope fi"></i>
          <input type="email" id="mLoginEmail" placeholder="tu@email.com">
        </div>
        <label class="form-label-m">Contraseña</label>
        <div class="input-wrap">
          <i class="fas fa-lock fi"></i>
          <input type="password" id="mLoginPass" placeholder="Tu contraseña">
          <i class="fas fa-eye pass-toggle" onclick="DG.togglePass('mLoginPass',this)"></i>
        </div>
        <div class="remember-row">
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="mRemember" style="accent-color:#6B4EFF;"> Recuérdame
          </label>
          <a href="#" class="forgot-l">¿Olvidaste tu contraseña?</a>
        </div>
        <button class="btn-submit" onclick="DG.doLogin()"><i class="fas fa-sign-in-alt me-2"></i>Iniciar Sesión</button>
      </div>

      <!-- REGISTER -->
      <div class="tab-p" id="mp-register">
        <label class="form-label-m">Tipo de Cuenta</label>
        <div class="role-sel" id="modal-reg-roles">
          <div class="role-b sel" data-role="cliente" onclick="DG.pickRole(this,'modal-reg-roles','mRegRole')">
            <i class="fas fa-user"></i>Cliente
          </div>
          <div class="role-b" data-role="administrador" onclick="DG.pickRole(this,'modal-reg-roles','mRegRole')">
            <i class="fas fa-shield-alt"></i>Administrador
          </div>
        </div>
        <input type="hidden" id="mRegRole" value="cliente">
        <div class="two-col">
          <div>
            <label class="form-label-m">Nombre</label>
            <div class="input-wrap"><i class="fas fa-user fi"></i><input type="text" id="mRegNombre" placeholder="Tu nombre"></div>
          </div>
          <div>
            <label class="form-label-m">Apellido</label>
            <div class="input-wrap"><i class="fas fa-user fi"></i><input type="text" id="mRegApellido" placeholder="Tu apellido"></div>
          </div>
        </div>
        <label class="form-label-m">Correo Electrónico</label>
        <div class="input-wrap"><i class="fas fa-envelope fi"></i><input type="email" id="mRegEmail" placeholder="tu@email.com"></div>
        <label class="form-label-m">Contraseña</label>
        <div class="input-wrap">
          <i class="fas fa-lock fi"></i>
          <input type="password" id="mRegPass" placeholder="Mínimo 6 caracteres">
          <i class="fas fa-eye pass-toggle" onclick="DG.togglePass('mRegPass',this)"></i>
        </div>
        <label class="form-label-m">Confirmar Contraseña</label>
        <div class="input-wrap"><i class="fas fa-lock fi"></i><input type="password" id="mRegConfirm" placeholder="Repite tu contraseña"></div>
        <label style="display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13px;cursor:pointer;">
          <input type="checkbox" id="mTerminos" style="accent-color:#6B4EFF;">
          Acepto los <a href="#" style="color:#6B4EFF;font-weight:600;">Términos</a> y <a href="#" style="color:#6B4EFF;font-weight:600;">Política de Privacidad</a>
        </label>
        <button class="btn-submit" onclick="DG.doRegister()"><i class="fas fa-user-plus me-2"></i>Crear Cuenta</button>
      </div>
    </div>
  </div>
</div>`;

// ── Admin panel styles ────────────────────────────────────────────────────────
const ADMIN_PANEL_STYLE = `
<style>
.admin-fab {
    position: fixed; bottom: 90px; right: 30px; z-index: 998;
    width: 56px; height: 56px; border-radius: 50%;
    background: linear-gradient(135deg, #1A1A2E 0%, #6B4EFF 100%);
    border: none; color: white; font-size: 22px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; box-shadow: 0 6px 25px rgba(107,78,255,0.45);
    transition: all 0.25s ease;
}
.admin-fab:hover { transform: scale(1.1) rotate(15deg); box-shadow: 0 10px 35px rgba(107,78,255,0.55); }
.admin-fab .admin-tooltip {
    position: absolute; right: 64px; top: 50%;
    transform: translateY(-50%);
    background: #1A1A2E; color: white;
    padding: 5px 12px; border-radius: 8px;
    font-size: 12px; font-weight: 600;
    white-space: nowrap; pointer-events: none;
    opacity: 0; transition: opacity 0.2s;
}
.admin-fab:hover .admin-tooltip { opacity: 1; }

#adminPanel {
    display: none; position: fixed; inset: 0; z-index: 10001;
    background: rgba(26,26,46,0.8); backdrop-filter: blur(8px);
    align-items: center; justify-content: center; padding: 20px;
}
#adminPanel.show { display: flex; }
#adminPanel .ap-card {
    width: 100%; max-width: 560px;
    background: white; border-radius: 24px;
    box-shadow: 0 40px 100px rgba(26,26,46,0.45);
    overflow: hidden;
    animation: modalIn 0.3s cubic-bezier(.4,0,.2,1);
    max-height: 90vh; overflow-y: auto;
}
#adminPanel .ap-header {
    background: linear-gradient(135deg, #1A1A2E 0%, #6B4EFF 60%, #FF6B9D 100%);
    padding: 22px 28px; display: flex;
    align-items: center; justify-content: space-between;
    position: sticky; top: 0; z-index: 2;
}
#adminPanel .ap-header h4 {
    font-family: 'Raleway', sans-serif;
    font-weight: 800; font-size: 18px; color: white;
    margin: 0; display: flex; align-items: center; gap: 10px;
}
#adminPanel .ap-close {
    background: rgba(255,255,255,0.15); border: none; color: white;
    width: 32px; height: 32px; border-radius: 50%; font-size: 18px;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
}
#adminPanel .ap-close:hover { background: rgba(255,255,255,0.3); }
#adminPanel .ap-body { padding: 28px; }
#adminPanel .ap-label {
    display: block; font-weight: 600; font-size: 13px;
    color: #2D2D44; margin-bottom: 7px; margin-top: 18px;
}
#adminPanel .ap-label:first-child { margin-top: 0; }
#adminPanel .ap-input, #adminPanel .ap-select, #adminPanel .ap-textarea {
    width: 100%; padding: 11px 14px;
    border: 2px solid #e8e8f0; border-radius: 11px;
    font-family: 'Poppins', sans-serif; font-size: 14px;
    background: #fafafa; outline: none; transition: all 0.2s;
}
#adminPanel .ap-input:focus, #adminPanel .ap-select:focus, #adminPanel .ap-textarea:focus {
    border-color: #6B4EFF; box-shadow: 0 0 0 3px rgba(107,78,255,0.1); background: white;
}
#adminPanel .ap-textarea { resize: vertical; min-height: 80px; }
#adminPanel .ap-two { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
#adminPanel .color-preview-row {
    display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px;
}
#adminPanel .color-swatch {
    width: 36px; height: 36px; border-radius: 8px; cursor: pointer;
    border: 3px solid transparent; transition: all 0.2s; flex-shrink: 0;
}
#adminPanel .color-swatch.picked { border-color: #1A1A2E; transform: scale(1.15); }
#adminPanel .ap-upload-area {
    border: 2px dashed #d0c8ff; border-radius: 12px;
    padding: 24px; text-align: center; cursor: pointer;
    background: #fafafe; transition: all 0.2s; position: relative;
}
#adminPanel .ap-upload-area:hover { border-color: #6B4EFF; background: #f0ecff; }
#adminPanel .ap-upload-area input[type=file] {
    position: absolute; inset: 0; opacity: 0; cursor: pointer;
}
#adminPanel .ap-upload-area i { font-size: 32px; color: #6B4EFF; margin-bottom: 8px; display: block; }
#adminPanel .ap-upload-area p { font-size: 13px; color: #888; margin: 0; }
#adminPanel .ap-upload-area .upload-preview {
    font-size: 13px; color: #6B4EFF; font-weight: 600; margin-top: 6px;
}
#adminPanel .ap-submit {
    width: 100%; margin-top: 24px;
    background: linear-gradient(135deg, #6B4EFF 0%, #FF6B9D 100%);
    border: none; color: white; font-weight: 700;
    padding: 14px; border-radius: 12px;
    font-family: 'Poppins', sans-serif; font-size: 15px;
    cursor: pointer; transition: all 0.25s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
}
#adminPanel .ap-submit:hover { transform: translateY(-2px); box-shadow: 0 12px 35px rgba(107,78,255,0.4); }
#adminPanel .ap-alert {
    border-radius: 10px; padding: 11px 14px;
    font-size: 13px; font-weight: 600; margin-top: 14px;
    display: none; text-align: center;
}
#adminPanel .ap-success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
#adminPanel .ap-error   { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
/* Admin badge on items */
.admin-delete-btn {
    position: absolute; top: 8px; right: 8px; z-index: 10;
    background: rgba(220,53,69,0.85); color: white;
    border: none; border-radius: 50%; width: 28px; height: 28px;
    font-size: 13px; cursor: pointer; display: none;
    align-items: center; justify-content: center;
    transition: all 0.2s; backdrop-filter: blur(4px);
}
.admin-delete-btn:hover { background: #dc3545; transform: scale(1.1); }
body.is-admin .admin-delete-btn { display: flex; }
body.is-admin .product-card, body.is-admin .gallery-item { position: relative; }
</style>`;

// ── DG namespace ──────────────────────────────────────────────────────────────
window.DG = {
    openModal() {
        document.getElementById('authModal').classList.add('show');
        document.body.style.overflow = 'hidden';
    },
    closeModal() {
        document.getElementById('authModal').classList.remove('show');
        document.body.style.overflow = '';
    },
    switchModal(tab) {
        document.querySelectorAll('.auth-tab-m').forEach((t, i) => {
            t.classList.toggle('active', (i === 0 && tab === 'login') || (i === 1 && tab === 'register'));
        });
        document.querySelectorAll('.tab-p').forEach(p => p.classList.remove('active'));
        document.getElementById('mp-' + tab).classList.add('active');
        this.hideAlerts();
    },
    pickRole(el, containerId, hiddenId) {
        document.getElementById(containerId).querySelectorAll('.role-b').forEach(b => b.classList.remove('sel'));
        el.classList.add('sel');
        document.getElementById(hiddenId).value = el.dataset.role;
    },
    togglePass(fieldId, iconEl) {
        const f = document.getElementById(fieldId);
        if (f.type === 'password') { f.type = 'text'; iconEl.classList.replace('fa-eye', 'fa-eye-slash'); }
        else { f.type = 'password'; iconEl.classList.replace('fa-eye-slash', 'fa-eye'); }
    },
    showAlert(type, msg) {
        this.hideAlerts();
        const el = document.getElementById(type === 'success' ? 'mAlertS' : 'mAlertE');
        el.textContent = msg; el.style.display = 'block';
        setTimeout(() => el.style.display = 'none', 5000);
    },
    hideAlerts() {
        ['mAlertS','mAlertE'].forEach(id => document.getElementById(id).style.display = 'none');
    },
    validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); },

    doLogin() {
        const email = document.getElementById('mLoginEmail').value.trim();
        const pass  = document.getElementById('mLoginPass').value.trim();
        const role  = document.getElementById('mLoginRole').value;
        
        if (!email || !pass) { 
            this.showAlert('error', '⚠️ Por favor, completa todos los campos.'); 
            return; 
        }
        if (!this.validEmail(email)) { 
            this.showAlert('error', '⚠️ Ingresa un correo electrónico válido.'); 
            return; 
        }
        if (pass.length < 6) { 
            this.showAlert('error', '⚠️ La contraseña debe tener al menos 6 caracteres.'); 
            return; 
        }

        // Mostrar cargando
        const btn = document.querySelector('.btn-submit');
        if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Iniciando sesión...'; }

        // Autenticar con Firebase
        firebase.auth().signInWithEmailAndPassword(email, pass)
            .then(async (userCredential) => {
                const user = userCredential.user;
                
                // Buscar datos del usuario en Firestore
                const usuariosRef = firebase.firestore().collection('usuarios');
                const q = usuariosRef.where('email', '==', email);
                const querySnapshot = await q.get();
                
                if (!querySnapshot.empty) {
                    const userDoc = querySnapshot.docs[0];
                    const userData = userDoc.data();
                    
                    // Guardar sesión local
                    setSession({
                        id: user.uid,
                        name: userData.nombre + ' ' + userData.apellido,
                        email: userData.email,
                        role: userData.role
                    });
                    
                    this.showAlert('success', `✅ ¡Bienvenido, ${userData.nombre}!`);
                    setTimeout(() => { 
                        this.closeModal(); 
                        this.renderNavUser(); 
                        this.injectAdminUI(); 
                    }, 1200);
                } else {
                    this.showAlert('error', '⚠️ Los datos del usuario no se encontraron.');
                }
            })
            .catch((error) => {
                let mensajeError = '⚠️ Error al iniciar sesión';
                if (error.code === 'auth/user-not-found') {
                    mensajeError = '⚠️ El usuario no está registrado. Por favor, regístrate primero.';
                } else if (error.code === 'auth/wrong-password') {
                    mensajeError = '⚠️ Contraseña incorrecta.';
                } else if (error.code === 'auth/invalid-email') {
                    mensajeError = '⚠️ Correo electrónico inválido.';
                } else if (error.code === 'auth/user-disabled') {
                    mensajeError = '⚠️ La cuenta ha sido desactivada.';
                }
                this.showAlert('error', mensajeError);
                console.error('Error de login:', error);
            })
            .finally(() => {
                if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-sign-in-alt me-2"></i>Iniciar Sesión'; }
            });
    },

    doRegister() {
        const nombre   = document.getElementById('mRegNombre').value.trim();
        const apellido = document.getElementById('mRegApellido').value.trim();
        const email    = document.getElementById('mRegEmail').value.trim();
        const pass     = document.getElementById('mRegPass').value.trim();
        const confirm  = document.getElementById('mRegConfirm').value.trim();
        const terminos = document.getElementById('mTerminos').checked;
        const role     = document.getElementById('mRegRole').value;
        
        if (!nombre || !apellido || !email || !pass || !confirm) { 
            this.showAlert('error', '⚠️ Por favor, completa todos los campos.'); 
            return; 
        }
        if (!this.validEmail(email)) { 
            this.showAlert('error', '⚠️ Ingresa un correo electrónico válido.'); 
            return; 
        }
        if (pass.length < 6) { 
            this.showAlert('error', '⚠️ La contraseña debe tener al menos 6 caracteres.'); 
            return; 
        }
        if (pass !== confirm) { 
            this.showAlert('error', '⚠️ Las contraseñas no coinciden.'); 
            return; 
        }
        if (!terminos) { 
            this.showAlert('error', '⚠️ Debes aceptar los Términos y Condiciones.'); 
            return; 
        }

        // Mostrar cargando
        const btn = document.querySelector('.btn-submit');
        if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Creando cuenta...'; }

        // Crear usuario en Firebase Authentication
        firebase.auth().createUserWithEmailAndPassword(email, pass)
            .then(async (userCredential) => {
                const user = userCredential.user;
                
                try {
                    // Guardar datos adicionales en Firestore
                    await firebase.firestore().collection('usuarios').add({
                        uid: user.uid,
                        nombre: nombre,
                        apellido: apellido,
                        email: email,
                        role: role,
                        fechaRegistro: firebase.firestore.Timestamp.now(),
                        estado: 'activo'
                    });

                    // Guardar sesión local
                    setSession({
                        id: user.uid,
                        name: `${nombre} ${apellido}`,
                        email: email,
                        role: role
                    });

                    this.showAlert('success', `✅ ¡Cuenta creada! Bienvenido, ${nombre}.`);
                    setTimeout(() => { 
                        this.closeModal(); 
                        this.renderNavUser(); 
                        this.injectAdminUI(); 
                    }, 1400);
                } catch (error) {
                    this.showAlert('error', '⚠️ Error al guardar los datos del usuario.');
                    console.error('Error al guardar en Firestore:', error);
                }
            })
            .catch((error) => {
                let mensajeError = '⚠️ Error al crear la cuenta';
                if (error.code === 'auth/email-already-in-use') {
                    mensajeError = '⚠️ Este correo electrónico ya está registrado.';
                } else if (error.code === 'auth/weak-password') {
                    mensajeError = '⚠️ La contraseña es muy débil.';
                } else if (error.code === 'auth/invalid-email') {
                    mensajeError = '⚠️ Correo electrónico inválido.';
                } else if (error.code === 'auth/operation-not-allowed') {
                    mensajeError = '⚠️ El registro de usuarios no está habilitado.';
                }
                this.showAlert('error', mensajeError);
                console.error('Error de registro:', error);
            })
            .finally(() => {
                if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-user-plus me-2"></i>Crear Cuenta'; }
            });
    },

    logout() {
        firebase.auth().signOut().then(() => {
            clearSession();
            document.body.classList.remove('is-admin');
            this.renderNavUser();
            document.querySelectorAll('.user-dropdown').forEach(d => d.classList.remove('open'));
            // Re-render admin panel state
            const fab = document.getElementById('adminFab');
            if (fab) fab.remove();
            const panel = document.getElementById('adminPanel');
            if (panel) panel.remove();
            this.showAlert('success', '✅ Sesión cerrada correctamente.');
        }).catch((error) => {
            console.error('Error al cerrar sesión:', error);
            this.showAlert('error', '⚠️ Error al cerrar sesión.');
        });
    },

    isAdmin() {
        const s = getSession();
        return s && s.role === 'administrador';
    },

    // ── Admin panel ───────────────────────────────────────────────────────────
    openAdminPanel() {
        const panel = document.getElementById('adminPanel');
        if (panel) { panel.classList.add('show'); document.body.style.overflow = 'hidden'; }
    },
    closeAdminPanel() {
        const panel = document.getElementById('adminPanel');
        if (panel) { panel.classList.remove('show'); document.body.style.overflow = ''; }
    },

    submitAdminProduct() {
        const nombre = document.getElementById('ap_nombre').value.trim();
        const desc   = document.getElementById('ap_desc').value.trim();
        const precio = document.getElementById('ap_precio').value.trim();
        const cat    = document.getElementById('ap_cat').value;
        if (!nombre || !desc || !precio) {
            this._apAlert('error', '⚠️ Por favor completa todos los campos obligatorios.'); return;
        }
        const icons = { libro:'fa-book', poster:'fa-print', digital:'fa-compact-disc', camiseta:'fa-shirt', otro:'fa-box' };
        const grads = { libro:'linear-gradient(135deg,#00D4FF,#6B4EFF)', poster:'linear-gradient(135deg,#6B4EFF,#FF6B9D)', digital:'linear-gradient(135deg,#FF6B9D,#00D4FF)', camiseta:'linear-gradient(135deg,#1A1A2E,#6B4EFF)', otro:'linear-gradient(135deg,#6B4EFF,#FF6B9D)' };
        const icon = icons[cat] || 'fa-box';
        const grad = grads[cat] || grads.otro;
        const grid = document.getElementById('products-grid');
        if (!grid) { this._apAlert('error', '⚠️ No se encontró la grilla de productos.'); return; }
        const col = document.createElement('div');
        col.className = 'col-lg-3 col-md-6 new-admin-item';
        col.innerHTML = `
          <div class="product-card" style="position:relative;">
            <button class="admin-delete-btn" onclick="this.closest('.col-lg-3').remove()" title="Eliminar"><i class="fas fa-times"></i></button>
            <div class="product-image" style="background:${grad};height:250px;display:flex;align-items:center;justify-content:center;font-size:70px;color:white;position:relative;">
              <i class="fas ${icon}" style="position:relative;z-index:1;"></i>
              <div style="position:absolute;inset:0;background:rgba(0,0,0,0.1);"></div>
            </div>
            <div class="product-info" style="padding:20px;text-align:center;">
              <h6 style="font-weight:700;color:var(--primary);margin-bottom:10px;">${this._esc(nombre)}</h6>
              <p style="color:#666;font-size:14px;margin-bottom:10px;">${this._esc(desc)}</p>
              <div class="product-price" style="color:var(--secondary);font-weight:700;font-size:22px;margin:10px 0;">$${this._esc(precio)}</div>
              <button class="btn btn-primary-custom" onclick="addToCart('${this._esc(nombre)}')">Agregar al Carrito</button>
            </div>
          </div>`;
        grid.appendChild(col);
        this._apAlert('success', `✅ "${nombre}" agregado a mercancía correctamente.`);
        document.getElementById('ap_nombre').value = '';
        document.getElementById('ap_desc').value = '';
        document.getElementById('ap_precio').value = '';
        setTimeout(() => this.closeAdminPanel(), 1600);
    },

    submitAdminGallery() {
        const titulo = document.getElementById('ap_titulo').value.trim();
        const cat    = document.getElementById('ap_gcat').value;
        if (!titulo) { this._apAlert('error', '⚠️ El título es obligatorio.'); return; }
        const gradMap = {
            '2d':      'linear-gradient(135deg,#6B4EFF,#00D4FF)',
            '3d':      'linear-gradient(135deg,#FF6B9D,#6B4EFF)',
            'motion':  'linear-gradient(135deg,#00D4FF,#FF6B9D)',
            'branding':'linear-gradient(135deg,#1A1A2E,#6B4EFF)'
        };
        const grad = gradMap[cat] || 'linear-gradient(135deg,#6B4EFF,#FF6B9D)';
        const grid = document.getElementById('gallery-grid');
        if (!grid) { this._apAlert('error', '⚠️ No se encontró la grilla de galería.'); return; }
        const col = document.createElement('div');
        col.className = `col-lg-4 col-md-6 gallery-col new-admin-item`;
        col.setAttribute('data-category', cat);
        col.innerHTML = `
          <div class="gallery-item" style="position:relative;height:250px;border-radius:15px;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center;color:white;font-weight:600;font-size:18px;transition:all 0.3s ease;">
            <button class="admin-delete-btn" onclick="this.closest('.col-lg-4').remove()" title="Eliminar"><i class="fas fa-times"></i></button>
            <div class="bg" style="position:absolute;inset:0;background:${grad};transition:transform 0.4s;"></div>
            <span style="position:relative;z-index:1;text-shadow:0 2px 8px rgba(0,0,0,0.5);">${this._esc(titulo)}</span>
            <div class="gallery-overlay" style="position:absolute;inset:0;background:rgba(107,78,255,0.85);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:all 0.3s;">
              <i class="fas fa-eye" style="font-size:40px;margin-bottom:10px;"></i>
              <span>Ver Proyecto</span>
            </div>
          </div>`;
        // Re-attach hover for gallery overlay
        const item = col.querySelector('.gallery-item');
        item.addEventListener('mouseenter', () => item.querySelector('.gallery-overlay').style.opacity = '1');
        item.addEventListener('mouseleave', () => item.querySelector('.gallery-overlay').style.opacity = '0');
        grid.appendChild(col);
        this._apAlert('success', `✅ "${titulo}" agregado a la galería correctamente.`);
        document.getElementById('ap_titulo').value = '';
        setTimeout(() => this.closeAdminPanel(), 1600);
    },

    _apAlert(type, msg) {
        const s = document.getElementById('apAlertS');
        const e = document.getElementById('apAlertE');
        if (!s || !e) return;
        s.style.display = 'none'; e.style.display = 'none';
        const el = type === 'success' ? s : e;
        el.textContent = msg; el.style.display = 'block';
        setTimeout(() => el.style.display = 'none', 4000);
    },

    _esc(str) {
        return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    },

    // ── Inject admin UI based on page context ─────────────────────────────────
    injectAdminUI() {
        if (!this.isAdmin()) return;
        document.body.classList.add('is-admin');

        // Detect which page we're on
        const onMercancia = !!document.getElementById('products-grid');
        const onGaleria   = !!document.getElementById('gallery-grid');
        if (!onMercancia && !onGaleria) return;

        // Inject styles once
        if (!document.getElementById('dg-admin-style')) {
            const s = document.createElement('div');
            s.id = 'dg-admin-style';
            s.innerHTML = ADMIN_PANEL_STYLE;
            document.body.appendChild(s);
        }

        // FAB button
        const fab = document.createElement('button');
        fab.id = 'adminFab';
        fab.className = 'admin-fab';
        fab.title = 'Panel de Administrador';
        fab.innerHTML = `<i class="fas fa-plus"></i><span class="admin-tooltip">${onMercancia ? 'Agregar Producto' : 'Agregar a Galería'}</span>`;
        fab.addEventListener('click', () => this.openAdminPanel());
        document.body.appendChild(fab);

        // Panel HTML
        const wrap = document.createElement('div');
        wrap.id = 'adminPanel';

        if (onMercancia) {
            wrap.innerHTML = `
              <div class="ap-card">
                <div class="ap-header">
                  <h4><i class="fas fa-plus-circle"></i> Agregar Producto</h4>
                  <button class="ap-close" onclick="DG.closeAdminPanel()">×</button>
                </div>
                <div class="ap-body">
                  <label class="ap-label">Nombre del Producto *</label>
                  <input type="text" class="ap-input" id="ap_nombre" placeholder="Ej: Camiseta Edición Especial">
                  <label class="ap-label">Descripción *</label>
                  <textarea class="ap-textarea" id="ap_desc" placeholder="Breve descripción del producto..."></textarea>
                  <div class="ap-two">
                    <div>
                      <label class="ap-label">Precio (COP) *</label>
                      <input type="text" class="ap-input" id="ap_precio" placeholder="Ej: 35.000">
                    </div>
                    <div>
                      <label class="ap-label">Categoría</label>
                      <select class="ap-select" id="ap_cat">
                        <option value="libro">📚 Libro</option>
                        <option value="poster">🖼️ Póster</option>
                        <option value="digital">💿 Paquete Digital</option>
                        <option value="camiseta">👕 Camiseta</option>
                        <option value="otro">📦 Otro</option>
                      </select>
                    </div>
                  </div>
                  <label class="ap-label">Imagen del Producto</label>
                  <div class="ap-upload-area">
                    <input type="file" accept="image/*" onchange="DG._previewFile(this,'ap-upload-preview')">
                    <i class="fas fa-cloud-upload-alt"></i>
                    <p>Arrastra una imagen o haz clic para subir</p>
                    <div class="upload-preview" id="ap-upload-preview"></div>
                  </div>
                  <button class="ap-submit" onclick="DG.submitAdminProduct()">
                    <i class="fas fa-plus-circle"></i> Agregar a Mercancía
                  </button>
                  <div class="ap-alert ap-success" id="apAlertS"></div>
                  <div class="ap-alert ap-error"   id="apAlertE"></div>
                </div>
              </div>`;
        } else {
            wrap.innerHTML = `
              <div class="ap-card">
                <div class="ap-header">
                  <h4><i class="fas fa-images"></i> Agregar a Galería</h4>
                  <button class="ap-close" onclick="DG.closeAdminPanel()">×</button>
                </div>
                <div class="ap-body">
                  <label class="ap-label">Título del Proyecto *</label>
                  <input type="text" class="ap-input" id="ap_titulo" placeholder="Ej: Diseño de Personaje Sci-Fi">
                  <div class="ap-two">
                    <div>
                      <label class="ap-label">Categoría</label>
                      <select class="ap-select" id="ap_gcat">
                        <option value="2d">✏️ 2D</option>
                        <option value="3d">🧊 3D</option>
                        <option value="motion">🎬 Motion</option>
                        <option value="branding">🎨 Branding</option>
                      </select>
                    </div>
                    <div>
                      <label class="ap-label">Color de fondo</label>
                      <select class="ap-select" id="ap_gcolor">
                        <option value="">Automático (por categoría)</option>
                        <option value="linear-gradient(135deg,#6B4EFF,#00D4FF)">Azul-Morado</option>
                        <option value="linear-gradient(135deg,#FF6B9D,#6B4EFF)">Rosa-Morado</option>
                        <option value="linear-gradient(135deg,#00D4FF,#FF6B9D)">Cyan-Rosa</option>
                        <option value="linear-gradient(135deg,#1A1A2E,#6B4EFF)">Noche-Morado</option>
                      </select>
                    </div>
                  </div>
                  <label class="ap-label">Imagen del Proyecto</label>
                  <div class="ap-upload-area">
                    <input type="file" accept="image/*" onchange="DG._previewFile(this,'gal-upload-preview')">
                    <i class="fas fa-image"></i>
                    <p>Arrastra una imagen o haz clic para subir</p>
                    <div class="upload-preview" id="gal-upload-preview"></div>
                  </div>
                  <button class="ap-submit" onclick="DG.submitAdminGallery()">
                    <i class="fas fa-plus-circle"></i> Agregar a Galería
                  </button>
                  <div class="ap-alert ap-success" id="apAlertS"></div>
                  <div class="ap-alert ap-error"   id="apAlertE"></div>
                </div>
              </div>`;
        }

        document.body.appendChild(wrap);

        // Close on backdrop
        wrap.addEventListener('click', e => { if (e.target === wrap) this.closeAdminPanel(); });
    },

    _previewFile(input, previewId) {
        const el = document.getElementById(previewId);
        if (el && input.files[0]) el.textContent = `📎 ${input.files[0].name}`;
    },

    renderNavUser() {
        const session = getSession();
        const navItem = document.getElementById('nav-auth-item');
        if (!navItem) return;

        if (!session) {
            navItem.innerHTML = `<a class="nav-link" href="#" onclick="DG.openModal();return false;" style="display:flex;align-items:center;gap:6px;">
                <i class="fas fa-user-circle" style="font-size:20px;"></i>
            </a>`;
            return;
        }

        const initials = session.name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
        const roleLabel = session.role === 'administrador' ? '⚙️ Administrador' : '👤 Cliente';
        navItem.innerHTML = `
        <div class="user-widget" id="userWidget">
            <button class="user-avatar-btn" onclick="DG.toggleDropdown()" title="${session.name}" aria-label="Perfil de usuario">
                <i class="fas fa-user-circle"></i>
            </button>
            <div class="user-dropdown" id="userDropdown">
                <div class="user-dropdown-header">
                    <div class="user-fullname">${session.name}</div>
                    <div class="user-email">${session.email}</div>
                    <span class="user-role-badge">${roleLabel}</span>
                </div>
                <div class="user-dropdown-body">
                    <a href="#"><i class="fas fa-user" style="color:#6B4EFF;width:16px;"></i>Mi Perfil</a>
                    <a href="#"><i class="fas fa-heart" style="color:#FF6B9D;width:16px;"></i>Mis Favoritos</a>
                    <button class="logout-btn" onclick="DG.logout()">
                        <i class="fas fa-sign-out-alt" style="width:16px;"></i>Cerrar Sesión
                    </button>
                </div>
            </div>
        </div>`;
    },

    toggleDropdown() {
        const dd = document.getElementById('userDropdown');
        if (dd) dd.classList.toggle('open');
    },

    init(autoOpenIfNoSession = false) {
        // Inject styles
        if (!document.getElementById('dg-widget-style')) {
            const s = document.createElement('div');
            s.id = 'dg-widget-style';
            s.innerHTML = USER_WIDGET_STYLE + LOGIN_MODAL_STYLE + LOGIN_MODAL_HTML;
            document.body.appendChild(s);
        }
        this.renderNavUser();
        this.injectAdminUI();

        // Close dropdown on outside click
        document.addEventListener('click', e => {
            const w = document.getElementById('userWidget');
            if (w && !w.contains(e.target)) {
                const dd = document.getElementById('userDropdown');
                if (dd) dd.classList.remove('open');
            }
        });

        // Close modal on backdrop click
        document.getElementById('authModal').addEventListener('click', e => {
            if (e.target === document.getElementById('authModal')) this.closeModal();
        });

        // Auto open login if no session
        if (autoOpenIfNoSession && !getSession()) {
            setTimeout(() => this.openModal(), 400);
        }
    }
};
