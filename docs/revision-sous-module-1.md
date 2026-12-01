# Fiche de revision - sous-module 1

## Portee lexicale

Une fonction accede aux variables visibles dans le bloc ou la fonction ou elle a ete creee.

```js
function creerPrefixeur(prefixe) {
  return (texte) => `${prefixe}${texte}`;
}
```

## Closure

Une closure garde acces aux variables de son environnement apres la fin de la fonction externe.

```js
const compter = (() => {
  let total = 0;
  return () => ++total;
})();
```

## Destructuration

Elle extrait directement les valeurs d'un objet ou d'un tableau.

```js
const { nom, prix = 0 } = plat;
const [premier, ...reste] = plats;
```

## Decomposition

L'operateur `...` copie ou fusionne les elements a droite de l'affectation.

```js
const copie = [...plats];
const platModifie = { ...plat, prix: 1200 };
```

## Immutabilite

On cree une nouvelle valeur au lieu de modifier les donnees partagees.

```js
const nouveauPanier = panier.map((ligne) =>
  ligne.platId === "P01" ? { ...ligne, quantite: 3 } : ligne,
);
```

## Map

Une Map associe rapidement une cle a une valeur.

```js
const platsParId = new Map(plats.map((plat) => [plat.id, plat]));
platsParId.get("P01");
```

## Set

Un Set conserve des valeurs uniques.

```js
const clients = new Set(commandes.map((commande) => commande.client));
```
