/* Consentimento Razão Finanças: o script do Google AdSense (e qualquer
   script não essencial marcado com data-consent-src) só carrega após o aceite.
   Aceitar e recusar têm o mesmo destaque; recusar não bloqueia as calculadoras.
   A escolha fica apenas neste aparelho (localStorage), sem envio ao site,
   e pode ser revista a qualquer momento em "Preferências de cookies" no rodapé. */
(function(){
"use strict";
var CHAVE="razao-financas-consentimento-v1",memoria=null;
function ler(){try{return localStorage.getItem(CHAVE)}catch(e){return memoria}}
function gravar(v){memoria=v;try{localStorage.setItem(CHAVE,v)}catch(e){}}
function carregarPermitidos(){
 document.querySelectorAll("script[data-consent-src]").forEach(function(s){
  if(s.dataset.carregado)return;s.dataset.carregado="1";
  var n=document.createElement("script");
  n.src=s.dataset.consentSrc;n.async=true;
  if(s.getAttribute("crossorigin"))n.setAttribute("crossorigin",s.getAttribute("crossorigin"));
  document.head.appendChild(n);});
}
function aplicar(escolha){
 window.RFConsentimento=escolha;
 document.dispatchEvent(new CustomEvent("rf-consentimento",{detail:escolha}));
 if(escolha==="aceito")carregarPermitidos();
}
function banner(){
 if(document.getElementById("rf-banner"))return;
 var d=document.createElement("div");d.id="rf-banner";d.className="rf-banner";
 d.setAttribute("role","region");d.setAttribute("aria-label","Aviso de cookies e consentimento");
 d.innerHTML='<p><strong>Cookies e anúncios:</strong> guardamos apenas o registro da sua escolha neste aparelho. '+
 'Os anúncios do Google AdSense e os cookies de publicidade só serão ativados se você aceitar. Recusar não bloqueia nenhuma calculadora. '+
 '<a href="/privacidade.html">Política de privacidade</a></p>'+
 '<div class="rf-banner-botoes">'+
 '<button type="button" id="rf-recusar">Recusar</button>'+
 '<button type="button" id="rf-aceitar">Aceitar</button></div>';
 document.body.appendChild(d);
 document.getElementById("rf-aceitar").addEventListener("click",function(){gravar("aceito");d.remove();aplicar("aceito")});
 document.getElementById("rf-recusar").addEventListener("click",function(){gravar("recusado");d.remove();aplicar("recusado")});
}
function iniciar(){
 var escolha=ler();
 if(escolha==="aceito"||escolha==="recusado")aplicar(escolha);else banner();
 document.querySelectorAll("[data-rf-preferencias]").forEach(function(b){
  b.addEventListener("click",function(){banner();
   var r=document.getElementById("rf-recusar");if(r)r.focus();});});
}
window.RFReverConsentimento=banner;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();
})();
