# 🎮 Maze Game - Jeu de Labyrinthe Web

Un jeu de labyrinthe généré aléatoirement créé avec **React**, **TypeScript** et **Canvas API**.

## 🚀 Fonctionnalités

- ✨ **Labyrinthes générés aléatoirement** - Un nouveau dédale unique à chaque partie
- ⏱️ **Système de timer** - Battez votre meilleur temps
- 🏆 **Records personnels** - Sauvegarde locale des meilleurs temps
- 📊 **3 niveaux progressifs** - Augmente la difficulté
- 💾 **Persistance des données** - Vos records sont conservés
- 📱 **Responsive Design** - Jouable sur Desktop et Mobile
- 🎨 **Interface moderne** - Design futuriste avec dégradés et animations

## 🎮 Comment jouer

### Contrôles
- **Flèches directionnelles** ou **Z/Q/S/D** - Se déplacer
- **ESC** - Revenir au menu
- **ENTREE** - Continuer après completion d'un niveau

### Objectif
- Atteindre la **sortie verte** en trouvant votre chemin dans le labyrinthe
- Complétez tous les niveaux le plus rapidement possible
- Battez vos records!

## 🛠️ Technologie Stack

- **React 18.2** - Framework UI
- **TypeScript** - Langage typé
- **Vite** - Build tool moderne
- **Canvas API** - Rendu graphique
- **CSS 3** - Styles modernes avec gradients et animations


## 📊 Algorithme du Labyrinthe

Le jeu utilise l'**algorithme Depth First Search (DFS)** pour générer les labyrinthes:
- Chaque labyrinthe est unique et finissable
- Garantit un chemin entre l'entrée et la sortie
- Algorithme classique recommandé en game dev

## 📁 Structure du Projet

```
maze-web/
├── src/
│   ├── components/          # Composants React
│   │   ├── MazeGame.tsx    # Jeu principal avec Canvas
│   │   ├── Header.tsx      # En-tête
│   │   └── Footer.tsx      # Pied de page
│   ├── App.tsx             # Composant principal
│   ├── main.tsx            # Point d'entrée
│   └── index.css           # Styles globaux
├── index.html              # HTML d'entrée
├── vite.config.ts          # Configuration Vite
├── tsconfig.json           # Configuration TypeScript
├── vercel.json             # Configuration Vercel
└── package.json            # Dépendances
```

## 🐛 Problèmes connus

- Sur mobile, le tactile n'est pas encore supporté (clavier virtuel recommandé)
- Safari peut avoir des performances réduites sur les anciens appareils

## 🤝 Contribution

Les contributions sont bienvenues! N'hésitez pas à créer une issue ou un pull request.


## 👨‍💻 Auteur

Créé avec ❤️ par Benjamin Boisédu

## 🎯 Roadmap Future

- [ ] Support tactile/mobile
- [ ] Modes de jeu supplémentaires
- [ ] Classement global en ligne
- [ ] Thèmes différents
- [ ] Son et musique
- [ ] Mode multijoueur local

---

**Amusez-vous à jouer!** 🚀
