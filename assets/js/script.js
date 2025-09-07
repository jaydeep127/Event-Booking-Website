// script.js

// ===== DEMO DATASET =====
const eventsDB = [
  {id:1,title:'City Marathon 2025',type:'sports',city:'Mumbai',price:10,image:'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=60',date:'2025-11-02'},
  {id:2,title:'Championship Football',type:'sports',city:'Delhi',price:25,image:'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1000&q=60',date:'2025-10-15'},
  {id:3,title:'Rock Concert Live',type:'concert',city:'Bengaluru',price:18,image:'https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=1000&q=60',date:'2025-09-20'},
  {id:4,title:'Tech Conference 2025',type:'conference',city:'Hyderabad',price:12,image:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=60',date:'2025-12-05'}
];

let shown = 0;
const perPage = 3;
const eventsGrid = document.getElementById('eventsGrid');

// ===== EVENT RENDERING =====
function renderEvents(reset=false){
  if(reset){ eventsGrid.innerHTML=''; shown=0; }
  const searchVal = document.getElementById('search').value.toLowerCase();
  const filter = document.getElementById('filterType').value;

  const filtered = eventsDB.filter(ev=>
    (filter==='all'||ev.type===filter) &&
    (ev.title.toLowerCase().includes(searchVal)||ev.city.toLowerCase().includes(searchVal))
  );

  const slice = filtered.slice(shown, shown+perPage);
  slice.forEach(ev=>{
    const col = document.createElement('div');
    col.className='col-md-4 fade-in';
    col.innerHTML=`
      <div class="card event-card h-100">
        <div class="event-image" style="background-image:url('${ev.image}')"></div>
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${ev.title}</h5>
          <p class="card-text text-muted small mb-1">${ev.city} — ${ev.date}</p>
          <p class="fw-bold mb-2">$${ev.price}</p>
          <button class="btn btn-primary mt-auto" data-id="${ev.id}">Book Now</button>
        </div>
      </div>`;
    eventsGrid.appendChild(col);
  });
  shown+=slice.length;
  document.getElementById('loadMore').style.display = shown<filtered.length ? 'inline-block' : 'none';
}
renderEvents();

// ===== SEARCH & FILTER =====
['search','filterType'].forEach(id=>{
  document.getElementById(id).addEventListener('input',()=>renderEvents(true));
});
document.getElementById('loadMore').addEventListener('click',()=>renderEvents());

// ===== BOOKING MODAL =====
const bookingModal = new bootstrap.Modal(document.getElementById('bookingModal'));
const bookingForm = document.getElementById('bookingForm');

eventsGrid.addEventListener('click',e=>{
  if(e.target.matches('button[data-id]')){
    const ev = eventsDB.find(x=>x.id==e.target.dataset.id);
    document.getElementById('evtName').value=ev.title;
    bookingModal.show();
  }
});

bookingForm.addEventListener('submit',e=>{
  e.preventDefault();
  bookingForm.classList.add('was-validated');
  if(!bookingForm.checkValidity()) return;

  const data = {
    event: document.getElementById('evtName').value,
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    qty: document.getElementById('qty').value,
    phone: document.getElementById('phone').value
  };
  localStorage.setItem('lastBooking', JSON.stringify(data));

  const msg = document.getElementById('bookingMsg');
  msg.className='alert alert-success';
  msg.textContent='Booking confirmed! Saved locally.';
  msg.classList.remove('d-none');

  setTimeout(()=>bookingModal.hide(), 1200);
  bookingForm.reset();
  bookingForm.classList.remove('was-validated');
});

// ===== AUTHENTICATION =====
let isLoggedIn = false;
const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
const signupModal = new bootstrap.Modal(document.getElementById('signupModal'));

// Switch between login & signup
document.getElementById('openSignupFromLogin').addEventListener('click',()=>{
  loginModal.hide();
  signupModal.show();
});
document.getElementById('openLoginFromSignup').addEventListener('click',()=>{
  signupModal.hide();
  loginModal.show();
});

// Handle login form
document.getElementById('loginForm').addEventListener('submit',e=>{
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPassword').value;

  if(email && pass){
    isLoggedIn = true;
    loginModal.hide();
    alert("✅ Logged in successfully!");
  } else {
    alert("⚠️ Enter valid login details.");
  }
});

// Handle signup form
document.getElementById('signupForm').addEventListener('submit',e=>{
  e.preventDefault();
  const pass = document.getElementById('signupPassword').value;
  const confirm = document.getElementById('signupConfirm').value;

  if(pass !== confirm){
    alert("⚠️ Passwords do not match!");
    return;
  }
  isLoggedIn = true;
  signupModal.hide();
  alert("✅ Account created & signed in!");
});

// ===== CREATE EVENT =====
const createEventModal = new bootstrap.Modal(document.getElementById('createEventModal'));
document.getElementById('openCreate').addEventListener('click',()=>{
  if(!isLoggedIn){
    alert("⚠️ Please sign in first!");
    loginModal.show();
  } else {
    createEventModal.show();
  }
});

document.getElementById('createSubmit').addEventListener('click',e=>{
  e.preventDefault();
  const title = document.getElementById('evName').value;
  const type = document.getElementById('evType').value;
  const category = document.getElementById('evCategory').value;
  const date = document.getElementById('startDate').value;

  if(!title || !type || !category || !date){
    alert("⚠️ Please fill all required fields!");
    return;
  }

  const newEvent = {
    id: Date.now(),
    title,
    city: "Custom City",
    type,
    price: 0,
    image: 'https://via.placeholder.com/600x400?text=New+Event',
    date
  };

  eventsDB.push(newEvent);
  renderEvents(true);
  createEventModal.hide();

  alert("✅ Successfully created event!");
  window.location.hash = "#events";
});

// ===== SUBSCRIBE =====
document.getElementById('subscribeForm').addEventListener('submit',e=>{
  e.preventDefault();
  const email = document.getElementById('subsEmail').value;
  if(email.includes('@')) alert('Subscribed: '+email);
});
