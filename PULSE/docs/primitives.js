const primitives = [
 {
  "id": "variant.annotate_vep_v2",
  "title": "Variant effect annotation",
  "desc": "Use VEP to map variants to transcripts and predicted consequences.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP021": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "transcriptomics.sample_feature_alignment_v1",
  "title": "Sample and feature alignment",
  "desc": "Match sample and feature identifiers across expression tables.",
  "f": "transcriptomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "shared_transcriptomics_intake_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP068": [
    "required",
    "required_by_routes"
   ],
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "py_cross_dataset_label_transfer",
  "title": "Cell label transfer",
  "desc": "Map cell identities from a labeled reference to a query dataset.",
  "f": "singlecell",
  "art": "cells",
  "status": "",
  "kind": "",
  "links": {
   "SP033": [
    "required",
    "preferred"
   ]
  },
  "roles": []
 },
 {
  "id": "multiomics.matched_measurement_association_v1",
  "title": "Matched feature association",
  "desc": "Compare measurements across assays using matched participants.",
  "f": "multiomics",
  "art": "layers",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP092": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "supplied_tabular_evidence"
  ]
 },
 {
  "id": "grn.infer_genie3_v2",
  "title": "GENIE3 inference",
  "desc": "Estimate regulator–target links with tree-based models.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_OPTIONAL_BACKEND_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP008": [
    "required_by_routes",
    "optional"
   ]
  },
  "roles": []
 },
 {
  "id": "py_trajectory_pseudotime",
  "title": "Cell pseudotime",
  "desc": "Order cells along an inferred trajectory.",
  "f": "singlecell",
  "art": "dots",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "rna.bulk_counts_deseq2_v1",
  "title": "DESeq2 expression testing",
  "desc": "Test bulk RNA-seq count differences between conditions.",
  "f": "transcriptomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "genomics.allele_harmonizer_v2",
  "title": "Allele harmonization",
  "desc": "Align effect alleles across studies and track changes in sign.",
  "f": "genomics",
  "art": "dna",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "multiomics.supplied_multiassay_directional_consensus_v1",
  "title": "Directional consensus",
  "desc": "Find features that change in the same direction across assays.",
  "f": "multiomics",
  "art": "layers",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP087": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "supplied_tabular_evidence"
  ]
 },
 {
  "id": "py_pathway_activity_scoring",
  "title": "Pathway activity",
  "desc": "Score biological pathways across single cells.",
  "f": "singlecell",
  "art": "cells",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.sample_id_aligner_v2",
  "title": "Sample ID alignment",
  "desc": "Match sample identifiers across genomic data tables.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "motif.scan_fimo_v2",
  "title": "FIMO motif scan",
  "desc": "Locate sequence matches to a collection of DNA motifs.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP013": [
    "required",
    "required_by_routes"
   ],
   "SP012": [
    "required",
    "required_by_routes"
   ],
   "SP009": [
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.wgcna_module_detection_v1",
  "title": "WGCNA module detection",
  "desc": "Group genes with similar expression profiles into modules.",
  "f": "transcriptomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP068": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "gwas.map_locus_gene_v2",
  "title": "Locus-to-gene mapping",
  "desc": "Associate candidate genes with genomic loci.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "multiomics.longitudinal_measurement_change_v1",
  "title": "Paired change",
  "desc": "Measure change over time in repeated observations from the same subject.",
  "f": "multiomics",
  "art": "bars",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP091": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "supplied_tabular_evidence"
  ]
 },
 {
  "id": "py_nmf_composition",
  "title": "Composition factors",
  "desc": "Decompose cell proportions into nonnegative factors.",
  "f": "singlecell",
  "art": "bars",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "rna.bulk_counts_edger_ql_v1",
  "title": "edgeR expression testing",
  "desc": "Use quasi-likelihood tests to compare bulk RNA counts.",
  "f": "transcriptomics",
  "art": "cells",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "prs.optional_association_v2",
  "title": "Score association",
  "desc": "Assess a supplied outcome in relation to polygenic scores.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "chromatin.aggregate_peak_gene_links_v2",
  "title": "Peak–gene evidence",
  "desc": "Combine evidence for links between accessible regions and genes.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP002": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.annotate_promoters_genes_v2",
  "title": "Promoter annotation",
  "desc": "Label peak overlaps with promoters and gene regions.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP014": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.annotate_regulatory_elements_v2",
  "title": "Regulatory element annotation",
  "desc": "Identify regulatory elements that overlap a set of peaks.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP014": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.diff_access_consensus_v2",
  "title": "Accessibility consensus",
  "desc": "Compare calls of differential accessibility across methods.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP001": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.diff_access_deseq2_v2",
  "title": "DESeq2 peak testing",
  "desc": "Test peak count differences between groups with DESeq2.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP001": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.diff_access_edger_ql_v2",
  "title": "edgeR peak testing",
  "desc": "Apply a quasi-likelihood test to peak count data.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP001": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.diff_access_limma_voom_optional_v2",
  "title": "Voom peak testing",
  "desc": "Model accessibility changes with limma and voom weights.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP001": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.link_coaccessibility_v2",
  "title": "Co-accessibility links",
  "desc": "Assess links between regions with correlated accessibility.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP002": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.link_contacts_v2",
  "title": "Contact-based links",
  "desc": "Use chromatin contacts to connect peaks to candidate genes.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP002": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.link_correlation_v2",
  "title": "Correlation-based links",
  "desc": "Compare variation in peak accessibility and gene expression.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP002": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.link_distance_v2",
  "title": "Distance-based links",
  "desc": "Associate peaks with genes by genomic distance.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP002": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.load_peaks_v2",
  "title": "Peak import",
  "desc": "Read peak intervals for downstream chromatin analyses.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP014": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.optional_motif_annotation_v2",
  "title": "Motif annotation",
  "desc": "Associate accessible regions with sequence motifs.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP014": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "chromatin.prepare_count_design_v2",
  "title": "Peak count design",
  "desc": "Prepare a peak count matrix and the matching study design.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP001": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "coloc.abf_v2",
  "title": "Colocalization by ABF",
  "desc": "Compare association signals using approximate Bayes factors.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP004": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "coloc.posterior_qc_v2",
  "title": "Posterior checks",
  "desc": "Review posterior probabilities from colocalization.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP004": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "coloc.prepare_harmonized_locus_v2",
  "title": "Locus harmonization",
  "desc": "Align variant records across two association datasets.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP004": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "coloc.susie_v2",
  "title": "SuSiE colocalization",
  "desc": "Assess shared association signals with SuSiE.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP004": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "finemap.compare_methods_v2",
  "title": "Fine-mapping comparison",
  "desc": "Compare variant support across fine-mapping methods.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "finemap.finemap_optional_v2",
  "title": "FINEMAP analysis",
  "desc": "Evaluate a locus using the optional FINEMAP backend.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "finemap.prepare_locus_v2",
  "title": "Locus preparation",
  "desc": "Organize variant evidence within a defined locus.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "finemap.susie_rss_v2",
  "title": "SuSiE with summary data",
  "desc": "Estimate variant support from summary statistics and LD.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "finemap.wakefield_abf_v2",
  "title": "Wakefield Bayes factors",
  "desc": "Summarize association evidence with approximate Bayes factors.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.biological_role_resolver_v2",
  "title": "Biological role assignment",
  "desc": "Identify the biological role of each input from available evidence.",
  "f": "genomics",
  "art": "dna",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.bootstrap_stability_v2",
  "title": "Bootstrap stability",
  "desc": "Assess how estimates change when observations are resampled.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.capability_manifest_v2",
  "title": "Input capabilities",
  "desc": "Record which analyses the supplied evidence can support.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.chromosome_normalizer_v2",
  "title": "Chromosome naming",
  "desc": "Standardize chromosome identifiers before matching records.",
  "f": "genomics",
  "art": "layers",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.claim_scope_verifier_v2",
  "title": "Claim scope review",
  "desc": "Check whether proposed conclusions follow from the available evidence.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.coordinate_system_normalizer_v2",
  "title": "Coordinate conventions",
  "desc": "Align genomic coordinate conventions before comparing intervals.",
  "f": "genomics",
  "art": "dna",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.ensemble_receipt_v2",
  "title": "Ensemble evidence",
  "desc": "Record the methods and evidence used to combine results.",
  "f": "genomics",
  "art": "dna",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.format_detector_v2",
  "title": "File format detection",
  "desc": "Identify source formats before choosing a reader.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.gene_id_mapper_v2",
  "title": "Gene identifier mapping",
  "desc": "Match identifiers across gene annotation systems.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.global_authorizer_v2",
  "title": "Release authorization",
  "desc": "Check whether workflow evidence satisfies the release policy.",
  "f": "genomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.hash_lineage_v2",
  "title": "File lineage",
  "desc": "Trace derived files back to their source digests.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.input_inventory_v2",
  "title": "Genomic input inventory",
  "desc": "List the supplied resources and their observed properties.",
  "f": "genomics",
  "art": "dna",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.interval_overlap_v2",
  "title": "Interval overlap",
  "desc": "Find genomic intervals that intersect across two collections.",
  "f": "genomics",
  "art": "dna",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.ld_loader_validator_v2",
  "title": "LD reference validation",
  "desc": "Check linkage disequilibrium data before using it for a locus.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.matrix_qc_orientation_v2",
  "title": "Matrix orientation",
  "desc": "Identify which matrix axis contains samples and check its structure.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.method_concordance_v2",
  "title": "Method concordance",
  "desc": "Compare direction, rank and overlap across methods.",
  "f": "genomics",
  "art": "layers",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.method_receipt_v2",
  "title": "Method evidence",
  "desc": "Record which method ran and which inputs it used.",
  "f": "genomics",
  "art": "bars",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.motif_resource_loader_v2",
  "title": "Motif resource import",
  "desc": "Read a supplied motif collection for analysis.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.multiple_testing_v2",
  "title": "Multiple testing",
  "desc": "Adjust statistical evidence for a family of comparisons.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.no_fabrication_guard_v2",
  "title": "Source evidence check",
  "desc": "Flag unsupported data or results in a proposed analysis.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.output_contract_verifier_v2",
  "title": "Output contract check",
  "desc": "Check that result artifacts satisfy their declared structure.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.palindromic_allele_guard_v2",
  "title": "Palindromic allele check",
  "desc": "Flag ambiguous strand orientation during allele matching.",
  "f": "genomics",
  "art": "layers",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.rank_ensemble_v2",
  "title": "Ensemble ranking",
  "desc": "Combine rankings from multiple methods.",
  "f": "genomics",
  "art": "bars",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.rank_normalizer_v2",
  "title": "Rank normalization",
  "desc": "Put rankings on comparable scales.",
  "f": "genomics",
  "art": "dna",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.recipe_engine_v2",
  "title": "Analysis recipe selection",
  "desc": "Resolve the analytical steps allowed by the supplied evidence.",
  "f": "genomics",
  "art": "dna",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.recovery_adjudicator_v2",
  "title": "Recovery review",
  "desc": "Review evidence before deciding whether recovery is appropriate.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.reference_allele_validator_v2",
  "title": "Reference allele check",
  "desc": "Compare reported reference alleles with the declared genome.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.resource_compatibility_v2",
  "title": "Resource compatibility",
  "desc": "Check whether references are compatible with the dataset.",
  "f": "genomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.resource_registry_v2",
  "title": "Resource lookup",
  "desc": "Identify available registered reference resources.",
  "f": "genomics",
  "art": "bars",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.route_confusion_guard_v2",
  "title": "Route ambiguity check",
  "desc": "Detect evidence that points to a different analysis route.",
  "f": "genomics",
  "art": "dna",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.sequence_extractor_v2",
  "title": "Sequence extraction",
  "desc": "Retrieve genomic sequences for specified intervals.",
  "f": "genomics",
  "art": "network",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.species_build_guard_v2",
  "title": "Species and build checks",
  "desc": "Check that resources refer to compatible organisms and assemblies.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.stats_core_v2",
  "title": "Statistical utilities",
  "desc": "Apply the shared statistical methods used by genomics workflows.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.table_schema_profiler_v2",
  "title": "Table schema profiling",
  "desc": "Describe column types and structure in an input table.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.tf_motif_mapper_v2",
  "title": "Transcription factor mapping",
  "desc": "Match transcription factors to their corresponding motifs.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_IMPLEMENTATION",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "genomics.variant_normalizer_v2",
  "title": "Variant normalization",
  "desc": "Standardize variant representations before joining datasets.",
  "f": "genomics",
  "art": "dna",
  "status": "CURRENT_G1_FOUNDATION_IMPLEMENTED",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "grn.compute_benchmark_metrics_v2",
  "title": "Network ranking metrics",
  "desc": "Evaluate predicted regulatory edges against a known reference.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP006": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.compute_prior_overlap_v2",
  "title": "Prior overlap",
  "desc": "Measure overlap with an existing regulatory network.",
  "f": "genomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP010": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.consensus_qc_v2",
  "title": "Network consensus checks",
  "desc": "Check the combined ranking of regulatory edges.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP007": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.consensus_rank_v2",
  "title": "Consensus edge ranking",
  "desc": "Produce a common ordering of candidate network edges.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP008": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.define_candidate_universe_v2",
  "title": "Candidate edge definition",
  "desc": "Define the set of potential regulator and target pairs.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP006": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.infer_grnboost2_v2",
  "title": "GRNBoost2 inference",
  "desc": "Use gradient boosting to rank candidate regulatory links.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_OPTIONAL_BACKEND_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP008": [
    "required_by_routes",
    "optional"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.infer_partial_correlation_v2",
  "title": "Partial correlation",
  "desc": "Estimate gene relationships while accounting for other variables.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP008": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.infer_spearman_v2",
  "title": "Spearman correlation",
  "desc": "Use rank correlations to assess gene relationships.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP008": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.load_base_network_v2",
  "title": "Base network import",
  "desc": "Read the starting set of regulatory edges.",
  "f": "genomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP010": [
    "required",
    "required_by_routes"
   ],
   "SP009": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.load_curated_prior_v2",
  "title": "Curated prior import",
  "desc": "Read external knowledge about regulator–target pairs.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP010": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.load_expression_v2",
  "title": "Expression import",
  "desc": "Read expression data for network inference.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP008": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.load_gold_edges_v2",
  "title": "Reference edge import",
  "desc": "Load known interactions for network evaluation.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP006": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.load_member_networks_v2",
  "title": "Network collection import",
  "desc": "Read multiple networks for a consensus analysis.",
  "f": "genomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP007": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.load_ranked_edges_v2",
  "title": "Ranked edge import",
  "desc": "Read predicted interactions and their ordering.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP006": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.load_tf_list_v2",
  "title": "Regulator list import",
  "desc": "Read a supplied list of transcription factors.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP008": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.map_promoter_peak_to_target_v2",
  "title": "Promoter peak mapping",
  "desc": "Connect promoter peaks to their candidate target genes.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP009": [
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.motif_rank_integration_v2",
  "title": "Motif-informed ranking",
  "desc": "Update edge ranks using motif evidence.",
  "f": "genomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP009": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.normalize_member_ranks_v2",
  "title": "Network rank scaling",
  "desc": "Make edge rankings comparable across member networks.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP007": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.prior_rank_integration_v2",
  "title": "Prior-informed ranking",
  "desc": "Combine edge rankings with prior regulatory knowledge.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP010": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.robust_rank_aggregation_v2",
  "title": "Robust rank aggregation",
  "desc": "Identify regulatory edges ranked consistently across networks.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP007": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.standardize_edges_v2",
  "title": "Edge standardization",
  "desc": "Align regulator and target identifiers across networks.",
  "f": "genomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP008": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.validate_base_network_receipt_v1",
  "title": "Network provenance check",
  "desc": "Verify the recorded source of the starting network.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_guard_primitive",
  "links": {
   "SP010": [
    "required",
    "required_by_routes"
   ],
   "SP009": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.validate_prior_independence_v1",
  "title": "Prior independence check",
  "desc": "Check whether prior evidence is independent of the evaluation data.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_guard_primitive",
  "links": {
   "SP010": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "grn.weighted_borda_v2",
  "title": "Weighted Borda ranking",
  "desc": "Combine edge rankings with a weight for each contributing network.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP007": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "gwas.clump_plink2_v2",
  "title": "PLINK 2 clumping",
  "desc": "Group associated variants by linkage disequilibrium.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "gwas.define_ld_loci_v2",
  "title": "LD locus definition",
  "desc": "Define association regions using linkage disequilibrium.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "gwas.load_summary_v2",
  "title": "GWAS summary import",
  "desc": "Read variant association statistics for locus analysis.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "gwas.rank_loci_genes_v2",
  "title": "Locus ranking",
  "desc": "Prioritize associated loci and their candidate genes.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "motif.compute_ref_alt_delta_v2",
  "title": "Allelic motif difference",
  "desc": "Compare motif scores between reference and alternate alleles.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP012": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.compute_within_tf_support_v1",
  "title": "Within-factor motif support",
  "desc": "Compare motif evidence for the same transcription factor.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP009": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.construct_allele_sequences_v2",
  "title": "Allele sequence preparation",
  "desc": "Prepare the sequence context for each reported allele.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP012": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.enrichment_ame_v2",
  "title": "AME enrichment",
  "desc": "Assess motif enrichment with AME.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP013": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.enrichment_logistic_v2",
  "title": "Logistic motif enrichment",
  "desc": "Use a logistic model to assess motif enrichment.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP013": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.enrichment_qc_v2",
  "title": "Motif enrichment checks",
  "desc": "Review the validity of a motif enrichment analysis.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP013": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.load_jaspar_meme_v1",
  "title": "JASPAR motif import",
  "desc": "Read a JASPAR motif collection in MEME format.",
  "f": "genomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP009": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.load_promoter_fasta_v1",
  "title": "Promoter sequence import",
  "desc": "Load promoter sequences from FASTA records.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP009": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.load_verified_grn_support_v2",
  "title": "Network evidence import",
  "desc": "Read verified regulatory network evidence for motif analysis.",
  "f": "genomics",
  "art": "layers",
  "status": "EXECUTABLE_RESOURCE_GATED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP009": [
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.map_tf_to_single_motifs_v1",
  "title": "Factor-to-motif matching",
  "desc": "Resolve transcription factors to individual motif records.",
  "f": "genomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP009": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.prepare_matched_background_v2",
  "title": "Matched background",
  "desc": "Prepare a comparison set for motif enrichment.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP013": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.scan_independent_pwm_v2",
  "title": "Independent matrix scan",
  "desc": "Check motif matches with a position weight matrix.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP012": [
    "required",
    "required_by_routes"
   ],
   "SP009": [
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "motif.scan_promoters_both_strands_v1",
  "title": "Two-strand promoter scan",
  "desc": "Look for motif matches on both strands of promoter sequences.",
  "f": "genomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "route_scientific_primitive",
  "links": {
   "SP009": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "multiomics.grouped_result_concordance_v1",
  "title": "Grouped effect agreement",
  "desc": "Compare reported effects across groups within each stratum.",
  "f": "multiomics",
  "art": "layers",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP090": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "supplied_tabular_evidence"
  ]
 },
 {
  "id": "multiomics.shared_variant_trait_association_v1",
  "title": "Shared variant matching",
  "desc": "Find identical variants reported for multiple traits.",
  "f": "multiomics",
  "art": "dna",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP093": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "supplied_tabular_evidence"
  ]
 },
 {
  "id": "multiomics.supplied_contextual_evidence_intersection_v1",
  "title": "Evidence intersection",
  "desc": "Join supplied evidence on explicit identifiers and conditions.",
  "f": "multiomics",
  "art": "network",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP088": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "supplied_tabular_evidence"
  ]
 },
 {
  "id": "multiomics.supplied_statistical_comparison_v1",
  "title": "Statistical comparisons",
  "desc": "Compare supplied effects and significance across contrasts.",
  "f": "multiomics",
  "art": "layers",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP089": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "supplied_tabular_evidence"
  ]
 },
 {
  "id": "prs.audit_ancestry_covariates_v2",
  "title": "Ancestry covariate audit",
  "desc": "Review available ancestry covariates for a polygenic score analysis.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "prs.audit_distribution_v2",
  "title": "Score distribution audit",
  "desc": "Inspect variation in polygenic scores across participants.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "prs.audit_matching_v2",
  "title": "Variant matching audit",
  "desc": "Account for matched and missing variants in a score.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "prs.load_weights_v2",
  "title": "Score weight import",
  "desc": "Read variants and their weights for polygenic scoring.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "prs.match_alleles_v2",
  "title": "Score allele matching",
  "desc": "Align genotype alleles to the reported scoring alleles.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "prs.score_plink2_v2",
  "title": "PLINK 2 scoring",
  "desc": "Combine genotypes and weights into per-person scores.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "prs.score_qc_v2",
  "title": "Polygenic score checks",
  "desc": "Review score inputs and calculated results for consistency.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "py_cell_state_program_scoring",
  "title": "Cell state scoring",
  "desc": "Score a gene expression program in each cell.",
  "f": "singlecell",
  "art": "dna",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "py_doublet_ambient_qc",
  "title": "Doublet and ambient RNA checks",
  "desc": "Flag possible doublets or contamination in single-cell data.",
  "f": "singlecell",
  "art": "dots",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "py_harmony_batch_integration",
  "title": "Harmony integration",
  "desc": "Account for batch variation in cell embeddings with Harmony.",
  "f": "singlecell",
  "art": "layers",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "py_rna_velocity",
  "title": "RNA velocity",
  "desc": "Estimate cell state transitions from RNA measurements.",
  "f": "singlecell",
  "art": "dna",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "py_rna_velocity_scvelo",
  "title": "scVelo estimation",
  "desc": "Model RNA velocity using the scVelo backend.",
  "f": "singlecell",
  "art": "network",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "py_scanorama_batch_integration",
  "title": "Scanorama integration",
  "desc": "Align single-cell datasets across batches with Scanorama.",
  "f": "singlecell",
  "art": "dots",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "py_scanpy_core",
  "title": "Scanpy utilities",
  "desc": "Use shared Scanpy components for single-cell analysis.",
  "f": "singlecell",
  "art": "layers",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "py_scvi_latent_integration",
  "title": "scVI integration",
  "desc": "Learn a latent representation of cells across batches.",
  "f": "singlecell",
  "art": "bars",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "qtl.integrate_coloc_v2",
  "title": "Colocalization evidence",
  "desc": "Include shared association signals in gene prioritization.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "qtl.integrate_finemapping_v2",
  "title": "Fine-mapping evidence",
  "desc": "Include variant-level support when ranking genes.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "qtl.integrate_tissue_context_v2",
  "title": "Tissue context",
  "desc": "Relate molecular QTL evidence to tissue annotations.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "qtl.load_gene_links_v2",
  "title": "QTL gene links",
  "desc": "Read links between molecular associations and genes.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "qtl.rank_genes_v2",
  "title": "QTL gene ranking",
  "desc": "Rank genes using molecular and trait evidence.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": []
 },
 {
  "id": "r_archr_chromatin",
  "title": "ArchR chromatin analysis",
  "desc": "Use ArchR for single-cell chromatin data.",
  "f": "singlecell",
  "art": "cells",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "r_chromatin_motifmatchr_jaspar",
  "title": "JASPAR motif matching",
  "desc": "Match chromatin regions against JASPAR motifs with motifmatchr.",
  "f": "genomics",
  "art": "dna",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "r_seurat_signac_multiome",
  "title": "Seurat and Signac integration",
  "desc": "Combine RNA and chromatin measurements from the same cells.",
  "f": "singlecell",
  "art": "network",
  "status": "",
  "kind": "",
  "links": {},
  "roles": []
 },
 {
  "id": "regulatory.aggregate_burden_v2",
  "title": "Regulatory burden",
  "desc": "Aggregate evidence from multiple regulatory variants.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP019": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.aggregate_gene_links_v2",
  "title": "Gene link aggregation",
  "desc": "Combine regulatory variant links for each gene.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP024": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.annotate_context_v2",
  "title": "Regulatory context",
  "desc": "Annotate variants with their regulatory surroundings.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP020": [
    "required",
    "required_by_routes"
   ],
   "SP069": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.apply_burden_weights_v2",
  "title": "Variant burden weights",
  "desc": "Weight each regulatory variant before aggregation.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP019": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.compute_chromatin_support_v2",
  "title": "Chromatin support",
  "desc": "Assess chromatin evidence for a regulatory variant.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP020": [
    "required",
    "required_by_routes"
   ],
   "SP069": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.compute_conservation_v2",
  "title": "Conservation evidence",
  "desc": "Assess sequence conservation at a variant position.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP020": [
    "required",
    "required_by_routes"
   ],
   "SP069": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.compute_eqtl_support_v2",
  "title": "eQTL support",
  "desc": "Evaluate expression QTL evidence for regulatory variants.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP020": [
    "required",
    "required_by_routes"
   ],
   "SP069": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.compute_motif_support_v2",
  "title": "Motif support",
  "desc": "Evaluate sequence motif evidence for regulatory variants.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP020": [
    "required",
    "required_by_routes"
   ],
   "SP069": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.link_chromatin_contact_v2",
  "title": "Contact evidence",
  "desc": "Link variants to genes using chromatin contact evidence.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP024": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.link_enhancer_gene_v2",
  "title": "Enhancer–gene links",
  "desc": "Connect variants to genes through enhancer annotations.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP024": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.link_eqtl_v2",
  "title": "eQTL gene links",
  "desc": "Use expression associations to connect variants and genes.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP024": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.link_nearest_tss_v2",
  "title": "Nearest start site",
  "desc": "Find the nearest transcription start site for each variant.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP024": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.link_peak_gene_v2",
  "title": "Peak-based gene links",
  "desc": "Use peak–gene relationships to connect variants to targets.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP024": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.optional_group_test_v2",
  "title": "Group burden test",
  "desc": "Compare aggregated variant evidence between groups.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP019": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.rank_variants_v2",
  "title": "Regulatory prioritization",
  "desc": "Rank noncoding variants using their evidence components.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP020": [
    "required",
    "required_by_routes"
   ],
   "SP069": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "regulatory.select_burden_variants_v2",
  "title": "Burden variant selection",
  "desc": "Select eligible variants before calculating a burden score.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP019": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "report.trace_answer_writer_v2",
  "title": "Evidence trace",
  "desc": "Record the relationship between evidence and a proposed answer.",
  "f": "genomics",
  "art": "dna",
  "status": "EXECUTABLE_VERIFIED_G2_CANDIDATE",
  "kind": "shared_framework",
  "links": {},
  "roles": []
 },
 {
  "id": "rna.ase_sample_level_screen_v1",
  "title": "Allelic imbalance",
  "desc": "Screen individual samples for allele-specific expression.",
  "f": "transcriptomics",
  "art": "network",
  "status": "EXECUTABLE_SHADOW_ONLY",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": [
   "counts"
  ]
 },
 {
  "id": "rna.bulk_association_v1",
  "title": "Expression association",
  "desc": "Estimate relationships between expression and measured traits.",
  "f": "transcriptomics",
  "art": "dots",
  "status": "EXECUTABLE_VALIDATION_ONLY",
  "kind": "route_scientific_primitive",
  "links": {
   "SP076": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "typed_bulk_statistics_request"
  ]
 },
 {
  "id": "rna.bulk_clustering_v1",
  "title": "Bulk RNA clustering",
  "desc": "Group samples by similarities in their expression profiles.",
  "f": "transcriptomics",
  "art": "layers",
  "status": "EXECUTABLE_VALIDATION_ONLY",
  "kind": "route_scientific_primitive",
  "links": {
   "SP077": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "typed_bulk_statistics_request"
  ]
 },
 {
  "id": "rna.bulk_counts_limma_voom_v1",
  "title": "Voom expression testing",
  "desc": "Model bulk RNA expression with limma and voom weights.",
  "f": "transcriptomics",
  "art": "dna",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.bulk_de_biovalidation_v1",
  "title": "Biological validation",
  "desc": "Compare expression results with external biological evidence.",
  "f": "transcriptomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.bulk_de_cross_method_consensus_v1",
  "title": "Expression consensus",
  "desc": "Compare differential expression findings across methods.",
  "f": "transcriptomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.cellcomm_paired_donor_v1",
  "title": "Paired donor signaling",
  "desc": "Assess changes in cell communication within donors.",
  "f": "transcriptomics",
  "art": "layers",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP072": [
    "required",
    "scientific",
    "required_by_routes"
   ]
  },
  "roles": [
   "count_matrix",
   "cell_metadata",
   "cell_identifier",
   "sample_identifier",
   "donor_identifier",
   "condition",
   "cell_type_labels",
   "comparison_pair",
   "study_design",
   "count_scale",
   "matrix_orientation",
   "analysis_scope"
  ]
 },
 {
  "id": "rna.cis_eqtl_screen_v1",
  "title": "Cis-eQTL screening",
  "desc": "Screen local genotype associations with gene expression.",
  "f": "transcriptomics",
  "art": "bars",
  "status": "EXECUTABLE_SHADOW_ONLY",
  "kind": "route_scientific_primitive",
  "links": {},
  "roles": [
   "genotype",
   "expression",
   "variants",
   "genes"
  ]
 },
 {
  "id": "rna.cross_assay_state_matrix_v1",
  "title": "Assay state matrix",
  "desc": "Record feature directions and missing observations across assays.",
  "f": "transcriptomics",
  "art": "cells",
  "status": "EXECUTABLE_VALIDATION_ONLY",
  "kind": "route_scientific_primitive",
  "links": {
   "SP086": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "aligned_contrast_results",
   "aligned_contrast_inventory"
  ]
 },
 {
  "id": "rna.gene_set_collection_loader_v1",
  "title": "Gene set import",
  "desc": "Load a collection of gene sets for pathway analysis.",
  "f": "transcriptomics",
  "art": "dna",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.isoform_dtu_v1",
  "title": "Transcript usage",
  "desc": "Compare the relative abundance of isoforms across conditions.",
  "f": "transcriptomics",
  "art": "network",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP073": [
    "required",
    "scientific",
    "required_by_routes"
   ]
  },
  "roles": [
   "transcript_count_matrix",
   "transcript_gene_map",
   "sample_metadata",
   "sample_id_column",
   "condition_column",
   "contrast"
  ]
 },
 {
  "id": "rna.multicontrast_summary_v1",
  "title": "Contrast summary",
  "desc": "Compare expression or enrichment results across contrasts.",
  "f": "transcriptomics",
  "art": "dots",
  "status": "EXECUTABLE_VALIDATION_ONLY",
  "kind": "route_scientific_primitive",
  "links": {
   "SP079": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "typed_bulk_statistics_request"
  ]
 },
 {
  "id": "rna.pathway_fgsea_v1",
  "title": "Ranked pathway enrichment",
  "desc": "Use fgsea to identify pathways enriched in a ranked gene list.",
  "f": "transcriptomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.pathway_multisource_consensus_v1",
  "title": "Pathway agreement",
  "desc": "Compare enrichment findings from multiple resources.",
  "f": "transcriptomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP067": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.pathway_ora_v1",
  "title": "Over-representation testing",
  "desc": "Compare observed gene set overlap with the background expectation.",
  "f": "transcriptomics",
  "art": "cells",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.pseudobulk_paired_edger_v1",
  "title": "Paired pseudobulk testing",
  "desc": "Test paired pseudobulk counts with edgeR.",
  "f": "transcriptomics",
  "art": "dna",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP071": [
    "required",
    "scientific",
    "required_by_routes"
   ]
  },
  "roles": [
   "count_matrix",
   "cell_metadata",
   "cell_identifier",
   "sample_identifier",
   "donor_identifier",
   "condition",
   "cell_type_labels",
   "comparison_pair",
   "study_design",
   "count_scale",
   "matrix_orientation"
  ]
 },
 {
  "id": "rna.ranked_gene_list_builder_v1",
  "title": "Gene list ranking",
  "desc": "Order genes by a supplied statistic for enrichment analysis.",
  "f": "transcriptomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "rna.subject_subgroup_summary_v1",
  "title": "Subgroup summary",
  "desc": "Tabulate participant counts and proportions by subgroup.",
  "f": "transcriptomics",
  "art": "dots",
  "status": "EXECUTABLE_VALIDATION_ONLY",
  "kind": "route_scientific_primitive",
  "links": {
   "SP078": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "typed_bulk_statistics_request"
  ]
 },
 {
  "id": "rna.wave6.rna_bulk_celltype_deconvolution.v1",
  "title": "Cell type deconvolution",
  "desc": "Estimate cell type contributions from reference signatures.",
  "f": "transcriptomics",
  "art": "layers",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP085": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "source_pinned_post_router_typed_request"
  ]
 },
 {
  "id": "rna.wave6.rna_bulk_normalized_expression_de.v1",
  "title": "Normalized expression testing",
  "desc": "Compare normalized expression between groups.",
  "f": "transcriptomics",
  "art": "bars",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP081": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "source_pinned_post_router_typed_request"
  ]
 },
 {
  "id": "rna.wave6.rna_bulk_qc_normalization.v1",
  "title": "RNA count normalization",
  "desc": "Assess raw count quality and calculate normalized values.",
  "f": "transcriptomics",
  "art": "cells",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP080": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "source_pinned_post_router_typed_request"
  ]
 },
 {
  "id": "rna.wave6.rna_cross_study_de_meta_analysis.v1",
  "title": "Study effect pooling",
  "desc": "Combine compatible expression effects across studies.",
  "f": "transcriptomics",
  "art": "dna",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP082": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "source_pinned_post_router_typed_request"
  ]
 },
 {
  "id": "rna.wave6.rna_differential_coexpression.v1",
  "title": "Differential coexpression",
  "desc": "Compare pairwise gene correlations between groups.",
  "f": "transcriptomics",
  "art": "network",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP084": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "source_pinned_post_router_typed_request"
  ]
 },
 {
  "id": "rna.wave6.rna_gene_set_activity_scoring.v1",
  "title": "Gene set scoring",
  "desc": "Estimate activity for each sample from a supplied gene set.",
  "f": "transcriptomics",
  "art": "dots",
  "status": "",
  "kind": "route_scientific_primitive",
  "links": {
   "SP083": [
    "required",
    "scientific",
    "required_by_routes",
    "operation"
   ]
  },
  "roles": [
   "source_pinned_post_router_typed_request"
  ]
 },
 {
  "id": "rna.wgcna_module_trait_association_v1",
  "title": "Module–trait association",
  "desc": "Relate coexpression modules to measured traits.",
  "f": "transcriptomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "route_scientific_primitive",
  "links": {
   "SP068": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "sv.annotate_backend_optional_v2",
  "title": "Structural annotation backend",
  "desc": "Use an optional backend to annotate structural variants.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP003": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "sv.interval_annotation_v2",
  "title": "Structural interval annotation",
  "desc": "Check structural variants for overlaps with genomic features.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP003": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "sv.normalize_breakpoints_v2",
  "title": "Breakpoint normalization",
  "desc": "Standardize breakpoint positions across structural variant calls.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP003": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "sv.parse_calls_v2",
  "title": "Structural variant import",
  "desc": "Read structural variant records and their coordinates.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP003": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "transcriptomics.design_provenance_common_v1",
  "title": "Study design provenance",
  "desc": "Document the source of sample group and design assignments.",
  "f": "transcriptomics",
  "art": "layers",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "shared_transcriptomics_intake_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP068": [
    "required",
    "required_by_routes"
   ],
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "transcriptomics.identifier_normalization_v1",
  "title": "Identifier normalization",
  "desc": "Standardize feature identifiers across expression data sources.",
  "f": "transcriptomics",
  "art": "bars",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "shared_transcriptomics_intake_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP068": [
    "required",
    "required_by_routes"
   ],
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "transcriptomics.input_inventory_v1",
  "title": "Expression input inventory",
  "desc": "List data sources supplied for transcriptomic analysis.",
  "f": "transcriptomics",
  "art": "cells",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "shared_transcriptomics_intake_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP068": [
    "required",
    "required_by_routes"
   ],
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "transcriptomics.matrix_schema_profiler_v1",
  "title": "Matrix schema profiling",
  "desc": "Describe the axes and value types of a supplied matrix.",
  "f": "transcriptomics",
  "art": "dna",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "shared_transcriptomics_intake_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP068": [
    "required",
    "required_by_routes"
   ],
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "transcriptomics.metadata_schema_profiler_v1",
  "title": "Metadata profiling",
  "desc": "Identify the columns and types in a sample metadata table.",
  "f": "transcriptomics",
  "art": "network",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "shared_transcriptomics_intake_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP068": [
    "required",
    "required_by_routes"
   ],
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "transcriptomics.role_capability_manifest_v1",
  "title": "Input role mapping",
  "desc": "Record which data roles can be filled by supplied files.",
  "f": "transcriptomics",
  "art": "dots",
  "status": "EXECUTABLE_VERIFIED_PRODUCTION",
  "kind": "shared_transcriptomics_intake_primitive",
  "links": {
   "SP064": [
    "required",
    "required_by_routes"
   ],
   "SP068": [
    "required",
    "required_by_routes"
   ],
   "SP066": [
    "required",
    "required_by_routes"
   ],
   "SP067": [
    "required",
    "required_by_routes"
   ],
   "SP065": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.annotation_standardizer_v2",
  "title": "Annotation standardization",
  "desc": "Align variant annotation fields across sources.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP021": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.bcftools_norm_v2",
  "title": "bcftools normalization",
  "desc": "Normalize variant records with bcftools.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP023": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.consequence_filter_v2",
  "title": "Consequence filtering",
  "desc": "Select variants by their predicted sequence consequences.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP018": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.evidence_triage_v2",
  "title": "Variant evidence triage",
  "desc": "Rank variants by supplied evidence for further review.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP022": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.filter_audit_v2",
  "title": "Filter audit",
  "desc": "Record which variants each filter retained or removed.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP018": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.filter_contract_parser_v2",
  "title": "Filter interpretation",
  "desc": "Read the declared variant selection criteria.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP018": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.frequency_filter_v2",
  "title": "Frequency filtering",
  "desc": "Apply allele frequency criteria using supplied population data.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP018": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.genotype_inheritance_filter_v2",
  "title": "Inheritance filtering",
  "desc": "Evaluate genotype records against a specified inheritance model.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP018": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.genotype_qc_v2",
  "title": "Genotype checks",
  "desc": "Check the consistency of genotype records.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP023": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.load_clinical_assertions_v2",
  "title": "Clinical assertion import",
  "desc": "Read supplied clinical assertions about variants.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP022": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.load_functional_predictors_v2",
  "title": "Functional predictor import",
  "desc": "Read supplied predictions of variant effects.",
  "f": "genomics",
  "art": "layers",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP022": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.load_population_frequency_v2",
  "title": "Population frequency import",
  "desc": "Read allele frequency estimates from a population resource.",
  "f": "genomics",
  "art": "bars",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP022": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.parse_vcf_bcf_table_v2",
  "title": "Variant file parsing",
  "desc": "Read variants from VCF, BCF or a tabular source.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP023": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.prepare_annotation_input_v2",
  "title": "Annotation input preparation",
  "desc": "Prepare variant records for a downstream annotation method.",
  "f": "genomics",
  "art": "dna",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP021": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.qc_report_v2",
  "title": "Variant quality report",
  "desc": "Summarize quality checks on variant records.",
  "f": "genomics",
  "art": "network",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP023": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 },
 {
  "id": "variant.reannotate_subset_v2",
  "title": "Subset reannotation",
  "desc": "Recheck the annotations of a selected group of variants.",
  "f": "genomics",
  "art": "dots",
  "status": "DECLARED_PENDING_TYPED_BINDING",
  "kind": "route_scientific_primitive",
  "links": {
   "SP021": [
    "required",
    "required_by_routes"
   ]
  },
  "roles": []
 }
];
