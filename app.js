/**
 * InmoPro - Main Application Controller
 */

import { initAuth, handleLogin, logout } from './modules/auth.js';
import { renderDashboard } from './modules/dashboard.js';
import { renderInventory } from './modules/inventory.js';
import { renderSaleForm } from './modules/sales.js';

const state = {
    user: null,
    currentView: 'login'
};

const viewContainer = document.getElementById('view-container');

/**
 * Main Router
 */
export const navigateTo = async (view) => {
    state.currentView = view;
    viewContainer.innerHTML = '<div class="loader">Cargando...</div>';
    
    switch(view) {
        case 'login':
            renderLogin();
            break;
        case 'dashboard':
            renderDashboard(viewContainer, state.user);
            break;
        case 'inventory':
            renderInventory(viewContainer);
            break;
        case 'register-sale':
            renderSaleForm(viewContainer);
            break;
        default:
            renderLogin();
    }
    
    // Refresh icons
    if (window.lucide) {
        lucide.createIcons();
    }
};

/**
 * Login View Renderer
 */
function renderLogin() {
    viewContainer.innerHTML = `
        <div class="container" style="display:flex; justify-content:center; align-items:center; min-height:80vh;">
            <div class="glass glass-card animate-in" style="width:100%; max-width:400px;">
                <div style="text-align:center; margin-bottom:2rem;">
                    <i data-lucide="building-2" style="width:48px; height:48px; color:var(--primary);"></i>
                    <h1 style="margin-top:1rem;">InmoPro</h1>
                    <p style="color:var(--text-muted);">Gestión de Ventas Inmobiliarias</p>
                </div>
                
                <form id="login-form">
                    <div class="input-group">
                        <label>Correo Electrónico</label>
                        <input type="email" id="email" placeholder="ejemplo@correo.com" required>
                    </div>
                    <div class="input-group">
                        <label>Contraseña</label>
                        <input type="password" id="password" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width:100%;">
                        <span>Ingresar</span>
                        <i data-lucide="log-in"></i>
                    </button>
                    <div id="login-error" style="color:var(--danger); margin-top:1rem; font-size:0.9rem; text-align:center; display:none;"></div>
                </form>
            </div>
        </div>
    `;

    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const pass = document.getElementById('password').value;
        
        try {
            const user = await handleLogin(email, pass);
            if (user) {
                state.user = user;
                navigateTo('dashboard');
            }
        } catch (error) {
            const errEl = document.getElementById('login-error');
            errEl.textContent = "Error al ingresar. Verifique sus credenciales.";
            errEl.style.display = 'block';
        }
    });
}

// Global Initialization
window.addEventListener('DOMContentLoaded', async () => {
    viewContainer.innerHTML = '<div class="loader">Iniciando Motor SQL...</div>';
    
    // Initialize Database (Cloud or Local SQLite)
    await initDB();
    
    // Check session
    const session = await initAuth();
    if (session) {
        state.user = session.user;
        navigateTo('dashboard');
    } else {
        navigateTo('login');
    }
});
