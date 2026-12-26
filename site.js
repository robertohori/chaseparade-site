const copy = {
  "title": [
    "Chase Parade — coming soon",
    "Chase Parade — em breve",
    "Chase Parade — bientôt disponible"
  ],
  "intro": [
    "Play as a cop or a criminal in a pixel-art city, right in your browser.",
    "Jogue como policial ou criminoso numa cidade em pixel art, direto no navegador.",
    "Jouez dans la peau d’un policier ou d’un criminel dans une ville en pixel art, à même votre navigateur."
  ],
  "language": [
    "Language",
    "Idioma",
    "Langue"
  ],
  "soon": [
    "Coming soon",
    "Em breve",
    "Bientôt"
  ],
  "status": [
    "Chase Parade is in development. The online city isn’t open yet.",
    "Chase Parade está em desenvolvimento. A cidade online ainda não está aberta.",
    "Chase Parade est en développement. La ville en ligne n’est pas encore ouverte."
  ],
  "chase": [
    "A police car crosses an intersection beside an orange car.",
    "Uma viatura cruza a esquina ao lado de um carro laranja.",
    "Une voiture de police traverse une intersection près d’une voiture orange."
  ],
  "one": [
    "Pick a side",
    "Escolha seu lado",
    "Choisissez votre camp"
  ],
  "cities": [
    "Drive, chase, patrol or run jobs in São Paulo, Montréal and Toronto.",
    "Dirija, persiga, faça rondas ou cumpra missões em São Paulo, Montréal e Toronto.",
    "À São Paulo, à Montréal et à Toronto, prenez le volant pour patrouiller, partir en chasse ou remplir des missions."
  ],
  "street": [
    "A blue car passes two houses and a snowman.",
    "Um carro azul passa por duas casas e um boneco de neve.",
    "Une voiture bleue passe devant deux maisons et un bonhomme de neige."
  ],
  "two": [
    "Solo or together",
    "Só ou com a turma",
    "En solo ou entre amis"
  ],
  "friends": [
    "Play solo, share one screen with friends in the same room or join a shared city online.",
    "Jogue sozinho, divida a tela com amigos na mesma sala ou entre numa cidade online com outras pessoas.",
    "Jouez en solo, partagez un écran entre amis dans la même pièce ou retrouvez d’autres joueurs dans une ville en ligne."
  ],
  "touch": [
    "Touch steering and pedals on a snowy Toronto street.",
    "Controles de direção e pedais na tela em uma rua de Toronto com neve.",
    "Commandes tactiles de direction et pédales dans une rue enneigée de Toronto."
  ],
  "three": [
    "At home or on the go",
    "Em casa ou na rua",
    "Ici ou ailleurs"
  ],
  "devices": [
    "Play on a computer with a keyboard or controller, on a phone with touch controls, or on a TV.",
    "Jogue no computador com teclado ou controle, no celular com comandos por toque ou na TV.",
    "Jouez à l’ordinateur avec un clavier ou une manette, sur un téléphone avec les commandes tactiles ou sur un téléviseur."
  ],
  "fair": [
    "Never pay-to-win",
    "Nada de pagar pra ganhar",
    "Jamais d’avantage payant"
  ],
  "looks": [
    "Anything we sell will only change how things look.",
    "Tudo o que vendermos será apenas visual.",
    "Tout ce qu’on vendra servira uniquement à changer l’apparence."
  ],
  "team": [
    "Made by a small independent team in Canada.",
    "Criado por uma pequena equipe independente no Canadá.",
    "Un jeu créé par une petite équipe indépendante au Canada."
  ],
  "cookies": [
    "This page does not use cookies and collects nothing",
    "Esta página não usa cookies nem coleta dados",
    "Cette page n’utilise aucun témoin et ne recueille aucune donnée"
  ],
  "terms": [
    "Terms and privacy pages come with the game",
    "Os termos de uso e a política de privacidade virão com o jogo",
    "Les conditions d’utilisation et la politique de confidentialité seront publiées avec le jeu"
  ],
  "missing": [
    "This street does not exist",
    "Esta rua não existe",
    "Cette rue n’existe pas"
  ],
  "home": [
    "Back home",
    "Voltar ao início",
    "Retour à l’accueil"
  ]
};
const codes = ['en', 'pt', 'fr'];
const nav = document.querySelector('nav');
function translate() {
  const hash = location.hash.slice(1);
  const code = codes.includes(hash) ? hash : navigator.language.slice(0, 2);
  const i = Math.max(0, codes.indexOf(code));
  document.documentElement.lang = ['en', 'pt-BR', 'fr-CA'][i];
  for (const item of document.querySelectorAll('[data-key]'))
    item.textContent = copy[item.dataset.key][i];
  for (const img of document.querySelectorAll('[data-alt]'))
    img.alt = copy[img.dataset.alt][i];
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = copy.intro[i];
  nav.setAttribute('aria-label', copy.language[i]);
  for (const link of nav.children)
    link.setAttribute('aria-current', String(link.hash === '#' + codes[i]));
  nav.hidden = false;
}
addEventListener('hashchange', translate);
translate();
