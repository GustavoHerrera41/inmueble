/**
 * Dashboard View Module
 */
import { navigateTo } from '../app.js';
import { logout } from './auth.js';

export const renderDashboard = (container, user) => {
    const role = user?.user_metadata?.role || 'vendedor'; // default for demo
    const name = user?.user_metadata?.full_name || 'Vendedor';

    container.innerHTML = `
        <div class="container animate-in">
            <header>
                <div>
                    <h2 style="margin-bottom:0.2rem;">Hola, ${name} 👋</h2>
                    <p style="color:var(--text-muted);">Panel de ${role === 'admin' ? 'Administración' : 'Ventas'}</p>
                </div>
                <button id="logout-btn" class="btn btn-outline" title="Cerrar Sesión">
                    <i data-lucide="log-out"></i>
                </button>
            </header>

            <!-- Stats Widgets -->
            <div class="dashboard-grid">
                <div class="glass glass-card stat-card">
                    <p style="color:var(--text-muted); font-size:0.9rem;">Ventas Totales</p>
                    <div class="value">$12.4M</div>
                    <p style="color:var(--accent); font-size:0.8rem; margin-top:0.5rem;">+12% este mes</p>
                </div>
                <div class="glass glass-card stat-card">
                    <p style="color:var(--text-muted); font-size:0.9rem;">Inmuebles Libres</p>
                    <div class="value">42</div>
                    <p style="color:var(--text-muted); font-size:0.8rem; margin-top:0.5rem;">De 150 totales</p>
                </div>
                <div class="glass glass-card stat-card">
                    <p style="color:var(--text-muted); font-size:0.9rem;">Mis Ventas</p>
                    <div class="value">8</div>
                    <p style="color:var(--primary); font-size:0.8rem; margin-top:0.5rem;">Meta: 10</p>
                </div>
            </div>

            <!-- Quick Actions (Premium Buttons) -->
            <div style="margin-top:3rem;">
                <h3 style="margin-bottom:1.5rem;">Acciones Rápidas</h3>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:1rem;">
                    <button class="glass btn-action" onclick="window.appNavigate('register-sale')" style="height:120px; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                        <i data-lucide="plus-circle" style="width:32px; height:32px; margin-bottom:0.5rem; color:var(--primary);"></i>
                        <span style="font-weight:600;">Nueva venta</span>
                    </button>
                    <button class="glass btn-action" onclick="window.appNavigate('inventory')" style="height:120px; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                        <i data-lucide="search" style="width:32px; height:32px; margin-bottom:0.5rem; color:var(--primary-alt);"></i>
                        <span style="font-weight:600;">Buscar inmueble</span>
                    </button>
                    <button class="glass btn-action" style="height:120px; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                        <i data-lucide="file-text" style="width:32px; height:32px; margin-bottom:0.5rem; color:var(--accent);"></i>
                        <span style="font-weight:600;">Mis ventas</span>
                    </button>
                </div>
            </div>
        </div>
    `;

    // Global navigation exposure for onclick
    window.appNavigate = navigateTo;

    document.getElementById('logout-btn').addEventListener('click', logout);
    
    // Add specifically for Action Buttons Glass style
    const style = document.createElement('style');
    style.textContent = `
        .btn-action {
            border: 1px solid var(--glass-border);
            border-radius: var(--radius);
            cursor: pointer;
            transition: var(--transition);
            background: rgba(255, 255, 255, 0.03);
            color: white;
        }
        .btn-action:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: var(--primary);
            transform: scale(1.05);
        }
    `;
    document.head.appendChild(style);
};
