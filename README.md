# 🏥 SmartHealth : Gouvernance et Interopérabilité des Données de Santé

SmartHealth est une plateforme distribuée conçue pour la **gestion et l'analyse des données médicales** à grande échelle. Ce projet met en œuvre le standard **HL7 FHIR R4** pour garantir l'interopérabilité entre les systèmes de santé, tout en intégrant des outils de **Big Data** pour l'analyse décisionnelle.

> **Note :** Cette version du projet est configurée pour une **installation native sur Linux** (sans Docker) afin d'optimiser les ressources système et l'espace disque.

---

## 🚀 Fonctionnalités Clés

- ✅ **Ingestion FHIR R4** : Validation et stockage des ressources médicales (Patients, Observations, etc.)
- ✅ **Architecture Micro-Frontend** : Interface modulaire avec React
- ✅ **Messagerie Asynchrone** : Communication fluide entre services via RabbitMQ
- ✅ **Analyse Big Data** : Traitement analytique avec Apache Spark
- ✅ **Persistance Robuste** : PostgreSQL avec l'ORM Prisma pour gestion typée des données
- ✅ **Orchestration Workflow** : Temporal.io pour workflows cliniques

---

## 🏗️ Architecture du Projet

Le projet est structuré en **Monorepo** pour une gestion centralisée du code :

```
SANTE/
├── apps/
│   ├── ingestion-service/    # 🟢 Backend NestJS (API REST + FHIR + RabbitMQ)
│   ├── orchestrator-worker/  # ⚙️  Worker Temporal.io (Workflows cliniques)
│   ├── analysis-engine/      # 📊 Moteur PySpark (Big Data Analytics)
│   ├── dashboard-ui/         # 🖥️  Shell React (Host Micro-Frontend)
│   └── patients-mfe/         # 🧩 Module React Patients (Remote)
├── shared/                   # 📦 Interfaces et Schémas Prisma partagés
├── scripts/                  # 📜 Utilitaires (Génération de données synthétiques)
├── package.json              # Root configuration avec pnpm workspaces
└── pnpm-workspace.yaml       # Configuration workspace
```

---

## 🛠️ Installation et Configuration (Linux Natif)

### 1️⃣ Prérequis Système

Vérifiez que les services suivants sont installés et **actifs** sur votre machine Linux :

```bash
# Vérifier Node.js (v18+)
node --version
npm --version

# Vérifier pnpm
pnpm --version

# Vérifier PostgreSQL (port 5432)
psql --version
pg_isready

# Vérifier RabbitMQ (port 5672)
rabbitmqctl status

# Vérifier Python (3.10+)
python3 --version
```

**Services requis :**
- ✅ Node.js (v18+) & pnpm
- ✅ PostgreSQL (actif sur port 5432)
- ✅ RabbitMQ (actif sur port 5672)
- ✅ Python 3.10+ (pour PySpark)

---

### 2️⃣ Configuration de la Base de Données PostgreSQL

Votre base de données `sante` est déjà créée ✅

**Vérifier la connexion :**
```bash
psql -U admin -d sante -h localhost
# Vous devriez voir le prompt psql>
\q
```

**Si vous devez recréer :**
```bash
sudo -u postgres psql
CREATE DATABASE sante;
CREATE USER admin WITH PASSWORD 'password123';
GRANT ALL PRIVILEGES ON DATABASE sante TO admin;
\q
```

---

### 3️⃣ Installation des Dépendances

À la **racine du projet** (`/home/anjara/sante/`) :

```bash
# Installer toutes les dépendances du monorepo
pnpm install

# Vérifier les dépendances
pnpm list --depth=0
```

---

### 4️⃣ Initialisation de Prisma (Backend)

**Aller dans le service d'ingestion :**

```bash
cd apps/ingestion-service

# Vérifier votre fichier .env
cat .env

# Exécuter la migration Prisma
npx prisma migrate dev --name init

# Générer le client Prisma
npx prisma generate

# (Optionnel) Ouvrir Prisma Studio pour visualiser les données
npx prisma studio
```

---

## 🚦 Démarrage des Services

Pour lancer le projet, **ouvrez 5 terminaux** dans VS Code :

### Terminal 1 : Backend (Ingestion Service)
```bash
cd apps/ingestion-service
pnpm run start:dev
# Serveur disponible sur http://localhost:3000
```

### Terminal 2 : Dashboard Frontend
```bash
cd apps/dashboard-ui
pnpm run dev
# Interface disponible sur http://localhost:5173
```

### Terminal 3 : Micro-Frontend Patients
```bash
cd apps/patients-mfe
pnpm run dev
# Module disponible sur http://localhost:4173
```

### Terminal 4 : Worker Temporal
```bash
cd apps/orchestrator-worker
pnpm run dev
```

### Terminal 5 : Moteur d'Analyse (PySpark)
```bash
cd apps/analysis-engine
python3 main.py
```

---

## 📡 API Endpoints Disponibles

### Backend Ingestion Service (Port 3000)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/api/health` | Vérifier l'état du service |
| `POST` | `/api/ingest` | Ingérer une ressource FHIR |

**Exemple d'ingestion FHIR :**
```bash
curl -X POST http://localhost:3000/api/ingest \
  -H "Content-Type: application/json" \
  -d '{
    "resourceType": "Patient",
    "id": "patient-001",
    "name": [
      {
        "family": "Dupont",
        "given": ["Jean"]
      }
    ]
  }'
```

---

## 📊 Flux de Données Technique

1. **Réception** : Le `ingestion-service` reçoit un JSON au format FHIR
2. **Validation** : NestJS vérifie la structure via les types définis dans `shared/`
3. **Persistance** : Prisma enregistre la ressource dans PostgreSQL (Type JSONB)
4. **Notification** : Un message est envoyé à RabbitMQ pour notifier les autres modules
5. **Analyse** : Apache Spark agrège les données pour mettre à jour les graphiques du Dashboard

---

## 🧬 Structure des Packages

### `apps/ingestion-service/`
- **Framework** : NestJS
- **BD** : Prisma + PostgreSQL
- **Validation** : class-validator
- **Port** : 3000
- **Fichiers clés** :
  - `src/main.ts` : Point d'entrée
  - `prisma/schema.prisma` : Schéma de données
  - `.env` : Variables d'environnement

### `apps/dashboard-ui/`
- **Framework** : React 18 + Vite
- **Port** : 5173
- **Fichiers clés** :
  - `src/App.tsx` : Composant principal
  - `src/main.tsx` : Entry point

### `apps/patients-mfe/`
- **Framework** : React 18 + Vite
- **Port** : 4173
- **Type** : Micro-Frontend

### `apps/analysis-engine/`
- **Framework** : PySpark
- **Dépendances** : `requirements.txt`
- **Données** : `data/sample_patients.json`

### `apps/orchestrator-worker/`
- **Framework** : Temporal.io
- **Workflows** : Gestion des workflows cliniques

### `shared/`
- **Contenu** : Interfaces FHIR, types partagés
- **Export** : TypeScript compilé en CommonJS

---

## 📝 Scripts Disponibles

**À la racine du projet :**

```bash
# Installer toutes les dépendances
pnpm install

# Démarrer tous les services (à faire dans des terminaux séparés)
pnpm run start:ingestion      # Backend
pnpm run start:dashboard      # Dashboard
pnpm run start:patients       # Patients MFE
pnpm run start:worker         # Temporal Worker
pnpm run start:analytics      # PySpark

# Générer des données synthétiques
cd scripts && pnpm run generate
```

---

## 🛡️ Extensions VS Code Recommandées

Pour travailler efficacement sur **SmartHealth**, installez :

- 📦 **Prisma** : Auto-complétion et coloration syntaxique du schéma
- 🔧 **Thunder Client** : Tester les APIs REST directement depuis VS Code
- ✨ **ESLint & Prettier** : Qualité de code professionnelle
- 🐍 **Python** : Support Python complet
- ⚡ **ES7+ React/Redux/React-Native snippets** : Snippets React

---

## ⚠️ Dépannage

### Problème : `psql: command not found`
```bash
sudo apt-get install postgresql postgresql-contrib
```

### Problème : `rabbitmqctl: command not found`
```bash
sudo apt-get install rabbitmq-server
sudo systemctl start rabbitmq-server
```

### Problème : Impossible de se connecter à PostgreSQL
```bash
# Vérifier le service
sudo systemctl status postgresql

# Redémarrer
sudo systemctl restart postgresql

# Vérifier la connexion
pg_isready
```

### Problème : Erreur lors de `npx prisma migrate dev`
```bash
# Vérifier la variable DATABASE_URL
echo $DATABASE_URL

# Réinitialiser la migration
npx prisma migrate reset --force
npx prisma migrate dev --name init
```

### Problème : Port 3000 déjà utilisé
```bash
# Identifier le processus
lsof -i :3000

# Terminer le processus
kill -9 <PID>
```

---

## 📚 Documentation Utile

- [HL7 FHIR R4](https://www.hl7.org/fhir/R4/)
- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [React Documentation](https://react.dev/)
- [Temporal.io Documentation](https://temporal.io/docs)
- [Apache Spark Documentation](https://spark.apache.org/docs/latest/)

---

## 👤 Auteur

**RAHARISON Anjaratiana**  
*Étudiant en Master 2 - Gouvernance et Ingénierie des Données*  
*ENI Fianarantsoa*

---

## 📄 Licence

ISC

---

## 🎯 Étapes Rapides pour Démarrer

```bash
# 1. Naviguer au répertoire
cd /home/anjara/sante

# 2. Installer les dépendances
pnpm install

# 3. Initialiser la base de données
cd apps/ingestion-service
npx prisma migrate dev --name init

# 4. Lancer les services dans des terminaux séparés
# Terminal 1
cd apps/ingestion-service && pnpm run start:dev

# Terminal 2
cd apps/dashboard-ui && pnpm run dev

# Terminal 3
cd apps/analysis-engine && python3 main.py

# 5. Accéder à l'interface
# Dashboard : http://localhost:5173
# API : http://localhost:3000/api/health
```

---

### ✨ Dernière mise à jour
**Date** : 11 mai 2026  
**Version** : 1.0.0-beta