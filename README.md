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

## 📦 Installation

```bash
# Clonez le repository
git clone <repository-url>

# Naviguez dans le dossier
cd maze-web

# Installez les dépendances
npm install

# Lancez le serveur de développement
npm run dev
```

Le jeu s'ouvrira automatiquement sur `http://localhost:5173`

## 🏗️ Build pour Production

```bash
npm run build
```

Les fichiers seront dans le dossier `dist/`

## 🌐 Déploiement Vercel

1. Push votre code sur GitHub
2. Connectez-vous à [Vercel](https://vercel.com)
3. Importez le repository
4. Vercel détecte automatiquement la configuration Vite
5. Cliquez sur "Deploy"

Votre jeu sera accessible en ligne!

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

## 🎨 Personnalisation

### Modifier le nombre de niveaux
Dans `src/components/MazeGame.tsx`, changez `totalLevels`:
```typescript
totalLevels: 5 // Augmentez à 5 niveaux
```

### Changer la couleur du joueur
Cherchez `ctx.fillStyle = '#FF0000'` et modifiez la couleur HEX

### Ajuster la difficulté
- Augmentez `gridWidth` et `gridHeight` pour des labyrinthes plus grands
- Modifiez la `speed` du joueur

## 🐛 Problèmes connus

- Sur mobile, le tactile n'est pas encore supporté (clavier virtuel recommandé)
- Safari peut avoir des performances réduites sur les anciens appareils

## 🤝 Contribution

Les contributions sont bienvenues! N'hésitez pas à créer une issue ou un pull request.

## 📝 Licence

Ce projet est sous licence MIT - libre d'utilisation!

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
