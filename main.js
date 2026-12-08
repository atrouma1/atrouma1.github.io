document.getElementById("contenu").innerHTML = `

<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Vérifier un client de serveur privé Dofus avant de l'installer</title>
<meta name="description" content="Guide pratique pour tester un serveur privé Dofus sans risquer son PC ni ses comptes : trouver le vrai site, vérifier un launcher, protéger ses identifiants.">
<style>
  :root {
    --bg: #f7f5f0; --text: #1f2421; --muted: #5c645f;
    --accent: #2f6b4f; --warn: #a3412b; --card: #ffffff; --border: #ddd8cc;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--bg); color: var(--text);
    font: 17px/1.65 Georgia, "Times New Roman", serif;
  }
  main { max-width: 760px; margin: 0 auto; padding: 48px 22px 80px; }
  h1 { font-size: 2rem; line-height: 1.25; margin: 0 0 12px; }
  h2 { font-size: 1.4rem; margin: 48px 0 12px; padding-top: 12px; border-top: 1px solid var(--border); }
  h3 { font-size: 1.1rem; margin: 28px 0 8px; }
  h1, h2, h3, nav, table, .note, footer { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  .lead { color: var(--muted); font-size: 1.1rem; margin-bottom: 28px; }
  a { color: var(--accent); }
  .note {
    background: var(--card); border-left: 4px solid var(--accent);
    padding: 14px 18px; margin: 24px 0; font-size: .95rem;
  }
  .note.warn { border-left-color: var(--warn); }
  nav { background: var(--card); border: 1px solid var(--border); padding: 14px 20px; margin: 28px 0; font-size: .95rem; }
  nav ol { margin: 6px 0 0; padding-left: 20px; }
  table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: .92rem; background: var(--card); }
  th, td { border: 1px solid var(--border); padding: 9px 11px; text-align: left; vertical-align: top; }
  th { background: #ece8de; }
  code, pre { font-family: ui-monospace, Consolas, monospace; font-size: .88rem; }
  code { background: #ece8de; padding: 1px 5px; border-radius: 3px; }
  pre { background: #1f2421; color: #e8e6df; padding: 14px 16px; overflow-x: auto; border-radius: 4px; }
  pre code { background: none; padding: 0; }
  .os { font-family: system-ui, sans-serif; font-weight: 600; font-size: .9rem; margin: 18px 0 4px; }
  footer { margin-top: 56px; font-size: .85rem; color: var(--muted); }
</style>
</head>
<body>
<main>

<h1>Vérifier un client de serveur privé Dofus avant de l'installer</h1>
<p class="lead">Un guide pratique pour tester un serveur privé sans risquer votre PC ni vos comptes.</p>

<div class="note">
  <strong>Pourquoi ce guide ?</strong> Sur la scène des serveurs privés, le principal risque ne vient pas du jeu. Il vient des faux launchers, des clients modifiés diffusés hors du site du projet et des « mises à jour » envoyées en message privé sur Discord. Ces fichiers servent souvent à voler des identifiants (Ankama, Discord, navigateur).
</div>

<p>Les serveurs privés ne sont pas des services officiels et ne sont pas autorisés par Ankama. Ce guide ne recommande aucun serveur. Il aide à réduire les risques si vous choisissez d'en essayer un.</p>

<nav>
  <strong>Sommaire</strong>
  <ol>
    <li><a href="#site">Trouver le vrai site du projet</a></li>
    <li><a href="#fichier">Vérifier le fichier téléchargé</a></li>
    <li><a href="#installer">Installer avec prudence</a></li>
    <li><a href="#comptes">Protéger ses comptes</a></li>
    <li><a href="#alertes">Signaux d'alerte</a></li>
    <li><a href="#urgence">J'ai déjà installé un fichier suspect</a></li>
  </ol>
</nav>

<h2 id="site">1. Trouver le vrai site du projet</h2>
<p>La plupart des arnaques commencent par un mauvais lien : un domaine qui ressemble à celui du serveur, une invitation Discord copiée, un lien reçu en message privé.</p>
<ul>
  <li><strong>Partez d'une source indépendante</strong> pour obtenir l'adresse du site, plutôt que d'un message reçu. Le classement de Serveur Liste indique par exemple, pour chaque serveur, son site et la date de la dernière connexion vérifiée : <a href="https://serveur-liste.com/serveur-prive-dofus/">https://serveur-liste.com/serveur-prive-dofus/</a></li>
  <li><strong>Comparez le domaine lettre par lettre.</strong> <code>play-serveur.net</code> et <code>play-serveur.com</code>, ou <code>play-serveur.net</code> et <code>play-serv3ur.net</code>, sont des sites différents.</li>
  <li><strong>Rejoignez le Discord depuis le site</strong>, jamais l'inverse. Une invitation trouvée ailleurs peut mener à une copie.</li>
  <li><strong>Méfiez-vous des messages privés.</strong> Une équipe sérieuse publie ses téléchargements sur son site ou dans un salon d'annonces public.</li>
</ul>

<h2 id="fichier">2. Vérifier le fichier téléchargé</h2>

<h3>Regarder le nom et l'extension</h3>
<p>Activez d'abord l'affichage des extensions dans l'Explorateur Windows (Affichage &gt; Extensions de noms de fichiers).</p>
<table>
  <tr><th>Ce que vous voyez</th><th>Ce que c'est vraiment</th></tr>
  <tr><td><code>launcher.exe</code></td><td>Un exécutable, ce qui est normal pour un launcher</td></tr>
  <tr><td><code>patch.pdf.exe</code></td><td>Un exécutable déguisé en PDF : <strong>à supprimer</strong></td></tr>
  <tr><td><code>.scr</code>, <code>.bat</code>, <code>.vbs</code>, <code>.js</code>, <code>.lnk</code></td><td>Formats rarement utilisés par un vrai launcher : <strong>prudence</strong></td></tr>
  <tr><td>Archive protégée par mot de passe « pour éviter l'antivirus »</td><td>Technique classique de diffusion de malware</td></tr>
</table>

<h3>Comparer l'empreinte (hash) si le projet la publie</h3>
<p>Certains projets publient l'empreinte SHA-256 de leurs fichiers. Si elle correspond, le fichier n'a pas été modifié depuis sa publication.</p>
<p class="os">Windows (PowerShell)</p>
<pre><code>Get-FileHash .\launcher.exe -Algorithm SHA256</code></pre>
<p class="os">macOS</p>
<pre><code>shasum -a 256 launcher.dmg</code></pre>
<p class="os">Linux</p>
<pre><code>sha256sum launcher.AppImage</code></pre>
<p>Si le résultat diffère de l'empreinte publiée, n'exécutez pas le fichier.</p>

<h3>Analyser le fichier sur VirusTotal</h3>
<p><a href="https://www.virustotal.com/">VirusTotal</a> fait analyser un fichier par des dizaines d'antivirus. Pour lire le résultat :</p>
<ul>
  <li><strong>0 à 2 détections par des moteurs peu connus, avec des noms génériques</strong> (<code>Generic</code>, <code>Heuristic</code>, <code>PUA</code>) : faux positif fréquent pour un launcher non signé.</li>
  <li><strong>Plusieurs détections par de grands éditeurs, avec des noms précis</strong> (<code>Stealer</code>, <code>Trojan</code>, <code>RAT</code>) : <strong>ne pas exécuter</strong>.</li>
  <li>Un fichier envoyé sur VirusTotal devient consultable par la communauté de sécurité. N'y envoyez jamais de documents personnels.</li>
</ul>

<h3>Signature numérique</h3>
<p>Clic droit &gt; Propriétés &gt; onglet « Signatures numériques ». La plupart des projets indépendants ne signent pas leurs fichiers : une absence de signature ne prouve donc pas une arnaque. En revanche, une signature au nom d'une société sans rapport avec le projet doit alerter.</p>

<h2 id="installer">3. Installer avec prudence</h2>
<ul>
  <li><strong>Ne désactivez jamais complètement votre antivirus.</strong> Une équipe peut demander d'exclure <em>un dossier précis</em> à cause de faux positifs. Une demande de désactivation totale est un signal d'alerte.</li>
  <li><strong>N'accordez pas les droits administrateur par réflexe.</strong> Un client de jeu en a rarement besoin.</li>


`;
