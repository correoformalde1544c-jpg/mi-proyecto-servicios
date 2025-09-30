// ———————————————
// 1) URL de tu Web App (Apps Script) – si la usas más adelante
// ———————————————
//const ENDPOINT =
  //"https://script.google.com/macros/s/AKfycbyPzv6YG1w5vzWoBLSJ4yAigajZYC63QR_euPYw7k_E2rTLsa4c6AMwr4uncGgI5AgpEQ/exec";

// ———————————————
// 2) Credenciales válidas (usuario → contraseña)
// ———————————————
const VALID_USERS = {
  "ABC123": "AEEH2024!",
  "DEF456": "AEEH2024!",
  "GHI789": "AEEH2024!",
  "JKL012": "AEEH2024!",
  "MNO345": "AEEH2024!",
  "PQR678": "AEEH2024!",
  "STU901": "AEEH2024!",
  "VWX234": "AEEH2024!",
  "YZA567": "AEEH2024!",
  "BCD890": "AEEH2024!",
  // extras de ejemplo
  "admin": "Hidalgo*2025",
  "demo": "demo123",
};

// ———————————————
// 3) Sesión
// ———————————————
const KEY_AUTH = "authUser"; // usuario autenticado

function redirectToLogin() {
  window.location.href = "index.html";
}

// Protege TODAS las páginas excepto index.html
if (!/index\.html$/.test(location.pathname)) {
  if (!sessionStorage.getItem(KEY_AUTH)) redirectToLogin();
}

// ———————————————
// FOOTER DINÁMICO - FUNCIÓN GLOBAL
// ———————————————
function loadFooter() {
  // Verificar si el footer ya existe para no duplicarlo
  if (document.querySelector('.sedeco-footer')) {
    return;
  }
  
  const footerHTML = `
    <footer class="sedeco-footer">
      <div class="footer-content">
        <div class="footer-logo">
          <img src="img/footer.png" alt="HIDALGO PRIMERO EL PUEBLO" class="logo-img">
        </div>
  
        <div class="footer-emergency-contact">
          <div class="emergency-number">
            <span class="number">911</span>
            <span class="label">Emergencia</span>
          </div>
          <div class="emergency-number">
            <span class="number">089</span>
            <span class="label">Denuncia Anónima</span>
          </div>
        </div>
  
        <div class="footer-contact-info">
          <p><a href="#" class="privacy-link">Aviso de privacidad</a></p>
          <p class="contact-header">Contacto:</p>
          <p class="contact-details">
            (01) 771 688 60 26 - (01) 771 717 76 50<br>
            Camino Real de la Plata #305<br>
            Fraccionamiento Zona Plateada CP. 42084<br>
            Pachuca de Soto, Hidalgo, México
          </p>
        </div>
      </div>
  
      <div class="footer-copyright">
        <p>Copyrights © 2025 Todos los derechos reservados por Hidalgo de la Transformación</p>
      </div>
    </footer>
  `;
  
  // Insertar el footer antes de cerrar el body
  document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// ———————————————
// INICIALIZACIÓN CUANDO EL DOM ESTÉ LISTO
// ———————————————
document.addEventListener("DOMContentLoaded", function() {
  // ====== MENÚ HAMBURGUESA (igual que tu proyecto) ======
  const btn = document.getElementById("hamburgerBtn");
  const menu = document.getElementById("headerMenu");

  if (btn && menu) {
    const openMenu = () => {
      btn.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
    };
    const closeMenu = () => {
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
    };
    const toggleMenu = () => (btn.classList.contains("is-open") ? closeMenu() : openMenu());

    btn.addEventListener("click", (e) => { e.stopPropagation(); toggleMenu(); });
    document.addEventListener("click", (e) => {
      if (!menu.classList.contains("is-open")) return;
      if (!menu.contains(e.target) && !btn.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { closeMenu(); btn.focus(); }
    });
    menu.querySelectorAll(".menu-item").forEach((a) => a.addEventListener("click", closeMenu));
  }

  // ====== LOGIN (un solo botón) ======
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const user = (document.getElementById("username")?.value || "").trim();
      const pass = document.getElementById("password")?.value || "";

      if (!user || !pass) {
        alert("Ingresa usuario y contraseña.");
        return;
      }

      const ok = VALID_USERS[user] && VALID_USERS[user] === pass;
      if (!ok) {
        alert("Credenciales inválidas. Verifica tus datos.");
        return;
      }

      // ✅ Autenticado: guardamos sesión y pasamos a la siguiente página
      sessionStorage.setItem(KEY_AUTH, user);
      window.location.href = "page1.html";
    });
  }

  // ====== CARGAR FOOTER EN TODAS LAS PÁGINAS ======
  // ¡INCLUYENDO LA PÁGINA DE LOGIN!
  loadFooter();
});

// ———————————————
// CARGAR FOOTER INMEDIATAMENTE SI EL DOM YA ESTÁ CARGADO
// ———————————————
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    // Ya se maneja en el event listener principal
  });
} else {
  // Si el DOM ya está cargado, cargar el footer inmediatamente
  loadFooter();
}