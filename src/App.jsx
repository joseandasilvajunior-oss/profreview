import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://kfnhadmxuvltwodhnsri.supabase.co";
const SUPABASE_KEY = "sb_publishable_grS7PrFlyE25K583K_fiFw_K_vmircV";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const BLOCKED_WORDS = [
  "idiota","imbecil","burro","burra","incompetente","lixo","inútil","inutil",
  "vagabundo","vagabunda","safado","safada","cretino","cretina","estupido","estupida",
  "fdp","viado","viadinho","puta","puto","prostituta","corno","cornão",
  "merda","bosta","cu","buceta","pau","pinto","piroca","cacete",
  "arrombado","arrombada","otario","otária","babaca","cuzao","cuzão",
  "desgraçado","desgraçada","maldito","maldita","porco","porca",
];
function containsBadWord(t) {
  const l=t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  return BLOCKED_WORDS.some(w=>l.includes(w.normalize("NFD").replace(/[\u0300-\u036f]/g,"")));
}
function avg(arr){if(!arr.length)return 0;return arr.reduce((s,v)=>s+v,0)/arr.length;}
function stars(n){const f=Math.round(n);return"★".repeat(f)+"☆".repeat(5-f);}
function badge(n){
  if(n>=4.5)return{label:"Excelente",color:"#15803d",bg:"#dcfce7"};
  if(n>=3.5)return{label:"Bom",color:"#1d4ed8",bg:"#dbeafe"};
  if(n>=2.5)return{label:"Regular",color:"#b45309",bg:"#fef3c7"};
  return{label:"Difícil",color:"#dc2626",bg:"#fee2e2"};
}
function genCode(){return Math.random().toString(36).substring(2,8).toUpperCase();}

// ── Colors ────────────────────────────────────────────────────────────────────
const C = {
  blue: "#3b50e0",       // azul principal
  blueDark: "#2d3fc7",
  blueLight: "#eff1fd",
  text: "#111827",
  textMid: "#374151",
  textMuted: "#6b7280",
  textLight: "#9ca3af",
  border: "#e5e7eb",
  bg: "#f0f2f9",         // fundo cinza-azulado igual à ref
  white: "#ffffff",
};

// ── Styles ────────────────────────────────────────────────────────────────────
const inp = {
  width:"100%",background:C.white,border:`1.5px solid ${C.border}`,
  borderRadius:8,padding:"10px 14px",color:C.text,
  fontSize:"0.9rem",outline:"none",boxSizing:"border-box",fontFamily:"inherit",
};
const lbl = {
  display:"block",fontSize:"0.72rem",fontWeight:700,
  color:C.textMuted,marginBottom:6,textTransform:"uppercase",letterSpacing:0.8,
};
const btnBlue = {
  background:C.blue,color:"#fff",border:"none",borderRadius:10,
  padding:"12px 20px",fontSize:"0.9rem",fontWeight:600,cursor:"pointer",
  display:"inline-flex",alignItems:"center",gap:8,transition:"background 0.15s",
};
const btnGhost = {
  background:C.white,color:C.text,border:`1.5px solid ${C.border}`,borderRadius:10,
  padding:"11px 20px",fontSize:"0.9rem",fontWeight:500,cursor:"pointer",
  display:"inline-flex",alignItems:"center",gap:8,transition:"all 0.15s",
};
const btnOutline = {
  background:"transparent",color:C.blue,border:`2px solid ${C.blue}`,borderRadius:10,
  padding:"11px 20px",fontSize:"0.9rem",fontWeight:600,cursor:"pointer",
  display:"inline-flex",alignItems:"center",gap:8,
};

// ── Helpers ───────────────────────────────────────────────────────────────────
function StarPicker({value,onChange}){
  const [hov,setHov]=useState(0);
  return(
    <div style={{display:"flex",gap:4}}>
      {[1,2,3,4,5].map(s=>(
        <span key={s} onMouseEnter={()=>setHov(s)} onMouseLeave={()=>setHov(0)} onClick={()=>onChange(s)}
          style={{fontSize:28,cursor:"pointer",userSelect:"none",color:s<=(hov||value)?"#f59e0b":"#d1d5db"}}>★</span>
      ))}
    </div>
  );
}

function Modal({children,onClose}){
  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",
      display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:"1rem",backdropFilter:"blur(4px)"}}>
      <div onClick={e=>e.stopPropagation()} style={{background:C.white,borderRadius:16,padding:"2rem",
        maxWidth:560,width:"100%",maxHeight:"90vh",overflowY:"auto",
        boxShadow:"0 20px 60px rgba(0,0,0,0.15)",animation:"slideUp 0.2s ease"}}>
        {children}
      </div>
    </div>
  );
}

function MHead({label,title,onClose}){
  return(
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1.5rem"}}>
      <div>
        <div style={{fontSize:"0.68rem",color:C.blue,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,marginBottom:4}}>{label}</div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",color:C.text,fontWeight:800,lineHeight:1.2}}>{title}</div>
      </div>
      <button onClick={onClose} style={{background:C.bg,border:"none",borderRadius:8,color:C.textMuted,
        width:32,height:32,cursor:"pointer",fontSize:15,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
    </div>
  );
}

function BarStat({label,value}){
  return(
    <div style={{marginBottom:10}}>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.78rem",color:C.textMuted,marginBottom:4}}>
        <span>{label}</span><span style={{fontWeight:700,color:C.text}}>{value.toFixed(1)}</span>
      </div>
      <div style={{height:6,background:C.bg,borderRadius:4,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${(value/5)*100}%`,background:C.blue,borderRadius:4}}/>
      </div>
    </div>
  );
}

// ── Terms ─────────────────────────────────────────────────────────────────────
function TermsModal({onClose}){
  return(
    <Modal onClose={onClose}>
      <MHead label="AvaliaProf" title="Termos de Uso" onClose={onClose}/>
      <div style={{display:"flex",flexDirection:"column",gap:"0.9rem",fontSize:"0.85rem",color:C.textMid,lineHeight:1.7}}>
        <div style={{background:"#eff6ff",borderRadius:10,padding:"0.9rem",border:"1px solid #bfdbfe"}}>
          <div style={{color:C.blue,fontWeight:700,marginBottom:5,fontSize:"0.73rem",textTransform:"uppercase"}}>📌 Finalidade</div>
          Espaço exclusivo para avaliações acadêmicas sobre a experiência didática e pedagógica dos professores.
        </div>
        <div style={{background:"#fef2f2",borderRadius:10,padding:"0.9rem",border:"1px solid #fecaca"}}>
          <div style={{color:"#dc2626",fontWeight:700,marginBottom:5,fontSize:"0.73rem",textTransform:"uppercase"}}>🚫 Proibido</div>
          <ul style={{margin:0,paddingLeft:"1.2rem",display:"flex",flexDirection:"column",gap:3}}>
            <li>Ofensas pessoais, xingamentos ou ataques ao professor</li>
            <li>Comentários discriminatórios (raça, gênero, religião etc.)</li>
            <li>Informações falsas ou calúniosas</li>
            <li>Conteúdo fora do contexto acadêmico</li>
          </ul>
        </div>
        <div style={{background:"#f0fdf4",borderRadius:10,padding:"0.9rem",border:"1px solid #bbf7d0"}}>
          <div style={{color:"#15803d",fontWeight:700,marginBottom:5,fontSize:"0.73rem",textTransform:"uppercase"}}>✅ Permitido</div>
          Críticas construtivas sobre didática, clareza, disponibilidade e organização das aulas.
        </div>
        <div style={{background:"#f9fafb",borderRadius:10,padding:"0.9rem",border:`1px solid ${C.border}`}}>
          <div style={{color:C.textMuted,fontWeight:700,marginBottom:5,fontSize:"0.73rem",textTransform:"uppercase"}}>⚖️ Responsabilidade</div>
          As opiniões são de inteira responsabilidade de seus autores e não refletem a posição do AvaliaProf. Avaliações que violem estas regras serão removidas.
        </div>
        <button onClick={onClose} style={{...btnBlue,width:"100%",justifyContent:"center"}}>Entendi e Aceito</button>
      </div>
    </Modal>
  );
}

// ── Report ────────────────────────────────────────────────────────────────────
function ReportModal({review,onSubmit,onClose,loading}){
  const [reason,setReason]=useState("");
  const [detail,setDetail]=useState("");
  const [error,setError]=useState("");
  const reasons=["Ofensa pessoal ou xingamento","Conteúdo discriminatório","Informação falsa ou calúnia","Não é avaliação acadêmica","Linguagem inapropriada","Outro"];
  const handle=()=>{if(!reason){setError("Selecione o motivo.");return;}onSubmit({review_id:review.id,reason,detail});};
  return(
    <Modal onClose={onClose}>
      <MHead label="Denunciar" title="Reportar Conteúdo" onClose={onClose}/>
      <div style={{background:C.bg,borderRadius:10,padding:"0.75rem 1rem",marginBottom:"1rem",border:`1px solid ${C.border}`,fontSize:"0.8rem",color:C.textMuted}}>
        <span style={{color:C.text,fontWeight:600}}>{review.author}</span> · {review.subject}
        {review.comment&&<div style={{marginTop:4,fontStyle:"italic"}}>"{review.comment.substring(0,80)}{review.comment.length>80?"...":""}"</div>}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"0.5rem",marginBottom:"1rem"}}>
        <label style={lbl}>Motivo</label>
        {reasons.map(r=>(
          <label key={r} style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer",padding:"9px 12px",
            background:reason===r?C.blueLight:C.bg,border:`1.5px solid ${reason===r?C.blue:C.border}`,borderRadius:8}}>
            <input type="radio" name="reason" value={r} checked={reason===r} onChange={()=>setReason(r)} style={{accentColor:C.blue}}/>
            <span style={{fontSize:"0.83rem",color:reason===r?C.blue:C.textMid,fontWeight:reason===r?600:400}}>{r}</span>
          </label>
        ))}
      </div>
      <div style={{marginBottom:"1rem"}}>
        <label style={lbl}>Detalhes (opcional)</label>
        <textarea value={detail} onChange={e=>setDetail(e.target.value)} placeholder="Explique melhor..." rows={2} style={{...inp,resize:"vertical"}}/>
      </div>
      {error&&<div style={{color:"#dc2626",fontSize:"0.82rem",marginBottom:"0.75rem"}}>{error}</div>}
      <div style={{display:"flex",gap:"0.75rem"}}>
        <button onClick={onClose} style={{...btnGhost,flex:1,justifyContent:"center"}}>Cancelar</button>
        <button onClick={handle} disabled={loading} style={{...btnBlue,flex:1,justifyContent:"center",background:loading?"#94a3b8":"#dc2626"}}>{loading?"Enviando...":"Enviar Denúncia"}</button>
      </div>
    </Modal>
  );
}

// ── Add Prof ──────────────────────────────────────────────────────────────────
function AddProfForm({onSubmit,onClose,loading}){
  const [form,setForm]=useState({name:"",subjects:""});
  const [error,setError]=useState("");
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const handle=()=>{
    if(!form.name.trim()){setError("Informe o nome.");return;}
    if(!form.subjects.trim()){setError("Informe ao menos uma disciplina.");return;}
    onSubmit({name:form.name.trim(),subjects:form.subjects.split(",").map(s=>s.trim()).filter(Boolean)});
  };
  return(
    <>
      <MHead label="Novo Registro" title="Cadastrar Professor" onClose={onClose}/>
      <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
        <div><label style={lbl}>Nome completo</label><input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Prof. Dr. João Silva" style={inp}/></div>
        <div><label style={lbl}>Disciplinas (separadas por vírgula)</label><input value={form.subjects} onChange={e=>set("subjects",e.target.value)} placeholder="Hidrologia, Saneamento Básico" style={inp}/></div>
        {error&&<div style={{color:"#dc2626",fontSize:"0.82rem"}}>{error}</div>}
        <button onClick={handle} style={{...btnBlue,width:"100%",justifyContent:"center"}} disabled={loading}>{loading?"Cadastrando...":"Cadastrar Professor"}</button>
      </div>
    </>
  );
}

// ── Review Form ───────────────────────────────────────────────────────────────
function ReviewForm({prof,preSubject,onSubmit,onClose,loading}){
  const [form,setForm]=useState({
    subject:preSubject||prof.subjects[0]||"",semester:"",
    overall:0,didactic:0,availability:0,difficulty:0,
    comment:"",anonymous:true,author:"",
  });
  const [agreed,setAgreed]=useState(false);
  const [error,setError]=useState("");
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const handle=()=>{
    if(!form.overall||!form.didactic||!form.availability||!form.difficulty){setError("Dê uma nota em todos os critérios.");return;}
    if(!form.semester.trim()){setError("Informe o semestre.");return;}
    if(!agreed){setError("Aceite os termos para publicar.");return;}
    if(form.comment&&containsBadWord(form.comment)){setError("Comentário contém linguagem inapropriada.");return;}
    const code=genCode();
    onSubmit({professor_id:prof.id,subject:form.subject,semester:form.semester,
      overall:form.overall,didactic:form.didactic,availability:form.availability,difficulty:form.difficulty,
      comment:form.comment,author:form.anonymous?"Anônimo":(form.author.trim()||"Anônimo"),delete_code:code},code);
  };
  return(
    <>
      <MHead label="Avaliar Professor" title={prof.name} onClose={onClose}/>
      <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:8,padding:"0.75rem 1rem",marginBottom:"1rem",fontSize:"0.8rem",color:"#92400e"}}>
        ⚠️ <strong>Aviso:</strong> Avalie com base na sua experiência acadêmica. Ofensas são proibidas.
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
        <div>
          <label style={lbl}>Disciplina cursada</label>
          <select value={form.subject} onChange={e=>set("subject",e.target.value)} style={inp}>
            {prof.subjects.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div><label style={lbl}>Semestre / Período</label><input value={form.semester} onChange={e=>set("semester",e.target.value)} placeholder="Ex: 2024.2" style={inp}/></div>
        {[{key:"overall",label:"Nota Geral"},{key:"didactic",label:"Didática"},{key:"availability",label:"Disponibilidade"},{key:"difficulty",label:"Exigência"}].map(({key,label})=>(
          <div key={key}><label style={lbl}>{label}</label><StarPicker value={form[key]} onChange={v=>set(key,v)}/></div>
        ))}
        <div>
          <label style={lbl}>Comentário (opcional)</label>
          <textarea value={form.comment} onChange={e=>set("comment",e.target.value)} placeholder="Compartilhe sua experiência acadêmica..." rows={3} style={{...inp,resize:"vertical"}}/>
        </div>
        <label style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}>
          <input type="checkbox" checked={form.anonymous} onChange={e=>set("anonymous",e.target.checked)} style={{accentColor:C.blue,width:16,height:16}}/>
          <span style={{color:C.textMid,fontSize:"0.85rem"}}>Avaliar anonimamente</span>
        </label>
        {!form.anonymous&&<div><label style={lbl}>Seu nome</label><input value={form.author} onChange={e=>set("author",e.target.value)} placeholder="Nome que aparecerá" style={inp}/></div>}
        <label style={{display:"flex",alignItems:"flex-start",gap:10,cursor:"pointer",background:C.bg,padding:"10px 12px",borderRadius:8,border:`1.5px solid ${C.border}`}}>
          <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} style={{accentColor:C.blue,width:16,height:16,marginTop:2,flexShrink:0}}/>
          <span style={{color:C.textMid,fontSize:"0.8rem",lineHeight:1.5}}>Declaro que minha avaliação é baseada em experiência real, não contém ofensas ou informações falsas, e que sou o único responsável pelo conteúdo publicado.</span>
        </label>
        {error&&<div style={{color:"#dc2626",fontSize:"0.82rem"}}>{error}</div>}
        <button onClick={handle} style={{...btnBlue,width:"100%",justifyContent:"center"}} disabled={loading}>{loading?"Publicando...":"Publicar Avaliação"}</button>
      </div>
    </>
  );
}

// ── Delete ────────────────────────────────────────────────────────────────────
function DeleteModal({onConfirm,onClose,loading}){
  const [code,setCode]=useState("");
  const [error,setError]=useState("");
  const handle=()=>{if(!code.trim()){setError("Digite o código.");return;}onConfirm(code.trim().toUpperCase());};
  return(
    <Modal onClose={onClose}>
      <MHead label="Remover" title="Confirmar Exclusão" onClose={onClose}/>
      <p style={{color:C.textMuted,fontSize:"0.85rem",marginBottom:"1.25rem"}}>Digite o código de 6 caracteres gerado quando você publicou a avaliação.</p>
      <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
        <div><label style={lbl}>Código de Exclusão</label>
          <input value={code} onChange={e=>setCode(e.target.value)} placeholder="Ex: A3BX9K" maxLength={6}
            style={{...inp,textTransform:"uppercase",letterSpacing:6,fontSize:"1.2rem",textAlign:"center"}}/>
        </div>
        {error&&<div style={{color:"#dc2626",fontSize:"0.82rem"}}>{error}</div>}
        <button onClick={handle} disabled={loading} style={{...btnBlue,width:"100%",justifyContent:"center",background:loading?"#94a3b8":"#dc2626"}}>{loading?"Excluindo...":"Excluir Avaliação"}</button>
      </div>
    </Modal>
  );
}

// ── Code Modal ────────────────────────────────────────────────────────────────
function CodeModal({code,onClose}){
  const [copied,setCopied]=useState(false);
  const copy=()=>{navigator.clipboard.writeText(code).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);});};
  return(
    <Modal onClose={onClose}>
      <div style={{textAlign:"center"}}>
        <div style={{width:64,height:64,background:"#dcfce7",borderRadius:32,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 1rem",fontSize:"1.8rem"}}>✅</div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",color:C.text,fontWeight:800,marginBottom:8}}>Avaliação publicada!</div>
        <p style={{color:C.textMuted,fontSize:"0.85rem",marginBottom:"1.5rem",lineHeight:1.6}}>
          Guarde este código para excluir sua avaliação no futuro.<br/>
          <strong style={{color:"#dc2626"}}>Ele não poderá ser recuperado depois.</strong>
        </p>
        <div style={{background:C.bg,border:`2px dashed ${C.blue}`,borderRadius:14,padding:"1.5rem",marginBottom:"1.25rem"}}>
          <div style={{fontSize:"0.7rem",color:C.textLight,textTransform:"uppercase",letterSpacing:1.5,marginBottom:8}}>Código de exclusão</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2.5rem",fontWeight:800,color:C.blue,letterSpacing:10}}>{code}</div>
        </div>
        <div style={{display:"flex",gap:"0.75rem"}}>
          <button onClick={copy} style={{...btnGhost,flex:1,justifyContent:"center"}}>{copied?"✓ Copiado!":"Copiar código"}</button>
          <button onClick={onClose} style={{...btnBlue,flex:1,justifyContent:"center"}}>Entendido</button>
        </div>
      </div>
    </Modal>
  );
}

// ── Prof Detail ───────────────────────────────────────────────────────────────
function ProfDetail({prof,onClose,onReview,onDeleteReview,onReport,defaultSubject}){
  const [activeSubject,setActiveSubject]=useState(defaultSubject||prof.subjects[0]||"");
  const [deletingReview,setDeletingReview]=useState(null);
  const [reportingReview,setReportingReview]=useState(null);
  const [delLoading,setDelLoading]=useState(false);
  const [repLoading,setRepLoading]=useState(false);

  const subjectReviews=prof.reviews.filter(r=>r.subject===activeSubject);
  const avgAll=avg(prof.reviews.map(r=>r.overall));
  const subAvg=key=>avg(subjectReviews.map(r=>r[key]));
  const subOverall=avg(subjectReviews.map(r=>r.overall));
  const b=badge(subOverall);

  const handleDelete=async(code)=>{if(deletingReview.delete_code!==code)return false;setDelLoading(true);await onDeleteReview(deletingReview.id);setDelLoading(false);setDeletingReview(null);return true;};
  const handleReport=async(data)=>{setRepLoading(true);await onReport(data);setRepLoading(false);setReportingReview(null);};

  return(
    <>
      <MHead label="Perfil do Professor" title={prof.name} onClose={onClose}/>
      {prof.reviews.length>0&&(
        <div style={{display:"flex",gap:"1rem",background:C.bg,borderRadius:12,padding:"1rem 1.25rem",marginBottom:"1.25rem",flexWrap:"wrap",border:`1px solid ${C.border}`}}>
          <div style={{textAlign:"center",minWidth:80}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2.8rem",fontWeight:800,color:C.text,lineHeight:1}}>{avgAll.toFixed(1)}</div>
            <div style={{color:"#f59e0b",fontSize:"1rem"}}>{stars(avgAll)}</div>
            <div style={{fontSize:"0.68rem",color:C.textLight,marginTop:2}}>{prof.reviews.length} avaliações</div>
          </div>
          <div style={{flex:1,minWidth:160}}>
            <div style={{fontSize:"0.7rem",color:C.textLight,marginBottom:6,textTransform:"uppercase",letterSpacing:0.5}}>Disciplinas</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
              {prof.subjects.map(s=><span key={s} style={{fontSize:"0.72rem",padding:"3px 10px",background:C.blueLight,color:C.blue,borderRadius:20,fontWeight:500}}>{s}</span>)}
            </div>
          </div>
        </div>
      )}
      <div style={{marginBottom:"1.25rem"}}>
        <div style={{fontSize:"0.7rem",color:C.textLight,textTransform:"uppercase",letterSpacing:0.5,marginBottom:8}}>Avaliações por disciplina</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {prof.subjects.map(s=>{
            const count=prof.reviews.filter(r=>r.subject===s).length;
            const isActive=activeSubject===s;
            return(
              <button key={s} onClick={()=>setActiveSubject(s)} style={{padding:"7px 16px",borderRadius:20,fontSize:"0.8rem",cursor:"pointer",
                border:`2px solid ${isActive?C.blue:C.border}`,background:isActive?C.blueLight:C.white,
                color:isActive?C.blue:C.textMuted,fontWeight:isActive?700:400,transition:"all 0.15s"}}>
                {s}{count>0&&<span style={{opacity:0.6,marginLeft:4}}>({count})</span>}
              </button>
            );
          })}
        </div>
      </div>
      {subjectReviews.length>0&&(
        <div style={{background:C.bg,borderRadius:12,padding:"1rem 1.25rem",marginBottom:"1.25rem",border:`1px solid ${C.border}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.75rem"}}>
            <div style={{fontSize:"0.82rem",color:C.textMuted}}>Média em <strong style={{color:C.text}}>{activeSubject}</strong></div>
            <span style={{fontSize:"0.75rem",fontWeight:700,color:b.color,background:b.bg,padding:"3px 10px",borderRadius:20}}>{b.label}</span>
          </div>
          <BarStat label="Didática" value={subAvg("didactic")}/>
          <BarStat label="Disponibilidade" value={subAvg("availability")}/>
          <BarStat label="Exigência" value={subAvg("difficulty")}/>
        </div>
      )}
      <button onClick={()=>onReview(activeSubject)} style={{...btnBlue,width:"100%",justifyContent:"center",marginBottom:"1.25rem"}}>✏️ Avaliar em {activeSubject}</button>
      {subjectReviews.length===0?(
        <div style={{textAlign:"center",padding:"2rem",border:`2px dashed ${C.border}`,borderRadius:12,color:C.textLight,fontSize:"0.85rem"}}>
          Nenhuma avaliação ainda para <strong style={{color:C.textMuted}}>{activeSubject}</strong>.<br/>Seja o primeiro!
        </div>
      ):(
        <div style={{display:"flex",flexDirection:"column",gap:"0.75rem"}}>
          <div style={{fontSize:"0.7rem",color:C.textLight,textTransform:"uppercase",letterSpacing:0.5}}>{subjectReviews.length} avaliação{subjectReviews.length!==1?"ões":""}</div>
          {[...subjectReviews].reverse().map(r=>(
            <div key={r.id} style={{background:C.white,borderRadius:12,padding:"1rem 1.1rem",border:`1.5px solid ${C.border}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{color:"#f59e0b"}}>{stars(r.overall)}</span>
                  <span style={{fontWeight:700,color:C.text,fontSize:"0.9rem"}}>{r.overall}.0</span>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:"0.7rem",color:C.textLight}}>{r.author} · {new Date(r.created_at).toLocaleDateString("pt-BR")}</span>
                  <button onClick={()=>setReportingReview(r)} style={{background:"none",border:"none",cursor:"pointer",fontSize:13,color:C.textLight,padding:2}}
                    onMouseEnter={e=>e.target.style.color="#dc2626"} onMouseLeave={e=>e.target.style.color=C.textLight}>🚩</button>
                  <button onClick={()=>setDeletingReview(r)} style={{background:"none",border:"none",cursor:"pointer",fontSize:13,color:C.textLight,padding:2}}>🗑️</button>
                </div>
              </div>
              <div style={{fontSize:"0.72rem",color:C.textLight,marginBottom:r.comment?5:0}}>{r.semester}</div>
              {r.comment&&<div style={{fontSize:"0.85rem",color:C.textMid,lineHeight:1.6}}>{r.comment}</div>}
            </div>
          ))}
        </div>
      )}
      {deletingReview&&<DeleteModal onConfirm={handleDelete} onClose={()=>setDeletingReview(null)} loading={delLoading}/>}
      {reportingReview&&<ReportModal review={reportingReview} onSubmit={handleReport} onClose={()=>setReportingReview(null)} loading={repLoading}/>}
    </>
  );
}

// ── Prof Card ─────────────────────────────────────────────────────────────────
function ProfCard({prof,onClick,highlightSubject}){
  const ratings=prof.reviews.map(r=>r.overall);
  const avgRating=avg(ratings);
  const b=badge(avgRating);
  const [hov,setHov]=useState(false);
  return(
    <div onClick={()=>onClick(prof,highlightSubject)}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:C.white,border:`1.5px solid ${hov?C.blue:C.border}`,borderRadius:14,
        padding:"1.4rem",cursor:"pointer",transition:"all 0.2s",
        boxShadow:hov?"0 6px 24px rgba(59,80,224,0.12)":"0 1px 3px rgba(0,0,0,0.04)",
        transform:hov?"translateY(-2px)":"none"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12}}>
        <div style={{flex:1}}>
          <div style={{fontSize:"0.65rem",color:C.blue,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,marginBottom:6}}>Professor</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.05rem",fontWeight:700,color:C.text,marginBottom:10,lineHeight:1.3}}>{prof.name}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
            {prof.subjects.map(s=>(
              <span key={s} style={{fontSize:"0.68rem",padding:"3px 9px",
                background:s===highlightSubject?C.blueLight:"#f3f4f6",
                color:s===highlightSubject?C.blue:C.textMuted,
                border:s===highlightSubject?`1px solid #bfdbfe`:"1px solid transparent",
                borderRadius:20,fontWeight:s===highlightSubject?600:400}}>{s}</span>
            ))}
          </div>
        </div>
        <div style={{textAlign:"right",flexShrink:0}}>
          {ratings.length>0?(
            <>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2rem",fontWeight:800,color:C.text,lineHeight:1}}>{avgRating.toFixed(1)}</div>
              <div style={{color:"#f59e0b",fontSize:"0.85rem",margin:"2px 0"}}>{stars(avgRating)}</div>
              <span style={{fontSize:"0.68rem",fontWeight:700,color:b.color,background:b.bg,padding:"2px 8px",borderRadius:20}}>{b.label}</span>
              <div style={{fontSize:"0.65rem",color:C.textLight,marginTop:3}}>{ratings.length} av.</div>
            </>
          ):<span style={{fontSize:"0.72rem",color:C.textLight}}>Sem avaliações</span>}
        </div>
      </div>
    </div>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer({onTerms}){
  return(
    <footer style={{borderTop:`1px solid ${C.border}`,background:C.white,padding:"2rem 1.5rem"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"2rem",flexWrap:"wrap",marginBottom:"1.25rem"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:32,height:32,background:C.blue,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem"}}>🎓</div>
            <div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1rem",fontWeight:800,color:C.text}}>AvaliaProf</div>
              <div style={{fontSize:"0.7rem",color:C.textLight}}>Avaliação acadêmica independente</div>
            </div>
          </div>
          <button onClick={onTerms} style={{background:"none",border:"none",color:C.textMuted,fontSize:"0.82rem",cursor:"pointer",textDecoration:"underline",padding:0}}>Termos de Uso</button>
        </div>
        <div style={{background:"#f9fafb",border:`1px solid ${C.border}`,borderRadius:10,padding:"0.9rem 1.1rem",marginBottom:"1rem"}}>
          <div style={{fontSize:"0.73rem",color:C.textLight,lineHeight:1.7}}>
            <strong style={{color:C.textMuted}}>⚖️ Isenção de Responsabilidade:</strong> As opiniões publicadas são de <strong style={{color:C.textMuted}}>inteira responsabilidade de seus autores</strong> e não representam a posição do AvaliaProf. Conteúdo impróprio pode ser reportado pelo botão 🚩 em cada avaliação.
          </div>
        </div>
        <div style={{textAlign:"center",fontSize:"0.72rem",color:C.textLight}}>
          © {new Date().getFullYear()} AvaliaProf · Todos os direitos reservados
        </div>
      </div>
    </footer>
  );
}

// ── StatIcon ──────────────────────────────────────────────────────────────────
function StatIcon({icon}){
  return(
    <div style={{width:44,height:44,background:"#e5e7eb",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 8px",fontSize:"1.2rem"}}>{icon}</div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App(){
  const [professors,setProfessors]=useState([]);
  const [loading,setLoading]=useState(true);
  const [actionLoading,setActionLoading]=useState(false);
  const [search,setSearch]=useState("");
  const [selected,setSelected]=useState(null);
  const [selectedSubject,setSelectedSubject]=useState(null);
  const [modal,setModal]=useState(null);
  const [reviewSubject,setReviewSubject]=useState(null);
  const [lastCode,setLastCode]=useState("");
  const [toast,setToast]=useState("");
  const [showTerms,setShowTerms]=useState(false);
  const [page,setPage]=useState("home");

  const showToast=msg=>{setToast(msg);setTimeout(()=>setToast(""),3500);};

  const fetchAll=async()=>{
    setLoading(true);
    const{data:profs}=await supabase.from("professors").select("*").order("name");
    const{data:reviews}=await supabase.from("reviews").select("*").order("created_at");
    if(profs)setProfessors(profs.map(p=>({...p,reviews:(reviews||[]).filter(r=>r.professor_id===p.id)})));
    setLoading(false);
  };
  useEffect(()=>{fetchAll();},[]);

  const addProfessor=async data=>{setActionLoading(true);const{error}=await supabase.from("professors").insert([data]);if(error)showToast("Erro ao cadastrar.");else{showToast("Professor cadastrado!");setModal(null);await fetchAll();}setActionLoading(false);};
  const addReview=async(review,code)=>{setActionLoading(true);const{error}=await supabase.from("reviews").insert([review]);if(error)showToast("Erro ao publicar.");else{setLastCode(code);await fetchAll();setModal("code");}setActionLoading(false);};
  const handleDeleteReview=async reviewId=>{setActionLoading(true);await supabase.from("reviews").delete().eq("id",reviewId);await fetchAll();showToast("Avaliação removida.");setActionLoading(false);};
  const handleReport=async data=>{await supabase.from("reports").insert([data]);showToast("Denúncia enviada!");};
  const openProf=(prof,subject)=>{setSelected(prof);setSelectedSubject(subject||null);setModal("detail");};

  const q=search.trim().toLowerCase();
  let results=[],searchMode="all";
  if(!q){results=professors.map(p=>({prof:p,highlight:null}));}
  else{
    const byName=professors.filter(p=>p.name.toLowerCase().includes(q));
    const bySubject=[];
    professors.forEach(p=>p.subjects.forEach(s=>{if(s.toLowerCase().includes(q))bySubject.push({prof:p,highlight:s});}));
    if(byName.length&&!bySubject.length){results=byName.map(p=>({prof:p,highlight:null}));searchMode="prof";}
    else if(bySubject.length&&!byName.length){results=bySubject;searchMode="subject";}
    else{const seen=new Set();byName.forEach(p=>{if(!seen.has(p.id)){seen.add(p.id);results.push({prof:p,highlight:null});}});bySubject.forEach(({prof:p,highlight:h})=>{if(!seen.has(p.id)){seen.add(p.id);results.push({prof:p,highlight:h});}});}
  }
  results.sort((a,b)=>avg(b.prof.reviews.map(r=>r.overall))-avg(a.prof.reviews.map(r=>r.overall)));
  const currentProf=selected?professors.find(p=>p.id===selected.id):null;
  const totalReviews=professors.reduce((s,p)=>s+p.reviews.length,0);
  const globalAvg=avg(professors.flatMap(p=>p.reviews.map(r=>r.overall)));

  return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'Inter','Segoe UI',sans-serif",color:C.text,display:"flex",flexDirection:"column"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&family=Inter:wght@400;500;600;700&display=swap');
        @keyframes slideUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box;}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#f1f5f9}::-webkit-scrollbar-thumb{background:#d1d5db;border-radius:3px}
        select option{background:white}
        input::placeholder,textarea::placeholder{color:#9ca3af}
        input:focus,select:focus,textarea:focus{border-color:#3b50e0!important;outline:none;box-shadow:0 0 0 3px rgba(59,80,224,0.1)}
      `}</style>

      {/* NAV — exatamente como a referência */}
      <nav style={{background:C.white,borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,zIndex:100,boxShadow:"0 1px 6px rgba(0,0,0,0.05)"}}>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"0 2rem",display:"flex",alignItems:"center",justifyContent:"space-between",height:60}}>
          {/* Logo */}
          <button onClick={()=>setPage("home")} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:10,padding:0}}>
            <div style={{width:36,height:36,background:C.blue,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem"}}>🎓</div>
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:"1.15rem",fontWeight:800,color:C.text}}>AvaliaProf</span>
          </button>
          {/* Nav links */}
          <div style={{display:"flex",alignItems:"center",gap:"0.25rem"}}>
            <button onClick={()=>setPage("home")} style={{background:page==="home"?C.blue:"none",color:page==="home"?C.white:C.textMuted,
              border:"none",borderRadius:8,padding:"8px 16px",fontSize:"0.875rem",fontWeight:600,cursor:"pointer",
              display:"flex",alignItems:"center",gap:6}}>
              🏠 Início
            </button>
            <button onClick={()=>setPage("list")} style={{background:"none",color:C.textMuted,border:"none",borderRadius:8,
              padding:"8px 16px",fontSize:"0.875rem",fontWeight:500,cursor:"pointer",
              display:"flex",alignItems:"center",gap:6}}>
              🔍 Professores
            </button>
            <button onClick={()=>{setModal("review-quick");}} style={{background:"none",color:C.textMuted,border:"none",borderRadius:8,
              padding:"8px 16px",fontSize:"0.875rem",fontWeight:500,cursor:"pointer",
              display:"flex",alignItems:"center",gap:6}}>
              ⭐ Avaliar
            </button>
          </div>
        </div>
      </nav>

      {/* HOME */}
      {page==="home"&&(
        <div style={{flex:1}}>
          {/* Hero — fundo cinza-azulado igual à ref */}
          <div style={{background:"linear-gradient(160deg,#eef1fb 0%,#e8edf8 40%,#f0eef8 100%)",padding:"80px 1.5rem 70px",textAlign:"center"}}>
            <div style={{maxWidth:780,margin:"0 auto"}}>
              {/* Badge */}
              <div style={{display:"inline-flex",alignItems:"center",gap:8,background:C.white,border:`1.5px solid ${C.border}`,borderRadius:30,padding:"7px 18px",marginBottom:"2rem",fontSize:"0.85rem",color:C.textMid,fontWeight:500}}>
                👥 Feito por alunos, para alunos
              </div>
              {/* Título — duas linhas, serif bold, igual à ref */}
              <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.6rem,6vw,4.2rem)",fontWeight:900,color:C.text,lineHeight:1.1,margin:"0 0 1.25rem",letterSpacing:-1}}>
                Escolha seus professores<br/>
                <span style={{color:C.blue,fontStyle:"italic"}}>com confiança</span>
              </h1>
              <p style={{color:C.textMuted,fontSize:"1.05rem",margin:"0 auto 2.5rem",maxWidth:560,lineHeight:1.7}}>
                Descubra as avaliações reais de quem já foi aluno. Encontre os melhores professores para cada matéria antes de fazer sua matrícula.
              </p>
              {/* 3 botões — igual à ref */}
              <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",flexWrap:"wrap"}}>
                <button onClick={()=>setPage("list")} style={{...btnBlue,padding:"13px 28px",fontSize:"1rem",borderRadius:12}}>
                  🔍 Explorar Professores
                </button>
                <button onClick={()=>setModal("add")} style={{...btnGhost,padding:"13px 28px",fontSize:"1rem",borderRadius:12}}>
                  ＋ Avaliar um Professor
                </button>
                <button onClick={()=>setModal("add")} style={{background:"none",border:"none",color:C.textMuted,padding:"13px 20px",fontSize:"1rem",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:8,fontFamily:"inherit"}}>
                  👤 Cadastrar Professor
                </button>
              </div>
            </div>
          </div>

          {/* Stats — ícones cinza igual à ref */}
          <div style={{background:C.white,borderBottom:`1px solid ${C.border}`}}>
            <div style={{maxWidth:700,margin:"0 auto",padding:"2.5rem 1.5rem",display:"flex",justifyContent:"center",gap:"4rem",flexWrap:"wrap"}}>
              {[
                {icon:"👥",v:professors.length,l:"Professores"},
                {icon:"💬",v:totalReviews,l:"Avaliações"},
                {icon:"⭐",v:globalAvg>0?globalAvg.toFixed(1):"—",l:"Nota Média"},
              ].map(({icon,v,l})=>(
                <div key={l} style={{textAlign:"center"}}>
                  <StatIcon icon={icon}/>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2rem",fontWeight:800,color:C.text,lineHeight:1}}>{v}</div>
                  <div style={{fontSize:"0.78rem",color:C.textLight,marginTop:4}}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top professores */}
          {professors.filter(p=>p.reviews.length>0).length>0&&(
            <div style={{maxWidth:1100,margin:"0 auto",padding:"3rem 1.5rem"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem"}}>
                <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:800,color:C.text,margin:0}}>Mais Bem Avaliados</h2>
                <button onClick={()=>setPage("list")} style={{...btnGhost,padding:"8px 16px",fontSize:"0.85rem"}}>Ver todos →</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"1rem"}}>
                {[...professors].filter(p=>p.reviews.length>0).sort((a,b)=>avg(b.reviews.map(r=>r.overall))-avg(a.reviews.map(r=>r.overall))).slice(0,3).map(p=>(
                  <ProfCard key={p.id} prof={p} onClick={openProf}/>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* PROFESSORS LIST */}
      {page==="list"&&(
        <div style={{flex:1}}>
          <div style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:"2rem 1.5rem"}}>
            <div style={{maxWidth:1100,margin:"0 auto"}}>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",fontWeight:800,color:C.text,margin:"0 0 1rem"}}>Explorar Professores</h2>
              <input value={search} onChange={e=>setSearch(e.target.value)}
                placeholder="🔍  Buscar por professor ou disciplina..."
                style={{...inp,maxWidth:560,fontSize:"0.95rem",borderRadius:10,padding:"12px 16px"}}/>
              {q&&<div style={{marginTop:8,fontSize:"0.8rem",color:C.textMuted}}>
                {results.length===0?"Nenhum resultado.":searchMode==="subject"
                  ?`${results.length} professor${results.length!==1?"es":""} ministra${results.length===1?"":"m"} essa disciplina`
                  :`${results.length} resultado${results.length!==1?"s":""} encontrado${results.length!==1?"s":""}`}
              </div>}
            </div>
          </div>
          <div style={{maxWidth:1100,margin:"0 auto",padding:"2rem 1.5rem"}}>
            {loading?(
              <div style={{textAlign:"center",padding:"4rem",color:C.textLight}}>Carregando...</div>
            ):results.length===0&&professors.length===0?(
              <div style={{textAlign:"center",padding:"4rem 2rem",border:`2px dashed ${C.border}`,borderRadius:16,background:C.white}}>
                <div style={{fontSize:"3rem",marginBottom:"1rem"}}>🎓</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.3rem",color:C.text,marginBottom:8}}>Nenhum professor cadastrado ainda</div>
                <div style={{color:C.textLight,fontSize:"0.85rem",marginBottom:"1.5rem"}}>Seja o primeiro!</div>
                <button onClick={()=>setModal("add")} style={{...btnBlue,padding:"12px 28px"}}>Cadastrar Primeiro Professor</button>
              </div>
            ):results.length===0?(
              <div style={{textAlign:"center",padding:"3rem",color:C.textLight}}>Nenhum resultado para "<span style={{color:C.textMuted}}>{search}</span>"</div>
            ):(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"1rem"}}>
                {results.map(({prof,highlight})=><ProfCard key={prof.id} prof={prof} highlightSubject={highlight} onClick={openProf}/>)}
              </div>
            )}
          </div>
        </div>
      )}

      <Footer onTerms={()=>setShowTerms(true)}/>

      {/* Modals */}
      {modal==="detail"&&currentProf&&<Modal onClose={()=>setModal(null)}><ProfDetail prof={currentProf} defaultSubject={selectedSubject} onClose={()=>setModal(null)} onReview={subject=>{setReviewSubject(subject);setModal("review");}} onDeleteReview={handleDeleteReview} onReport={handleReport}/></Modal>}
      {modal==="review"&&currentProf&&<Modal onClose={()=>setModal("detail")}><ReviewForm prof={currentProf} preSubject={reviewSubject} onSubmit={addReview} onClose={()=>setModal("detail")} loading={actionLoading}/></Modal>}
      {modal==="add"&&<Modal onClose={()=>setModal(null)}><AddProfForm onSubmit={addProfessor} onClose={()=>setModal(null)} loading={actionLoading}/></Modal>}
      {modal==="code"&&<CodeModal code={lastCode} onClose={()=>setModal("detail")}/>}
      {showTerms&&<TermsModal onClose={()=>setShowTerms(false)}/>}

      {toast&&<div style={{position:"fixed",bottom:"2rem",left:"50%",transform:"translateX(-50%)",background:"#1f2937",color:"white",padding:"12px 24px",borderRadius:12,fontSize:"0.875rem",fontWeight:600,boxShadow:"0 8px 30px rgba(0,0,0,0.2)",zIndex:2000,animation:"slideUp 0.3s ease",whiteSpace:"nowrap"}}>✓ {toast}</div>}
    </div>
  );
}