import argparse
import json
import subprocess
from pathlib import Path

from rdflib import Graph, Namespace, RDF, URIRef
from rdflib.collection import Collection
from rdflib.namespace import OWL, SKOS


ROOT = Path(__file__).resolve().parent.parent
PAGES = ROOT / "dist" / "pages"
MDG = Namespace("https://pablomadriaga.github.io/modern-dev-guidance/vocab#")
RESOURCE_BASE = "https://pablomadriaga.github.io/modern-dev-guidance/id/"
parser = argparse.ArgumentParser()
parser.add_argument("--impact", type=Path)
args = parser.parse_args()

graph = Graph().parse(PAGES / "catalog-graph.jsonld", format="json-ld")
ontology = Graph().parse(PAGES / "ontology.ttl", format="turtle")
query = (PAGES / "shared-resources.rq").read_text(encoding="utf-8")
catalog = json.loads((PAGES / "catalog.json").read_text(encoding="utf-8"))
guide_count = len(set(graph.subjects(RDF.type, MDG.Guide)))
concepts = set(graph.subjects(SKOS.inScheme, URIRef(RESOURCE_BASE + "scheme/technologies")))
assert guide_count == len(catalog["guides"]) and len(concepts) == len(catalog["technologies"])
assert all((technology, RDF.type, SKOS.Concept) in graph for technology in concepts)
direct = set(graph.subjects(RDF.type, MDG.TechnologyRelationship))
assert direct and len(direct) == len(catalog["relationships"])
for link in direct:
    assert graph.value(link, MDG.fromTechnology) in concepts
    assert graph.value(link, MDG.toTechnology) in concepts
    assert graph.value(link, MDG.checkedOn)
    assert set(graph.subjects(MDG.referencesRelationship, link))
    for claim in graph.objects(link, MDG.hasDeclaration):
        assert (graph.value(claim, MDG.declaredBy), RDF.type, MDG.Source) in graph
        assert graph.value(claim, MDG.locator) and graph.value(claim, MDG.declaredValue)
print(f"PASS: {len(direct)} scoped technology relationships with direct provenance")

javascript = """
import { readFileSync } from 'node:fs';
import { indexKnowledgeGraph, relations } from './lib/knowledge-graph.mjs';
const graph = JSON.parse(readFileSync('dist/pages/catalog-graph.jsonld'));
const index = indexKnowledgeGraph(graph);
const rows = Object.keys(relations).flatMap((relation) =>
  index.resources(relation, process.argv[1] ?? '', true)
    .map(({ resource, guides }) => [relations[relation], resource['@id'], resource.label,
      guides.map((guide) => guide['@id'])]));
console.log(JSON.stringify(rows));
"""

for technology in ("", "go"):
    selected_query = query.replace("# VALUES ?technology", "VALUES ?technology") if technology else query
    from_sparql = {(str(row.relation), str(row.resource), str(row.label), int(row.guideCount),
                    tuple(sorted(str(row.guides).split())))
                   for row in graph.query(selected_query)}
    result = subprocess.run(
        ["node", "--input-type=module", "-e", javascript, technology],
        cwd=ROOT, check=True, capture_output=True, text=True, encoding="utf-8",
    )
    from_pages = {(str(MDG[relation]), node.replace("mdgr:", RESOURCE_BASE, 1), label, len(guides),
                   tuple(sorted(guide.replace("mdgr:", RESOURCE_BASE, 1) for guide in guides)))
                  for relation, node, label, guides in json.loads(result.stdout)}
    assert from_sparql == from_pages
    print(f"PASS: {technology or 'all technologies'} - {len(from_sparql)} shared resources and guide links match Pages")

for property_name, expected_chain in (
    ("citesSource", [MDG.hasChange, MDG.documentedBy]),
    ("usesFixture", [MDG.hasEvidence, MDG.evidenceFixture]),
):
    property_iri = MDG[property_name]
    chain = ontology.value(property_iri, OWL.propertyChainAxiom)
    assert list(Collection(ontology, chain)) == expected_chain
    inferred = {(guide, target) for guide, middle in graph.subject_objects(expected_chain[0])
                for target in graph.objects(middle, expected_chain[1])}
    materialized = set(graph.subject_objects(property_iri))
    assert inferred and inferred <= materialized
    if property_name == "usesFixture":
        assert inferred == materialized

print(f"PASS: {guide_count} RDF guides, {len(concepts)} SKOS concepts and OWL property-chain paths")

reviews = list(graph.query("""
    SELECT DISTINCT ?candidate ?evidence ?change WHERE {
      ?candidate a mdg:Candidate ; mdg:reportedBy ?source ; mdg:hasReview ?review .
      ?review a mdg:CandidateReview ; mdg:status "verified" ; mdg:verifiedBy ?evidence ;
          mdg:reviewedGuide ?guide ; mdg:adoptedChange ?change .
      FILTER EXISTS { ?guide a mdg:Guide ; mdg:hasEvidence ?evidence ; mdg:hasChange ?change . }
      FILTER EXISTS { ?evidence a mdg:Evidence ; mdg:status "passed" ; mdg:evidenceFixture ?fixture . }
      FILTER EXISTS { ?change a mdg:Change ; mdg:documentedBy ?source . }
    }
""", initNs={"mdg": MDG}))
assert any(str(row.change).endswith("/android.compose.flexbox-line-item-cap") for row in reviews)
print(f"PASS: {len(reviews)} official candidate paths reach passed evidence, a change and its guide")

if args.impact:
    graph.parse(args.impact, format="json-ld")
    chain = ontology.value(MDG.mayAffectGuide, OWL.propertyChainAxiom)
    assert list(Collection(ontology, chain)) == [MDG.hasAssessment, MDG.assessedGuide]
    candidates = set(graph.subjects(RDF.type, MDG.Candidate))
    assert candidates and all((node, RDF.type, MDG.Change) not in graph for node in candidates)
    rows = list(graph.query("""
        SELECT DISTINCT ?candidate ?guide ?reason WHERE {
          ?candidate a mdg:Candidate ; mdg:mayAffectGuide ?guide ; mdg:hasAssessment ?assessment .
          ?assessment mdg:assessedGuide ?guide ; mdg:reason ?reason .
          ?guide a mdg:Guide .
        }
    """, initNs={"mdg": MDG}))
    assert set(graph.subject_objects(MDG.mayAffectGuide)) == {(row.candidate, row.guide) for row in rows}
    assert {row.candidate for row in reviews}.isdisjoint(row.candidate for row in rows)
    print(f"PASS: {len(rows)} open review reasons, with verified candidates excluded")
