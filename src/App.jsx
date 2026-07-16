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
function containsBadWord(t){const l=t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");return BLOCKED_WORDS.some(w=>new RegExp("\\b"+w.normalize("NFD").replace(/[\u0300-\u036f]/g,"")+"\\b").test(l));}
function avg(arr){if(!arr.length)return 0;return arr.reduce((s,v)=>s+v,0)/arr.length;}
function stars(n){const f=Math.round(n);return"★".repeat(f)+"☆".repeat(5-f);}
function badge(n){
  if(n>=4.5)return{label:"Excelente",color:"#15803d",bg:"#dcfce7"};
  if(n>=3.5)return{label:"Bom",color:"#1d4ed8",bg:"#dbeafe"};
  if(n>=2.5)return{label:"Regular",color:"#b45309",bg:"#fef3c7"};
  return{label:"Difícil",color:"#dc2626",bg:"#fee2e2"};
}
function genCode(){return Math.random().toString(36).substring(2,8).toUpperCase();}

const BLUE="#3b50e0";
const inp={width:"100%",background:"#fff",border:"1.5px solid #e5e7eb",borderRadius:8,padding:"10px 14px",color:"#111827",fontSize:"0.9rem",outline:"none",boxSizing:"border-box",fontFamily:"inherit"};
const lbl={display:"block",fontSize:"0.72rem",fontWeight:700,color:"#6b7280",marginBottom:6,textTransform:"uppercase",letterSpacing:0.8};
const btnBlue={background:BLUE,color:"#fff",border:"none",borderRadius:12,padding:"13px 24px",fontSize:"1rem",fontWeight:600,cursor:"pointer",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,width:"100%",boxSizing:"border-box"};
const btnWhite={background:"#fff",color:"#111827",border:"1.5px solid #e5e7eb",borderRadius:12,padding:"13px 24px",fontSize:"1rem",fontWeight:500,cursor:"pointer",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,width:"100%",boxSizing:"border-box"};

function StarPicker({value,onChange}){
  const [hov,setHov]=useState(0);
  return <div style={{display:"flex",gap:4}}>{[1,2,3,4,5].map(s=><span key={s} onMouseEnter={()=>setHov(s)} onMouseLeave={()=>setHov(0)} onClick={()=>onChange(s)} style={{fontSize:30,cursor:"pointer",userSelect:"none",color:s<=(hov||value)?"#f59e0b":"#d1d5db"}}>★</span>)}</div>;
}

function Modal({children,onClose}){
  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:"1rem",backdropFilter:"blur(4px)"}}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:16,padding:"1.5rem",maxWidth:540,width:"100%",maxHeight:"90vh",overflowY:"auto",boxShadow:"0 20px 60px rgba(0,0,0,0.15)",animation:"slideUp 0.2s ease"}}>
        {children}
      </div>
    </div>
  );
}

function MHead({label,title,onClose}){
  return(
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1.25rem"}}>
      <div>
        <div style={{fontSize:"0.68rem",color:BLUE,fontWeight:700,textTransform:"uppercase",letterSpacing:1.5,marginBottom:4}}>{label}</div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.3rem",color:"#111827",fontWeight:800,lineHeight:1.2}}>{title}</div>
      </div>
      <button onClick={onClose} style={{background:"#f3f4f6",border:"none",borderRadius:8,color:"#6b7280",width:32,height:32,cursor:"pointer",fontSize:15,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginLeft:12}}>✕</button>
    </div>
  );
}

function BarStat({label,value}){
  return(
    <div style={{marginBottom:10}}>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.78rem",color:"#6b7280",marginBottom:4}}>
        <span>{label}</span><span style={{fontWeight:700,color:"#111827"}}>{value.toFixed(1)}</span>
      </div>
      <div style={{height:6,background:"#f3f4f6",borderRadius:4,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${(value/5)*100}%`,background:BLUE,borderRadius:4}}/>
      </div>
    </div>
  );
}

function TermsModal({onClose}){
  return(
    <Modal onClose={onClose}>
      <MHead label="AvaliaProf" title="Termos de Uso" onClose={onClose}/>
      <div style={{display:"flex",flexDirection:"column",gap:"0.85rem",fontSize:"0.85rem",color:"#374151",lineHeight:1.7}}>
        <div style={{background:"#eff6ff",borderRadius:10,padding:"0.9rem",border:"1px solid #bfdbfe"}}>
          <div style={{color:BLUE,fontWeight:700,marginBottom:5,fontSize:"0.73rem",textTransform:"uppercase"}}>📌 Finalidade</div>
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
        <div style={{background:"#f9fafb",borderRadius:10,padding:"0.9rem",border:"1px solid #e5e7eb"}}>
          <div style={{color:"#6b7280",fontWeight:700,marginBottom:5,fontSize:"0.73rem",textTransform:"uppercase"}}>⚖️ Responsabilidade</div>
          As opiniões são de inteira responsabilidade de seus autores e não refletem a posição do AvaliaProf.
        </div>
        <button onClick={onClose} style={btnBlue}>Entendi e Aceito</button>
      </div>
    </Modal>
  );
}

function ReportModal({review,onSubmit,onClose,loading}){
  const [reason,setReason]=useState("");
  const [detail,setDetail]=useState("");
  const [error,setError]=useState("");
  const reasons=["Ofensa pessoal ou xingamento","Conteúdo discriminatório","Informação falsa ou calúnia","Não é avaliação acadêmica","Linguagem inapropriada","Outro"];
  const handle=()=>{if(!reason){setError("Selecione o motivo.");return;}onSubmit({review_id:review.id,reason,detail});};
  return(
    <Modal onClose={onClose}>
      <MHead label="Denunciar" title="Reportar Conteúdo" onClose={onClose}/>
      <div style={{background:"#f9fafb",borderRadius:10,padding:"0.75rem",marginBottom:"1rem",border:"1px solid #e5e7eb",fontSize:"0.8rem",color:"#6b7280"}}>
        <span style={{color:"#111827",fontWeight:600}}>{review.author}</span> · {review.subject}
        {review.comment&&<div style={{marginTop:4,fontStyle:"italic"}}>"{review.comment.substring(0,80)}{review.comment.length>80?"...":""}"</div>}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"0.5rem",marginBottom:"1rem"}}>
        <label style={lbl}>Motivo</label>
        {reasons.map(r=>(
          <label key={r} style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer",padding:"9px 12px",background:reason===r?"#eff6ff":"#f9fafb",border:`1.5px solid ${reason===r?BLUE:"#e5e7eb"}`,borderRadius:8}}>
            <input type="radio" name="reason" value={r} checked={reason===r} onChange={()=>setReason(r)} style={{accentColor:BLUE}}/>
            <span style={{fontSize:"0.83rem",color:reason===r?BLUE:"#374151",fontWeight:reason===r?600:400}}>{r}</span>
          </label>
        ))}
      </div>
      <div style={{marginBottom:"1rem"}}>
        <label style={lbl}>Detalhes (opcional)</label>
        <textarea value={detail} onChange={e=>setDetail(e.target.value)} placeholder="Explique melhor..." rows={2} style={{...inp,resize:"vertical"}}/>
      </div>
      {error&&<div style={{color:"#dc2626",fontSize:"0.82rem",marginBottom:"0.75rem"}}>{error}</div>}
      <div style={{display:"flex",gap:"0.75rem"}}>
        <button onClick={onClose} style={{...btnWhite,flex:1}}>Cancelar</button>
        <button onClick={handle} disabled={loading} style={{...btnBlue,flex:1,background:loading?"#94a3b8":"#dc2626"}}>{loading?"Enviando...":"Enviar Denúncia"}</button>
      </div>
    </Modal>
  );
}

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
        <button onClick={handle} style={btnBlue} disabled={loading}>{loading?"Cadastrando...":"Cadastrar Professor"}</button>
      </div>
    </>
  );
}

function ReviewForm({prof,preSubject,onSubmit,onClose,loading}){
  const isNew = preSubject === "NEW_SUBJ";
  const [form,setForm]=useState({subject:isNew?"":preSubject||prof.subjects[0]||"",semester:"",overall:0,didactic:0,availability:0,difficulty:0,comment:"",anonymous:true,author:""});
  const [isNewSubj,setIsNewSubj]=useState(isNew);
  const [agreed,setAgreed]=useState(false);
  const [error,setError]=useState("");
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const handle=()=>{
    if(!form.subject.trim()){setError("Informe a disciplina.");return;}
    if(!form.overall||!form.didactic||!form.availability||!form.difficulty){setError("Dê uma nota em todos os critérios.");return;}
    if(!form.semester.trim()){setError("Informe o semestre.");return;}
    if(!agreed){setError("Aceite os termos para publicar.");return;}
    if(form.comment&&containsBadWord(form.comment)){setError("Comentário contém linguagem inapropriada.");return;}
    const code=genCode();
    onSubmit({professor_id:prof.id,subject:form.subject.trim(),semester:form.semester,overall:form.overall,didactic:form.didactic,availability:form.availability,difficulty:form.difficulty,comment:form.comment,author:form.anonymous?"Anônimo":(form.author.trim()||"Anônimo"),delete_code:code},code);
  };
  return(
    <>
      <MHead label="Avaliar Professor" title={prof.name} onClose={onClose}/>
      <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:8,padding:"0.75rem",marginBottom:"1rem",fontSize:"0.8rem",color:"#92400e"}}>
        ⚠️ <strong>Aviso:</strong> Avalie com base na sua experiência acadêmica. Ofensas são proibidas.
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
        <div>
          <label style={lbl}>Disciplina cursada</label>
          {!isNewSubj?(
            <div style={{display:"flex",gap:8}}>
              <select value={form.subject} onChange={e=>set("subject",e.target.value)} style={{...inp,flex:1}}>{prof.subjects.map(s=><option key={s} value={s}>{s}</option>)}</select>
              <button onClick={()=>{setIsNewSubj(true);set("subject","");}} style={{...btnWhite,width:"auto",padding:"0 12px",fontSize:"0.85rem"}}>+ Nova</button>
            </div>
          ):(
            <div style={{display:"flex",gap:8}}>
              <input value={form.subject} onChange={e=>set("subject",e.target.value)} placeholder="Digite o nome da disciplina..." style={{...inp,flex:1}}/>
              <button onClick={()=>{setIsNewSubj(false);set("subject",prof.subjects[0]||"");}} style={{...btnWhite,width:"auto",padding:"0 12px",fontSize:"0.85rem"}}>Voltar</button>
            </div>
          )}
        </div>
        <div><label style={lbl}>Semestre / Período</label><input value={form.semester} onChange={e=>set("semester",e.target.value)} placeholder="Ex: 2026.1" style={inp}/></div>
        {[{key:"overall",label:"Nota Geral"},{key:"didactic",label:"Didática"},{key:"availability",label:"Disponibilidade"},{key:"difficulty",label:"Exigência"}].map(({key,label})=>(
          <div key={key}><label style={lbl}>{label}</label><StarPicker value={form[key]} onChange={v=>set(key,v)}/></div>
        ))}
        <div><label style={lbl}>Comentário (opcional)</label><textarea value={form.comment} onChange={e=>set("comment",e.target.value)} placeholder="Compartilhe sua experiência acadêmica..." rows={3} style={{...inp,resize:"vertical"}}/></div>
        <label style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}>
          <input type="checkbox" checked={form.anonymous} onChange={e=>set("anonymous",e.target.checked)} style={{accentColor:BLUE,width:16,height:16}}/>
          <span style={{color:"#374151",fontSize:"0.85rem"}}>Avaliar anonimamente</span>
        </label>
        {!form.anonymous&&<div><label style={lbl}>Seu nome</label><input value={form.author} onChange={e=>set("author",e.target.value)} placeholder="Nome que aparecerá" style={inp}/></div>}
        <label style={{display:"flex",alignItems:"flex-start",gap:10,cursor:"pointer",background:"#f9fafb",padding:"10px 12px",borderRadius:8,border:"1.5px solid #e5e7eb"}}>
          <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} style={{accentColor:BLUE,width:16,height:16,marginTop:2,flexShrink:0}}/>
          <span style={{color:"#374151",fontSize:"0.8rem",lineHeight:1.5}}>Declaro que minha avaliação é baseada em experiência real, não contém ofensas ou informações falsas, e que sou o único responsável pelo conteúdo publicado.</span>
        </label>
        {error&&<div style={{color:"#dc2626",fontSize:"0.82rem"}}>{error}</div>}
        <button onClick={handle} style={btnBlue} disabled={loading}>{loading?"Publicando...":"Publicar Avaliação"}</button>
      </div>
    </>
  );
}
function DeleteModal({onConfirm,onClose,loading}){
  const [code,setCode]=useState("");
  const [error,setError]=useState("");
  const handle=()=>{if(!code.trim()){setError("Digite o código.");return;}onConfirm(code.trim().toUpperCase());};
  return(
    <Modal onClose={onClose}>
      <MHead label="Remover" title="Confirmar Exclusão" onClose={onClose}/>
      <p style={{color:"#6b7280",fontSize:"0.85rem",marginBottom:"1.25rem"}}>Digite o código de 6 caracteres gerado quando você publicou a avaliação.</p>
      <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
        <input value={code} onChange={e=>setCode(e.target.value)} placeholder="Ex: A3BX9K" maxLength={6} style={{...inp,textTransform:"uppercase",letterSpacing:6,fontSize:"1.2rem",textAlign:"center"}}/>
        {error&&<div style={{color:"#dc2626",fontSize:"0.82rem"}}>{error}</div>}
        <button onClick={handle} disabled={loading} style={{...btnBlue,background:loading?"#94a3b8":"#dc2626"}}>{loading?"Excluindo...":"Excluir Avaliação"}</button>
      </div>
    </Modal>
  );
}

function CodeModal({code,onClose}){
  const [copied,setCopied]=useState(false);
  const copy=()=>{navigator.clipboard.writeText(code).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);});};
  return(
    <Modal onClose={onClose}>
      <div style={{textAlign:"center"}}>
        <div style={{width:64,height:64,background:"#dcfce7",borderRadius:32,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 1rem",fontSize:"1.8rem"}}>✅</div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.4rem",color:"#111827",fontWeight:800,marginBottom:8}}>Avaliação publicada!</div>
        <p style={{color:"#6b7280",fontSize:"0.85rem",marginBottom:"1.5rem",lineHeight:1.6}}>Guarde este código para excluir sua avaliação no futuro.<br/><strong style={{color:"#dc2626"}}>Ele não poderá ser recuperado depois.</strong></p>
        <div style={{background:"#f9fafb",border:`2px dashed ${BLUE}`,borderRadius:14,padding:"1.5rem",marginBottom:"1.25rem"}}>
          <div style={{fontSize:"0.7rem",color:"#9ca3af",textTransform:"uppercase",letterSpacing:1.5,marginBottom:8}}>Código de exclusão</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2.5rem",fontWeight:800,color:BLUE,letterSpacing:10}}>{code}</div>
        </div>
        <div style={{display:"flex",gap:"0.75rem"}}>
          <button onClick={copy} style={{...btnWhite,flex:1}}>{copied?"✓ Copiado!":"Copiar código"}</button>
          <button onClick={onClose} style={{...btnBlue,flex:1}}>Entendido</button>
        </div>
      </div>
    </Modal>
  );
}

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
  const handleDelete=async code=>{if(deletingReview.delete_code!==code)return false;setDelLoading(true);await onDeleteReview(deletingReview.id);setDelLoading(false);setDeletingReview(null);return true;};
  const handleReport=async data=>{setRepLoading(true);await onReport(data);setRepLoading(false);setReportingReview(null);};
  return(
    <>
      <MHead label="Perfil do Professor" title={prof.name} onClose={onClose}/>
      {prof.reviews.length>0&&(
        <div style={{display:"flex",gap:"1rem",background:"#f9fafb",borderRadius:12,padding:"1rem",marginBottom:"1rem",flexWrap:"wrap",border:"1px solid #e5e7eb"}}>
          <div style={{textAlign:"center",minWidth:70}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2.5rem",fontWeight:800,color:"#111827",lineHeight:1}}>{avgAll.toFixed(1)}</div>
            <div style={{color:"#f59e0b"}}>{stars(avgAll)}</div>
            <div style={{fontSize:"0.68rem",color:"#9ca3af",marginTop:2}}>{prof.reviews.length} avaliações</div>
          </div>
          <div style={{flex:1,minWidth:140}}>
            <div style={{fontSize:"0.7rem",color:"#9ca3af",marginBottom:6,textTransform:"uppercase"}}>Disciplinas</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
              {prof.subjects.map(s=><span key={s} style={{fontSize:"0.72rem",padding:"3px 10px",background:"#eff6ff",color:BLUE,borderRadius:20,fontWeight:500}}>{s}</span>)}
            </div>
          </div>
        </div>
      )}
      <div style={{marginBottom:"1rem"}}>
        <div style={{fontSize:"0.7rem",color:"#9ca3af",textTransform:"uppercase",marginBottom:8}}>Avaliações por disciplina</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {prof.subjects.map(s=>{
            const count=prof.reviews.filter(r=>r.subject===s).length;
            const isActive=activeSubject===s;
            return <button key={s} onClick={()=>setActiveSubject(s)} style={{padding:"7px 14px",borderRadius:20,fontSize:"0.8rem",cursor:"pointer",border:`2px solid ${isActive?BLUE:"#e5e7eb"}`,background:isActive?"#eff6ff":"white",color:isActive?BLUE:"#6b7280",fontWeight:isActive?700:400}}>{s}{count>0&&<span style={{opacity:0.6,marginLeft:4}}>({count})</span>}</button>;
          })}
        </div>
      </div>
      {subjectReviews.length>0&&(
        <div style={{background:"#f9fafb",borderRadius:12,padding:"1rem",marginBottom:"1rem",border:"1px solid #e5e7eb"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.75rem"}}>
            <div style={{fontSize:"0.82rem",color:"#6b7280"}}>Média em <strong style={{color:"#111827"}}>{activeSubject}</strong></div>
            <span style={{fontSize:"0.75rem",fontWeight:700,color:b.color,background:b.bg,padding:"3px 10px",borderRadius:20}}>{b.label}</span>
          </div>
          <BarStat label="Didática" value={subAvg("didactic")}/>
          <BarStat label="Disponibilidade" value={subAvg("availability")}/>
          <BarStat label="Exigência" value={subAvg("difficulty")}/>
        </div>
      )}
      <div style={{display:"flex",gap:"0.75rem",marginBottom:"1rem",flexWrap:"wrap"}}>
        <button onClick={()=>onReview(activeSubject)} style={{...btnBlue,flex:1,minWidth:200}}>✏️ Avaliar em {activeSubject}</button>
        <button onClick={()=>onReview("NEW_SUBJ")} style={{...btnWhite,flex:1,minWidth:200}}>➕ Avaliar Nova Disciplina</button>
      </div>
      {subjectReviews.length===0?(
        <div style={{textAlign:"center",padding:"2rem",border:"2px dashed #e5e7eb",borderRadius:12,color:"#9ca3af",fontSize:"0.85rem"}}>
          Nenhuma avaliação ainda para <strong style={{color:"#6b7280"}}>{activeSubject}</strong>.<br/>Seja o primeiro!
        </div>
      ):(
        <div style={{display:"flex",flexDirection:"column",gap:"0.75rem"}}>
          <div style={{fontSize:"0.7rem",color:"#9ca3af",textTransform:"uppercase"}}>{subjectReviews.length} avaliação{subjectReviews.length!==1?"ões":""}</div>
          {[...subjectReviews].reverse().map(r=>(
            <div key={r.id} style={{background:"#fff",borderRadius:12,padding:"1rem",border:"1.5px solid #e5e7eb"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6,flexWrap:"wrap",gap:4}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{color:"#f59e0b"}}>{stars(r.overall)}</span>
                  <span style={{fontWeight:700,color:"#111827"}}>{r.overall}.0</span>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:"0.7rem",color:"#9ca3af"}}>{r.author} · {new Date(r.created_at).toLocaleDateString("pt-BR")}</span>
                  <button onClick={()=>setReportingReview(r)} style={{background:"none",border:"none",cursor:"pointer",fontSize:13,color:"#d1d5db",padding:2}} onMouseEnter={e=>e.target.style.color="#dc2626"} onMouseLeave={e=>e.target.style.color="#d1d5db"}>🚩</button>
                  <button onClick={()=>setDeletingReview(r)} style={{background:"none",border:"none",cursor:"pointer",fontSize:13,color:"#d1d5db",padding:2}}>🗑️</button>
                </div>
              </div>
              <div style={{fontSize:"0.72rem",color:"#9ca3af",marginBottom:r.comment?5:0}}>{r.semester}</div>
              {r.comment&&<div style={{fontSize:"0.85rem",color:"#374151",lineHeight:1.6}}>{r.comment}</div>}
            </div>
          ))}
        </div>
      )}
      {deletingReview&&<DeleteModal onConfirm={handleDelete} onClose={()=>setDeletingReview(null)} loading={delLoading}/>}
      {reportingReview&&<ReportModal review={reportingReview} onSubmit={handleReport} onClose={()=>setReportingReview(null)} loading={repLoading}/>}
    </>
  );
}
function ProfCard({prof,onClick,highlightSubject}){
  const ratings=prof.reviews.map(r=>r.overall);
  const avgRating=avg(ratings);
  const b=badge(avgRating);
  const [hov,setHov]=useState(false);
  return(
    <div onClick={()=>onClick(prof,highlightSubject)} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:"#fff",border:`1.5px solid ${hov?BLUE:"#e5e7eb"}`,borderRadius:14,padding:"1.25rem",cursor:"pointer",transition:"all 0.2s",boxShadow:hov?"0 6px 24px rgba(59,80,224,0.12)":"0 1px 3px rgba(0,0,0,0.04)",transform:hov?"translateY(-2px)":"none"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12}}>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:"0.65rem",color:BLUE,fontWeight:700,textTransform:"uppercase",letterSpacing:0.5,marginBottom:4}}>Professor</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1rem",fontWeight:700,color:"#111827",marginBottom:8,lineHeight:1.3}}>{prof.name}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
            {prof.subjects.map(s=><span key={s} style={{fontSize:"0.68rem",padding:"3px 9px",background:s===highlightSubject?"#eff6ff":"#f3f4f6",color:s===highlightSubject?BLUE:"#6b7280",border:s===highlightSubject?"1px solid #bfdbfe":"1px solid transparent",borderRadius:20,fontWeight:s===highlightSubject?600:400}}>{s}</span>)}
          </div>
        </div>
        <div style={{textAlign:"right",flexShrink:0}}>
          {ratings.length>0?(
            <>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.8rem",fontWeight:800,color:"#111827",lineHeight:1}}>{avgRating.toFixed(1)}</div>
              <div style={{color:"#f59e0b",fontSize:"0.8rem",margin:"2px 0"}}>{stars(avgRating)}</div>
              <span style={{fontSize:"0.68rem",fontWeight:700,color:b.color,background:b.bg,padding:"2px 8px",borderRadius:20}}>{b.label}</span>
              <div style={{fontSize:"0.65rem",color:"#9ca3af",marginTop:3}}>{ratings.length} av.</div>
            </>
          ):<span style={{fontSize:"0.72rem",color:"#9ca3af"}}>Sem avaliações</span>}
        </div>
      </div>
    </div>
  );
}

function Footer({onTerms}){
  return(
    <footer style={{borderTop:"1px solid #e5e7eb",background:"#fff",padding:"2rem 1rem"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"1rem",flexWrap:"wrap",marginBottom:"1rem"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:30,height:30,background:BLUE,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.9rem"}}>🎓</div>
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:"1rem",fontWeight:800,color:"#111827"}}>AvaliaProf</span>
          </div>
          <button onClick={onTerms} style={{background:"none",border:"none",color:"#6b7280",fontSize:"0.82rem",cursor:"pointer",textDecoration:"underline",padding:0}}>Termos de Uso</button>
        </div>
        <div style={{background:"#f9fafb",border:"1px solid #e5e7eb",borderRadius:10,padding:"0.9rem",marginBottom:"1rem"}}>
          <div style={{fontSize:"0.73rem",color:"#9ca3af",lineHeight:1.7}}>
            <strong style={{color:"#6b7280"}}>⚖️ Isenção de Responsabilidade:</strong> As opiniões publicadas são de <strong style={{color:"#6b7280"}}>inteira responsabilidade de seus autores</strong> e não representam a posição do AvaliaProf. Conteúdo impróprio pode ser reportado pelo botão 🚩.
          </div>
        </div>
        <div style={{textAlign:"center",fontSize:"0.72rem",color:"#d1d5db"}}>© {new Date().getFullYear()} AvaliaProf · Todos os direitos reservados</div>
      </div>
    </footer>
  );
}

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

const addProfessor=async data=>{setActionLoading(true);const{error}=await supabase.from("professors").insert([data]);if(error){ alert("ERRO: " + error.message); showToast("Erro ao cadastrar."); }else{showToast("Professor cadastrado!");setModal(null);await fetchAll();}setActionLoading(false);};
const addReview=async(review,code)=>{setActionLoading(true);const{error}=await supabase.from("reviews").insert([review]);if(error){alert("ERRO: "+error.message);showToast("Erro ao publicar.");}else{const prof=professors.find(p=>p.id===review.professor_id);if(prof&&!prof.subjects.includes(review.subject)){await supabase.from("professors").update({subjects:[...prof.subjects,review.subject]}).eq("id",prof.id);}setLastCode(code);await fetchAll();setModal("code");}setActionLoading(false);};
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
    <div style={{minHeight:"100vh",background:"#f0f2f9",fontFamily:"'Inter','Segoe UI',sans-serif",color:"#111827",display:"flex",flexDirection:"column",width:"100%",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&family=Inter:wght@400;500;600;700&display=swap');
        @keyframes slideUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box;margin:0;padding:0;}
        body{width:100%;overflow-x:hidden;}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#f1f5f9}::-webkit-scrollbar-thumb{background:#d1d5db;border-radius:3px}
        select option{background:white}
        input::placeholder,textarea::placeholder{color:#9ca3af}
        input:focus,select:focus,textarea:focus{border-color:#3b50e0!important;box-shadow:0 0 0 3px rgba(59,80,224,0.1)}
      `}</style>

      {/* NAV */}
      <nav style={{background:"#fff",borderBottom:"1px solid #e5e7eb",position:"sticky",top:0,zIndex:100,boxShadow:"0 1px 6px rgba(0,0,0,0.05)",width:"100%"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"0 1rem",display:"flex",alignItems:"center",justifyContent:"space-between",height:56,gap:"0.5rem"}}>
          <button onClick={()=>setPage("home")} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:8,padding:0,flexShrink:0}}>
            <div style={{width:34,height:34,background:BLUE,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.9rem"}}>🎓</div>
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:"1.1rem",fontWeight:800,color:"#111827"}}>AvaliaProf</span>
          </button>
          <div style={{display:"flex",alignItems:"center",gap:"0.2rem"}}>
            <button onClick={()=>setPage("home")} style={{background:page==="home"?BLUE:"none",color:page==="home"?"#fff":"#6b7280",border:"none",borderRadius:8,padding:"7px 12px",fontSize:"0.82rem",fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:4,whiteSpace:"nowrap"}}>🏠 Início</button>
            <button onClick={()=>setPage("list")} style={{background:"none",color:"#6b7280",border:"none",borderRadius:8,padding:"7px 12px",fontSize:"0.82rem",fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:4,whiteSpace:"nowrap"}}>🔍 Professores</button>
            <button onClick={()=>setModal("add")} style={{background:"none",color:"#6b7280",border:"none",borderRadius:8,padding:"7px 12px",fontSize:"0.82rem",fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:4,whiteSpace:"nowrap"}}>⭐ Avaliar</button>
          </div>
        </div>
      </nav>

      {/* HOME */}
      {page==="home"&&(
        <div style={{flex:1}}>
          {/* Hero */}
          <div style={{background:"linear-gradient(160deg,#eef1fb 0%,#e8edf8 50%,#f0eef8 100%)",padding:"60px 1rem 50px",textAlign:"center",width:"100%"}}>
            <div style={{maxWidth:680,margin:"0 auto"}}>
              <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"#fff",border:"1.5px solid #e5e7eb",borderRadius:30,padding:"6px 16px",marginBottom:"1.5rem",fontSize:"0.82rem",color:"#374151",fontWeight:500}}>
                👥 Feito por alunos, para alunos
              </div>
              <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.2rem,8vw,3.8rem)",fontWeight:900,color:"#111827",lineHeight:1.1,margin:"0 0 1rem",letterSpacing:-1}}>
                Escolha seus professores<br/><span style={{color:BLUE,fontStyle:"italic"}}>com confiança</span>
              </h1>
              <p style={{color:"#6b7280",fontSize:"clamp(0.9rem,3vw,1.05rem)",margin:"0 auto 2rem",maxWidth:500,lineHeight:1.7}}>
                Descubra as avaliações reais de quem já foi aluno. Encontre os melhores professores para cada matéria antes de fazer sua matrícula.
              </p>
              {/* Botões — estilo da referência */}
              <div style={{display:"flex",flexDirection:"column",gap:"0.75rem",maxWidth:380,margin:"0 auto"}}>
                <button onClick={()=>setPage("list")} style={{...btnBlue,borderRadius:30,fontSize:"1rem",padding:"14px 24px"}}>
                  🔍 Explorar Professores
                </button>
                <button onClick={()=>setModal("add")} style={{...btnWhite,borderRadius:30,fontSize:"1rem",padding:"14px 24px"}}>
                  + Avaliar um Professor
                </button>
                <button onClick={()=>setModal("add")} style={{background:"none",border:"none",color:"#6b7280",padding:"10px",fontSize:"0.95rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,fontFamily:"inherit"}}>
                  👤 Cadastrar Professor
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{background:"#fff",borderBottom:"1px solid #e5e7eb",width:"100%"}}>
            <div style={{maxWidth:600,margin:"0 auto",padding:"2rem 1rem",display:"flex",justifyContent:"center",gap:"clamp(1.5rem,6vw,4rem)",flexWrap:"wrap"}}>
              {[
                {icon:"👥",v:professors.length,l:"Professores"},
                {icon:"💬",v:totalReviews,l:"Avaliações"},
                {icon:"⭐",v:globalAvg>0?globalAvg.toFixed(1):"—",l:"Nota Média"},
              ].map(({icon,v,l})=>(
                <div key={l} style={{textAlign:"center"}}>
                  <div style={{width:44,height:44,background:"#e5e7eb",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 8px",fontSize:"1.2rem"}}>{icon}</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2rem",fontWeight:800,color:"#111827",lineHeight:1}}>{v}</div>
                  <div style={{fontSize:"0.78rem",color:"#9ca3af",marginTop:4}}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top professores */}
          {professors.filter(p=>p.reviews.length>0).length>0&&(
            <div style={{maxWidth:1100,margin:"0 auto",padding:"2.5rem 1rem"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.25rem",flexWrap:"wrap",gap:"0.75rem"}}>
                <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.5rem",fontWeight:800,color:"#111827"}}>Mais Bem Avaliados</h2>
                <button onClick={()=>setPage("list")} style={{...btnWhite,width:"auto",padding:"8px 16px",fontSize:"0.85rem",borderRadius:8}}>Ver todos →</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:"1rem"}}>
                {[...professors].filter(p=>p.reviews.length>0).sort((a,b)=>avg(b.reviews.map(r=>r.overall))-avg(a.reviews.map(r=>r.overall))).slice(0,3).map(p=><ProfCard key={p.id} prof={p} onClick={openProf}/>)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* LIST */}
      {page==="list"&&(
        <div style={{flex:1}}>
          <div style={{background:"#fff",borderBottom:"1px solid #e5e7eb",padding:"1.5rem 1rem",width:"100%"}}>
            <div style={{maxWidth:1100,margin:"0 auto"}}>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:800,color:"#111827",marginBottom:"1rem"}}>Explorar Professores</h2>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Buscar por professor ou disciplina..." style={{...inp,maxWidth:520,borderRadius:10,padding:"12px 16px"}}/>
              {q&&<div style={{marginTop:8,fontSize:"0.8rem",color:"#6b7280"}}>{results.length===0?"Nenhum resultado.":searchMode==="subject"?`${results.length} professor${results.length!==1?"es":""} ministra${results.length===1?"":"m"} essa disciplina`:`${results.length} resultado${results.length!==1?"s":""} encontrado${results.length!==1?"s":""}`}</div>}
            </div>
          </div>
          <div style={{maxWidth:1100,margin:"0 auto",padding:"1.5rem 1rem"}}>
            {loading?<div style={{textAlign:"center",padding:"4rem",color:"#9ca3af"}}>Carregando...</div>
            :results.length===0&&professors.length===0?(
              <div style={{textAlign:"center",padding:"3rem 1rem",border:"2px dashed #e5e7eb",borderRadius:16,background:"#fff"}}>
                <div style={{fontSize:"3rem",marginBottom:"1rem"}}>🎓</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:"1.3rem",color:"#111827",marginBottom:8}}>Nenhum professor cadastrado ainda</div>
                <div style={{color:"#9ca3af",fontSize:"0.85rem",marginBottom:"1.5rem"}}>Seja o primeiro!</div>
                <button onClick={()=>setModal("add")} style={{...btnBlue,width:"auto",padding:"12px 28px",borderRadius:10}}>Cadastrar Primeiro Professor</button>
              </div>
            ):results.length===0?<div style={{textAlign:"center",padding:"3rem",color:"#9ca3af"}}>Nenhum resultado para "<span style={{color:"#6b7280"}}>{search}</span>"</div>
            :(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:"1rem"}}>
                {results.map(({prof,highlight})=><ProfCard key={prof.id} prof={prof} highlightSubject={highlight} onClick={openProf}/>)}
              </div>
            )}
          </div>
        </div>
      )}

      <Footer onTerms={()=>setShowTerms(true)}/>

      {modal==="detail"&&currentProf&&<Modal onClose={()=>setModal(null)}><ProfDetail prof={currentProf} defaultSubject={selectedSubject} onClose={()=>setModal(null)} onReview={subject=>{setReviewSubject(subject);setModal("review");}} onDeleteReview={handleDeleteReview} onReport={handleReport}/></Modal>}
      {modal==="review"&&currentProf&&<Modal onClose={()=>setModal("detail")}><ReviewForm prof={currentProf} preSubject={reviewSubject} onSubmit={addReview} onClose={()=>setModal("detail")} loading={actionLoading}/></Modal>}
      {modal==="add"&&<Modal onClose={()=>setModal(null)}><AddProfForm onSubmit={addProfessor} onClose={()=>setModal(null)} loading={actionLoading}/></Modal>}
      {modal==="code"&&<CodeModal code={lastCode} onClose={()=>setModal("detail")}/>}
      {showTerms&&<TermsModal onClose={()=>setShowTerms(false)}/>}

      {toast&&<div style={{position:"fixed",bottom:"1.5rem",left:"50%",transform:"translateX(-50%)",background:"#1f2937",color:"white",padding:"12px 20px",borderRadius:12,fontSize:"0.875rem",fontWeight:600,boxShadow:"0 8px 30px rgba(0,0,0,0.2)",zIndex:2000,animation:"slideUp 0.3s ease",whiteSpace:"nowrap"}}>✓ {toast}</div>}
    </div>
  );
}
