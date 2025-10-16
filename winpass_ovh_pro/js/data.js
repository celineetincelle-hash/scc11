
async function loadPartners(){
  try {
    const res = await fetch('/data/partners.json');
    if(!res.ok) throw new Error('no json');
    return await res.json();
  } catch(e) {
    console.warn('loadPartners failed', e);
    return [];
  }
}
