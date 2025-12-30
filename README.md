# Projet Frontend REST - Gestion des Personnes

## Description du Projet
Application web frontend permettant la gestion des personnes via une interface utilisateur. Le frontend consomme des services REST backend développés en JEE/JAX-RS avec JPA/Hibernate pour les opérations CRUD (Create, Read, Update, Delete) sur une base de données MySQL.

Objectif : Développer une interface client complète qui interagit avec un backend REST existant, en respectant l'architecture Client/Serveur.
## Technologies Utilisées
- **Backend** : Java 1.8, JEE/JAX-RS, JPA/Hibernate, MySQL, Tomcat 9, Maven 3.9
- **Frontend** : HTML5, CSS3, Bootstrap 5, JavaScript

## Instructions pour Exécuter le Projet

Étape 1 : Configuration de la Base de Données(en utilisant MySQL Workbench)
CREATE DATABASE testdb;
USE testdb;
CREATE TABLE Person (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL
);

Étape 2 : Configuration de Tomcat(configuration du port 8083)
<Connector port="8083" protocol="HTTP/1.1" connectionTimeout="20000" redirectPort="8443" />
2-Démarrer Tomcat

Étape 3 : Build et Déploiement(avec terminal CMD)
acceder au projet en utilisant le chemin d'access 
mvn clean install

Étape 4 : Accès à l'Application
Frontend : http://localhost:8083/ProjetFrontendREST/frontend/index.html
Backend API : http://localhost:8083/ProjetFrontendREST/api/persons

Étape 5 : Vérification
1-Ouvrir le frontend dans le navigateur

2-Les 3 personnes de test doivent s'afficher(il sont deja enregistrer dans la base de donnee)

3-Tester l'ajout, modification et suppression

Vidéo de Démonstration : 
https://drive.google.com/drive/folders/1Xtk6Y47UxKpFWgLKe010X-uSGbJCNSzM?usp=sharing














































