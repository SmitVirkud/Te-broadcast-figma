.principal-banner { display:flex; align-items:center; gap:14px; margin-bottom:18px; padding:17px 20px; border:1px solid #e8eee8; border-radius:9px; background:linear-gradient(110deg,#fff,#f5faf4); }
.principal-mark { display:grid; width:48px; height:48px; flex:none; place-items:center; border-radius:10px; color:#248243; background:#eaf5e9; font:700 19px var(--serif); }
.principal-banner h2 { margin:0; font:700 17px var(--serif); }
.principal-banner p:last-child { margin:5px 0 0; color:#89928b; font-size:10px; }
.principal-status,.principal-pill { padding:6px 9px; border:1px solid #e9eee9; border-radius:14px; color:#6b776e; background:#fff; font-size:9px; font-weight:600; white-space:nowrap; }
.principal-status { display:flex; align-items:center; gap:6px; margin-left:auto; color:#238242; background:#f7fbf7; }
.principal-status i { width:6px; height:6px; border-radius:50%; background:#4ea765; }
.principal-summary .summary-card { min-height:143px; }
.principal-attention { margin-left:auto; color:#bd795c; font-size:9px; font-weight:600; }
.principal-grid { grid-template-columns:minmax(0,1.25fr) minmax(280px,.9fr); }
.principal-programs,.approval-list { margin-top:12px; }
.principal-program { display:flex; align-items:center; gap:10px; padding:12px 0; border-top:1px solid #eff2ef; }
.principal-program .course-art { width:38px; height:38px; flex:none; }
.program-info { min-width:0; flex:1; }
.program-info h3,.approval-list h3,.principal-notice h3 { overflow:hidden; margin:0; color:#303a33; font-size:10px; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }
.program-info p,.approval-list p { margin:4px 0 0; color:#89928b; font-size:9px; }
.principal-program>strong { font:700 13px var(--serif); }
.program-track { height:4px; margin-top:7px; overflow:hidden; border-radius:4px; background:#edf1ed; }
.program-track span { display:block; height:100%; border-radius:4px; background:#54a565; }
.principal-program:nth-child(2) .program-track span { background:#e7a284; }
.principal-program:nth-child(3) .program-track span { background:#83a7cd; }
.principal-program:nth-child(4) .program-track span { background:#b3a0ce; }
.principal-note { margin:8px 0 0; color:#9aa29c; font-size:8px; line-height:1.5; }
.people-metrics { margin-top:12px; }
.people-metrics>div { display:flex; align-items:center; gap:10px; padding:12px 0; border-top:1px solid #eff2ef; }
.people-icon,.approval-icon { display:grid; width:32px; height:32px; flex:none; place-items:center; border-radius:8px; }
.people-metrics p { min-width:0; flex:1; margin:0; }
.people-metrics p strong,.people-metrics p small { display:block; }
.people-metrics p strong { color:#374139; font:700 14px var(--serif); }
.people-metrics p small { margin-top:3px; color:#89928b; font-size:9px; }
.people-change { color:#869188; font-size:8px; }
.operations-list { margin-top:12px; }
.operations-list>div { display:flex; justify-content:space-between; gap:10px; padding:13px 0; border-top:1px solid #eff2ef; color:#78827b; font-size:9px; }
.operations-list>div>span { display:flex; align-items:center; gap:7px; }
.operations-list strong { color:#4d594f; font-size:9px; }
.operations-list .operation-good { color:#278043; }
.operation-dot { width:7px; height:7px; border-radius:50%; }
.dot-ok { background:#55a66a; }.dot-warn { background:#e5a078; }.dot-blue { background:#7ca3ce; }
.principal-queue-count { padding:5px 8px; border-radius:12px; color:#b86f54; background:#fff2ec; font-size:8px; font-weight:600; }
.approval-list article { display:flex; align-items:center; gap:9px; padding:12px 0; border-top:1px solid #eff2ef; }
.approval-list article>div { min-width:0; flex:1; }
.approval-list article>span:last-child { padding:4px 6px; border-radius:10px; color:#b9785e; background:#fff4ef; font-size:8px; }
.approval-icon { font-size:12px; }
.queue-peach { color:#c47a61; background:#fff1eb; }.queue-blue { color:#5e8ec3; background:#edf4fb; }.queue-green { color:#33864b; background:#eaf6eb; }
.principal-notice { display:flex; gap:10px; padding:12px 0; border-top:1px solid #eff2ef; }
.principal-notice>div { min-width:0; }
.principal-notice h3 { margin:0 0 5px; }
.principal-notice p { margin:0; color:#89928b; font-size:9px; line-height:1.5; }
.principal-grid .schedule-list { margin-top:14px; }
.schedule-tag.upcoming-tag { color:#b16b50; background:#fff1eb; }
@media(max-width:760px) { .principal-grid { grid-template-columns:minmax(0,1fr); } }
@media(max-width:480px) { .principal-banner { flex-wrap:wrap; padding:14px; } .principal-banner h2 { font-size:14px; } .principal-status { margin-left:0; } .principal-grid .panel { padding:15px 13px; } }
