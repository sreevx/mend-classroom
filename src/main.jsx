import React, { useMemo, useRef, useState } from 'react';
import { createWorker } from 'tesseract.js';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowRight, Camera, Check, ChevronDown, CircleHelp, ClipboardList, GraduationCap, Info, Layers3, Plus, RotateCcw, ScanLine, ShieldCheck, Sparkles, Users, X } from 'lucide-react';
import './style.css';
import { suggestGroups } from './grouping.js';

const approachOptions = ['Not reviewed', 'Break apart tens and ones', 'Regroup a ten into ones', 'Count up to find the difference', 'Use a number line', 'Other / unclear'];
const starter = [
  { id: 'S01', seat: 'A1', answer: '32', work: '52 - 20 = 32', confidence: 'high' },
  { id: 'S02', seat: 'A2', answer: '28', work: '52 - 24 = 28', confidence: 'high' },
  { id: 'S03', seat: 'A3', answer: '32', work: '52 - 20 = 32', confidence: 'high' },
  { id: 'S04', seat: 'B1', answer: '18', work: '42 - 24 = 18', confidence: 'review' },
  { id: 'S05', seat: 'B2', answer: '28', work: '52 - 24 = 28', confidence: 'high' },
  { id: 'S06', seat: 'B3', answer: '31', work: '52 - 21 = 31', confidence: 'high' },
];
function App() {
  const [students, setStudents] = useState(starter);
  const [question, setQuestion] = useState({ a: 52, b: 24 });
  const [tab, setTab] = useState('overview');
  const [showAdd, setShowAdd] = useState(false);
  const [studentId, setStudentId] = useState('S07');
  const [seat, setSeat] = useState('C1');
  const [answer, setAnswer] = useState('');
  const [work, setWork] = useState('');
  const [approach, setApproach] = useState('Not reviewed');
  const [groupOverrides, setGroupOverrides] = useState({});
  const [reviewed, setReviewed] = useState([]);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [capturedImage, setCapturedImage] = useState('');
  const [ocrText, setOcrText] = useState('');
  const [ocrStatus, setOcrStatus] = useState('idle');
  const [ocrError, setOcrError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const correct = question.a - question.b;
  const analyzed = useMemo(() => students.map(s => {
    const numeric = Number(s.answer);
    const valid = s.answer.trim() !== '' && Number.isFinite(numeric);
    const status = s.confidence === 'review' && !reviewed.includes(s.id) ? 'review' : valid && numeric === correct ? 'matched' : valid ? 'different' : 'unknown';
    return { ...s, status };
  }), [students, correct, reviewed]);
  const counts = { total: students.length, matched: analyzed.filter(s => s.status === 'matched').length, review: analyzed.filter(s => s.status === 'review').length, different: analyzed.filter(s => s.status === 'different').length };
  const addStudent = (e) => { e.preventDefault(); if (!studentId.trim() || !seat.trim() || answer.trim() === '') return; setStudents(prev => [...prev, { id: studentId.trim(), seat: seat.trim(), answer: answer.trim(), work: work.trim(), approach, confidence: 'high' }]); setStudentId(`S${String(students.length + 2).padStart(2,'0')}`); setSeat(''); setAnswer(''); setWork(''); setApproach('Not reviewed'); setShowAdd(false); setTab('responses'); };
  const updateApproach = (id, value) => setStudents(prev => prev.map(s => s.id === id ? { ...s, approach: value } : s));
  const openCamera = async () => {
    setCameraOpen(true); setCameraError(''); setCapturedImage(''); setOcrText(''); setOcrStatus('idle'); setOcrError('');
    try { const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); streamRef.current = stream; if (videoRef.current) videoRef.current.srcObject = stream; }
    catch { setCameraError('Camera access is unavailable. You can still add responses manually.'); }
  };
  const closeCamera = () => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; setCameraOpen(false); };
  const captureSlate = async () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) { setCameraError('The camera is not ready yet. Please wait a moment and try again.'); return; }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const image = canvas.toDataURL('image/jpeg', 0.92);
    setCapturedImage(image);
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
    setOcrStatus('reading');
    setOcrError('');
    try {
      const worker = await createWorker('eng');
      try {
        const result = await worker.recognize(image);
        setOcrText((result.data.text || '').trim());
      } finally {
        await worker.terminate();
      }
      setOcrStatus('done');
    } catch (error) {
      setOcrStatus('error');
      setOcrError('Text recognition could not run. You can still read the photo and enter the response manually.');
    }
  };
  const useRecognizedText = () => {
    setWork(ocrText);
    closeCamera();
    setShowAdd(true);
    setTab('responses');
  };
  // Suggestions use only teacher-confirmed approach tags; unreviewed work is never guessed.
  const suggestedGroups = useMemo(() => suggestGroups(analyzed), [analyzed]);
  const groupCount = Math.max(1, Math.ceil(students.length / 3));
  const proposedGroupById = useMemo(() => Object.fromEntries(suggestedGroups.flatMap((g,i) => g.map(s => [s.id, i+1]))), [suggestedGroups]);
  const groupsToShow = useMemo(() => {
    const buckets = Array.from({length:groupCount}, () => []);
    analyzed.forEach(s => {
      const target = Number(groupOverrides[s.id] || proposedGroupById[s.id] || 1);
      buckets[Math.min(Math.max(target,1),groupCount)-1].push(s);
    });
    return buckets;
  }, [analyzed, groupCount, groupOverrides, proposedGroupById]);
  const setNewQuestion = () => { const a = 63 + Math.floor(Math.random()*20); const b = 27 + Math.floor(Math.random()*15); setQuestion({a,b}); setReviewed([]); setTab('responses'); };
  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><div className="brand-mark"><Layers3 size={20}/></div><div><b>mend</b><small>CLASSROOM PEER REPAIR</small></div></div><div className="workspace-label">WORKSPACE</div><button className={`nav-item ${tab==='overview'?'active':''}`} onClick={()=>setTab('overview')}><Activity size={17}/> Overview</button><button className={`nav-item ${tab==='responses'?'active':''}`} onClick={()=>setTab('responses')}><ClipboardList size={17}/> Responses <span className="nav-count">{students.length}</span></button><button className={`nav-item ${tab==='groups'?'active':''}`} onClick={()=>setTab('groups')}><Users size={17}/> Peer groups</button><div className="sidebar-bottom"><div className="teacher-avatar">T</div><div><b>Teacher workspace</b><small>Local demo session</small></div><ChevronDown size={15}/></div></aside>
    <main className="main"><header className="topbar"><div className="crumb">Classroom <span>/</span> Mathematics <span>/</span> <b>Subtraction practice</b></div><div className="top-right"><span className="privacy"><ShieldCheck size={14}/> Demo data stays in this browser</span><div className="avatar">T</div></div></header>
      <div className="content"><div className="page-head"><div><div className="eyebrow">TODAY IN CLASS · 5B</div><h1>{tab==='overview'?'Classroom overview':tab==='responses'?'Student responses':'Peer repair groups'}</h1><p>{tab==='overview'?'A gentle snapshot of where the class is today — and who might appreciate a little support.':tab==='responses'?'Take a closer look together. Every response is a clue, never a label.':'Create space for students to explain, listen, and learn from one another.'}</p></div><div className="head-actions"><button className="button secondary" onClick={()=>setShowAdd(true)}><Plus size={16}/> Add response</button><button className="button primary" onClick={openCamera}><Camera size={16}/> Scan slates</button></div></div>
      <div className="question-card"><div className="question-icon"><GraduationCap size={21}/></div><div className="question-copy"><small>CLASSROOM CHECK · SUBTRACTION WITH REGROUPING</small><strong>{question.a} − {question.b} = ?</strong><span>Students solve on paper slates. No student device or account required.</span></div><button className="text-button" onClick={setNewQuestion}><RotateCcw size={15}/> New question</button></div><div className="learning-loop" aria-label="Mend learning loop"><div className="loop-step active"><span>01</span><b>Notice</b><small>Review responses</small></div><i/><div className="loop-step"><span>02</span><b>Exchange</b><small>Compare approaches</small></div><i/><div className="loop-step"><span>03</span><b>Transfer</b><small>Try a new question</small></div></div><div className="human-note"><span className="human-note-mark">✦</span><div><b>Start with curiosity, not correction.</b><p>A different answer is not a wrong turn in a student’s story. Give them room to explain how they got there.</p></div><span className="human-note-signoff">Small steps count.</span></div>
      {tab==='overview' && <><div className="stats-grid"><Stat label="Responses recorded" value={counts.total} sub="Across this check" icon={<ClipboardList size={18}/>} /><Stat label="On track so far" value={counts.matched} sub={`${counts.total?Math.round(counts.matched/counts.total*100):0}% of recorded responses`} icon={<Check size={18}/>} /><Stat label="Needs review" value={counts.review} sub="Teacher confirmation needed" icon={<CircleHelp size={18}/>} /><Stat label="Different answers" value={counts.different} sub="A chance to understand their thinking" icon={<Activity size={18}/>} /></div><div className="two-col"><section className="panel"><div className="panel-head"><div><h2>How the class is doing</h2><p>A snapshot of today's thinking — not a judgement.</p></div><button className="link-button" onClick={()=>setTab('responses')}>View all <ArrowRight size={14}/></button></div><ResponseBars counts={counts}/><div className="legend"><span><i className="dot green"/> Matches key</span><span><i className="dot amber"/> Review</span><span><i className="dot blue"/> Different answer</span></div></section><section className="panel"><div className="panel-head"><div><h2>A moment to check in</h2><p>A little teacher attention can make the next step clearer.</p></div><span className="soft-tag">{counts.review} flagged</span></div>{counts.review ? analyzed.filter(s=>s.status==='review').map(s=><div className="attention" key={s.id}><div className="attention-icon"><CircleHelp size={17}/></div><div><b>{s.id} · Seat {s.seat}</b><small>Reading confidence is low. Confirm the answer manually.</small></div><button onClick={()=>setTab('responses')}>Review</button></div>) : <div className="empty-note"><Check size={18}/> No pending low-confidence readings.</div>}<div className="notice"><Info size={15}/><span>A different answer is an observation, not proof of a misconception.</span></div></section></div><section className="panel full-panel"><div className="panel-head"><div><h2>Recent voices from the class</h2><p>Each response is one small part of the learning story.</p></div><button className="link-button" onClick={()=>setTab('responses')}>Open response list <ArrowRight size={14}/></button></div><ResponseTable rows={analyzed.slice(0,4)} onReview={(id)=>setReviewed(p=>[...p,id])} onApproachChange={updateApproach}/></section></>}
      {tab==='responses' && <section className="panel full-panel"><div className="panel-head"><div><h2>Response register</h2><p>{students.length} entries · expected answer is {correct} · teacher-reviewed demo data</p></div><button className="button secondary small" onClick={()=>setShowAdd(true)}><Plus size={15}/> Add manually</button></div><ResponseTable rows={analyzed} onReview={(id)=>setReviewed(p=>[...p,id])} onApproachChange={updateApproach}/><div className="notice wide"><Info size={15}/><span>OCR suggestions are experimental. Check the captured slate and correct the recognised working before saving; enter the numeric answer yourself.</span></div></section>}
      {tab==='groups' && <><div className="group-intro"><div className="group-icon"><Users size={20}/></div><div><b>Bring different workings into the same conversation</b><p>Tag each student's observed approach in Responses. Mend then suggests groups that mix confirmed tags where possible. You can move any student yourself; suggestions are not diagnoses.</p></div></div><div className="groups-grid">{groupsToShow.map((g,i)=><div className="panel group-card" key={i}><div className="group-card-head"><span>GROUP {String(i+1).padStart(2,'0')}</span><span className="soft-tag">{g.length} students</span></div><div className="member-list">{g.map(s=><div className="member member-edit" key={s.id}><div className="member-avatar">{s.id.slice(-2)}</div><div className="member-detail"><b>{s.id}</b><small>Seat {s.seat} · {s.approach && s.approach !== 'Not reviewed' ? s.approach : 'Approach not reviewed'}</small></div><label className="move-control">Move to<select aria-label={`Move ${s.id} to group`} value={groupOverrides[s.id] || proposedGroupById[s.id] || 1} onChange={e=>setGroupOverrides(p=>({...p,[s.id]:Number(e.target.value)}))}>{Array.from({length:groupCount},(_,n)=><option key={n+1} value={n+1}>Group {n+1}</option>)}</select></label></div>)}</div><div className="group-reason">{g.length===0?'No students in this group yet. Move a student here when useful.':g.length===1?'One student here. Add a partner to make this a discussion.':'Ask each student to explain their steps. Invite the group to compare what is similar and what differs.'}</div></div>)}</div><div className="panel followup"><div className="followup-icon"><Sparkles size={19}/></div><div><b>Check whether the idea travels</b><p>After the exchange, give students a fresh but related question. Compare responses before and after; a changed answer is a useful signal to discuss, not proof that learning has happened.</p></div><button className="button primary" onClick={setNewQuestion}>Try transfer question <ArrowRight size={15}/></button></div></>}
      <footer><span>mend · Prototype v0.1</span><span>Built for teacher review · No student accounts</span></footer>
      </div>
    </main>
    {showAdd && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowAdd(false)}}><form className="modal" onSubmit={addStudent}><div className="modal-head"><div><small>MANUAL ENTRY</small><h2>Add student response</h2></div><button type="button" className="icon-button" onClick={()=>setShowAdd(false)}><X size={18}/></button></div><label>Student ID<input value={studentId} onChange={e=>setStudentId(e.target.value)} required/></label><label>Seat / slate code<input value={seat} onChange={e=>setSeat(e.target.value)} required/></label><label>Answer<input inputMode="numeric" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="e.g. 28" required/></label><label>Visible working <span className="optional">Optional</span><textarea value={work} onChange={e=>setWork(e.target.value)} placeholder="Write the steps visible on the slate" rows="3"/></label><label>Observed approach <span className="optional">Teacher-selected; do not guess</span><select value={approach} onChange={e=>setApproach(e.target.value)}>{approachOptions.map(option=><option key={option} value={option}>{option}</option>)}</select></label><div className="modal-actions"><button type="button" className="button secondary" onClick={()=>setShowAdd(false)}>Cancel</button><button className="button primary" type="submit">Save response</button></div></form></div>}
    {cameraOpen && <div className="modal-backdrop"><div className="modal camera-modal"><div className="modal-head"><div><small>CAMERA WORKFLOW</small><h2>Scan classroom slates</h2></div><button className="icon-button" onClick={closeCamera}><X size={18}/></button></div><div className="camera-frame">{capturedImage ? <img className="captured-slate" src={capturedImage} alt="Captured student slate"/> : cameraError ? <div className="camera-placeholder"><Camera size={32}/><b>Camera unavailable</b><span>{cameraError}</span></div> : <video ref={videoRef} autoPlay playsInline muted/>}</div><p className="camera-caption">Photograph one slate at a time. Text recognition is experimental; check every suggested character against the original image.</p>{capturedImage && <div className="ocr-panel"><div className="ocr-heading"><b>Handwriting text suggestion</b><span>{ocrStatus==='reading'?'Reading image…':ocrStatus==='done'?'Review required':ocrStatus==='error'?'Recognition unavailable':'Waiting'}</span></div>{ocrStatus==='reading' && <div className="ocr-progress">Processing the photo in this browser. The first scan may take a little longer while the recognition engine loads.</div>}{ocrStatus==='done' && <textarea rows="4" value={ocrText} onChange={e=>setOcrText(e.target.value)} placeholder="No text was detected. You can type what you can read."/>}{ocrStatus==='error' && <p className="ocr-error">{ocrError}</p>}</div>}<div className="modal-actions"><button className="button secondary" onClick={closeCamera}>Close</button>{capturedImage ? <><button className="button secondary" onClick={openCamera}>Retake</button><button className="button primary" disabled={ocrStatus==='reading'} onClick={useRecognizedText}>Review response entry</button></> : <button className="button primary" disabled={!!cameraError} onClick={captureSlate}><ScanLine size={15}/> Capture slate</button>}</div></div></div>}
  </div>;
}
function Stat({label,value,sub,icon}) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong><small>{sub}</small></div> }
function Status({status}) { const map={matched:['On track','green'],review:['Check together','amber'],different:['Explore together','blue'],unknown:['Unknown','gray']}; const [label,color]=map[status]||map.unknown; return <span className={`status ${color}`}>{label}</span> }
function ResponseTable({rows,onReview,onApproachChange}) { return <div className="table-wrap"><table><thead><tr><th>STUDENT / SEAT</th><th>ANSWER</th><th>VISIBLE WORK</th><th>OBSERVED APPROACH</th><th>STATUS</th><th></th></tr></thead><tbody>{rows.map(s=><tr key={s.id}><td><b>{s.id}</b><small>Seat {s.seat}</small></td><td className="answer-cell">{s.answer}</td><td className="work-cell">{s.work||'—'}</td><td><select className="approach-select" aria-label={`Observed approach for ${s.id}`} value={s.approach || 'Not reviewed'} onChange={e=>onApproachChange(s.id,e.target.value)}>{approachOptions.map(option=><option key={option} value={option}>{option}</option>)}</select></td><td><Status status={s.status}/></td><td>{s.status==='review'&&<button className="mini-link" onClick={()=>onReview(s.id)}>Confirm</button>}</td></tr>)}</tbody></table></div> }
function ResponseBars({counts}) { const total=Math.max(counts.total,1); return <div className="bar-area"><div className="bar-labels"><span>Recorded responses</span><b>{counts.total}</b></div><div className="stacked-bar"><i className="bar-green" style={{width:`${counts.matched/total*100}%`}}/><i className="bar-amber" style={{width:`${counts.review/total*100}%`}}/><i className="bar-blue" style={{width:`${counts.different/total*100}%`}}/></div><div className="bar-details"><div><b>{counts.matched}</b><small>Matched</small></div><div><b>{counts.review}</b><small>Review</small></div><div><b>{counts.different}</b><small>Different</small></div></div></div> }

createRoot(document.getElementById('root')).render(<App/>);
