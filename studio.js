const nav = document.querySelector('.projection-links');
const menuItems = [
  ['home', 'Home', 'home', 'assets/home.webp'],
  ['about', 'About Kalpadrishya', 'competition', 'assets/post-hero/card-theme.webp'],
  ['rules', 'Rules', 'menu-rules', 'assets/menu/destinations/rules.webp'],
  ['previous-jury', 'Previous Judges', 'menu-jury', 'assets/menu/destinations/previous-jury.webp'],
  ['team', 'Our Team', 'menu-team', 'assets/menu/destinations/team.webp'],
  ['gallery', 'Gallery', 'menu-gallery', 'assets/menu/destinations/gallery.webp'],
  ['contact', 'Contact', 'menu-contact', 'assets/menu/destinations/contact.webp']
];

for (const [id, label, target, frame] of menuItems) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.scene = id;
  button.dataset.target = target;
  button.dataset.frame = frame;
  const title = document.createElement('span');
  title.textContent = label;
  button.append(title);
  nav.append(button);
}

window.showHero();
