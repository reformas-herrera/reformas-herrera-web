// Reformas Herrera — orden de secciones y pie de la portada renovada
(function () {
  var hero = document.querySelector('.hero .wrap');
  var bg = document.querySelector('.hero-bg');
  if (hero && bg) {
    var img = bg.tagName === 'IMG' ? bg : bg.querySelector('img');
    if (img) {
      var photo = img.cloneNode();
      photo.className = 'hero-photo';
      photo.removeAttribute('style');
      hero.appendChild(photo);
    }
    bg.remove();
  }
  var footer = document.querySelector('footer');
  var order = ['servicios','como-trabajamos','por-que','trabajos','diseno3d','calculadora','presupuesto','zona','resenas','preguntas','contacto'];
  if (footer) {
    order.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) (document.querySelector('main') || footer.parentNode).appendChild(el);
    });
  }
  var contacto = document.getElementById('contacto');
  if (contacto && !contacto.querySelector('.cta-stats')) {
    var stats = document.createElement('div');
    stats.className = 'cta-stats';
    stats.innerHTML = '<div><b>Sin compromiso</b><span>Presupuesto detallado por partidas</span></div>' +
      '<div><b>Todos los gremios</b><span>Un solo interlocutor durante la obra</span></div>' +
      '<div><b>Barcelona</b><span>Ciudad y alrededores</span></div>';
    (contacto.querySelector('.wrap') || contacto).appendChild(stats);
  }
  if (footer && !footer.querySelector('.footer-cols')) {
    var logo = document.querySelector('header .brand img');
    var logoHtml = logo ? '<img src="' + logo.getAttribute('src') + '" alt="Reformas Herrera">' : '';
    footer.innerHTML =
      '<div class="footer-cols">' +
      '<div>' + logoHtml + '<p>Reformas integrales, cocinas y baños en Barcelona y alrededores. Todos los gremios coordinados por un solo equipo.</p></div>' +
      '<div><h4>Servicios</h4><ul>' +
      '<li><a href="reformas-integrales-barcelona.html">Reformas integrales</a></li>' +
      '<li><a href="reforma-cocinas-barcelona.html">Reforma de cocinas</a></li>' +
      '<li><a href="reforma-banos-barcelona.html">Reforma de baños</a></li>' +
      '<li><a href="#calculadora">Calculadora de presupuesto</a></li></ul></div>' +
      '<div><h4>Empresa</h4><ul>' +
      '<li><a href="#trabajos">Trabajos realizados</a></li>' +
      '<li><a href="#como-trabajamos">Cómo trabajamos</a></li>' +
      '<li><a href="#resenas">Opiniones</a></li>' +
      '<li><a href="#preguntas">Preguntas frecuentes</a></li></ul></div>' +
      '<div><h4>Contacto</h4><ul>' +
      '<li><a href="tel:+34678956811">678 95 68 11</a></li>' +
      '<li><a href="mailto:info@reformasherrerabcn.com">info@reformasherrerabcn.com</a></li>' +
      '<li><a href="https://wa.me/34678956811">WhatsApp</a></li>' +
      '<li>Barcelona y alrededores</li></ul></div>' +
      '</div>' +
      '<div class="footer-legal"><span>© ' + new Date().getFullYear() + ' Reformas Herrera. Todos los derechos reservados.</span>' +
      '<span><a href="#contacto">Contacto</a> · <a href="#preguntas">Preguntas frecuentes</a></span></div>';
  }
})();
(function(){var nav=document.querySelector('header nav.main');if(nav&&!nav.querySelector('.nav-phone')){var a=document.createElement('a');a.className='nav-phone';a.href='tel:+34678956811';a.textContent='678 95 68 11';var cta=nav.querySelector('.btn');nav.insertBefore(a,cta||null);}})();
