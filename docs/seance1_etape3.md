| N°  | Ma prévision                   | Pourquoi                                                                                                                                | Juste ? |
| --- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | Chez John Doe                  | La fonction afficher peut accéder à la variable restaurant déclarée dans le bloc qui l'entoure.                                         |         |
| 2   | Erreur                         | La variable total est déclarée dans la fonction calculer. Elle n'est pas accessible à l'extérieur de cette fonction.                    |         |
| 3   | Abidjan                        | La fonction afficherVille est écrite à l'extérieur de livrer. Elle utilise donc la variable ville du bloc où elle a été écrite.         |         |
| 4   | Erreur                         | La variable message est déclarée dans le bloc if. Elle ne peut pas être utilisée à l'extérieur de ce bloc.                              |         |
| 5   | Bissap puis Garba              | La fonction commander utilise sa propre variable boisson. Après l'appel de la fonction, la variable extérieure contient toujours Garba. |         |
| 6   | Erreur                         | La variable quantite est utilisée avant sa déclaration avec let.                                                                        |         |
| 7   | 10                             | La fonction interieure utilise la variable n de la fonction exterieure. 5 multiplié par 2 donne 10.                                     |         |
| 8   | var : 4, 4, 4 et let : 1, 2, 3 | Avec var, les rappels utilisent la même variable i. Avec let, chaque tour de boucle conserve sa propre valeur j.                        |         |
