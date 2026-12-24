const catalog = [
 {
  "id": "SP021",
  "f": "genomics",
  "title": "Variant annotation",
  "desc": "Map small genetic variants to genes, transcripts and predicted functional consequences.",
  "art": "dna",
  "operation": "annotate_small_variants_with_gene_transcript_and_consequence_information",
  "route": "genomics_variant_annotation",
  "verifier": "domains/genomics/verifiers/verify_variant_annotation.py",
  "unit": "Small sequence variants",
  "example": "For each short variant give the transcript, gene and predicted consequence.",
  "inputs": [
   "gene_annotation",
   "genome_build",
   "variants"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP064",
  "f": "transcriptomics",
  "title": "Differential expression",
  "desc": "Find genes that change expression between conditions in bulk RNA-seq data.",
  "art": "bars",
  "operation": "bulk_count_differential_expression",
  "route": "rna_bulk_counts_de",
  "verifier": "domains/transcriptomics/verifiers/verify_transcriptomics_first5_common.py",
  "unit": "Raw integer counts in bulk samples",
  "example": "Test differential expression between the two groups using raw bulk RNA counts.",
  "inputs": [
   "comparison_pair",
   "condition",
   "raw_gene_counts",
   "sample_metadata"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP033",
  "f": "singlecell",
  "title": "Cell type annotation",
  "desc": "Assign cell types to unlabeled cells using a reference expression atlas.",
  "art": "cells",
  "operation": "reference_to_query_cell_label_transfer",
  "route": "singlecell_cross_dataset_label_transfer",
  "verifier": "domains/singlecell/verifiers/component_inputs.py",
  "unit": "Labeled reference and unlabeled query cells",
  "example": "Transfer reference cell type labels to the unannotated query cells.",
  "inputs": [
   "labeled_reference_matrix",
   "unlabeled_query_matrix"
  ],
  "options": [],
  "check": "independent refit on reference labels and exact query membership, no accuracy claim",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP087",
  "f": "multiomics",
  "title": "Cross-assay consensus",
  "desc": "Find features that change significantly in the same direction across multiple assays.",
  "art": "layers",
  "operation": "supplied_multiassay_directional_consensus",
  "route": "multiomics_supplied_multiassay_consensus",
  "verifier": "domains/multiomics/supplied_evidence/native_verify.py",
  "unit": "Signed feature results from multiple assays",
  "example": "Which entities have significant changes of the same sign across all readouts?",
  "inputs": [
   "supplied_tabular_evidence"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP008",
  "f": "genomics",
  "title": "Regulatory network inference",
  "desc": "Infer and rank transcription factor targets from an expression matrix.",
  "art": "network",
  "operation": "infer_a_ranked_tf_target_network_from_an_expression_matrix",
  "route": "genomics_grn_inference_from_expression",
  "verifier": "domains/genomics/verifiers/verify_grn_inference_contract.py",
  "unit": "Expression features and transcription factors",
  "example": "Infer a ranked gene regulatory network from the supplied expression matrix.",
  "inputs": [
   "expression_matrix",
   "real_tf_list"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP050",
  "f": "singlecell",
  "title": "Trajectory inference",
  "desc": "Order cells along inferred developmental paths and estimate pseudotime.",
  "art": "dots",
  "operation": "trajectory_and_pseudotime_inference",
  "route": "singlecell_trajectory_pseudotime_qualification_188",
  "verifier": "framework/execution/verify_tables188.py",
  "unit": "Single cell state trajectories",
  "example": "Infer single cell trajectories and order cells in pseudotime.",
  "inputs": [
   "expression_matrix"
  ],
  "options": [],
  "check": "source rank associations with reported pseudotime",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP059",
  "f": "transcriptomics",
  "title": "Pathway enrichment",
  "desc": "Identify enriched biological pathways and check the memberships behind each result.",
  "art": "network",
  "operation": "pathway_enrichment_analysis_with_structured_validation",
  "route": "rna_pathway_enrichment_qualification_188",
  "verifier": "domains/transcriptomics/verifiers/verify_pathway_enrichment.py",
  "unit": "Gene sets with a distinct validation step",
  "example": "Run enrichment analysis and validate the findings against the independent structured pathway evidence.",
  "inputs": [],
  "options": [
   "ranked_gene_list",
   "gene_list"
  ],
  "check": "native pathway verifier and membership for a single supplied collection",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP011",
  "f": "genomics",
  "title": "GWAS locus prioritization",
  "desc": "Group association signals into loci and rank them using linkage disequilibrium.",
  "art": "dots",
  "operation": "construct_and_prioritize_gwas_loci_with_ld_aware_evidence",
  "route": "genomics_gwas_locus_prioritization_qualification_188",
  "verifier": "domains/genomics/verifiers/verify_gwas_locus_prioritization.py",
  "unit": "Associated genomic regions",
  "example": "Group GWAS hits into independent loci using linkage disequilibrium, and prioritize the loci.",
  "inputs": [
   "genome_build",
   "gwas_summary_statistics",
   "ld_reference"
  ],
  "options": [],
  "check": "Missing LD proof rejected. Positive case pending.",
  "state": "REFERENCE_REQUIRED"
 },
 {
  "id": "SP092",
  "f": "multiomics",
  "title": "Cross-assay correlation",
  "desc": "Measure relationships between features from different assays in matched participants.",
  "art": "network",
  "operation": "cross_assay_matched_subject_feature_association",
  "route": "multiomics_matched_measurement_association",
  "verifier": "domains/multiomics/supplied_evidence/native_verify.py",
  "unit": "Measured features from distinct assays at matched visits",
  "example": "At the first visit, are plasma metabolite concentrations correlated with measured protein abundance in the same subjects?",
  "inputs": [
   "supplied_tabular_evidence"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP061",
  "f": "transcriptomics",
  "title": "Pseudobulk expression",
  "desc": "Aggregate single-cell counts by sample and test expression differences between groups.",
  "art": "bars",
  "operation": "single_cell_pseudobulk_differential_expression",
  "route": "rna_singlecell_pseudobulk_de_qualification_188",
  "verifier": "domains/transcriptomics/recovered/verify_heart_phase5_remaining14_v1.py",
  "unit": "Aggregated single cell expression by replicate",
  "example": "Test differential expression from single cell pseudobulk across independent replicate samples.",
  "inputs": [
   "cell_type_labels",
   "expression_matrix",
   "group_labels",
   "sample_labels"
  ],
  "options": [],
  "check": "native RNA verifier, cell-to-sample sums, signed contrasts, Welch tests and FDR",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP026",
  "f": "singlecell",
  "title": "Batch integration",
  "desc": "Combine single-cell datasets while accounting for variation between batches.",
  "art": "layers",
  "operation": "single_cell_batch_integration",
  "route": "singlecell_batch_integration_qualification_188",
  "verifier": "framework/execution/verify_tables188.py",
  "unit": "Single cells from different batches",
  "example": "Integrate single cell profiles from different batches while preserving biological structure.",
  "inputs": [
   "batch_labels",
   "cell_type_labels",
   "expression_matrix"
  ],
  "options": [],
  "check": "batch assignments and post-integration neighborhood entropy",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP091",
  "f": "multiomics",
  "title": "Longitudinal change",
  "desc": "Measure changes within participants and compare those changes across groups.",
  "art": "bars",
  "operation": "longitudinal_paired_feature_change_and_group_interaction",
  "route": "multiomics_longitudinal_measurement_change",
  "verifier": "domains/multiomics/supplied_evidence/native_verify.py",
  "unit": "Paired baseline and follow up measurements",
  "example": "How do clinical biomarkers change between paired baseline and follow-up and do the changes differ by group?",
  "inputs": [
   "supplied_tabular_evidence"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP001",
  "f": "genomics",
  "title": "Differential accessibility",
  "desc": "Find chromatin regions that differ in accessibility between biological groups.",
  "art": "bars",
  "operation": "identify_differentially_accessible_peaks_between_biological_groups",
  "route": "genomics_accessibility_differential_analysis",
  "verifier": "domains/genomics/verifiers/verify_accessibility_differential_analysis.py",
  "unit": "Peaks between sample groups",
  "example": "Which chromatin regions change accessibility between groups across ATAC samples?",
  "inputs": [
   "group_labels",
   "peak_count_matrix",
   "sample_metadata"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP039",
  "f": "singlecell",
  "title": "Single-cell pathway activity",
  "desc": "Estimate pathway activity across cells using a supplied collection of gene sets.",
  "art": "bars",
  "operation": "pathway_activity_scoring",
  "route": "singlecell_pathway_activity_scoring_qualification_188",
  "verifier": "framework/execution/verify_tables188.py",
  "unit": "Cell expression and pathway definitions",
  "example": "Estimate pathway activity scores in each cell.",
  "inputs": [
   "expression_matrix",
   "gene_set_resource"
  ],
  "options": [],
  "check": "source score recomputation using declared gene sets and aggregates",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP068",
  "f": "transcriptomics",
  "title": "Coexpression modules",
  "desc": "Find groups of genes with similar expression and relate them to sample traits.",
  "art": "network",
  "operation": "coexpression_module_trait_analysis",
  "route": "rna_coexpression_wgcna",
  "verifier": "domains/transcriptomics/verifiers/verify_transcriptomics_first5_common.py",
  "unit": "Genes and sample traits",
  "example": "Find bulk gene coexpression modules and relate their eigengenes to the phenotype.",
  "inputs": [
   "normalized_expression_matrix",
   "sample_metadata",
   "trait_columns"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP004",
  "f": "genomics",
  "title": "GWAS–QTL colocalization",
  "desc": "Estimate whether two association signals share a causal variant at a locus.",
  "art": "layers",
  "operation": "test_whether_gwas_and_qtl_signals_are_statistically_compatible_with_a_shared_causal_signal",
  "route": "genomics_eqtl_colocalization",
  "verifier": "domains/genomics/colocalization/independent_verifier.py",
  "unit": "Overlapping GWAS and molecular QTL loci",
  "example": "Test whether the disease association and QTL at this locus share a causal signal.",
  "inputs": [
   "beta_and_se",
   "effect_alleles",
   "gwas_summary_statistics",
   "locus_definition",
   "qtl_summary_statistics"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP031",
  "f": "singlecell",
  "title": "CITE-seq integration",
  "desc": "Combine RNA expression and surface protein measurements from the same cells.",
  "art": "layers",
  "operation": "cite_seq_rna_adt_integration",
  "route": "singlecell_cite_seq_adt_integration_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Paired RNA and antibody tags in cells",
  "example": "Jointly analyze CITE-seq RNA and antibody derived tags.",
  "inputs": [
   "adt_or_protein",
   "expression_matrix"
  ],
  "options": [],
  "check": "paired assay totals, feature detection and embedding coverage",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP093",
  "f": "multiomics",
  "title": "Shared variant associations",
  "desc": "Find exact variant matches across trait association results.",
  "art": "dna",
  "operation": "shared_variant_associations_across_traits",
  "route": "multiomics_shared_variant_trait_association",
  "verifier": "domains/multiomics/supplied_evidence/native_verify.py",
  "unit": "Reported trait signals keyed by variant and alleles",
  "example": "Which identical variant alleles reach genome-wide significance for more than one trait in the published GWAS?",
  "inputs": [
   "supplied_tabular_evidence"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP016",
  "f": "genomics",
  "title": "Polygenic scoring",
  "desc": "Combine genotype data and variant weights to calculate a score for each participant.",
  "art": "dots",
  "operation": "calculate_a_polygenic_score_from_genotype_data_and_declared_weights",
  "route": "genomics_polygenic_score_scoring_qualification_189",
  "verifier": "domains/genomics/verifiers/verify_qualified_tables.py",
  "unit": "Individual genotypes and supplied variant weights",
  "example": "Using the provided allele weights, compute a polygenic score for every genotyped individual.",
  "inputs": [
   "genome_build",
   "genotype_data",
   "score_weights"
  ],
  "options": [],
  "check": "source table recomputation",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP080",
  "f": "transcriptomics",
  "title": "RNA-seq normalization",
  "desc": "Check raw counts and calculate TMM-normalized log expression.",
  "art": "bars",
  "operation": "raw_count_qc_and_explicit_tmm_normalization",
  "route": "rna_bulk_qc_normalization",
  "verifier": "domains/transcriptomics/primitives/wave6/independent_verify.py",
  "unit": "Raw bulk counts",
  "example": "Perform raw bulk RNA count QC and normalize to log CPM using TMM.",
  "inputs": [
   "raw_gene_counts"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP043",
  "f": "singlecell",
  "title": "RNA velocity",
  "desc": "Infer local cell state transitions from spliced and unspliced RNA measurements.",
  "art": "dots",
  "operation": "rna_velocity_inference",
  "route": "singlecell_rna_velocity",
  "verifier": "domains/singlecell/verifiers/component_inputs.py",
  "unit": "Spliced and unspliced counts per cell",
  "example": "Infer RNA velocity using the spliced and unspliced counts.",
  "inputs": [
   "spliced_unspliced_layers"
  ],
  "options": [],
  "check": "layer totals, cell identity and graph edges against processed matrix",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP073",
  "f": "transcriptomics",
  "title": "Differential transcript usage",
  "desc": "Find genes whose relative use of transcript isoforms changes between conditions.",
  "art": "dna",
  "operation": "differential_transcript_usage",
  "route": "rna_isoform_splicing",
  "verifier": "domains/transcriptomics/verifiers/isoform_dtu/verify.py",
  "unit": "Transcripts within genes across replicates",
  "example": "Test whether transcript usage within genes changes between the two conditions using replicates.",
  "inputs": [
   "comparison_pair",
   "condition",
   "count_scale",
   "matrix_orientation",
   "sample_identifier",
   "sample_metadata",
   "transcript_count_matrix",
   "transcript_gene_map"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP051",
  "f": "singlecell",
  "title": "Trimodal integration",
  "desc": "Combine RNA, chromatin accessibility and surface proteins in a shared representation.",
  "art": "layers",
  "operation": "trimodal_rna_atac_adt_integration",
  "route": "singlecell_trimodal_rna_atac_adt_integration_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "RNA, chromatin accessibility and antibody tags in the same cells",
  "example": "Integrate RNA, chromatin accessibility and surface tags in the same cells.",
  "inputs": [
   "adt_or_protein",
   "atac_matrix",
   "expression_matrix",
   "sample_labels"
  ],
  "options": [],
  "check": "paired assay totals, feature detection and embedding coverage",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP088",
  "f": "multiomics",
  "title": "Evidence intersection",
  "desc": "Connect supplied annotations and evidence tables through shared identifiers.",
  "art": "network",
  "operation": "supplied_contextual_evidence_intersection",
  "route": "multiomics_supplied_evidence_intersection",
  "verifier": "domains/multiomics/supplied_evidence/native_verify.py",
  "unit": "Entity context evidence and eligibility flags",
  "example": "List the features with joint positive evidence flags and an eligible annotation in the same context.",
  "inputs": [
   "supplied_tabular_evidence"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP014",
  "f": "genomics",
  "title": "Genomic region annotation",
  "desc": "Map BED or narrowPeak intervals to promoters, genes and regulatory elements.",
  "art": "layers",
  "operation": "annotate_bed_narrowpeak_regions_to_promoters_genes_and_regulatory_elements",
  "route": "genomics_peak_annotation",
  "verifier": "domains/genomics/verifiers/verify_peak_annotation_contract.py",
  "unit": "Genomic intervals",
  "example": "Assign narrowPeak regions to promoters, genes or other regulatory features.",
  "inputs": [
   "gene_annotation",
   "genome_build",
   "peak_coordinates"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP029",
  "f": "singlecell",
  "title": "Segmented cell neighborhoods",
  "desc": "Use cell boundaries and spatial coordinates to map local cellular neighborhoods.",
  "art": "cells",
  "operation": "segmented_cell_spatial_neighborhood_analysis",
  "route": "singlecell_cellseg_spatial_neighborhood_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Segmented cell objects",
  "example": "Characterize neighborhoods of segmented cells from tissue images.",
  "inputs": [
   "expression_matrix",
   "segmentation_boundaries",
   "spatial_coords"
  ],
  "options": [],
  "check": "coordinates, cluster edge recount and multiplicity correction",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP082",
  "f": "transcriptomics",
  "title": "Expression meta-analysis",
  "desc": "Pool compatible effects from independent studies using precision weights.",
  "art": "dots",
  "operation": "independent_study_signed_effect_meta_analysis",
  "route": "rna_cross_study_de_meta_analysis",
  "verifier": "domains/transcriptomics/primitives/wave6/independent_verify.py",
  "unit": "Independent studies with signed estimates and standard errors",
  "example": "Combine signed effect estimates and standard errors across independent studies with inverse variance weights.",
  "inputs": [
   "contrast_result_tables"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP047",
  "f": "singlecell",
  "title": "T-cell repertoire analysis",
  "desc": "Summarize T-cell receptor clonality, diversity and repertoire structure.",
  "art": "dots",
  "operation": "tcr_clonotype_repertoire_analysis",
  "route": "singlecell_tcr_clonotype_repertoire",
  "verifier": "domains/singlecell/verifiers/verify_tcr_clonotype_contract.py",
  "unit": "T cell receptor sequences",
  "example": "Profile T cell receptor clonotype distributions and diversity.",
  "inputs": [
   "tcr_vdj"
  ],
  "options": [],
  "check": "source membership and fractions only, real source URL outstanding",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP062",
  "f": "transcriptomics",
  "title": "Time-course expression",
  "desc": "Test a linear time effect or a difference in expression trends between conditions.",
  "art": "bars",
  "operation": "time_course_expression_analysis",
  "route": "rna_timecourse_expression",
  "verifier": "domains/transcriptomics/timecourse/independent_verifier.py",
  "unit": "Measured collection times",
  "example": "Test linear time by condition interactions using the actual time values.",
  "inputs": [
   "expression_matrix",
   "model_effect",
   "sample_identifier",
   "sample_metadata",
   "time_basis",
   "time_labels"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP013",
  "f": "genomics",
  "title": "Motif enrichment",
  "desc": "Find sequence motifs that occur more often than expected in a set of peaks.",
  "art": "bars",
  "operation": "test_motif_enrichment_in_a_real_foreground_peak_sequence_set_against_a_defensible_background",
  "route": "genomics_motif_enrichment",
  "verifier": "domains/genomics/intervals/verify_motif_enrichment.py",
  "unit": "Foreground and background intervals or sequences",
  "example": "Are sequence motifs overrepresented in the foreground peaks compared with matched background sequences?",
  "inputs": [
   "background_policy",
   "foreground_peaks_or_sequences",
   "genome_build",
   "motif_database",
   "reference_genome"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP089",
  "f": "multiomics",
  "title": "Cross-contrast association",
  "desc": "Compare effect estimates, significance and overlap across reported contrasts.",
  "art": "bars",
  "operation": "supplied_statistical_association_and_cross_contrast_comparison",
  "route": "multiomics_supplied_statistical_comparison",
  "verifier": "domains/multiomics/supplied_evidence/native_verify.py",
  "unit": "Reported feature association statistics",
  "example": "Which features in the supplied association tables are significant for each outcome and how do the significant sets overlap?",
  "inputs": [
   "supplied_tabular_evidence"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP034",
  "f": "singlecell",
  "title": "Differential abundance",
  "desc": "Test whether the abundance of a cell population changes between groups.",
  "art": "dots",
  "operation": "cell_population_abundance_comparison",
  "route": "singlecell_differential_abundance",
  "verifier": "domains/singlecell/verifiers/component_inputs.py",
  "unit": "Cell populations across conditions",
  "example": "Which single cell populations differ in abundance across the study groups?",
  "inputs": [
   "cell_type_labels",
   "group_labels"
  ],
  "options": [
   "subject_labels",
   "patient_labels",
   "sample_labels"
  ],
  "check": "per-subject proportions, statistics and adjusted probabilities",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP002",
  "f": "genomics",
  "title": "Peak-to-gene linkage",
  "desc": "Connect peaks to genes using distance, correlation or interaction evidence.",
  "art": "network",
  "operation": "link_chromatin_peaks_to_genes_using_distance_correlation_or_supplied_interaction_evidence",
  "route": "genomics_chromatin_peak_gene_linking",
  "verifier": "domains/genomics/intervals/verify_chromatin_peak_gene_linking.py",
  "unit": "Peaks and genes",
  "example": "Connect bulk ATAC peaks to genes using genomic distance and supplied contacts.",
  "inputs": [
   "gene_annotation",
   "peak_coordinates"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP077",
  "f": "transcriptomics",
  "title": "Expression clustering",
  "desc": "Group samples or signatures with principal components and hierarchical clustering.",
  "art": "dots",
  "operation": "bulk_expression_or_signature_clustering",
  "route": "rna_bulk_expression_clustering",
  "verifier": "domains/transcriptomics/verifiers/bulk_statistics/verify.py",
  "unit": "Normalized bulk profiles",
  "example": "Cluster the samples using normalized bulk gene expression and principal components.",
  "inputs": [
   "expression_matrix",
   "sample_metadata"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP060",
  "f": "transcriptomics",
  "title": "Cell composition summary",
  "desc": "Summarize the counts and proportions of annotated cell types in each sample.",
  "art": "cells",
  "operation": "single_cell_composition_summary_from_transcriptomic_data",
  "route": "rna_descriptive_composition",
  "verifier": "domains/transcriptomics/verifiers/component_inputs.py",
  "unit": "Cell type counts in a transcriptomic study",
  "example": "Summarize cell type composition from the single cell transcriptomic data.",
  "inputs": [
   "cell_type_labels"
  ],
  "options": [],
  "check": "recounted cell labels and per-sample fractions",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP023",
  "f": "genomics",
  "title": "Variant quality control",
  "desc": "Check variant records and normalize alleles against the declared genome build.",
  "art": "dna",
  "operation": "validate_and_normalize_a_vcf_bcf_or_variant_table_before_downstream_analysis",
  "route": "genomics_variant_qc",
  "verifier": "domains/genomics/verifiers/verify_variant_qc_contract.py",
  "unit": "Input variant records",
  "example": "Validate and normalize the VCF representation of each allele before analysis.",
  "inputs": [
   "genome_build",
   "variant_file"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP037",
  "f": "singlecell",
  "title": "Cell–cell communication",
  "desc": "Infer potential ligand–receptor interactions from single-cell expression profiles.",
  "art": "network",
  "operation": "cell_cell_ligand_receptor_communication",
  "route": "singlecell_ligand_receptor_communication_qualification_188",
  "verifier": "framework/execution/verify_tables188.py",
  "unit": "Cell type pairs",
  "example": "Which single cell types communicate through ligand receptor pairs?",
  "inputs": [
   "expression_matrix"
  ],
  "options": [],
  "check": "declared proxy only, pair scores and sample aggregates",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP066",
  "f": "transcriptomics",
  "title": "Single-resource enrichment",
  "desc": "Test a gene list for enrichment against one defined pathway collection.",
  "art": "network",
  "operation": "single_resource_pathway_enrichment",
  "route": "rna_pathway_enrichment",
  "verifier": "domains/transcriptomics/verifiers/verify_pathway_enrichment.py",
  "unit": "One gene set collection",
  "example": "Find enriched pathways using the supplied gene list and one reference database.",
  "inputs": [
   "gene_set_resource",
   "organism_or_identifier_namespace"
  ],
  "options": [
   "ranked_gene_list",
   "differential_expression_table",
   "significant_gene_list"
  ],
  "check": "",
  "state": ""
 },
 {
  "id": "SP056",
  "f": "transcriptomics",
  "title": "Expression QTL analysis",
  "desc": "Test expression associations with genotype and evaluate allelic imbalance.",
  "art": "dna",
  "operation": "expression_qtl_and_allele_specific_expression_analysis",
  "route": "rna_eqtl_ase_qualification_188",
  "verifier": "domains/transcriptomics/executors/association_shadow.py",
  "unit": "Genotypes, expression and alleles",
  "example": "Analyze expression QTL and allele-specific expression for the measured genes.",
  "inputs": [
   "expression_matrix",
   "genotype_data"
  ],
  "options": [],
  "check": "reported linear associations and eligible allele counts, binomial tests and FDR",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP084",
  "f": "transcriptomics",
  "title": "Differential correlation",
  "desc": "Compare gene pair correlations between groups using Fisher’s transformation.",
  "art": "network",
  "operation": "two_group_differential_pair_correlation",
  "route": "rna_differential_coexpression",
  "verifier": "domains/transcriptomics/primitives/wave6/independent_verify.py",
  "unit": "Prespecified pairs of features in two groups",
  "example": "Does the Pearson correlation of each predefined gene pair differ between two groups?",
  "inputs": [
   "expression_matrix",
   "sample_metadata"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP027",
  "f": "singlecell",
  "title": "B-cell repertoire analysis",
  "desc": "Measure B-cell receptor clonotype abundance and repertoire diversity.",
  "art": "dots",
  "operation": "bcr_clonotype_repertoire_analysis",
  "route": "singlecell_bcr_clonotype_repertoire",
  "verifier": "domains/singlecell/verifiers/verify_bcr_clonotype_contract.py",
  "unit": "B cell receptor sequences",
  "example": "Characterize the B cell receptor clonotypes and repertoire diversity.",
  "inputs": [
   "bcr_vdj"
  ],
  "options": [],
  "check": "source membership and fractions only, real source URL outstanding",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP090",
  "f": "multiomics",
  "title": "Stratified concordance",
  "desc": "Compare effect directions across groups within each stratum.",
  "art": "dots",
  "operation": "stratified_grouped_reported_effect_concordance",
  "route": "multiomics_grouped_result_concordance",
  "verifier": "domains/multiomics/supplied_evidence/native_verify.py",
  "unit": "Effect estimates grouped by recorded strata",
  "example": "How similar are reported effect patterns between organs within the same assay, time and sex?",
  "inputs": [
   "supplied_tabular_evidence"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP035",
  "f": "singlecell",
  "title": "Single-cell quality control",
  "desc": "Flag potential doublets and ambient RNA contamination in expression data.",
  "art": "cells",
  "operation": "doublet_and_ambient_rna_quality_control",
  "route": "singlecell_doublet_ambient_qc_qualification_188",
  "verifier": "framework/execution/verify_tables188.py",
  "unit": "Single cell counts and background",
  "example": "Screen droplets for doublets and ambient RNA contamination.",
  "inputs": [
   "expression_matrix"
  ],
  "options": [],
  "check": "source QC totals and recomputed flags for each cell",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP003",
  "f": "genomics",
  "title": "Structural variant annotation",
  "desc": "Classify structural variants and identify the genes and regulatory regions they overlap.",
  "art": "dna",
  "operation": "annotate_cnvs_svs_by_type_size_genes_and_regulatory_overlaps",
  "route": "genomics_cnv_sv_annotation",
  "verifier": "domains/genomics/verifiers/verify_cnv_sv_annotation.py",
  "unit": "Copy number and structural events",
  "example": "Classify our structural events by size, type and disrupted genes and elements.",
  "inputs": [
   "gene_annotation",
   "genome_build",
   "structural_variant_calls"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP067",
  "f": "transcriptomics",
  "title": "Pathway consensus",
  "desc": "Compare enrichment results across databases or methods to find recurring pathways.",
  "art": "layers",
  "operation": "multi_resource_pathway_consensus",
  "route": "rna_pathway_enrichment_v2",
  "verifier": "domains/transcriptomics/verifiers/verify_multi_resource_pathway_enrichment.py",
  "unit": "Multiple gene set collections, pathway databases or methods",
  "example": "Which pathway signals agree across multiple independent gene set resources?",
  "inputs": [
   "gene_set_resources_multiple",
   "organism_or_identifier_namespace"
  ],
  "options": [
   "ranked_gene_list",
   "differential_expression_table"
  ],
  "check": "",
  "state": ""
 },
 {
  "id": "SP028",
  "f": "singlecell",
  "title": "Cell state scoring",
  "desc": "Score expression programs in individual cells to compare their biological states.",
  "art": "bars",
  "operation": "cell_state_program_scoring",
  "route": "singlecell_cell_state_program_scoring_qualification_188",
  "verifier": "framework/execution/verify_tables188.py",
  "unit": "Individual cells and state signatures",
  "example": "Score the cell state gene programs for each single cell.",
  "inputs": [
   "expression_matrix"
  ],
  "options": [],
  "check": "source score recomputation using declared gene sets and aggregates",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP032",
  "f": "singlecell",
  "title": "Cell composition factors",
  "desc": "Identify latent patterns in variation across cell type proportions.",
  "art": "bars",
  "operation": "cell_composition_latent_factorization",
  "route": "singlecell_composition_nmf",
  "verifier": "domains/singlecell/verifiers/component_inputs.py",
  "unit": "Cell population proportions by sample",
  "example": "Find latent factors explaining the cell type proportions across specimens.",
  "inputs": [
   "cell_type_labels",
   "sample_labels"
  ],
  "options": [],
  "check": "source proportions and class assignments from nonnegative reconstruction",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP063",
  "f": "transcriptomics",
  "title": "Time-course trend analysis",
  "desc": "Fit polynomial models to detect nonlinear expression changes over time.",
  "art": "dots",
  "operation": "time_course_trend_analysis",
  "route": "rna_timecourse_trend_v2",
  "verifier": "domains/transcriptomics/timecourse/independent_verifier.py",
  "unit": "Measured collection times",
  "example": "Test for quadratic time trends using nested polynomial expression models.",
  "inputs": [
   "expression_matrix",
   "model_effect",
   "polynomial_degree",
   "sample_identifier",
   "sample_metadata",
   "time_basis",
   "time_labels"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP017",
  "f": "genomics",
  "title": "QTL gene prioritization",
  "desc": "Rank candidate genes using molecular QTL data and trait associations.",
  "art": "network",
  "operation": "prioritize_genes_from_eqtl_sqtl_pqtl_and_gwas_evidence",
  "route": "genomics_qtl_gene_prioritization_qualification_189",
  "verifier": "domains/genomics/verifiers/verify_qualified_tables.py",
  "unit": "Candidate genes near associated loci",
  "example": "Prioritize candidate genes using our GWAS and expression and splicing QTL evidence.",
  "inputs": [
   "gene_annotation",
   "gwas_or_locus_evidence",
   "qtl_summary_statistics"
  ],
  "options": [],
  "check": "source table recomputation",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP046",
  "f": "singlecell",
  "title": "Cell neighborhood analysis",
  "desc": "Describe which cell types occur together in local spatial neighborhoods.",
  "art": "cells",
  "operation": "spatial_cell_neighborhood_analysis",
  "route": "singlecell_spatial_neighborhood_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Cell positions and identities",
  "example": "Identify neighboring cell types using spatial coordinates of cells.",
  "inputs": [
   "expression_matrix",
   "spatial_coords"
  ],
  "options": [],
  "check": "coordinates, cluster edge recount and multiplicity correction",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP045",
  "f": "singlecell",
  "title": "Spatial cell communication",
  "desc": "Restrict ligand–receptor analysis to cell pairs supported by spatial proximity.",
  "art": "network",
  "operation": "spatially_constrained_ligand_receptor_communication",
  "route": "singlecell_spatial_ligand_receptor_communication_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Spatially neighboring sender and receiver cells",
  "example": "Evaluate ligand receptor communication conditional on spatial proximity.",
  "inputs": [
   "expression_matrix",
   "ligand_receptor_database",
   "spatial_coords"
  ],
  "options": [],
  "check": "supplied pairs, source detection rates and spatial neighbor products",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP005",
  "f": "genomics",
  "title": "Genetic fine-mapping",
  "desc": "Build credible sets and estimate the probability that each variant contributes to a signal.",
  "art": "dots",
  "operation": "generate_credible_sets_and_posterior_inclusion_probabilities_within_a_locus",
  "route": "genomics_finemapping_qualification_188",
  "verifier": "domains/genomics/verifiers/verify_finemapping.py",
  "unit": "Variants within one associated locus",
  "example": "Compute a credible set and posterior inclusion probability for variants at each signal.",
  "inputs": [
   "ld_matrix_or_reference",
   "locus_definition",
   "summary_statistics"
  ],
  "options": [],
  "check": "Missing LD proof rejected. Positive case pending.",
  "state": "REFERENCE_REQUIRED"
 },
 {
  "id": "SP083",
  "f": "transcriptomics",
  "title": "Gene set activity",
  "desc": "Calculate a rank-based activity score for each gene set in each sample.",
  "art": "bars",
  "operation": "per_sample_descriptive_gene_set_rank_activity",
  "route": "rna_gene_set_activity_scoring",
  "verifier": "domains/transcriptomics/primitives/wave6/independent_verify.py",
  "unit": "Sample expression ranks and documented gene sets",
  "example": "Compute a rank based activity score for each supplied gene set in each sample.",
  "inputs": [
   "expression_matrix",
   "gene_set_resource"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP036",
  "f": "singlecell",
  "title": "Single-cell drug response",
  "desc": "Estimate differences in cellular response across compounds or doses.",
  "art": "bars",
  "operation": "single_cell_drug_response_analysis",
  "route": "singlecell_drug_response_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Cells exposed to drugs",
  "example": "Compare cellular drug response profiles at single cell resolution.",
  "inputs": [
   "drug_treatment_labels",
   "expression_matrix"
  ],
  "options": [],
  "check": "observed group membership, group means and effect differences",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP025",
  "f": "singlecell",
  "title": "Single-cell peak linkage",
  "desc": "Link chromatin accessibility peaks to gene expression across individual cells.",
  "art": "network",
  "operation": "chromatin_peak_gene_linkage",
  "route": "singlecell_atac_peak_gene_linkage_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Single cell chromatin peaks and expression",
  "example": "Link accessible loci to candidate expressed genes across paired single cell chromatin and RNA profiles.",
  "inputs": [
   "atac_matrix",
   "expression_matrix"
  ],
  "options": [],
  "check": "reported link coefficients under the pinned scaling convention",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP065",
  "f": "transcriptomics",
  "title": "Expression validation",
  "desc": "Check differential expression results against an external biological resource.",
  "art": "bars",
  "operation": "bulk_count_de_with_biological_validation",
  "route": "rna_bulk_de_biovalidated_v2",
  "verifier": "domains/transcriptomics/verifiers/verify_bulk_de_biovalidated.py",
  "unit": "Bulk counts with independent biological support",
  "example": "Use bulk raw read counts to find differential genes and validate the hits against independent biological support.",
  "inputs": [
   "biological_validation_resource",
   "comparison_pair",
   "condition",
   "raw_gene_counts",
   "sample_metadata"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP019",
  "f": "genomics",
  "title": "Regulatory burden summary",
  "desc": "Aggregate regulatory variant evidence by gene, element or pathway.",
  "art": "network",
  "operation": "aggregate_regulatory_variant_evidence_by_gene_element_or_pathway",
  "route": "genomics_regulatory_burden_scoring",
  "verifier": "domains/genomics/verifiers/verify_regulatory_burden_scoring.py",
  "unit": "Regulatory variants grouped by target",
  "example": "Summarize the variant evidence for each regulatory element, gene and pathway.",
  "inputs": [
   "burden_contract",
   "regulatory_variants",
   "variant_to_gene_links"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP078",
  "f": "transcriptomics",
  "title": "Subgroup proportions",
  "desc": "Tabulate subgroup fractions while tracking missing labels and denominators.",
  "art": "cells",
  "operation": "subject_level_subgroup_proportions",
  "route": "rna_subgroup_summary",
  "verifier": "domains/transcriptomics/verifiers/bulk_statistics/verify.py",
  "unit": "Distinct people and subgroup labels",
  "example": "Calculate subgroup proportions using unique subjects and their mutually exclusive labels.",
  "inputs": [
   "sample_metadata"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP040",
  "f": "singlecell",
  "title": "Clinical feature association",
  "desc": "Relate patient-level cellular features to clinical outcomes.",
  "art": "network",
  "operation": "patient_level_biological_feature_clinical_association",
  "route": "singlecell_patient_clinical_correlation",
  "verifier": "domains/singlecell/verifiers/component_inputs.py",
  "unit": "Patients with cell derived features and clinical observations",
  "example": "Test whether the patient-level cellular features are associated with clinical outcome.",
  "inputs": [
   "cell_type_labels",
   "clinical_metadata"
  ],
  "options": [
   "subject_labels",
   "patient_labels"
  ],
  "check": "per-subject proportions, statistics and adjusted probabilities",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP006",
  "f": "genomics",
  "title": "Regulatory network evaluation",
  "desc": "Compare predicted transcription factor targets against a reference set of interactions.",
  "art": "network",
  "operation": "evaluate_ranked_tf_target_edges_against_a_real_gold_standard",
  "route": "genomics_grn_benchmark_evaluation",
  "verifier": "domains/genomics/verifiers/verify_grn_benchmark_contract.py",
  "unit": "Predicted regulator target edges and a reference network",
  "example": "Evaluate a ranked list of regulator to target edges against our known reference interactions.",
  "inputs": [
   "gold_standard",
   "ranked_edges"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP015",
  "f": "genomics",
  "title": "Polygenic score audit",
  "desc": "Check allele alignment, missing matches and the distribution of polygenic scores.",
  "art": "bars",
  "operation": "audit_prs_weights_matching_distributions_and_optional_phenotype_associations",
  "route": "genomics_polygenic_score_qc_qualification_189",
  "verifier": "domains/genomics/verifiers/verify_qualified_tables.py",
  "unit": "Existing polygenic score weights and matched genotypes",
  "example": "Check allele matching, score distributions and the weights used in this existing PRS.",
  "inputs": [
   "matching_or_genotype_data",
   "prs_weights_or_scores"
  ],
  "options": [],
  "check": "source table recomputation",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP054",
  "f": "transcriptomics",
  "title": "Expression-based signaling",
  "desc": "Estimate communication between cell types using a ligand–receptor database.",
  "art": "network",
  "operation": "cell_cell_communication_from_transcriptomic_expression",
  "route": "rna_cell_cell_communication_qualification_188",
  "verifier": "domains/transcriptomics/recovered/verify_heart_phase5_remaining14_v1.py",
  "unit": "Transcriptomic expression by cell group",
  "example": "Infer cell communication from transcriptomic expression profiles and supplied cell labels.",
  "inputs": [
   "cell_type_labels",
   "expression_matrix",
   "ligand_receptor_database"
  ],
  "options": [],
  "check": "native RNA verifier, pair support and source expression scores",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP041",
  "f": "singlecell",
  "title": "Perturb-seq effects",
  "desc": "Estimate expression changes associated with genetic perturbations in single cells.",
  "art": "dna",
  "operation": "perturbseq_genetic_perturbation_effect_analysis",
  "route": "singlecell_perturbseq_effect_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Guide assigned cells and controls",
  "example": "Estimate guide-associated expression effects from our Perturb-seq profiles.",
  "inputs": [
   "expression_matrix",
   "perturbation_counts",
   "perturbation_labels"
  ],
  "options": [],
  "check": "observed group membership, group means and effect differences",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP012",
  "f": "genomics",
  "title": "Allele-specific motif effects",
  "desc": "Compare motif scores for reference and alternate alleles.",
  "art": "dna",
  "operation": "measure_allele_specific_motif_gain_loss_for_variants",
  "route": "genomics_motif_disruption",
  "verifier": "domains/genomics/verifiers/verify_motif_disruption_contract.py",
  "unit": "Two alleles in a binding sequence",
  "example": "For every sequence change quantify how much each motif gains or loses in binding score.",
  "inputs": [
   "genome_build",
   "motif_database",
   "reference_genome",
   "variants_or_ref_alt_sequences"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP076",
  "f": "transcriptomics",
  "title": "Expression–trait association",
  "desc": "Estimate associations between expression and continuous sample traits.",
  "art": "dots",
  "operation": "expression_trait_or_program_association",
  "route": "rna_expression_trait_association",
  "verifier": "domains/transcriptomics/verifiers/bulk_statistics/verify.py",
  "unit": "Sample expression or program scores and numerical traits",
  "example": "Does the supplied bulk expression program score track the quantitative phenotype across samples?",
  "inputs": [
   "expression_matrix",
   "sample_metadata"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP024",
  "f": "genomics",
  "title": "Variant-to-gene linkage",
  "desc": "Connect regulatory variants to genes and retain the evidence for each link.",
  "art": "network",
  "operation": "link_regulatory_variants_to_candidate_genes_using_explicit_evidence_channels",
  "route": "genomics_variant_to_gene_linking",
  "verifier": "domains/genomics/intervals/verify_variant_to_gene_linking.py",
  "unit": "Regulatory variants and potential targets",
  "example": "Which genes do these regulatory alleles implicate given the available enhancer links?",
  "inputs": [
   "gene_annotation",
   "variants"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP030",
  "f": "singlecell",
  "title": "Cell type regulatory networks",
  "desc": "Infer transcription factor networks separately for each cell population.",
  "art": "network",
  "operation": "cell_type_specific_gene_regulatory_network_inference",
  "route": "singlecell_celltype_specific_grn_inference_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Cells stratified by cell type",
  "example": "Infer a regulatory network for each annotated cell type in our single cell dataset.",
  "inputs": [
   "cell_type_labels",
   "expression_matrix",
   "real_tf_list"
  ],
  "options": [],
  "check": "source feature membership, cluster sizes and Fisher probabilities for reported edges",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP042",
  "f": "singlecell",
  "title": "Subject-level expression",
  "desc": "Test for expression differences using the subject as the unit of replication.",
  "art": "bars",
  "operation": "subject_level_gene_expression_differential_testing",
  "route": "singlecell_pseudobulk_de",
  "verifier": "domains/singlecell/verifiers/component_inputs.py",
  "unit": "Subject replicates in a single cell study",
  "example": "Perform subject-level differential expression between groups from single cell profiles.",
  "inputs": [
   "expression_matrix",
   "group_labels"
  ],
  "options": [
   "subject_labels",
   "patient_labels"
  ],
  "check": "subject pseudobulk, oriented log-CPM, Welch tests and FDR",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP085",
  "f": "transcriptomics",
  "title": "Signature deconvolution",
  "desc": "Estimate the relative contribution of reference signatures to expression profiles.",
  "art": "cells",
  "operation": "reference_signature_relative_mixture_fit",
  "route": "rna_bulk_celltype_deconvolution",
  "verifier": "domains/transcriptomics/primitives/wave6/independent_verify.py",
  "unit": "Bulk mixtures and reference profiles",
  "example": "Estimate relative mixture weights of the reference signatures using linear expression profiles.",
  "inputs": [
   "expression_matrix"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP044",
  "f": "singlecell",
  "title": "Spatial gene expression",
  "desc": "Identify genes whose expression patterns vary with spatial location.",
  "art": "dots",
  "operation": "spatial_gene_expression_pattern_detection",
  "route": "singlecell_spatial_gene_pattern_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "Spatially indexed gene expression",
  "example": "Which genes display spatially patterned expression across tissue spots?",
  "inputs": [
   "expression_matrix",
   "spatial_coords"
  ],
  "options": [],
  "check": "Moran statistic from counts and spatial neighbors, adjusted probabilities",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP020",
  "f": "genomics",
  "title": "Regulatory variant ranking",
  "desc": "Rank noncoding variants and inspect the evidence behind each score.",
  "art": "bars",
  "operation": "prioritize_noncoding_variants_using_transparent_regulatory_evidence_components",
  "route": "genomics_regulatory_variant_prioritization",
  "verifier": "domains/genomics/regulatory_prioritization/independent_scientific_verifier.py",
  "unit": "Individual noncoding variants",
  "example": "Score the candidate noncoding variants with separate regulatory evidence components.",
  "inputs": [
   "genome_build",
   "regulatory_annotations",
   "variants"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP079",
  "f": "transcriptomics",
  "title": "Contrast concordance",
  "desc": "Compare the direction of expression or pathway changes across multiple contrasts.",
  "art": "layers",
  "operation": "multicontrast_expression_or_pathway_concordance",
  "route": "rna_pathway_multicontrast_summary",
  "verifier": "domains/transcriptomics/verifiers/bulk_statistics/verify.py",
  "unit": "Comparable supplied differential contrasts",
  "example": "How concordant are the supplied differential expression results across multiple experimental contrasts?",
  "inputs": [
   "contrast_result_tables"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP022",
  "f": "genomics",
  "title": "Variant evidence triage",
  "desc": "Prioritize variants for review by clinical evidence, frequency and predicted consequence.",
  "art": "dots",
  "operation": "triage_variants_using_supplied_clinical_assertions_frequency_and_consequence_evidence",
  "route": "genomics_variant_pathogenicity_triage",
  "verifier": "domains/genomics/verifiers/verify_variant_pathogenicity_triage.py",
  "unit": "Variants with supplied clinical assertions",
  "example": "Triage these alleles using the clinical assertions, predicted effects and frequencies provided.",
  "inputs": [
   "annotated_variants",
   "clinical_assertion_resource",
   "population_frequency"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP070",
  "f": "transcriptomics",
  "title": "Cell composition comparison",
  "desc": "Compare cell type proportions across independent replicate samples.",
  "art": "cells",
  "operation": "sample_level_cell_type_composition_comparison",
  "route": "rna_singlecell_composition",
  "verifier": "domains/transcriptomics/recovered/verify_heart_phase5_remaining14_v1.py",
  "unit": "Cell proportions in independent sample groups",
  "example": "Compare sample-level cell type fractions between the two directed groups.",
  "inputs": [
   "cell_metadata",
   "cell_type_labels",
   "comparison_pair",
   "condition",
   "sample_identifier",
   "study_design"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP048",
  "f": "singlecell",
  "title": "TCR epitope matching",
  "desc": "Match T-cell receptors to known epitopes using a supplied reference.",
  "art": "network",
  "operation": "tcr_epitope_specificity_annotation",
  "route": "singlecell_tcr_epitope_specificity_annotation_qualification_188",
  "verifier": "domains/singlecell/recovered/scripts/heart_phase4_contract_runtime_v1.py",
  "unit": "T cell receptor sequences and antigen evidence",
  "example": "Assign antigen epitope specificity to the TCR sequences.",
  "inputs": [
   "epitope_reference",
   "tcr_vdj"
  ],
  "options": [],
  "check": "exact supplied-reference matches, no affinity claim",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP010",
  "f": "genomics",
  "title": "Prior-based network ranking",
  "desc": "Use curated transcription factor relationships to rerank predicted interactions.",
  "art": "network",
  "operation": "re_rank_grn_edges_with_a_real_curated_tf_target_prior",
  "route": "genomics_grn_prior_supported_ranking",
  "verifier": "domains/genomics/verifiers/verify_grn_prior_supported_contract.py",
  "unit": "Existing edges and an independent interaction prior",
  "example": "Use our curated TF to gene interactions as a prior to revise the network ranking.",
  "inputs": [
   "base_network",
   "base_network_receipt",
   "curated_prior_receipt",
   "curated_tf_target_prior"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP081",
  "f": "transcriptomics",
  "title": "Log expression comparison",
  "desc": "Test mean differences in normalized log expression using unpaired Welch tests.",
  "art": "bars",
  "operation": "normalized_log2_expression_welch_de",
  "route": "rna_bulk_normalized_expression_de",
  "verifier": "domains/transcriptomics/primitives/wave6/independent_verify.py",
  "unit": "Normalized log2 expression by group",
  "example": "Use a two-sample Welch test on documented normalized log2 expression for the unpaired groups.",
  "inputs": [
   "expression_matrix",
   "sample_metadata"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP038",
  "f": "singlecell",
  "title": "Marker-based annotation audit",
  "desc": "Check whether marker expression supports existing cell type labels.",
  "art": "cells",
  "operation": "marker_based_cell_annotation_quality_control",
  "route": "singlecell_marker_annotation_qc_qualification_188",
  "verifier": "framework/execution/verify_tables188.py",
  "unit": "Existing cell labels and marker genes",
  "example": "Check the assigned cell labels with the supplied marker genes.",
  "inputs": [
   "cell_type_labels",
   "expression_matrix"
  ],
  "options": [],
  "check": "source QC totals and recomputed label counts for each cell",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP007",
  "f": "genomics",
  "title": "Network consensus",
  "desc": "Merge ranked regulatory networks into a single ordering of interactions.",
  "art": "layers",
  "operation": "combine_multiple_ranked_networks_into_one_reproducible_consensus_ranking",
  "route": "genomics_grn_ensemble_ranking",
  "verifier": "domains/genomics/verifiers/verify_grn_ensemble_contract.py",
  "unit": "Multiple regulatory edge rankings",
  "example": "Combine the different inferred network edge rankings into a consensus order.",
  "inputs": [
   "member_networks"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP071",
  "f": "transcriptomics",
  "title": "Paired pseudobulk analysis",
  "desc": "Test expression changes within donors for each cell type.",
  "art": "bars",
  "operation": "paired_pseudobulk_count_differential_expression",
  "route": "rna_singlecell_pseudobulk_de",
  "verifier": "domains/transcriptomics/verifiers/pseudobulk_paired/verify.py",
  "unit": "Raw single cell counts by donor and cell type",
  "example": "Test paired differences per cell type using donor-level pseudobulk counts.",
  "inputs": [
   "cell_identifier",
   "cell_metadata",
   "cell_type_labels",
   "comparison_pair",
   "condition",
   "count_matrix",
   "count_scale",
   "donor_identifier",
   "matrix_orientation",
   "sample_identifier",
   "study_design"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP018",
  "f": "genomics",
  "title": "Variant filtering",
  "desc": "Filter variants by allele frequency, predicted consequence and inheritance pattern.",
  "art": "layers",
  "operation": "filter_variants_by_frequency_consequence_genotype_and_inheritance_criteria",
  "route": "genomics_rare_variant_filtering",
  "verifier": "domains/genomics/verifiers/verify_rare_variant_filtering.py",
  "unit": "Candidate variants and family genotypes",
  "example": "Keep rare variants satisfying the stated impact and family segregation rules.",
  "inputs": [
   "annotated_variants",
   "filter_contract",
   "frequency_resource_or_columns"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP049",
  "f": "singlecell",
  "title": "Tissue-specific enrichment",
  "desc": "Test which cell populations occur more often than expected in each tissue.",
  "art": "bars",
  "operation": "tissue_specific_cell_population_enrichment",
  "route": "singlecell_tissue_enrichment_qualification_188",
  "verifier": "framework/execution/verify_tissue188.py",
  "unit": "Cells classified by tissue and type",
  "example": "Which cell populations are enriched in particular tissues?",
  "inputs": [
   "cell_type_labels",
   "tissue_labels"
  ],
  "options": [],
  "check": "tissue counts and corrected probabilities",
  "state": "COMPONENT_VERIFIED_HOLD"
 },
 {
  "id": "SP072",
  "f": "transcriptomics",
  "title": "Paired signaling analysis",
  "desc": "Compare sender–receiver signaling between conditions while accounting for donor pairing.",
  "art": "network",
  "operation": "paired_donor_differential_cell_cell_communication",
  "route": "rna_cell_cell_communication",
  "verifier": "domains/transcriptomics/verifiers/cellcomm_paired/verify.py",
  "unit": "Matched donors in two conditions",
  "example": "Compare ligand receptor communication between paired conditions within biological donors using single cell counts.",
  "inputs": [
   "analysis_scope",
   "cell_identifier",
   "cell_metadata",
   "cell_type_labels",
   "comparison_pair",
   "condition",
   "count_matrix",
   "count_scale",
   "donor_identifier",
   "matrix_orientation",
   "sample_identifier",
   "study_design"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP009",
  "f": "genomics",
  "title": "Motif-based network ranking",
  "desc": "Refine target rankings using motif matches in promoter sequences.",
  "art": "dna",
  "operation": "re_rank_grn_edges_using_independently_supported_tf_motif_evidence_near_the_target",
  "route": "genomics_grn_motif_supported_ranking",
  "verifier": "domains/genomics/verifiers/verify_grn_motif_supported_contract.py",
  "unit": "Existing edges and binding motifs",
  "example": "Reorder regulator edges using independently measured TF motif support near each target.",
  "inputs": [
   "base_network",
   "base_network_receipt",
   "motif_database",
   "motif_database_receipt",
   "promoter_resource_receipt",
   "promoter_sequences"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP069",
  "f": "genomics",
  "title": "Regulatory evidence audit",
  "desc": "Rank noncoding variants and record which evidence components are missing.",
  "art": "dna",
  "operation": "prioritize_non_coding_variants_using_transparent_multi_evidence_regulatory_support",
  "route": "genomics_regulatory_variant_prioritization",
  "verifier": "domains/genomics/regulatory_prioritization/independent_scientific_verifier.py",
  "unit": "Noncoding variants with multiple evidence channels",
  "example": "Prioritize noncoding variants with several lines of regulatory support, preserving conflicting evidence.",
  "inputs": [
   "genome_build",
   "regulatory_annotations",
   "variants"
  ],
  "options": [],
  "check": "",
  "state": ""
 },
 {
  "id": "SP086",
  "f": "transcriptomics",
  "title": "Cross-assay state matrix",
  "desc": "Compare the direction of feature changes across assays and track missing measurements.",
  "art": "layers",
  "operation": "cross_assay_state_matrix",
  "route": "rna_cross_assay_state_matrix",
  "verifier": "domains/transcriptomics/verifiers/cross_assay_graph.py",
  "unit": "Aligned cross assay contrast states",
  "example": "Count direction patterns in the existing aligned cross-assay state matrix.",
  "inputs": [
   "aligned_contrast_inventory",
   "aligned_contrast_results"
  ],
  "options": [],
  "check": "",
  "state": ""
 }
];
