# Cortana Pass

Gestionnaire de mots de passe chiffré, hors ligne, installable comme appli (PWA) sur Android.

- Appli : [cortana-pass.html](cortana-pass.html)
- Aucun serveur, aucune librairie externe, aucun appel réseau. Le coffre est chiffré (AES-GCM 256, clé dérivée par PBKDF2-SHA256) et reste dans le navigateur.
- Import des mots de passe exportés de Google, Chrome ou Firefox (fichier CSV lu sur l'appareil, rien n'est envoyé). Supprimez le fichier CSV juste après : il contient les mots de passe en clair.
- Si le mot de passe maître est oublié, le coffre est irrécupérable. Exportez régulièrement le coffre chiffré.
- Code non audité par un tiers.
