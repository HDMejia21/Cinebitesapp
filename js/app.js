// Dom7
var $$ = Dom7;

// Init App
var app = new Framework7({
	
  id: 'com.app',
  root: '#app',
  theme: 'md',
  view: { pushState: true },
  cache: false,
  cacheDuration: 0,
  modalTitle: 'Order',
  panel: { swipe: true },

  routes: [
    { path: '/home/', url: 'index.html', name: 'home' },
    { path: '/signup/', url: 'signup.html', name: 'signup' },
    { path: '/login/', url: 'login.html', name: 'login' },
    { path: '/cartelera/', url: 'cartelera.html', name: 'cartelera' },
    {
  path: '/menu/',
  url: 'menu.html',
  name: 'menu',
},
{
  path: '/calendario/',
  url: 'calendario.html',
  name: 'calendario',
},
{
  path: '/profile/',
  url: 'profile.html',
  name: 'profile',
},

{
  path: '/mensajes/',
  url: 'mensajes.html',
  name: 'mensajes',
},


  ],

  popup: { closeOnEscape: true, backdrop: false },
  sheet: { closeOnEscape: true },
  popover: { closeOnEscape: true },
  actions: { closeOnEscape: true },
});
