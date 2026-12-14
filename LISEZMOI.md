# Loubiha Maths – MPSI : mode d'emploi

Site de la classe : feuilles de **TD**, **DL** (devoirs libres) et **DM** (devoirs maison).

## Contenu du dossier

| Fichier / dossier | Rôle |
|---|---|
| `index.html` | La page du site (ne pas modifier) |
| `style.css` | L'apparence du site (ne pas modifier) |
| `donnees.js` | **La liste des documents : c'est le seul fichier à modifier** |
| `pdf/td`, `pdf/dl`, `pdf/dm` | Les PDF à déposer |
| `images` | Le logo de l'établissement (facultatif, à indiquer dans `donnees.js` : `logo: "images/logo.png"`) |

## Ajouter un document (2 étapes)

1. **Copiez le PDF** dans le bon dossier, par exemple `pdf/td/td01.pdf`.
   Le nom du fichier doit être sans espace ni accent : `td01.pdf`, `dl02.pdf`, `dl02-corrige.pdf`.

2. **Ouvrez `donnees.js`** (avec le Bloc-notes) et ajoutez une ligne dans la bonne liste :

   ```js
   const TD = [
     { titre: "TD 1 – Logique et raisonnements", fichier: "pdf/td/td01.pdf", corrige: "" },
   ];
   ```

   - `titre` : le texte affiché sur le site.
   - `fichier` : le chemin de l'énoncé.
   - `corrige` : le chemin du corrigé, ou `""` s'il n'est pas encore prêt (le site affiche alors « Bientôt »).
   - `date` (facultatif) : par exemple `date: "à rendre le 12/01/2027"`.
   - Chaque ligne se termine par une **virgule**.

Pour vérifier, double-cliquez sur `index.html` : le site s'ouvre dans votre navigateur.

## Mettre le site en ligne (gratuit, une seule fois)

1. Créez un compte sur <https://github.com> si vous n'en avez pas.
2. Cliquez sur **New repository**, nommez-le `loubiha-maths`, choisissez **Public**, puis **Create repository**.
3. Cliquez sur **uploading an existing file**, puis glissez-déposez **tout le contenu** du dossier `loubiha-maths` (fichiers et dossier `pdf`). Cliquez ensuite sur **Commit changes**.
4. Allez dans **Settings → Pages**. Dans *Branch*, choisissez `main` et `/ (root)`, puis **Save**.
5. Après une ou deux minutes, le site est en ligne à l'adresse :
   `https://VOTRE-COMPTE.github.io/loubiha-maths/`

## Mettre à jour le site en ligne

Dans le dépôt GitHub, faites **Add file → Upload files**, puis déposez les nouveaux PDF (dans le bon dossier) et le fichier `donnees.js` modifié. Cliquez ensuite sur **Commit changes**. Le site se met à jour en une ou deux minutes.
