// Original V | Thread A | 2026-12-14 | candidate, synthetic only
// Non-production reference for BIND addendum; no action or person scoring.
export function assess(x={}){
  const out={readiness:"review",support_access:"always_available",support_route:x.distress===true||x.help_requested===true?"offer_appropriate_support":"available_on_request",regime:"unclassified",action_authorized:false,reason:"missing_or_invalid_input"};
  if(x.distress===true||x.help_requested===true){out.reason="support_first";return out;}
  if(x.distress!==false||x.help_requested!==false)return out;
  if(x.scope!=="synthetic_claim") {out.reason="out_of_scope";return out;}
  const axes=x.axes??{};
  const validNum=v=>Number.isInteger(v)&&v>=1&&v<=5;
  if(!validNum(axes.J?.value)||!validNum(axes.NW?.value)||!validNum(axes.R?.value)||!["clear","partial","blocked"].includes(axes.FR?.value))return out;
  if(x.burden_disputed===true||x.burden_unresolved===true||axes.J.value<4&&axes.NW.value>3){out.reason="burden_review";return out;}
  if(x.context_clear!==true||x.burden_disputed!==false||x.burden_unresolved!==false){out.reason="context_or_burden_unresolved";return out;}
  if(!["repair","reentry","restoration"].includes(x.return_subtype)){out.reason="return_semantics_review";return out;}
  for(const k of ["J","NW","FR","R"]){const a=axes[k];if(!["A","B"].includes(a.band)||typeof a.source_id!=="string"||!a.source_id.trim()){out.reason="criterion_evidence_floor";return out;}}
  if(x.germination?.state==="G0"){
    const g=x.germination;
    if(!Number.isInteger(g.periods)||g.periods<0||!Number.isFinite(g.period_days)||g.period_days<=0){out.reason="clock_undefined";return out;}
    if(g.periods>5){out.reason="clock_reclassification_review";return out;}
    if(g.periods>3){out.reason="clock_review";return out;}
  }
  if(x.agency_confirmed!==true){out.reason="agency_not_confirmed";return out;}
  if(x.receipt_reviewed!==true){out.reason="receipt_review_required";return out;}
  if(axes.J.value<4||axes.NW.value>2||axes.FR.value!=="clear"||axes.R.value<4){out.readiness="not_ready";out.reason="threshold_not_met";return out;}
  out.readiness="candidate_ready";out.reason="synthetic_floor_met";return out;
}
