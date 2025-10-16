
async function getPartners(){ return await loadPartners(); }

function getDistance(lat1, lon1, lat2, lon2){
  const R = 6371;
  const dLat = (lat2-lat1)*Math.PI/180;
  const dLon = (lon2-lon1)*Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return 2*R*Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

async function displayNearby(maxDistance=10){
  const container = document.getElementById('offersNearby');
  if(!container) return;
  container.innerHTML = '<p>Chargement...</p>';
  const partners = await getPartners();
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(pos=>{
      const lat = pos.coords.latitude, lng = pos.coords.longitude;
      const nearby = partners.map(p=>({...p, distance:getDistance(lat,lng,p.lat,p.lng)})).filter(p=>p.distance<=maxDistance).sort((a,b)=>a.distance-b.distance);
      container.innerHTML = '';
      if(nearby.length===0){ container.innerHTML = '<p>'+t('offers')+' : '+t('no_offers')+'</p>'; return; }
      nearby.forEach(p=>{
        const card = document.createElement('div'); card.className='card';
        card.innerHTML = `<div class="card-body"><h3>${p.name}</h3><p>${p.address||''}</p><p class="text-gold font-bold">${t('discount', {discount: p.discount||''})}</p><p>${t('distance', {distance: p.distance.toFixed(1)})}</p></div>`;
        container.appendChild(card);
      });
    }, ()=>{ container.innerHTML = '<p>Activez la géolocalisation.</p>'; });
  } else {
    container.innerHTML = '<p>Votre navigateur ne supporte pas la géolocalisation.</p>';
  }
}

async function displayPartners(city='Toutes', category='Toutes'){
  const grid = document.getElementById('partnersGrid'); if(!grid) return;
  grid.innerHTML = '';
  const partners = await getPartners();
  let filtered = partners;
  if(city !== 'Toutes') filtered = filtered.filter(p=>p.city===city);
  if(category !== 'Toutes') filtered = filtered.filter(p=>p.category===category);
  filtered.forEach(p=>{
    const card = document.createElement('div'); card.className='card';
    card.innerHTML = `<div class="card-body"><h3>${p.name}</h3><p>${p.address||''}</p><p class="text-gold font-bold">${t('discount', {discount: p.discount||''})}</p></div>`;
    grid.appendChild(card);
  });
  localStorage.setItem('winpass_city', city);
  localStorage.setItem('winpass_category', category);
}

function displayMap(){
  const el = document.getElementById('map'); if(!el) return;
  const map = L.map('map').setView([36.8193,10.1658],8);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{ attribution:'&copy; OpenStreetMap' }).addTo(map);
  getPartners().then(partners=>{
    partners.forEach(p=>{
      L.marker([p.lat,p.lng]).addTo(map).bindPopup(`<b>${p.name}</b><br>${p.address||''}<br>${t('discount',{discount:p.discount||''})}`);
    });
  });
}

// Proximity notifications
let watchId = null;
function startProximityAlert(thresholdKm=0.5){
  if(!('geolocation' in navigator) || !('Notification' in window)) return;
  if(Notification.permission === 'default'){ 
    Notification.requestPermission().then(()=>{ 
      if(Notification.permission==='granted') startProximityAlert(thresholdKm); 
    }); 
    return; 
  }
  watchId = navigator.geolocation.watchPosition(async pos=>{
    const lat = pos.coords.latitude, lng = pos.coords.longitude;
    const partners = await getPartners();
    partners.forEach(p=>{
      const d = getDistance(lat,lng,p.lat,p.lng);
      if(d <= thresholdKm && !localStorage.getItem('alerted_'+p.id)){
        if(Notification.permission === 'granted'){
          new Notification('Offre proche', { body: `${p.name} - ${p.discount}`, icon: '/images/winpass-logo.svg' });
          localStorage.setItem('alerted_'+p.id, '1');
          setTimeout(()=>localStorage.removeItem('alerted_'+p.id), 60000);
        }
      }
    });
  }, err=>console.warn(err), { enableHighAccuracy:true });
}

document.addEventListener('DOMContentLoaded', ()=>{
  // Load saved filters
  const savedCity = localStorage.getItem('winpass_city') || 'Toutes';
  const savedCategory = localStorage.getItem('winpass_category') || 'Toutes';
  if(document.getElementById('cityFilter')) document.getElementById('cityFilter').value = savedCity;
  if(document.getElementById('categoryFilter')) document.getElementById('categoryFilter').value = savedCategory;

  // Init
  displayNearby();
  displayPartners(savedCity, savedCategory);
  displayMap();

  // Request notifications
  if('Notification' in window && Notification.permission === 'default') 
    Notification.requestPermission().then(()=>{ 
      if(Notification.permission==='granted') startProximityAlert(); 
    });
  else if(Notification.permission === 'granted') startProximityAlert();
});
