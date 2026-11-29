const fs = require('path');
const { core, modules, slug } = require('./buildCourses.cjs');

// Hand-authored detail for flagship template course
const DETAIL = {
  'Genome Annotation': {
    syllabus: [
      ['Week 1', 'Sequencing & Formats', ['FASTQ and FASTA formats', 'Sequencing platforms (Illumina, Nanopore, PacBio)', 'Data preprocessing and quality control']],
      ['Week 2', 'Genome Assembly', ['Assembly strategies (de novo vs reference-guided)', 'Contigs and scaffolds', 'Assembly quality metrics (N50, BUSCO)']],
      ['Week 2', 'Annotation', ['Structural annotation', 'Gene prediction (Prodigal, AUGUSTUS)', 'Functional annotation']],
      ['Week 2', 'Advanced Analysis', ['BLAST and InterProScan', 'KEGG pathway mapping', 'Variant calling', 'GFF3 and VCF formats']],
    ],
    outcomes: ['Perform genome assembly from raw reads', 'Carry out structural and functional annotation', 'Work confidently with GFF3, VCF and related formats', 'Analyze variants and pan-genomes'],
    prerequisites: ['Bioinformatics fundamentals', 'Command-line basics'],
    instructor: { name: 'Ms. Nimra Hanif', role: 'Lead Bioinformatics Researcher', bio: 'Specialises in genome annotation and comparative genomics, with 4–5 years of research experience.' },
  },
};

const DEFAULT_INSTRUCTOR = { name: 'BioNexam Expert Team', role: 'Bioinformatics Faculty', bio: 'A team of researchers and mentors delivering hands-on, project-based training drawn from real research workflows.' };

// Topic banks keyed by keyword found in the title — each entry is [moduleTitle, [topics...]]
const BANK = [
  [/transcriptom|rna.?seq|expression/i, [
    ['Experimental design & QC', ['Replicates and batch effects', 'FastQC and MultiQC reports', 'Adapter trimming with fastp']],
    ['Alignment & quantification', ['HISAT2 and STAR alignment', 'Salmon transcript quantification', 'Building count matrices with featureCounts']],
    ['Differential expression', ['DESeq2 and edgeR in R', 'Normalisation and dispersion estimation', 'Volcano and MA plots']],
    ['Functional interpretation', ['GO and KEGG enrichment', 'Gene-set enrichment analysis (GSEA)', 'Heatmaps and clustering']],
  ]],
  [/vaccine|immunoinform/i, [
    ['Antigen & epitope discovery', ['Target antigen selection', 'B-cell epitope prediction', 'MHC-I and MHC-II T-cell epitope prediction']],
    ['Construct design', ['Epitope screening (antigenicity, allergenicity, toxicity)', 'Linkers and adjuvants', 'Multi-epitope construct assembly']],
    ['Validation', ['Structure modelling of the construct', 'Molecular docking with immune receptors (TLR)', 'In-silico immune simulation']],
  ]],
  [/convolutional|cnn/i, [
    ['Deep learning foundations', ['Tensors and the training loop', 'Loss functions and optimisers', 'Working in PyTorch / TensorFlow']],
    ['CNN architecture', ['Convolution, pooling and feature maps', 'Encoding biological sequences and images', 'Regularisation and dropout']],
    ['Applied project', ['Building a CNN classifier for biological data', 'Training, validation and metrics', 'Interpreting model predictions']],
  ]],
  [/neural network|\bann\b/i, [
    ['Machine learning basics', ['Features, labels and splits', 'Overfitting and cross-validation', 'Evaluation metrics']],
    ['Building ANNs', ['Perceptrons and activation functions', 'Backpropagation and gradient descent', 'Implementing an ANN in Python']],
    ['Bioinformatics application', ['Preparing a biological dataset', 'Training and tuning the model', 'Reporting results']],
  ]],
  [/machine learning/i, [
    ['Foundations', ['Supervised vs unsupervised learning', 'Feature engineering for omics data', 'Train/test splits and leakage']],
    ['Core algorithms', ['Regression and classification', 'Random forests and SVMs', 'Clustering and dimensionality reduction (PCA, t-SNE)']],
    ['Model building', ['scikit-learn pipelines', 'Cross-validation and hyper-parameter tuning', 'ROC, precision and recall']],
    ['Capstone', ['End-to-end ML project on a real dataset', 'Model interpretation', 'Reproducible reporting']],
  ]],
  [/molecular dynamics|md simulation|gromacs|amber/i, [
    ['System preparation', ['Protein and ligand topology', 'Force fields (AMBER, CHARMM)', 'Solvation and ion placement']],
    ['Running simulations', ['Energy minimisation', 'Equilibration (NVT, NPT)', 'Production MD runs']],
    ['Trajectory analysis', ['RMSD, RMSF and radius of gyration', 'Hydrogen bonds and interactions', 'Visualisation in VMD / PyMOL']],
  ]],
  [/docking|virtual screening/i, [
    ['Preparation', ['Protein structure retrieval and cleanup', 'Active-site detection', 'Ligand library preparation']],
    ['Docking & screening', ['AutoDock Vina, PyRx and SwissDock', 'Scoring functions and binding affinity', 'High-throughput virtual screening']],
    ['Interpretation', ['Pose and interaction analysis', 'Visualising complexes', 'Shortlisting candidate hits']],
  ]],
  [/drug design/i, [
    ['Targets & ligands', ['Retrieving structures from PDB', 'Protein preparation', 'Ligand libraries from PubChem and ZINC']],
    ['Design & docking', ['Structure-based drug design', 'Docking with AutoDock Vina / PyRx', 'Scoring and pose analysis']],
    ['Drug-likeness', ['Lipinski rules and SwissADME', 'ADMET prediction', 'Case study: lead selection']],
  ]],
  [/crispr/i, [
    ['CRISPR foundations', ['Cas systems and PAM requirements', 'Guide RNA design principles', 'Target site selection']],
    ['In-silico design', ['Designing gRNAs with CRISPOR / CHOPCHOP', 'Off-target prediction and scoring', 'Validation strategies']],
  ]],
  [/antibod/i, [
    ['Antibody structure', ['Variable and constant domains', 'CDR loops and numbering schemes', 'Retrieving antibody structures']],
    ['Modelling & engineering', ['Homology modelling of antibodies', 'Antigen–antibody docking', 'Affinity maturation in silico']],
    ['Humanization', ['CDR grafting', 'Framework selection and back-mutations', 'Immunogenicity assessment']],
  ]],
  [/metagenom/i, [
    ['Study design & QC', ['Amplicon vs shotgun metagenomics', 'Read quality control', 'Host read removal']],
    ['Taxonomic profiling', ['16S analysis with QIIME2', 'Kraken2 and MetaPhlAn', 'Diversity metrics (alpha, beta)']],
    ['Functional profiling', ['Gene prediction from metagenomes', 'Pathway reconstruction (HUMAnN)', 'Visualising community function']],
  ]],
  [/proteomic/i, [
    ['Proteomics basics', ['Mass spectrometry workflows', 'Spectra and peptide identification', 'FASTA databases and search engines']],
    ['Quantification', ['Label-free and labelled quantification', 'Normalisation and missing values', 'MaxQuant and Perseus']],
    ['Interpretation', ['Differential protein abundance', 'Enrichment and pathway analysis', 'Reporting proteomics results']],
  ]],
  [/epigenom|methylation/i, [
    ['Epigenetics foundations', ['DNA methylation and chromatin', 'Bisulfite sequencing principles', 'Array vs sequencing data']],
    ['Methylation analysis', ['Processing bisulfite reads (Bismark)', 'Differentially methylated regions', 'Annotation and visualisation']],
  ]],
  [/structural bioinformatics|protein structure|characteriz/i, [
    ['Protein structure', ['Levels of protein structure', 'PDB files and visualisation', 'Secondary-structure assignment']],
    ['Modelling & validation', ['Homology modelling (SWISS-MODEL, MODELLER)', 'AlphaFold predictions', 'Model validation (Ramachandran, QMEAN)']],
  ]],
  [/comparative genomic|phylogen/i, [
    ['Comparative genomics', ['Orthology and paralogy', 'Whole-genome alignment', 'Synteny analysis']],
    ['Phylogenetics', ['Multiple sequence alignment', 'Tree building (ML, Bayesian)', 'Visualising trees in iTOL and MEGA']],
  ]],
  [/systems biology|pathway|network pharma/i, [
    ['Networks & pathways', ['Biological network types', 'Pathway databases (KEGG, Reactome)', 'Building interaction networks (STRING)']],
    ['Modelling', ['Compound–target–disease networks', 'Enrichment and hub analysis', 'Visualisation in Cytoscape']],
  ]],
  [/cheminform|descriptor|conjugate/i, [
    ['Molecular representation', ['SMILES and molecular formats', 'Molecular descriptors and fingerprints', 'RDKit basics']],
    ['Analysis', ['Similarity and clustering', 'QSAR concepts', 'Property and ADMET prediction']],
  ]],
  [/dft|quantum/i, [
    ['Quantum chemistry basics', ['Schrödinger equation and approximations', 'Basis sets and functionals', 'Setting up DFT calculations']],
    ['Applied DFT', ['Geometry optimisation', 'Energy and property calculation', 'Interpreting electronic structure']],
  ]],
  [/mathematical modeling|modeling in/i, [
    ['Modelling foundations', ['Differential equations in biology', 'Deterministic vs stochastic models', 'Parameter estimation']],
    ['Applied modelling', ['Population and kinetic models', 'Simulation in MATLAB / Python', 'Model fitting and validation']],
  ]],
  [/nanoinform/i, [
    ['Foundations', ['Nanomaterial databases and ontologies', 'Descriptors for nanoparticles', 'Data curation']],
    ['Modelling', ['Nano-QSAR modelling', 'Nanoparticle–biomolecule docking', 'Toxicity and safety prediction']],
  ]],
  [/secondary metabolite/i, [
    ['Biosynthesis', ['Secondary metabolite classes', 'Biosynthetic gene clusters', 'antiSMASH analysis']],
    ['Drug potential', ['Structure retrieval and modelling', 'Drug-likeness of metabolites', 'Docking against targets']],
  ]],
  [/primer/i, [
    ['Primer design', ['PCR principles and primer rules', 'Tm, GC content and specificity', 'Primer-BLAST and Primer3']],
  ]],
  [/pipeline/i, [
    ['Workflow engineering', ['Reproducible pipelines', 'Bash, Snakemake and Nextflow', 'Managing environments with Conda']],
    ['Automation', ['Chaining bioinformatics tools', 'Parameterising and testing pipelines', 'Scaling and documentation']],
  ]],
  [/wgs|ngs|genome|mutational|sequencing/i, [
    ['Reads & QC', ['Sequencing data formats', 'Quality control and trimming', 'Read alignment (BWA, Bowtie2)']],
    ['Variant analysis', ['Variant calling (GATK, bcftools)', 'Filtering and annotation', 'Interpreting SNPs and indels']],
    ['Reporting', ['Working with VCF files', 'Visualising variants (IGV)', 'Summarising findings']],
  ]],
];

const GENERIC = [
  ['Foundations', ['Core concepts and terminology', 'Essential databases and tools', 'Setting up the working environment']],
  ['Hands-on workflow', ['Step-by-step analysis walkthrough', 'Interpreting and validating results', 'Common pitfalls and best practice']],
  ['Project & reporting', ['Applying the workflow to a real dataset', 'Producing publication-ready outputs', 'Documenting and sharing results']],
];

function pickBank(title) {
  for (const [re, bank] of BANK) if (re.test(title)) return bank;
  return GENERIC;
}

function buildSyllabus(title, weeks) {
  const bank = pickBank(title);
  const out = [];
  for (let i = 0; i < Math.max(weeks, bank.length) && i < Math.max(bank.length, 1); i++) {
    const b = bank[i % bank.length];
    const label = weeks <= 1 ? 'Module' : `Week ${Math.min(i + 1, weeks)}`;
    out.push([label, b[0], b[1]]);
  }
  return out;
}

function buildOutcomes(title) {
  const b = pickBank(title);
  return b.map((m) => `Gain practical skill in ${m[0].toLowerCase()}`).slice(0, 4);
}

function make([title, level, weeks, students, rating, pkr, tags], track) {
  const s = slug(title);
  const d = DETAIL[title];
  return {
    slug: s,
    title,
    level,
    track,
    weeks,
    durationLabel: weeks <= 1 ? '1 week' : `${weeks} weeks`,
    students,
    rating,
    pricePKR: pkr,
    isNew: students === 0,
    tags: tags || ['Certification'],
    description: d ? d.description || descFor(title) : descFor(title),
    syllabus: (d && d.syllabus) || buildSyllabus(title, weeks),
    outcomes: (d && d.outcomes) || buildOutcomes(title),
    prerequisites: (d && d.prerequisites) || ['Interest in computational biology', 'Basic computer literacy'],
    instructor: (d && d.instructor) || DEFAULT_INSTRUCTOR,
  };
}

function descFor(title) {
  return `A focused, hands-on ${title} training built from real research workflows, with guided practice, projects and a certificate on completion.`;
}

const coreCourses = core.map((c) => make(c, 'Core Courses'));
const moduleCourses = modules.map(([title, level, weeks, pkr, blurb]) =>
  make([title, level, weeks, 0, 0, pkr, undefined], 'Short Modules'),
);
// attach module blurb as description
modules.forEach(([title, , , , blurb], i) => { moduleCourses[i].description = `${blurb.charAt(0).toUpperCase()}${blurb.slice(1)} — a short, practical module with a certificate on completion.`; });

const all = [...coreCourses, ...moduleCourses];
require('fs').writeFileSync(__dirname + '/courses.json', JSON.stringify(all, null, 2));
console.log('courses:', all.length, '| core:', coreCourses.length, '| modules:', moduleCourses.length);
