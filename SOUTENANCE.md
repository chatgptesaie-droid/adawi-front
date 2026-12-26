# 🎓 Guide de Soutenance — Adawi Fashion
> Démonstration pas à pas devant le jury

---

## ⚡ AVANT DE COMMENCER

- Lancer le backend : `python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload` (port 8000)
- Lancer le frontend : `npm run dev` (port 5173)
- Vérifier que l'API répond : http://localhost:8000/docs
- Ouvrir le navigateur sur : http://localhost:5173
- Désactiver les notifications du PC
- Avoir 3 onglets prêts : Client / Vendeur / Admin

---

## 🗺️ PLAN DE DÉMONSTRATION (ordre recommandé)

```
1. Présentation rapide de la page d'accueil
2. Parcours CLIENT complet (inscription → commande)
3. Parcours VENDEUR (gestion produits & utilisateurs)
4. Parcours ADMIN (tableau de bord & supervision)
5. Fonctionnalités transversales (notifications, son, settings)
```

---

## 1️⃣ PAGE D'ACCUEIL — http://localhost:5173

**Ce que tu montres :**
- Design de la boutique (bannière, nouveautés, collections)
- Navigation fluide
- Responsive mobile (ouvre les DevTools → mode mobile)
- Photos produits qui se fondent dans le décor
- Description des photos au survol

**Ce que tu dis :**
> "Voici la page d'accueil d'Adawi Fashion, une boutique de mode togolaise. Le design est responsive, pensé pour mobile et desktop."

---

## 2️⃣ PARCOURS CLIENT

### 2.1 — Inscription
- Aller sur : http://localhost:5173/signup
- Créer un compte avec un email test
- Montrer la validation des champs

### 2.2 — Connexion
- Aller sur : http://localhost:5173/login
- Se connecter avec le compte client
- Montrer la redirection automatique vers `/boutique`

**Identifiants de démo :**
```
Email    : TODO (ton email client test)
Password : TODO
```

### 2.3 — Boutique & Produits
- URL : http://localhost:5173/boutique
- Montrer :
  - Filtrage par catégorie
  - Recherche produit
  - Fiche produit (photos, description, prix)

### 2.4 — Panier
- Ajouter 2-3 produits au panier
- URL : http://localhost:5173/panier
- Montrer :
  - Augmenter / diminuer les quantités
  - Supprimer un article
  - Total mis à jour en temps réel

### 2.5 — Checkout (Commande)
- URL : http://localhost:5173/checkout-new
- Montrer que l'adresse **se pré-remplit automatiquement** depuis le profil
- Remplir les champs manquants
- Choisir l'opérateur Mobile Money (T-Money / Flooz)
- Entrer le numéro de paiement
- Valider la commande

**Point fort à souligner :**
> "Les informations de livraison sont pré-remplies depuis le profil de l'utilisateur, ce qui améliore l'expérience d'achat."

### 2.6 — Espace Client
- URL : http://localhost:5173/client/dashboard
- Montrer :
  - Tableau de bord avec les commandes récentes
  - Suivi de commande : http://localhost:5173/client/tracking
  - Mes commandes : http://localhost:5173/client/orders
  - Demande de remboursement : http://localhost:5173/client/refund
  - Support / Tickets : http://localhost:5173/client/tickets
  - Prise de rendez-vous : http://localhost:5173/client/appointments

### 2.7 — Profil Client
- URL : http://localhost:5173/Client/user
- Montrer :
  - Infos personnelles (nom, email, adresse)
  - Mensurations enregistrées
  - Photos de profil
  - Mode édition

---

## 3️⃣ PARCOURS VENDEUR

### 3.1 — Connexion Vendeur
```
Email    : TODO (ton email vendeur test)
Password : TODO
```
- URL : http://localhost:5173/login
- Redirection automatique vers `/seller/dashboard`

### 3.2 — Tableau de bord Vendeur
- URL : http://localhost:5173/seller/dashboard
- Montrer les statistiques : ventes, commandes, produits

### 3.3 — Gestion des Produits
- URL : http://localhost:5173/seller/products
- Montrer :
  - Liste des produits
  - Ajouter un nouveau produit (photos, prix, catégorie, stock)
  - Modifier / Supprimer un produit
  - Activer / Désactiver un produit

### 3.4 — Gestion des Commandes
- URL : http://localhost:5173/seller/orders
- Montrer :
  - Liste des commandes reçues
  - Changer le statut d'une commande (en cours → expédié → livré)

### 3.5 — Gestion des Utilisateurs (côté vendeur)
- URL : http://localhost:5173/seller/users
- Montrer :
  - Liste des clients avec leurs vraies photos de profil
  - Consulter le profil complet (mensurations, adresse)

### 3.6 — Rendez-vous
- URL : http://localhost:5173/seller/appointments
- Montrer la gestion des rendez-vous clients

### 3.7 — Notifications Vendeur
- Montrer l'icône son dans le header (Volume2 / VolumeX)
- Expliquer le polling automatique des notifications

---

## 4️⃣ PARCOURS ADMIN

### 4.1 — Connexion Admin
```
Email    : TODO (ton email admin)
Password : TODO
```
- Redirection automatique vers `/admin/dashboard`

### 4.2 — Tableau de bord Admin
- URL : http://localhost:5173/admin/dashboard
- Montrer :
  - Statistiques globales (CA, commandes, utilisateurs, produits)
  - Graphiques de ventes
  - Activité récente

### 4.3 — Gestion des Utilisateurs
- URL : http://localhost:5173/admin/users
- Montrer :
  - Liste avec vraies photos de profil
  - Filtrer par rôle (client / vendeur / admin)
  - Bannir / Débannir un utilisateur
  - Changer le rôle d'un utilisateur
  - Supprimer un compte

### 4.4 — Gestion des Produits
- URL : http://localhost:5173/admin/products
- Montrer la supervision complète du catalogue

### 4.5 — Gestion des Commandes
- URL : http://localhost:5173/admin/orders
- Montrer toutes les commandes toutes boutiques confondues

### 4.6 — Remboursements
- URL : http://localhost:5173/admin/refunds
- Montrer l'approbation / refus de remboursements

### 4.7 — Support
- URL : http://localhost:5173/admin/support
- Montrer la gestion des tickets clients

### 4.8 — Blog
- URL : http://localhost:5173/admin/blog
- Montrer la création d'articles

### 4.9 — Rapports & Statistiques
- URL : http://localhost:5173/admin/rapports
- Montrer les exports de rapports

### 4.10 — Paramètres
- URL : http://localhost:5173/admin/settings
- Montrer :
  - Infos boutique
  - **Fréquence d'actualisation des notifications** (2s / 3s / 5s...)
  - Méthodes de paiement (T-Money, Flooz)
  - Livraison

---

## 5️⃣ FONCTIONNALITÉS TRANSVERSALES

### 🔔 Notifications en temps réel
- Montrer la cloche dans le header admin ET vendeur
- Badge rouge avec le nombre de non-lues
- Dropdown avec détail de chaque notification
- Marquer comme lu

### 🔊 Son de notification
- Montrer l'icône son (Volume2 dorée = activé / VolumeX grise = muet)
- Cliquer pour activer → un double bip retentit en confirmation
- Expliquer : le son joue automatiquement à chaque nouvelle notification
- La préférence est sauvegardée (localStorage)

### 📏 Guide des Tailles
- URL : http://localhost:5173/guide-tailles
- Montrer les tableaux accordéon Femme / Homme
- Section "Comment se mesurer"
- FAQ intégrée

### 📱 Responsive
- Ouvrir les DevTools → basculer en mode mobile
- Montrer que toute l'interface s'adapte

---

## 6️⃣ POINTS TECHNIQUES À MENTIONNER

| Aspect | Détail |
|--------|--------|
| **Stack frontend** | Remix (React) + TypeScript + TailwindCSS |
| **Stack backend** | FastAPI (Python) + base de données |
| **Auth** | JWT (access token) stocké en session cookie |
| **Paiement** | Mobile Money (T-Money / Flooz) via PayGate |
| **SMS** | API NGH SMS (envoi auto à la commande) |
| **Notifications** | Polling toutes les 3s (configurable dans settings) |
| **Son** | Web Audio API (sans fichier, généré en JS pur) |
| **Photos profil** | Affichées partout (admin, vendeur, checkout) |
| **Rôles** | 3 rôles : client / vendeur / admin avec redirections auto |
| **Rendez-vous** | Prise de RDV client + gestion vendeur/admin |
| **Blog** | CRUD complet admin + affichage public |
| **Versements** | Paiement en plusieurs fois (installments) |

---

## ⚠️ EN CAS DE PROBLÈME

| Problème | Solution |
|----------|----------|
| API ne répond pas | Relancer : `uvicorn main:app --reload` |
| Page blanche | Vérifier la console (F12) |
| Pas de token | Se déconnecter et se reconnecter |
| Images cassées | Vérifier que le backend tourne sur port 8000 |
| Son ne joue pas | Cliquer d'abord sur la page (politique autoplay navigateur) |

---

## 🏁 CONCLUSION DE LA DÉMO

> "Adawi Fashion est une plateforme e-commerce complète dédiée à la mode africaine, avec trois espaces distincts — client, vendeur et administrateur — une expérience d'achat optimisée, et des fonctionnalités avancées comme les paiements Mobile Money, les notifications en temps réel, et la gestion des mensurations pour un service sur mesure."

---

*Bonne soutenance ! 🚀*
