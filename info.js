// Plain-language descriptions of families, notable types and the authors' connectivity clusters.
const FAMINFO = {
  'Photoreceptors': {ab:'R', where:'Retina → lamina (R1–6) or medulla (R7, R8)', role:'The light sensors. R1–6 have broad spectral sensitivity and drive achromatic and motion vision through the lamina. R7 (UV-sensitive) and R8 (blue/green-sensitive) pass through the lamina and end in the medulla, where they feed colour vision. They enter from the retina, so they are not counted among the 227 intrinsic types.'},
  'Lamina Monopolar': {ab:'L', where:'Columnar · lamina → medulla, one of each per column', role:'Relay neurons that receive R1–6 input in the lamina and split it into parallel channels: L1 and L5 feed the ON channel (light increments), L2 and L4 the OFF channel (light decrements), and L3 carries a sustained luminance signal that also reaches colour circuits.'},
  'Centrifugal': {ab:'C', where:'Columnar · medulla → lamina', role:'GABAergic feedback neurons that send signals back from the medulla to the lamina, mostly onto L cells. The authors group them with the ON channel.'},
  'Lamina Wide Field': {ab:'Lawf', where:'Wide-field · medulla → lamina', role:'Feedback neurons spanning many columns. Lawf2 provides centrifugal feedback to the ON channel, and its strongest output is Lai, so it may modulate lateral inhibition in the lamina.'},
  'Lamina Intrinsic': {ab:'Lai', where:'Local interneuron · lamina', role:'Thought to mediate lateral inhibition between neighbouring photoreceptor terminals (R1–6 → Lai → R1–6 and → L3).'},
  'Lamina Tangential': {ab:'Lat', where:'Tangential · into the lamina', role:'One of only two cross-neuropil types known before this study (with Am1). The authors place it with the colour subsystem.'},
  'Medulla Intrinsic': {ab:'Mi', where:'Columnar · distal → proximal medulla', role:'Columnar cells that stay inside the medulla. Several are key motion inputs: Mi1, Mi4 and Mi9 all feed the ON motion detector T4, with Mi1 the main ON relay from L1/L5.'},
  'Transmedullary': {ab:'Tm', where:'Columnar · medulla → lobula', role:'Carry medulla signals to the lobula, where many feed projection neurons to the central brain. Tm1, Tm2, Tm4 and Tm9 are OFF inputs to T5; Tm3 is an ON input to T4; Tm5a–f and Tm20 are colour types fed directly or indirectly by R7/R8. The family more than doubled in this paper.'},
  'Transmedullary Y': {ab:'TmY', where:'Columnar · medulla → lobula and lobula plate', role:'Like Tm, but the axon forks (the “Y”) to reach both the lobula and the lobula plate. TmY4 and TmY9 belong to the small cluster predicted to be orientation-selective (form vision).'},
  'T1 Neuron': {ab:'T1', where:'Columnar · medulla ↔ lamina', role:'Links the medulla with the lamina and sits in the OFF cluster of the authors’ data. Its function is still poorly understood.'},
  'T2 Neuron': {ab:'T2', where:'Columnar · medulla → lobula', role:'T2 and T2a respond to small objects and feed the object subsystem of the lobula.'},
  'T3 Neuron': {ab:'T3', where:'Columnar · medulla → lobula', role:'Responds to small objects and feeds the object subsystem of the lobula.'},
  'T4 Neuron': {ab:'T4', where:'Columnar · medulla (layer M10) → lobula plate', role:'The ON elementary motion detectors: each T4 is direction-selective for moving bright edges. T4a–d prefer front-to-back, back-to-front, upward and downward motion and each projects to its own lobula plate layer.'},
  'T5 Neuron': {ab:'T5', where:'Columnar · lobula → lobula plate', role:'The OFF elementary motion detectors: direction-selective for moving dark edges, with the same four subtypes (a–d) and lobula plate layers as T4.'},
  'Translobula Plate': {ab:'Tlp', where:'Columnar · lobula plate → lobula', role:'Predicted glutamatergic and reciprocally connected with T4/T5 of particular preferred directions; part of the motion subsystem.'},
  'Y Neuron': {ab:'Y', where:'Columnar · medulla, lobula plate and lobula', role:'Span all three neuropils. Y types sit with Tlp and LPi in the motion subsystem.'},
  'Distal Medulla': {ab:'Dm', where:'Local interneuron · distal medulla, spreading across many columns', role:'Provide sideways interactions between columns at the depth where photoreceptors and L cells terminate. Dm8a/b are R7 targets central to UV/colour vision, Dm9 exchanges signals with R7/R8, Dm2 receives R8, and the Dm3 types are predicted to be orientation-selective (form vision).'},
  'Distal Medulla Dorsal Rim Area': {ab:'DmDRA', where:'Local interneuron · dorsal rim of the distal medulla', role:'Targets of the dorsal-rim photoreceptors, which detect the polarization of skylight; part of the polarization pathway used for navigation.'},
  'Proximal Medulla': {ab:'Pm', where:'Local interneuron · proximal medulla', role:'Mostly predicted inhibitory (GABA). They take strong input from ON and OFF columnar cells (e.g. Mi1 → Pm01, Tm1 → Pm03) and share a cluster with T2/T3 in the authors’ data.'},
  'Serpentine Medulla': {ab:'Sm', where:'Interneuron · serpentine layer (M7) between distal and proximal medulla', role:'A family newly defined in this paper, with more types (43) than any other. Their functions are largely unknown; by connectivity they are spread across several subsystems.'},
  'Lobula Intrinsic': {ab:'Li', where:'Local interneuron · lobula', role:'Process Tm/T-cell inputs inside the lobula before signals leave through projection neurons to the central brain. The number of Li types at least doubled in this paper.'},
  'Lobula Plate Intrinsic': {ab:'LPi', where:'Local interneuron · lobula plate', role:'Each receives T4/T5 input of a single preferred direction and connects to other LPi types and to projection neurons. Known LPi types implement motion opponency, inhibiting the layer tuned to the opposite direction. Over half the types are new.'},
  'Medulla Lobula Tangential': {ab:'MLt', where:'Tangential · axon from medulla to lobula', role:'A new cross-neuropil family: wide arbours spanning many columns that carry pooled medulla signals to the lobula.'},
  'Lobula Medulla Tangential': {ab:'LMt', where:'Tangential · axon from lobula to medulla', role:'A new cross-neuropil family carrying pooled lobula signals back to the medulla.'},
  'Proximal Distal Medulla Tangential': {ab:'PDt', where:'Tangential · proximal → distal medulla', role:'A new cross-neuropil type linking the two halves of the medulla across many columns.'},
  'Lobula Lobula Plate Tangential': {ab:'LLPt', where:'Tangential · lobula ↔ lobula plate', role:'A new cross-neuropil type linking the lobula and lobula plate.'},
  'Lobula Medulla Amacrine': {ab:'LMa', where:'Amacrine (no distinct axon) · lobula and medulla', role:'Amacrine cells spanning the lobula and medulla, mostly new types. It also includes CT1 is a single giant GABAergic cell per optic lobe with compartments in both, providing local feedback in the motion pathway.'},
  'Medulla Lobula Lobula Plate Amacrine': {ab:'Am1', where:'Amacrine · medulla, lobula and lobula plate', role:'One very large GABAergic cell per optic lobe spanning all three neuropils; its strongest inputs are back-to-front motion cells (T5b, T4b).'}
};

const TYPEINFO = {
  'R1-6':'Outer photoreceptors: broad-spectrum, drive motion and achromatic vision via L1–L3.',
  'R7':'Inner photoreceptor, UV-sensitive; drives Dm8 and Tm5a/b for colour vision.',
  'R8':'Inner photoreceptor, blue/green-sensitive; drives Tm5c, Tm20, Mi15 and Dm2.',
  'L1':'An OFF cell, but glutamatergic (inhibitory), so its effect downstream is ON-like; the authors assign it to the ON channel.',
  'L2':'Main OFF-channel relay; its biggest outputs are Tm1 and Tm2.',
  'L3':'Sustained luminance signal; also a strong input to colour types Tm5c and Tm20, and to Tm9.',
  'L4':'OFF channel; links neighbouring columns.',
  'L5':'ON channel; receives its input in the medulla rather than from photoreceptors.',
  'C2':'Inhibitory feedback from medulla to lamina; top outputs are L cells.',
  'C3':'Inhibitory feedback from medulla to lamina.',
  'Lawf2':'Feedback to the ON channel (L5, C2, C3); strongest output is Lai.',
  'Mi1':'Main ON relay; the dominant input to T4 and a hub with many postsynaptic types.',
  'Mi4':'Inhibitory (GABA) input to T4 that helps make it direction-selective.',
  'Mi9':'Glutamatergic input to T4 that helps make it direction-selective.',
  'Mi15':'Receives R8 input; may belong to the colour system.',
  'Tm1':'OFF input to T5.', 'Tm2':'OFF input to T5.', 'Tm4':'OFF input to T5.', 'Tm9':'OFF input to T5; also gets L3 input.',
  'Tm3':'ON input to T4.',
  'Tm5a':'Colour: receives R7 and Dm8a input (UV).', 'Tm5b':'Colour: receives R7 and Dm8b input (UV).',
  'Tm5c':'Colour: receives R8 and strong L3 input.',
  'Tm5d':'New colour type; indirect R7 input via Tm5b and Dm8a.', 'Tm5e':'New colour type; indirect R8 input via Tm5c.', 'Tm5f':'New colour type; indirect R8 input via Tm20.',
  'Tm20':'Colour: receives R8 and strong L3 input, much like Tm5c.',
  'Tm21':'Also known as Tm6.',
  'Dm8a':'R7 target that synapses selectively onto Tm5a.', 'Dm8b':'R7 target that synapses selectively onto Tm5b.',
  'Dm3p':'Predicted orientation-selective (form vision).', 'Dm3q':'Predicted orientation-selective (form vision).', 'Dm3v':'Predicted orientation-selective (form vision).',
  'TmY4':'Predicted orientation-selective (form vision).', 'TmY9q':'Predicted orientation-selective (form vision).', 'TmY9q⊥':'Predicted orientation-selective (form vision).',
  'T4a':'ON motion, prefers front-to-back.', 'T4b':'ON motion, prefers back-to-front.', 'T4c':'ON motion, prefers upward.', 'T4d':'ON motion, prefers downward.',
  'T5a':'OFF motion, prefers front-to-back.', 'T5b':'OFF motion, prefers back-to-front.', 'T5c':'OFF motion, prefers upward.', 'T5d':'OFF motion, prefers downward.',
  'T2':'Activated by small objects.', 'T2a':'Activated by small objects.', 'T3':'Activated by small objects.',
  'CT1':'Single giant GABAergic cell per optic lobe; inhibitory feedback in the motion pathway.',
  'Li14':'Strongest input T5a; strongest outputs T5a–d.',
  'LPi07':'The one LPi type that gets input from two directions (T4/T5 c and d).',
  'Tlp4':'Similar connectivity to Y11 but no medulla arbour by definition.'
};

// The authors' repo labels 13 connectivity clusters plus three singletons. Their numbers differ
// from the 16 clusters named in the paper's text, so subsystem labels here are matched by membership.
const CLUINFO = {
  'Cluster1':'colour (Tm5/Tm20 group)', 'Cluster2':'form vision (predicted orientation-selective)', 'Cluster3':'',
  'Cluster4':'polarization (likely)', 'Cluster5':'luminance (likely)', 'Cluster6':'colour (R7/R8 targets)',
  'Cluster7':'object (with T2/T3)', 'Cluster8':'OFF channel', 'Cluster9':'ON channel', 'Cluster10':'',
  'Cluster11':'motion (lobula plate)', 'Cluster12':'motion (T4/T5)', 'Cluster13':'lamina (R1–6 group)',
  'L3':'luminance', 'Lat':'colour', 'Lawf2':'ON-channel feedback', 'Photoreceptors':''
};
const NTSIGN = {ACH:'excitatory', GABA:'inhibitory', GLUT:'usually inhibitory', DA:'modulatory'};
const FAMORDER = ['Photoreceptors','Lamina Monopolar','Centrifugal','Lamina Wide Field','Lamina Intrinsic','Lamina Tangential','T1 Neuron',
  'Medulla Intrinsic','Transmedullary','Transmedullary Y','Distal Medulla','Distal Medulla Dorsal Rim Area','Serpentine Medulla','Proximal Medulla',
  'T2 Neuron','T3 Neuron','T4 Neuron','T5 Neuron','Lobula Intrinsic','Lobula Plate Intrinsic','Translobula Plate','Y Neuron',
  'Medulla Lobula Tangential','Lobula Medulla Tangential','Proximal Distal Medulla Tangential','Lobula Lobula Plate Tangential',
  'Lobula Medulla Amacrine','Medulla Lobula Lobula Plate Amacrine'];
