import { m, type Localized } from "./i18n";
export { m, t, text, url, isLocale, locales, type Locale } from "./i18n";
export type { Localized } from "./i18n";

// Company information follows the supplied 2026 company profile.
export const company = {
  name: "Green Ridge Technics",
  email: "support@gr-tech.id",
  phone: "",
  address: m("content.jl_bintaro_raya_selatan_no_8_rt"),
  serviceAreas: ["Jabodetabek", "Batam"],
};

// Open positions follow the December 2026 LinkedIn hiring post. Empty `jobs` shows the "no open positions" state.
// Each job has its own apply link and dates. The post states no deadline; validThrough defaults to 60 days after posting.
const hiringPost = {
  applyUrl: "https://bit.ly/KandidatJuniorComissioningEngineer_ProposalEngineer",
  datePosted: "2026-12-08",
  validThrough: "2027-02-06",
};

export const careers = {
  jobs: [
    {
      slug: "proposal-engineer",
      ...hiringPost,
      title: "Proposal Engineer",
      summary: m("careers.proposal.summary"),
      experience: m("careers.proposal.experience"),
      tags: [m("careers.education"), m("careers.proposal.experience"), m("careers.proposal.focus")],
      monthsOfExperience: 12,
      responsibilities: [m("careers.proposal.r1"), m("careers.proposal.r2"), m("careers.proposal.r3"), m("careers.proposal.r4"), m("careers.proposal.r5"), m("careers.proposal.r6")],
      qualifications: [m("careers.degree"), m("careers.proposal.q2"), m("careers.proposal.q3"), m("careers.proposal.q4"), m("careers.proposal.q5"), m("careers.proposal.q6")],
      advantages: [m("careers.proposal.a1"), m("careers.autocad"), m("careers.proposal.a3"), m("careers.proposal.a4")],
    },
    {
      slug: "junior-commissioning-engineer",
      ...hiringPost,
      title: "Junior Commissioning Engineer",
      summary: m("careers.junior.summary"),
      experience: m("careers.junior.experience"),
      tags: [m("careers.education"), m("careers.junior.experience"), m("careers.junior.focus")],
      monthsOfExperience: 0,
      responsibilities: [m("careers.junior.r1"), m("careers.junior.r2"), m("careers.junior.r3"), m("careers.junior.r4"), m("careers.junior.r5"), m("careers.junior.r6")],
      qualifications: [m("careers.degree"), m("careers.junior.q2"), m("careers.junior.q3"), m("careers.junior.q4"), m("careers.junior.q5"), m("careers.junior.q6")],
      advantages: [m("careers.junior.a1"), m("careers.autocad"), m("careers.junior.a3"), m("careers.junior.a4")],
    },
  ],
};

export const navigation = [
  { path: "", label: m("content.home") },
  { path: "about", label: m("content.about_us") },
  { path: "services", label: m("content.services") },
  { path: "insights", label: m("content.insights") },
];
export const secondaryNavigation = [
  { path: "gallery", label: m("content.gallery") },
  { path: "tools", label: m("content.equipment") },
  { path: "certifications", label: m("content.certifications") },
  { path: "careers", label: m("content.careers") },
];

export const profile = {
  eyebrow: m("content.about_us_b414b"),
  heading: m("content.your_trusted_partner_for_mep_systems"),
  introduction: m("content.pt_green_ridge_technics_is_a_company"),
  principles: m("content.in_conducting_our_business_we_consistently_uphold"),
  commitment: m("content.we_are_committed_to_being_your_trusted"),
  visionLabel: m("content.vision"),
  vision: m("content.to_become_a_professional_reliable_and_trusted"),
  missionLabel: m("content.mission"),
  directorLabel: m("content.director_s_statement"),
  directorTitle: m("content.creating_meaningful_value"),
  directorStatement: m("content.building_a_company_that_creates_meaningful_value"),
  directorRole: m("content.director"),
  directorName: "Muhammad Zikri Pratama",
  missions: [m("content.delivering_the_best_and_most_trusted_services"),
    m("content.developing_and_empowering_high_quality_human_resources"),
    m("content.creating_broad_employment_opportunities_by_prioritizing_the"),
    m("content.upholding_a_strong_commitment_to_professional_standards")],
};

function serviceGuide(slug: "management" | "inspection" | "testing" | "commissioning") {
  return {
    overview: m(`service.${slug}.overview`),
    when: m(`service.${slug}.when`),
    process: m(`service.${slug}.process`),
    outputs: m(`service.${slug}.outputs`),
    prepare: m(`service.${slug}.prepare`),
    question: m(`service.${slug}.question`),
    answer: m(`service.${slug}.answer`),
  };
}

export const services = [
  {
    slug: "management", number: "01", icon: "settings",
    heading: m("seo.management.title"), guide: serviceGuide("management"),
    name: m("content.management_services"),
    tagline: m("content.focused_management_at_every_project_stage"),
    description: m("content.management_consultancy_for_project_delivery_commissioning_coordination"),
    image: "/images/engineering.jpg",
    scope: [m("content.project_management_handling"),
      m("content.commissioning_management_handling"),
      m("content.commissioning_document_control_handling"),
      m("content.engineering_calculation"),
      m("content.mep_assessment")],
    detail: m("content.management_consultancy_for_project_delivery_commissioning_coordination"),
    deliverable: m("content.documentation_of_service_activities_and_results_in"),
  },
  {
    slug: "inspection", number: "02", icon: "scan",
    heading: m("seo.inspection.title"), guide: serviceGuide("inspection"),
    name: m("content.inspection_services"),
    tagline: m("content.attention_to_every_installation_and_item_of"),
    description: m("content.inspection_of_piping_installations_welding_cable_installations"),
    image: "/images/industrial.jpg",
    scope: [m("content.piping_installation_inspection"),
      m("content.welding_inspection"),
      m("content.mechanical_equipment_inspection"),
      m("content.cable_installation_inspection"),
      m("content.electrical_equipment_inspection"),
      m("content.equipment_fire_inspection")],
    detail: m("content.inspection_of_piping_installations_welding_cable_installations"),
    deliverable: m("content.documentation_of_service_activities_and_results_in"),
  },
  {
    slug: "testing", number: "03", icon: "activity",
    heading: m("seo.testing.title"), guide: serviceGuide("testing"),
    name: m("content.system_test_services"),
    tagline: m("content.system_performance_demonstrated_through_testing"),
    description: m("content.testing_for_piping_systems_mechanical_and_electrical"),
    image: "/images/engineering.jpg",
    scope: [m("content.pressure_test_for_piping_system"),
      m("content.flushing_for_piping_system"),
      m("content.equipment_mechanical_test"),
      m("content.cable_test"),
      m("content.equipment_electrical_test"),
      m("content.equipment_fire_test"),
      m("content.indoor_air_quality"),
      m("content.testing_adjusting_and_balancing"),
      m("content.breaker_test"),
      m("content.room_integrity_test"),
      m("content.duct_air_leakage_pressure_test"),
      m("content.transmitter_verification")],
    detail: m("content.testing_for_piping_systems_mechanical_and_electrical"),
    deliverable: m("content.documentation_of_service_activities_and_results_in"),
  },
  {
    slug: "commissioning", number: "04", icon: "settings",
    heading: m("seo.commissioning.title"), guide: serviceGuide("commissioning"),
    name: m("content.commissioning_services"),
    tagline: m("content.system_readiness_from_function_to_integration"),
    description: m("content.commissioning_for_mechanical_electrical_fire_protection_plumbing"),
    image: "/images/data-center.jpg",
    scope: [m("content.commissioning_for_mechanical_system"),
      m("content.commissioning_for_electrical_system"),
      m("content.commissioning_for_fire_system"),
      m("content.commissioning_for_plumbing_system"),
      m("content.commissioning_for_bms_system")],
    detail: m("content.commissioning_for_mechanical_electrical_fire_protection_plumbing"),
    deliverable: m("content.documentation_of_service_activities_and_results_in"),
  },
];

export const projects = [
  {
    slug: "data-center",
    name: m("content.critical_infrastructure_readiness"),
    sector: m("content.data_centers"),
    category: "data",
    image: "/images/data-center.jpg",
    service: "commissioning",
    description: m("content.an_illustrative_integrated_commissioning_approach_for_a"),
    scope: m("content.design_review_functional_verification_and_integrated_systems"),
  },
  {
    slug: "commercial-building",
    name: m("content.buildings_that_work_smarter"),
    sector: m("content.commercial_buildings"),
    category: "building",
    image: "/images/building.jpg",
    service: "management",
    description: m("content.an_illustrative_evaluation_of_hvac_and_building"),
    scope: m("content.air_distribution_testing_controls_evaluation_and_energy"),
  },
  {
    slug: "industrial-facility",
    name: m("content.reliability_in_every_process"),
    sector: m("content.industrial_facilities"),
    category: "industrial",
    image: "/images/industrial.jpg",
    service: "inspection",
    description: m("content.an_illustrative_inspection_of_mechanical_and_electrical"),
    scope: m("content.installation_inspection_findings_documentation_and_corrective_action"),
  },
];

export const articles = [
  {
    slug: "commissioning-from-the-start",
    image: "/images/data-center.jpg",
    category: m("content.commissioning"),
    read: 4,
    title: m("content.why_does_commissioning_begin_before_systems_start"),
    excerpt: m("content.understanding_verification_from_design_development_through_facility"),
    paragraphs: [
      m("content.by_the_time_a_facility_is_ready"),
      m("content.starting_the_commissioning_process_early_creates_time"),
      m("content.during_installation_inspection_records_and_equipment_readiness"),
      m("content.the_result_is_documentation_that_helps_owners"),
    ],
  },
  {
    slug: "understanding-tab",
    image: "/images/engineering.jpg",
    category: m("content.technical_insights"),
    read: 3,
    title: m("content.understanding_tab_the_balance_behind_building_comfort"),
    excerpt: m("content.how_measurements_and_adjustments_help_hvac_systems"),
    paragraphs: [
      m("content.testing_adjusting_and_balancing_or_tab_is"),
      m("content.before_measurements_begin_system_readiness_should_be"),
      m("content.following_measurements_adjustments_are_made_systematically_and"),
    ],
  },
  {
    slug: "efficient-building-systems",
    image: "/images/building.jpg",
    category: m("content.sustainability"),
    read: 3,
    title: m("content.energy_efficiency_starts_with_understanding_your_systems"),
    excerpt: m("content.first_steps_in_understanding_operating_patterns_and"),
    paragraphs: [
      m("content.energy_efficiency_is_often_associated_with_replacing"),
      m("content.data_collection_helps_establish_a_baseline_a"),
      m("content.improvement_opportunities_should_be_evaluated_alongside_reliability"),
    ],
  },
];

export const pageInfo: Record<
  string,
  { title: Localized; description: Localized; eyebrow: Localized }
> = {
  about: {
    eyebrow: m("content.about_green_ridge"),
    title: profile.heading,
    description: profile.commitment,
  },
  services: {
    eyebrow: m("content.our_expertise"),
    title: m("content.every_system_thoughtfully_verified"),
    description: m("content.technical_support_from_testing_to_handover_find"),
  },
  projects: {
    eyebrow: m("content.expertise_in_practice"),
    title: m("content.different_facilities_one_commitment_to_quality"),
    description: m("content.explore_illustrative_applications_of_our_services_across"),
  },
  insights: {
    eyebrow: m("content.the_green_ridge_journal"),
    title: m("content.fresh_perspectives_better_decisions"),
    description: m("content.ideas_and_knowledge_on_commissioning_system_performance"),
  },
  gallery: {
    eyebrow: m("content.behind_the_systems"),
    title: m("content.a_closer_look_a_deeper_understanding"),
    description: m("content.technical_environments_and_engineering_disciplines"),
  },
  tools: {
    eyebrow: m("content.equipment_technology"),
    title: m("content.the_right_measurements_well_informed_decisions"),
    description: m("content.explore_instrument_categories_that_support_facility_performance"),
  },
  certifications: {
    eyebrow: m("content.quality_competence"),
    title: m("quality.heading"),
    description: m("quality.description"),
  },
  careers: {
    eyebrow: m("content.careers_at_green_ridge"),
    title: m("content.build_your_expertise_make_a_real_difference"),
    description: m("content.for_people_who_want_to_understand_how"),
  },
  contact: {
    eyebrow: m("content.start_a_conversation"),
    title: m("content.great_projects_begin_with_a_conversation"),
    description: m("content.tell_us_what_your_facility_needs_let"),
  },
  privacy: {
    eyebrow: m("content.website_information"),
    title: m("content.privacy_data_use"),
    description: m("content.how_information_is_handled_on_this_website"),
  },
};

export const paths = [
  "",
  ...Object.keys(pageInfo).filter(path => path !== "projects"),
  ...services.map((s) => `services/${s.slug}`),
  ...articles.map((a) => `insights/${a.slug}`),
];
export const imageAlt = {
  "/images/profile-about.png": m("ui.technical_documentation"),
  "/images/data-center.jpg": m("content.server_aisle_inside_a_modern_data_center"),
  "/images/building.jpg": m("content.glass_facade_of_a_modern_commercial_building"),
  "/images/engineering.jpg": m("content.technical_work_and_engineering_equipment"),
  "/images/industrial.jpg": m("content.process_towers_and_pipework_at_an_industrial"),
};

export const common = {
  contact: m("content.let_s_talk"),
  explore: m("content.explore_our_services"),
  learn: m("content.learn_more"),
  allProjects: m("content.explore_projects"),
  allArticles: m("content.all_insights"),
  demo: m("content.illustrative_project_not_an_actual_portfolio_entry"),
};

// Content below was previously inlined in components. It is the fallback used
// when the CMS is not configured or unreachable (see lib/cms.ts).
export const heroImage = "/images/data-center.jpg";
export const profileImage = "/images/profile-about.png";

export const faq = [
  { question: m("home.do_i_need_all_of_the_services"), answer: m("home.not_necessarily_the_scope_can_be_tailored") },
  { question: m("home.when_should_we_start_a_conversation"), answer: m("home.as_soon_as_project_requirements_start_taking") },
  { question: m("home.what_should_i_prepare_for_an_initial"), answer: m("home.facility_type_location_service_requirements_and_an") },
  { question: m("home.what_does_the_verification_process_deliver"), answer: m("home.deliverables_match_the_agreed_service_such_as") },
];

export const gallery = [
  { image: "/images/data-center.jpg", title: m("interactive.digital_infrastructure"), category: "facilities" },
  { image: "/images/engineering.jpg", title: m("interactive.focused_on_every_detail"), category: "engineering" },
  { image: "/images/building.jpg", title: m("interactive.a_wider_perspective"), category: "facilities" },
  { image: "/images/industrial.jpg", title: m("interactive.behind_system_performance"), category: "engineering" },
];

export const equipment = [
  { icon: "wind", name: m("pages.airflow_measurement"), detail: m("pages.instruments_for_measuring_air_velocity_and_volume"), examples: m("ui.airflow_instruments") },
  { icon: "gauge", name: m("pages.pressure_measurement"), detail: m("pages.pressure_and_differential_pressure_measurement_to_understand"), examples: m("ui.pressure_instruments") },
  { icon: "thermometer", name: m("pages.thermal_measurement"), detail: m("pages.temperature_and_humidity_monitoring_for_environmental_and"), examples: m("ui.thermal_instruments") },
  { icon: "zap", name: m("pages.electrical_measurement"), detail: m("pages.instrument_categories_for_assessing_electrical_parameters_within"), examples: m("ui.electrical_instruments") },
  { icon: "audio-lines", name: m("pages.environmental_measurement"), detail: m("pages.assessment_of_working_environments_and_equipment_response"), examples: m("ui.environmental_instruments") },
  { icon: "scan-line", name: m("pages.documentation_tracking"), detail: m("pages.structured_records_for_tracking_findings_follow_up"), examples: m("ui.documentation_instruments") },
];

export const seoText = {
  home: { title: m("seo.home.title"), description: m("seo.home.description") },
  services: { title: m("seo.services.title"), description: m("seo.home.description") },
  service: (slug: string) => ({ title: m(`seo.${slug}.title` as never), description: m(`seo.${slug}.description` as never) }),
};
