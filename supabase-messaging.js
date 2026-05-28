// ─── Supabase Messaging Module ───────────────────────────────────────────────
// Maneja el almacenamiento de mensajes de contacto en Supabase

// Configuración de Supabase
const SUPABASE_URL = "https://dtnftzagljvgydrcshvf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_GALU_0RO3fVon_jdVtOriQ_BeDh6u0L";

let supabase = null;

// Inicializar Supabase cuando el SDK esté listo
async function initSupabase() {
    if (!supabase) {
        // Esperar a que Supabase esté disponible globalmente
        const maxAttempts = 50; // Esperar hasta 5 segundos
        let attempts = 0;
        
        while (!window.supabase && attempts < maxAttempts) {
            await new Promise(resolve => setTimeout(resolve, 100));
            attempts++;
        }
        
        if (!window.supabase) {
            throw new Error('Supabase SDK no está disponible. Verifica que se haya cargado el CDN.');
        }
        
        const { createClient } = window.supabase;
        supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('✅ Supabase inicializado correctamente');
    }
    return supabase;
}

// Guardar mensaje en Supabase
async function guardarMensajeSupabase(datosFormulario) {
    try {
        const client = await initSupabase();
        
        console.log('📤 Enviando mensaje a Supabase...', datosFormulario);
        
        const { data, error } = await client
            .from('mensajes_contacto')
            .insert([
                {
                    nombre: datosFormulario.nombre,
                    email: datosFormulario.email,
                    telefono: datosFormulario.telefono || null,
                    asunto: datosFormulario.asunto,
                    servicio: datosFormulario.servicio || null,
                    mensaje: datosFormulario.mensaje,
                    estado: 'nuevo',
                    fecha_creacion: new Date().toISOString()
                }
            ]);

        if (error) {
            console.error('❌ Error al guardar en Supabase:', error);
            throw error;
        }

        console.log('✅ Mensaje guardado en Supabase:', data);
        return { success: true, data: data };

    } catch (error) {
        console.error('❌ Error en guardarMensajeSupabase:', error);
        return { success: false, error: error.message || 'Error desconocido' };
    }
}

// Exportar funciones
window.guardarMensajeSupabase = guardarMensajeSupabase;
window.initSupabase = initSupabase;

