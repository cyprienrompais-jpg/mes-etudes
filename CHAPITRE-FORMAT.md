# Format d'un chapitre importable (.json)

Un fichier = un chapitre (ou une liste de chapitres). Seul le module `junia` s'importe ; CPGE et TOEIC sont intégrés à l'application.

```json
{
  "id": "junia-adi1-maths3-trigonometrie",
  "module": "junia",
  "matiere": "Maths 3 (ADI1)",
  "titre": "Chapitre 2 · Trigonométrie",
  "statut": "a_verifier",
  "legende": [{ "c": "r", "x": "définition" }, { "c": "cos", "x": "cosinus" }],
  "intro": [ { "t": "intro", "x": "À quoi sert la notion…" } ],
  "notions": [
    {
      "id": "cercle", "titre": "Le cercle trigonométrique",
      "cartes": [ [ { "t": "def", "x": "…" }, { "t": "figure", "ref": "cercle" } ] ],
      "minitest": [ { "id": "ce1", "type": "qcm", "niveau": "revision", "variants": [ { … }, { … } ] } ]
    }
  ],
  "exercices": [ { "titre": "Exercice 1", "enonce": [ … ], "corrige": [ … ] } ],
  "testFinal": [ { "id": "tf1", "type": "calcul", "niveau": "comprehension", "variants": [ … ] } ],
  "verifications": [ "…" ],
  "imprecisions": [ "…" ]
}
```

## Blocs de cours (`t`)
`intro` (vert) · `def` (rouge) · `expl` (bleu) · `texte` · `titre` · `formule` (une égalité, affichée sur une ligne de tableau) · `cases` (tableau non croisé, une ligne par élément : `items` = lignes qui se lisent seules, chaque égalité écrite en entier sur une ligne, ex. « (cos x)′ = −sin x ») · `liste` · `figure` (`ref: "cercle"` ou `svg`) · `legende` · `corrige`.

## Balisage dans le texte
- Fraction empilée : `{{a/b}}` ou `{{a|b}}` (le `|` quand le numérateur contient un `/`).
- Couleurs : `[cos]…[/cos]` bleu, `[sin]…[/sin]` orange, `[tan]…[/tan]` vert, `[r]` rouge, `[g]` vert, `[b]` bleu, `[o]` orange, `[v]` violet.
- `x^{2}` exposant, `a_{n}` indice, `**gras**`, `Σ[k=1;n]` et `Π[k=1;n]` symboles avec bornes, `C[n;k]` coefficient binomial.

## Questions (`type`)
Chaque question a un `id`, un `niveau` (`revision` simple ou `comprehension` difficile) et plusieurs `variants` : l'application en tire une différente à chaque passage.

| type | champs d'une variante |
|---|---|
| `qcm` | `enonce`, `options`, `correct` (index ou liste d'index si plusieurs bonnes réponses), `explication`, `pourquoi` (explication par mauvaise option) |
| `vf` | `enonce`, `reponse` (true/false), `explication` |
| `relier` | `enonce`, `paires` [[gauche, droite], …] |
| `completer` | `enonce` avec `___`, `choix`, `correct` |
| `calcul` | `enonce`, `reponse` (ex. `"√3/2"`, `"2π/3"`, `"-4/5"`), `explication` |
| `placer` | `enonce`, `correct` (0 à 15 : angles 0, π/6, π/4, π/3, π/2, 2π/3 … 11π/6) |

Option commune : `audio` (texte lu en anglais par la voix de l'appareil, pour le TOEIC), `figure`.
