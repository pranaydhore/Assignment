const endpoint = "https://eox343u4z248lm0.m.pipedream.net";

// modal elements
const feesModal = document.getElementById('feesModal');
const feesBtn1 = document.getElementById('feesBtn1');
const feesClose = document.getElementById('feesClose');
const feesClose2 = document.getElementById('feesClose2');
const feesList = document.getElementById('feesList');
const modalTitle = document.getElementById('modalTitle');

async function openFees(univId, univName){
  feesList.innerHTML = '<li>Loading...</li>';
  modalTitle.textContent = `${univName} — Course-wise Fees`;
  feesModal.classList.remove('d-none');
  try{
    const r = await fetch('/api/nested.json');
    const json = await r.json();
    const uni = json.universities.find(u => u.id === univId);
    if(!uni){ feesList.innerHTML = '<li>No fee data found.</li>'; return; }
    feesList.innerHTML = Object.entries(uni.fees).map(([k,v])=>`<li><strong>${k}:</strong> ${v}</li>`).join('');
  }catch(e){
    feesList.innerHTML = '<li>Unable to load fees.</li>';
  }
}

feesBtn1.addEventListener('click', ()=> openFees('sunshine','Sunshine University'));
feesClose.addEventListener('click', ()=> feesModal.classList.add('d-none'));
feesClose2.addEventListener('click', ()=> feesModal.classList.add('d-none'));

// fake brochure
document.getElementById('download1').addEventListener('click',(e)=>{ e.preventDefault(); alert('Brochure download started'); });

// form submit
document.getElementById('leadForm1').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const f = e.target;
  const data = {
    university: 'Sunshine University',
    fullName: f.fullName.value.trim(),
    email: f.email.value.trim(),
    phone: f.phone.value.trim(),
    state: f.state.value.trim(),
    course: f.course.value.trim(),
    intake: f.intake.value,
    consent: f.consent.checked
  };
  if(!/^\d{10}$/.test(data.phone)){ document.getElementById('resp1').innerText = 'Enter valid 10-digit phone.'; return; }
  try{
    const res = await fetch(endpoint, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    if(res.ok){ document.getElementById('resp1').innerText='Submitted successfully.'; f.reset(); }
    else document.getElementById('resp1').innerText='Submission failed.';
  }catch(err){ document.getElementById('resp1').innerText='Network error.'; }
});
