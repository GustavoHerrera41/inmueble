/**
 * Sales Registration Module
 */
import { navigateTo } from '../app.js';
import { supabase } from './api.js';

export const renderSaleForm = (container) => {
    container.innerHTML = `
        <div class="container animate-in" style="max-width: 600px;">
            <div style="display:flex; align-items:center; margin-bottom:2rem; gap:1rem;">
                <button onclick="window.appNavigate('dashboard')" class="btn btn-outline" style="width:auto; padding: 0.5rem;">
                    <i data-lucide="arrow-left"></i>
                </button>
                <h1 style="margin:0;">Registrar Venta</h1>
            </div>

            <form id="sale-form" class="glass glass-card">
                <div class="input-group">
                    <label>Inmueble / Lote</label>
                    <select id="property-id" required>
                        <option value="">Seleccione un inmueble...</option>
                        <option value="1">Piso en Barcelona ($250,000)</option>
                        <option value="2">Casa en Madrid ($450,000)</option>
                    </select>
                </div>

                <div class="input-group">
                    <label>Nombre del Cliente</label>
                    <input type="text" id="client-name" placeholder="Nombre completo" required>
                </div>

                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem;">
                    <div class="input-group">
                        <label>Fecha</label>
                        <input type="date" id="sale-date" value="${new Date().toISOString().split('T')[0]}" required>
                    </div>
                    <div class="input-group">
                        <label>Forma de Pago</label>
                        <select id="payment-method">
                            <option value="contado">Contado</option>
                            <option value="credito">Crédito Hipotecario</option>
                            <option value="financiacion">Financiación propia</option>
                        </select>
                    </div>
                </div>

                <div class="input-group">
                    <label>Monto Final</label>
                    <input type="number" id="final-price" placeholder="0.00" required>
                </div>

                <div class="input-group">
                    <label>Observaciones</label>
                    <textarea id="observations" rows="3" placeholder="Detalles adicionales..."></textarea>
                </div>

                <button type="submit" class="btn btn-primary" style="width:100%; margin-top:1rem; height:60px;">
                    <i data-lucide="check-circle"></i>
                    <span>Confirmar Registro</span>
                </button>
            </form>

            <div id="sale-status" style="margin-top:1.5rem; text-align:center; display:none;">
                <div class="glass" style="padding:1rem; border-color:var(--accent);">
                    <p style="color:var(--accent); font-weight:600;">¡Venta registrada con éxito!</p>
                </div>
            </div>
        </div>
    `;

    if (window.lucide) lucide.createIcons();

    document.getElementById('sale-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.disabled = true;
        btn.innerHTML = 'Procesando...';

        // Prepare data
        const saleData = {
            inmueble_id: document.getElementById('property-id').value,
            cliente_nombre: document.getElementById('client-name').value,
            fecha_venta: document.getElementById('sale-date').value,
            precio_final: document.getElementById('final-price').value,
            observaciones: document.getElementById('observations').value
        };

        console.log("Registrando venta:", saleData);

        // Simulate API call
        setTimeout(() => {
            document.getElementById('sale-form').style.display = 'none';
            document.getElementById('sale-status').style.display = 'block';
            
            setTimeout(() => {
                navigateTo('dashboard');
            }, 2000);
        }, 1500);
    });
};
