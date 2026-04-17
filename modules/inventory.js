/**
 * Inventory Module - SQL Powered
 */
import { navigateTo } from '../app.js';
import { getSupabase, getLocalDB } from './api.js';

export const renderInventory = async (container) => {
    container.innerHTML = `
        <div class="container animate-in">
            <header>
                <div style="display:flex; align-items:center; gap:1rem;">
                    <button onclick="window.appNavigate('dashboard')" class="btn btn-outline" style="width:auto; padding:0.5rem;">
                        <i data-lucide="arrow-left"></i>
                    </button>
                    <h1>Inventario SQL</h1>
                </div>
            </header>

            <div class="glass glass-card" style="margin-bottom:2rem; padding:1.5rem;">
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:1rem;">
                    <div class="input-group" style="margin-bottom:0;">
                        <input type="text" id="search-input" placeholder="Filtrar por provincia o tipo...">
                    </div>
                    <div class="input-group" style="margin-bottom:0;">
                         <select id="status-filter">
                            <option value="all">Todos los estados</option>
                            <option value="disponible">Disponible</option>
                            <option value="vendido">Vendido</option>
                            <option value="reservado">Reservado</option>
                         </select>
                    </div>
                </div>
            </div>

            <div id="inventory-grid" class="dashboard-grid">
                <div class="loader">Consultando base de datos SQL...</div>
            </div>
        </div>
    `;

    if (window.lucide) lucide.createIcons();
    loadInventory();
};

async function loadInventory() {
    const grid = document.getElementById('inventory-grid');
    let items = [];

    // Try Cloud SQL (Supabase) first
    const supabase = getSupabase();
    if (supabase) {
        const { data } = await supabase.from('inmuebles').select('*').limit(50);
        if (data && data.length > 0) items = data;
    }

    // Fallback to Local SQL or Demo Data
    if (items.length === 0) {
        console.log("Cargando datos de demostración (SQL Offline)...");
        try {
            const response = await fetch('data.json');
            items = await response.json();
        } catch (e) {
            console.error("Error cargando data.json:", e);
        }
    }

    grid.innerHTML = items.slice(0, 20).map(item => `
        <div class="glass glass-card animate-in">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
                <span class="badge ${item.estado || 'disponible'}">${(item.estado || 'DISPONIBLE').toUpperCase()}</span>
                <h3 style="margin:0;">$${parseInt(item['Precio Venta'] || item.precio).toLocaleString()}</h3>
            </div>
            <p style="font-weight:600; font-size:1.1rem; margin-bottom:0.5rem;">${item.Tipo} en ${item.Provincia}</p>
            <div style="display:flex; gap:1rem; color:var(--text-muted); font-size:0.85rem; margin-bottom:1.5rem;">
                <span><i data-lucide="maximize" style="width:14px; vertical-align:middle;"></i> ${item.Superficie} m²</span>
                <span><i data-lucide="tag" style="width:14px; vertical-align:middle;"></i> ${item['Operaci?n'] || item.operacion}</span>
            </div>
            <button class="btn btn-primary" style="width:100%;" onclick="alert('Propiedad REF: ${item.Referencia}')">
                Ver Ficha SQL
            </button>
        </div>
    `).join('');
    
    if (window.lucide) lucide.createIcons();
}
