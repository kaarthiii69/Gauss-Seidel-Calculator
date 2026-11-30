const $ = id => document.getElementById(id);
const fieldIds = ["a11","a12","a13","b1","a21","a22","a23","b2","a31","a32","a33","b3","x1","x2","x3","tolerance","maxIterations"];
const defaults = {a11:10,a12:1,a13:1,b1:12,a21:2,a22:10,a23:1,b2:13,a31:2,a32:3,a33:10,b3:14,x1:0,x2:0,x3:0,tolerance:0.0001,maxIterations:100};

function readNumber(id) {
  const raw = $(id).value.trim();
  if (raw === "") throw new Error(`Please enter a value for ${id}.`);
  const value = Number(raw);
  if (!Number.isFinite(value)) throw new Error(`Please enter a valid number for ${id}.`);
  return value;
}
function fmt(value) { return Number(value).toFixed(6); }

$("calculate").addEventListener("click", () => {
  $("errorMessage").textContent = "";
  try {
    const v = Object.fromEntries(fieldIds.map(id => [id, readNumber(id)]));
    ["a11","a22","a33"].forEach(id => {
      if (v[id] === 0) throw new Error(`${id} cannot be zero.`);
    });
    if (v.tolerance <= 0) throw new Error("Tolerance must be greater than zero.");
    if (!Number.isInteger(v.maxIterations) || v.maxIterations < 1 || v.maxIterations > 10000)
      throw new Error("Maximum iterations must be a whole number from 1 to 10,000.");

    const dominant =
      Math.abs(v.a11) > Math.abs(v.a12) + Math.abs(v.a13) &&
      Math.abs(v.a22) > Math.abs(v.a21) + Math.abs(v.a23) &&
      Math.abs(v.a33) > Math.abs(v.a31) + Math.abs(v.a32);

    let x1=v.x1, x2=v.x2, x3=v.x3, error=Infinity, converged=false;
    const rows=[];
    for(let i=1;i<=v.maxIterations;i++){
      const old1=x1, old2=x2, old3=x3;
      x1=(v.b1-v.a12*x2-v.a13*x3)/v.a11;
      x2=(v.b2-v.a21*x1-v.a23*x3)/v.a22;
      x3=(v.b3-v.a31*x1-v.a32*x2)/v.a33;
      error=Math.max(Math.abs(x1-old1),Math.abs(x2-old2),Math.abs(x3-old3));
      rows.push({i,x1,x2,x3,error});
      if(!Number.isFinite(x1)||!Number.isFinite(x2)||!Number.isFinite(x3)||!Number.isFinite(error))
        throw new Error("The iteration became unstable. Try a different system or initial values.");
      if(error < v.tolerance){converged=true;break;}
    }

    $("results").hidden=false;
    $("convergenceNotice").textContent=dominant
      ?"The system is strictly diagonally dominant — good conditions for convergence."
      :"The system is not strictly diagonally dominant. Convergence is not guaranteed.";
    $("convergenceNotice").classList.toggle("warning",!dominant);
    $("resultStatus").textContent=converged?"✓ Converged successfully":"Maximum iterations reached before the requested tolerance";
    $("resultStatus").classList.toggle("warning",!converged);
    $("resultX1").textContent=fmt(x1); $("resultX2").textContent=fmt(x2); $("resultX3").textContent=fmt(x3);
    $("iterationCount").textContent=rows.length;
    $("finalError").textContent=fmt(error);
    $("iterationRows").innerHTML=rows.map(r=>`<tr><td>${r.i}</td><td>${fmt(r.x1)}</td><td>${fmt(r.x2)}</td><td>${fmt(r.x3)}</td><td>${fmt(r.error)}</td></tr>`).join("");
    $("tableWrap").hidden=true;
    $("iterationsToggle").setAttribute("aria-expanded","false");
    $("chevron").textContent="⌄";
    $("results").scrollIntoView({behavior:"smooth",block:"start"});
  } catch(error) {
    $("errorMessage").textContent=error.message;
  }
});

$("reset").addEventListener("click",()=>{
  fieldIds.forEach(id=>$(id).value=defaults[id]);
  $("errorMessage").textContent="";
  $("results").hidden=true;
});
$("iterationsToggle").addEventListener("click",()=>{
  const open=$("tableWrap").hidden;
  $("tableWrap").hidden=!open;
  $("iterationsToggle").setAttribute("aria-expanded",String(open));
});
$("infoToggle").addEventListener("click",()=>{
  $("infoPanel").hidden=!$("infoPanel").hidden;
  $("infoToggle").setAttribute("aria-expanded",String(!$("infoPanel").hidden));
});
$("infoClose").addEventListener("click",()=>{
  $("infoPanel").hidden=true;
  $("infoToggle").setAttribute("aria-expanded","false");
});
