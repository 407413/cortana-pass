# Cortana Pass

Gestionnaire de mots de passe chiffré, hors ligne, installable comme appli (PWA) sur Android.

- Appli : [cortana-pass.html](cortana-pass.html)
- Aucun serveur, aucune librairie externe, aucun appel réseau. Le coffre est chiffré (AES-GCM 256, clé dérivée par PBKDF2-SHA256) et reste dans le navigateur.
- Si le mot de passe maître est oublié, le coffre est irrécupérable. Exportez régulièrement le coffre chiffré.
- Code non audité par un tiers.
