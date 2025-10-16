
const translations = {
  fr: { home:"Accueil", partners:"Partenaires", map:"Carte", profile:"Profil", scan:"Scanner QR", offers:"Offres à proximité", distance:"À {{distance}} km", discount:"-{{discount}}", welcome:"Bienvenue !", no_offers:"Aucune offre à moins de 10 km." },
  en: { home:"Home", partners:"Partners", map:"Map", profile:"Profile", scan:"Scan QR", offers:"Nearby Offers", distance:"{{distance}} km away", discount:"-{{discount}}", welcome:"Welcome!", no_offers:"No offers within 10 km." },
  de: { home:"Startseite", partners:"Partner", map:"Karte", profile:"Profil", scan:"QR scannen", offers:"Nearby Offers", distance:"{{distance}} km entfernt", discount:"-{{discount}}", welcome:"Willkommen!", no_offers:"Keine Angebote innerhalb von 10 km." },
  it: { home:"Home", partners:"Partner", map:"Mappa", profile:"Profilo", scan:"Scanner QR", offers:"Offerte vicine", distance:"a {{distance}} km", discount:"-{{discount}}", welcome:"Benvenuto!", no_offers:"Nessuna offerta entro 10 km." },
  ar: { home:"الرئيسية", partners:"الشركاء", map:"الخريطة", profile:"الملف", scan:"مسح QR", offers:"العروض القريبة", distance:"{{distance}} كم", discount:"-{{discount}}", welcome:"مرحبًا!", no_offers:"لا توجد عروض ضمن 10 كم." },
  ru: { home:"Главная", partners:"Партнёры", map:"Карта", profile:"Профиль", scan:"Сканировать QR", offers:"Акции рядом", distance:"{{distance}} км", discount:"-{{discount}}", welcome:"Добро пожаловать!", no_offers:"Нет предложений в радиусе 10 км." },
  cs: { home:"Domů", partners:"Partneři", map:"Mapa", profile:"Profil", scan:"Skenovat QR", offers:"Nabídky poblíž", distance:"{{distance}} km", discount:"-{{discount}}", welcome:"Vítejte!", no_offers:"Žádné nabídky do 10 km." },
  es: { home:"Inicio", partners:"Socios", map:"Mapa", profile:"Perfil", scan:"Escanear QR", offers:"Ofertas cercanas", distance:"{{distance}} km", discount:"-{{discount}}", welcome:"¡Bienvenido!", no_offers:"No hay ofertas a menos de 10 km." }
};
let currentLang = localStorage.getItem('winpass_lang') || 'fr';
function t(k, params={}) {
  const obj = translations[currentLang] && translations[currentLang][k];
  if(!obj) return k;
  let s = obj;
  Object.keys(params).forEach(p=> s = s.replace(new RegExp('{{'+p+'}}','g'), params[p]) );
  return s;
}
function setLanguage(lang){ currentLang = lang; localStorage.setItem('winpass_lang', lang); location.reload(); }
