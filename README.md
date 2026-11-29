# Optic lobe type-to-type connectivity (227 × 227)

Interactive heatmap of the cell-type wiring diagram of the *Drosophila* optic lobe from
Matsliah et al., "Neuronal parts list and wiring diagram for a visual system", *Nature* 634, 166–180 (2024),
[doi:10.1038/s41586-024-07981-1](https://www.nature.com/articles/s41586-024-07981-1).

Rows are presynaptic types, columns postsynaptic types; values are synapse counts summed over both optic lobes (FlyWire v783).
Switch between raw counts and input/output fractions, reorder by family, the paper's clusters, or connectivity similarity,
hover for details, drag to zoom, and search for a type to see its top partners.

**Live site:** https://tymcman.github.io/optic-lobe-connectivity/

## Data
`matrix.json` is derived from [murthylab/visual-system-parts-list](https://github.com/murthylab/visual-system-parts-list)
(Apache-2.0): `data/type_to_type_connection_and_synapse_counts.csv`, `data/ol_intrinsic_types.py`,
`figures/sup_data_1.csv` (transmitters, cell counts) and `figures/figure3.csv` (cluster labels).
The "connectivity similarity" order is average-linkage clustering on cosine distance between concatenated input/output fraction vectors.
