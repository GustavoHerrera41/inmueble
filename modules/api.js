/**
 * API & Database Controller
 * Supports Cloud SQL (Supabase) or Local SQL Lite (sql.js)
 */

export const dbConfig = {
    type: 'cloud', // 'cloud' (Supabase) or 'local' (SQLite in Browser)
    supabaseUrl: 'https://su-proyecto.supabase.co',
    supabaseKey: 'su-anon-key'
};

let supabaseClient = null;
let localDB = null;

/**
 * Initialize the selected SQL engine
 */
export const initDB = async () => {
    if (dbConfig.type === 'cloud') {
        try {
            if (window.supabase) {
                supabaseClient = window.supabase.createClient(dbConfig.supabaseUrl, dbConfig.supabaseKey);
            }
        } catch (e) {
            console.warn("Supabase configuration missing.");
        }
        return supabaseClient;
    } else {
        // Initialize SQL.js for local use
        return new Promise((resolve) => {
            const config = { locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.6.2/${file}` };
            window.initSqlJs(config).then(async (SQL) => {
                localDB = new SQL.Database();
                // Seed with demo data if needed
                await seedLocalDB();
                resolve(localDB);
            });
        });
    }
};

async function seedLocalDB() {
    localDB.run("CREATE TABLE inmuebles (id, tipo, operacion, provincia, superficie, precio, estado);");
    // Seed with 1-2 examples
    localDB.run("INSERT INTO inmuebles VALUES (1, 'Piso', 'Venta', 'Barcelona', 80, 240000, 'disponible');");
}

export const getSupabase = () => supabaseClient;
export const getLocalDB = () => localDB;
