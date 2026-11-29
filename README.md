# The fly's visual wiring diagram, cell type by cell type

**Live site → https://tymcman.github.io/optic-lobe-connectivity/**

An interactive explorer for the cell-type wiring diagram of the fruit fly's optic lobe, from
Matsliah et al., *Neuronal parts list and wiring diagram for a visual system*, **Nature 634, 166–180 (2024)**
([doi:10.1038/s41586-024-07981-1](https://www.nature.com/articles/s41586-024-07981-1)).

The fly optic lobe holds about 38,500 intrinsic neurons. Using the FlyWire connectome, the authors sorted them into
**227 cell types** by who they connect to, shrinking a 38,500 × 38,500 wiring diagram to a 227 × 227 matrix.
This site lets you read that matrix: every square is the number of synapses one cell type makes onto another.

![Overview of the site](docs/overview.png)

## What you can do

- **Read the whole matrix.** Rows are presynaptic types, columns postsynaptic. Show raw synapse counts (log scale) or each
  connection's share of the target's input or the source's output. Drag to zoom; type names appear when there is room.
- **Take the guided tour.** Six stops each show one circuit as a small matrix, with the numbers that make it interesting:
  ON & OFF channels, the T4/T5 motion detectors, the direction-sorted lobula plate, colour circuits, form vision, and the new Sm family.
- **Inspect any type.** Hover for synapse counts, predicted transmitters (excitatory/inhibitory) and a plain-language note;
  click or search to see its top 10 inputs and outputs and what its family does.
- **See where things happen.** Coloured strips mark each type's main neuropil (lamina, medulla, lobula, lobula plate…).
  Order the matrix by neuropil, filter to connections in one neuropil, or click a neuropil on the optic lobe diagram.
- **Learn the vocabulary.** Built-in guides explain what each of the six neuropils and 28 cell families does.

![Guided tour: each lobula plate interneuron listens to one motion direction](docs/tour-motion.png)

![Clicking a type shows where it gets input and sends output, plus its strongest partners](docs/type-panel.png)

## A few things the matrix shows

- **L2 → Tm1 is the strongest connection in the dataset** (172,310 synapses): the start of the OFF channel.
- **T4 cells take 33–37% of their input from Mi1**; T5 cells listen to Tm9, Tm2, Tm1 and the giant inhibitory cell CT1.
- **14 of 15 lobula plate interneuron (LPi) types get ≥93% of their T4/T5 input from a single motion direction**, and LPi14
  sends its inhibitory output to the *opposite* direction (5,494 vs 308 synapses), which is opponent inhibition wired in.
- **Dm8a and Dm8b pick their partners**: Dm8a → Tm5a 5,761 vs Tm5b 694; Dm8b → Tm5b 9,444 vs Tm5a 133.
- **The new serpentine medulla (Sm) family has 43 types**, more than any other, and its function is still mostly unknown.

## Data and methods

All numbers come from the authors' data release,
[murthylab/visual-system-parts-list](https://github.com/murthylab/visual-system-parts-list) (Apache-2.0), FlyWire v783:

| Used for | Source file |
|---|---|
| Synapse counts (both hemispheres, the paper's ≥2-synapse threshold) | `data/type_to_type_connection_and_synapse_counts.csv` |
| The 227 intrinsic types and their families | `data/ol_intrinsic_types.py` |
| Cell counts, predicted transmitters, input/output neuropils | `figures/sup_data_1.csv` (Supplementary Data 1) |
| Connectivity clusters | `figures/figure3.csv` |

`build_matrix.py` turns these into `matrix.json`. Notes on what's derived here rather than taken from the paper:

- **Percentages** use each type's total input or output across all partners in the source table, including the ~500
  boundary types outside the 227, so a row or column of the matrix won't sum to 100%.
- **"Connectivity similarity" order** is average-linkage clustering on cosine distance between concatenated input/output
  fraction vectors, in the spirit of the paper's Fig. 2c (not the authors' exact dendrogram).
- **Connectivity clusters** in the repo are numbered differently from the 16 clusters named in the paper's text; subsystem
  names (ON, OFF, motion, colour…) were matched by membership, and those marked "likely" are inferred.
- **A connection's neuropil** is inferred as where the presynaptic type has outputs and the postsynaptic type has inputs
  (one candidate for 81% of synapses, several for 19%). The optic lobe drawing is a schematic, not real geometry;
  for true 3D anatomy see the [FlyWire Codex](https://codex.flywire.ai).
- **Family and type descriptions** summarize the paper and well-established fly-vision findings.

## Run locally

It's a static page with no build step: `python3 -m http.server` in this folder, then open http://localhost:8000.
To rebuild the data: `python3 build_matrix.py path/to/visual-system-parts-list` (needs numpy and scipy).

## Credit

Data and cell typing: Matsliah, Yu, Kruk, … Murthy, Seung & the FlyWire Consortium (2024). This is an independent
visualization and is not affiliated with the authors.
