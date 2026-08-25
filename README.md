# Kestrel — site vitrine

Site statique qui présente les logiciels écrits sous le compte `hfioafio` :
applications macOS natives, applications iOS, extensions de navigateur,
outils web et un modèle de langage écrit de zéro.

**En ligne : https://hfioafio.github.io/kestrel/**

## Comment il est fait

Aucun framework, aucune dépendance, aucun script d'analyse. Un générateur
Node de 300 lignes lit trois fichiers de données et écrit du HTML.

```
data/flagships.mjs    fiches longues des six projets phares
data/catalogue.mjs    les 52 projets, leur catégorie et leur description
data/languages.json   octets par langage, relevés via l'API GitHub
src/style.css         feuille de style unique
src/app.js            barre de navigation, révélation au défilement, filtres
build.mjs             générateur → docs/
assets/icons/         icônes réelles extraites des bundles .app
assets/og.png         image de partage, composée avec Pillow
```

## Construire

```bash
node build.mjs          # écrit docs/
python3 -m http.server 8791 --directory docs
```

GitHub Pages sert la branche `main`, dossier `/docs`.

## Chiffres

Les compteurs affichés sur la page (nombre de projets, volume de code,
répartition par plateforme) sont calculés au build depuis `data/`. Ils ne sont
jamais saisis à la main : modifier le catalogue met la page à jour.
