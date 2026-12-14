const models=[
 {name:"Modelo 1",xname:"Proyecto de vida y empleabilidad (D1)",yname:"Calidad académica (D2)",
  a:1.5750282805429883,b:0.5090497737556555,r:0.5795809397463239,r2:0.33591406571723187,ee:0.5346958813064512,
  meanX:3.45,meanY:3.33125},
 {name:"Modelo 2",xname:"Infraestructura y servicios (D3)",yname:"Participación y entorno social (D4)",
  a:1.826318656377666,b:0.46595551520653683,r:0.5143440178774573,r2:0.26454976872632613,ee:0.6108095361578902,
  meanX:3.41666666666667,meanY:3.41833333333333}
];
let chart;
function normalRandom(){
 let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();
 return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);
}
function run(){
 const idx=Number(document.getElementById('model').value),m=models[idx];
 let n=Math.floor(Number(document.getElementById('n').value)||3);
 n=Math.max(3,Math.min(500,n));document.getElementById('n').value=n;
 let xv=Number(document.getElementById('xval').value);
 if(!Number.isFinite(xv))xv=1;
 xv=Math.max(1,Math.min(5,xv));document.getElementById('xval').value=xv;
 const points=[];
 for(let i=0;i<n;i++){
   const x=1+Math.random()*4;
   const y=m.a+m.b*x+m.ee*normalRandom();
   points.push({x,y});
 }
 const estimate=m.a+m.b*xv;
 document.getElementById('metrics').innerHTML=[
  ['Ecuación',`ŷ = ${m.a.toFixed(4)} + ${m.b.toFixed(4)}X`],
  ['Promedio de X en encuesta',m.meanX.toFixed(2)],
  ['Promedio de Y en encuesta',m.meanY.toFixed(2)],
  ['Correlación de Pearson (r)',m.r.toFixed(4)],
  ['Determinación (R²)',(m.r2*100).toFixed(2)+'%'],
  ['Error estándar (EE)',m.ee.toFixed(4)]
 ].map(z=>`<div class="metric"><b>${z[0]}</b><span>${z[1]}</span></div>`).join('');
 document.getElementById('estimate').innerHTML=
  `<b>Estimación para X = ${xv.toFixed(2)}:</b> ŷ = ${estimate.toFixed(3)}. `+
  `Margen orientativo ŷ ± 2EE: [${(estimate-2*m.ee).toFixed(3)}, ${(estimate+2*m.ee).toFixed(3)}].`;
 document.getElementById('interpretation').textContent=
  `El modelo estima que por cada punto adicional en ${m.xname}, ${m.yname} aumenta en promedio ${m.b.toFixed(3)} puntos. `+
  `En esta ejecución se generaron ${n} puntos simulados. La regresión original se calculó con las 200 respuestas de la encuesta.`;
 const line=[{x:1,y:m.a+m.b},{x:5,y:m.a+m.b*5}];
 if(chart)chart.destroy();
 chart=new Chart(document.getElementById('chart'),{
  type:'scatter',
  data:{datasets:[
   {label:'Puntos simulados',data:points,backgroundColor:'#2457a7',pointRadius:4},
   {label:'Recta de regresión basada en la encuesta',data:line,type:'line',showLine:true,pointRadius:0,borderColor:'#d1495b',borderWidth:2}
  ]},
  options:{responsive:true,maintainAspectRatio:true,
   plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:(ctx)=>`X: ${ctx.parsed.x.toFixed(2)}, Y simulado: ${ctx.parsed.y.toFixed(2)}`}}},
   scales:{x:{type:'linear',min:1,max:5,title:{display:true,text:'X · '+m.xname}},
    y:{title:{display:true,text:'Y · '+m.yname}}}
  }
 });
}
document.getElementById('generate').addEventListener('click',run);
document.getElementById('model').addEventListener('change',run);
run();
