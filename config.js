// Datos de conexión con Supabase (Project Settings → API) del proyecto NUEVO de esta app.
// La publishable key es pública por diseño: la seguridad la ponen las reglas (RLS) de la base de datos.
window.ALMARA_CONFIG = {
  // Nombre comercial de la app (sale en la portada y en el título)
  producto: "Borna",
  // Correo o teléfono al que te escriben las empresas para activar la suscripción
  soporte: "bornainstalaciones@gmail.com",
  // Suscripción (Stripe). Mientras estén vacíos, la app pide escribir a «soporte».
  // Precio por empresa, técnicos incluidos (sin IVA)
  precioMensual: "19 € al mes",
  precioAnual: "190 € al año (2 meses gratis)",
  pagoMensual: "https://buy.stripe.com/cNi3co02F0cN4EcaDc1wY00",  // enlace de pago de Stripe (Payment Link) de la suscripción mensual
  pagoAnual: "https://buy.stripe.com/28E7sEcPrf7HgmU5iS1wY01",    // enlace de pago de Stripe de la suscripción anual
  // Suscripción dentro de la app de iPhone (App Store Connect → Suscripciones). El precio se pone allí.
  appleMensual: "borna.mensual",
  appleAnual: "borna.anual",
  // Dirección pública. Los enlaces que se envían a clientes (presupuesto, contacto) salen de aquí,
  // también cuando la app está instalada desde la tienda.
  webUrl: "https://instaladoresapp.vercel.app",
  supabaseUrl: "https://arhczbzfrukzugwxmfri.supabase.co",
  supabaseAnonKey: "sb_publishable_mfH8pMp6z9zSlCBySj6XIw_ZyluI17O",
  // Avisos al móvil de la app instalada (App Store y Play Store)
  avisos: true,
  // Avisos en la app de Android: ponerlo a true solo cuando android/app/google-services.json (Firebase) esté en su sitio
  pushAndroid: false,
};
