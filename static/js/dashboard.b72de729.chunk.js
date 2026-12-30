"use strict";(Array.isArray(globalThis.webpackChunkmavis_ai_web)?globalThis.webpackChunkmavis_ai_web:globalThis.webpackChunkmavis_ai_web=[]).push([[945],{5565(e,t,n){n.r(t),n.d(t,{default:()=>xa});var r=n(5043),i=n(2816),a=n(1009),o=n(4960),s=n(7149),l=n(579);const d=({selectedTag:e,selectedDate:t,searchContent:n,fuzzySearchEnabled:i,onSearchChange:d,onToggleFuzzySearch:b,onDateChange:C,onAddNote:S,onCopyAllNotes:A,onSelectAll:E,onClearAll:T,onArchiveSelected:N,onDeleteSelected:z,onUndo:D,onRedo:I,canUndo:O,canRedo:M,selectedCount:R,explorerExpanded:P,setExplorerExpanded:L,panelWidth:_,toolbarOffset:F,minimized:q,setMinimized:H,mobileActive:B,notesLocked:K,onToggleNotesLock:J})=>{const W=""!==n.trim(),[U,G]=r.useState(!1),Y=U||W,X=r.useRef(null),V=r.useRef(null);r.useEffect(()=>{if(!Y)return;const e=e=>{var t;const n=e.target;n instanceof Node&&null!==(t=X.current)&&void 0!==t&&t.contains(n)||W||G(!1)};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[Y,W]),r.useEffect(()=>{var e;U&&(null===(e=V.current)||void 0===e||e.focus())},[U]),r.useEffect(()=>{B||G(!1)},[B]);const Z=R>0?T:E,Q=""===n.trim()?e.charAt(0).toUpperCase()+e.slice(1):"Search";return(0,l.jsxs)(c,{role:"toolbar","aria-label":`${Q} notes tools`,title:`${Q} notes`,toolbarOffset:F,barWidth:_,minimized:q,mobileActive:B,children:[(0,l.jsxs)(g,{$searchExpanded:Y,children:[!q&&(0,l.jsx)(j,{type:"button",title:"Minimize notes panel","aria-label":"Minimize notes panel",onClick:()=>H(!0),children:(0,l.jsx)(a.prK,{})}),!q&&(0,l.jsx)(x,{children:Q})]}),(0,l.jsx)(f,{children:(0,l.jsxs)(v,{$minimized:q,"data-search-expanded":Y,children:[(0,l.jsx)($,{type:"button",title:P?"Collapse notes menu":"Expand notes menu","aria-label":P?"Collapse notes menu":"Expand notes menu","data-sidebar-toggle":"notes",onClick:()=>L(!P),children:(0,l.jsx)(a.ND1,{})}),(0,l.jsxs)(u,{ref:X,$searchExpanded:Y,children:[(0,l.jsx)(p,{$searchExpanded:Y,type:"button","aria-label":"Open search","aria-expanded":Y,tabIndex:Y?-1:0,onClick:()=>G(!0),children:(0,l.jsx)(a.CKj,{})}),(0,l.jsx)("input",{ref:V,"aria-hidden":!Y,tabIndex:Y?0:-1,placeholder:"Search",value:n,onChange:e=>d(e.target.value),onKeyDown:e=>{if("Escape"===e.key)return e.preventDefault(),e.currentTarget.blur(),void G(!1);"Enter"===e.key&&(e.preventDefault(),e.currentTarget.blur(),W||G(!1))}}),(0,l.jsx)(m,{$searchExpanded:Y,$active:i,type:"button","aria-label":i?"Disable fuzzy search":"Enable fuzzy search","aria-pressed":i,title:i?"Disable fuzzy search":"Enable fuzzy search",tabIndex:Y?0:-1,onClick:b,children:(0,l.jsx)(a.FrA,{})}),(0,l.jsx)(h,{$searchExpanded:Y,type:"button","aria-label":"Clear search",title:"Clear search",tabIndex:Y?0:-1,disabled:!n,onClick:()=>{d(""),G(!1)},children:(0,l.jsx)(s.rOP,{})})]}),(0,l.jsx)(k,{type:"button",$active:K,title:K?"Unlock note editing":"Lock note editing","aria-label":K?"Unlock note editing":"Lock note editing","aria-pressed":K,onClick:J,children:K?(0,l.jsx)(a.F5$,{}):(0,l.jsx)(a.K4k,{})}),(0,l.jsx)(y,{type:"button",$tone:"add",title:"Add note","aria-label":"Add note",onClick:S,children:(0,l.jsx)(o.n4h,{})}),(0,l.jsx)(y,{type:"button",$tone:"copy",title:"Copy selected or visible notes","aria-label":"Copy selected or visible notes",onClick:A,children:(0,l.jsx)(a.nxz,{})}),(0,l.jsx)(y,{type:"button",$tone:"redo",title:"Redo last note change","aria-label":"Redo last note change",disabled:K||!M,onClick:I,children:(0,l.jsx)(a.VI6,{})}),(0,l.jsx)(y,{type:"button",$tone:"undo",title:"Undo last note change","aria-label":"Undo last note change",disabled:K||!O,onClick:D,children:(0,l.jsx)(a.cO3,{})}),(0,l.jsx)(w,{"aria-hidden":"true"}),(0,l.jsx)(y,{type:"button",$selected:R>0,$tone:"select",title:R>0?"Deselect all notes":"Select all visible notes","aria-label":R>0?"Deselect all notes":"Select all visible notes","aria-pressed":R>0,onClick:Z,children:R>0?(0,l.jsx)(a.TG1,{}):(0,l.jsx)(a.NLe,{})}),(0,l.jsx)(y,{type:"button",$tone:"archive",title:"Archive selected notes","aria-label":"Archive selected notes",disabled:K||0===R,onClick:N,children:(0,l.jsx)(a.OZ2,{})}),(0,l.jsx)(y,{type:"button",$tone:"trash",$rightSpace:!0,title:"Delete selected notes","aria-label":"Delete selected notes",disabled:K||0===R,onClick:z,children:(0,l.jsx)(a.IXo,{})})]})})]})},c=i.Ay.div`
  display: ${({minimized:e})=>e?"none":"flex"};
  position: absolute;
  left: ${({toolbarOffset:e})=>`${e}px`};
  top: 10px;
  width: ${({barWidth:e,minimized:t})=>t?"42px":`${e}px`};
  min-width: ${({minimized:e})=>e?"42px":"0"};
  height: 32px;
  flex-direction: row;
  align-items: center;
  margin: 0;
  padding: 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  border-bottom: 1px solid var(--mavis-brand-border);
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  background: var(--mavis-panel);

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 768px) {
    display: ${({mobileActive:e})=>e?"flex":"none"};
    position: relative;
    top: auto;
    left: auto;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    height: 40px;
    margin: 0;
    overflow-x: auto;
    overflow-y: hidden;
    border: 0;
    border-radius: 0;
    background: transparent;
  }
`,u=i.Ay.div`
  display: flex;
  flex: ${({$searchExpanded:e})=>e?"0 0 250px":"0 0 30px"};
  width: ${({$searchExpanded:e})=>e?"250px":"30px"};
  height: 30px;
  align-items: center;
  margin: 0 4px;
  overflow: hidden;
  border-radius: ${({$searchExpanded:e})=>e?"0 0 10px 10px":"10px"};
  background: ${({$searchExpanded:e})=>e?"var(--mavis-brand)":"transparent"};
  transition: width 240ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 180ms ease,
    border-radius 200ms ease;

  input {
    order: 1;
    display: block;
    flex: ${({$searchExpanded:e})=>e?"1 1 0%":"0 0 0px"};
    width: 0;
    min-width: 0;
    height: 100%;
    padding: ${({$searchExpanded:e})=>e?"0 10px":"0"};
    border: none;
    outline: none;
    background: transparent;
    color: var(--mavis-text-inverse);
    opacity: ${({$searchExpanded:e})=>e?1:0};
    pointer-events: ${({$searchExpanded:e})=>e?"auto":"none"};
    transition: flex-grow 220ms ease, opacity 160ms ease, padding 220ms ease;
  }

  input::placeholder {
    color: #ffffff;
    opacity: 0.9;
  }

  @media (max-width: 1260px) {
    flex-basis: ${({$searchExpanded:e})=>e?"160px":"30px"};
    width: ${({$searchExpanded:e})=>e?"160px":"30px"};
  }

  @media (max-width: 768px) {
    position: ${({$searchExpanded:e})=>e?"absolute":"relative"};
    top: ${({$searchExpanded:e})=>e?"2px":"auto"};
    left: ${({$searchExpanded:e})=>e?"20px":"auto"};
    z-index: ${({$searchExpanded:e})=>e?20:"auto"};
    flex-basis: ${({$searchExpanded:e})=>e?"calc(100% - 40px)":"17px"};
    width: ${({$searchExpanded:e})=>e?"calc(100% - 40px)":"17px"};
    min-width: ${({$searchExpanded:e})=>e?"0":"17px"};
    height: ${({$searchExpanded:e})=>e?"36px":"30px"};
    margin: ${({$searchExpanded:e})=>e?"0":"2px 0"};
    background: ${({$searchExpanded:e})=>e?"var(--mavis-surface)":"transparent"};
    box-shadow: ${({$searchExpanded:e})=>e?"0 4px 12px rgba(0, 0, 0, 0.15)":"none"};

    input {
      padding: ${({$searchExpanded:e})=>e?"0 10px":"0"};
      color: var(--mavis-text);
    }

    input::placeholder {
      color: var(--mavis-muted);
    }
  }

  @media (max-width: 350px) {
    flex-basis: ${({$searchExpanded:e})=>e?"calc(100% - 40px)":"16px"};
    width: ${({$searchExpanded:e})=>e?"calc(100% - 40px)":"16px"};
    min-width: ${({$searchExpanded:e})=>e?"0":"16px"};
  }
`,p=i.Ay.button`
  order: 2;
  display: flex;
  width: ${({$searchExpanded:e})=>e?"0":"30px"};
  height: 30px;
  flex: ${({$searchExpanded:e})=>e?"0 0 0":"0 0 30px"};
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: ${({theme:e})=>e.brand||"#5b4bd8"};
  opacity: ${({$searchExpanded:e})=>e?0:1};
  pointer-events: ${({$searchExpanded:e})=>e?"none":"auto"};
  cursor: pointer;

  @media (max-width: 768px) {
    width: ${({$searchExpanded:e})=>e?"0":"17px"};
    flex-basis: ${({$searchExpanded:e})=>e?"0":"17px"};
    color: #bfdbfe;
  }

  @media (max-width: 350px) {
    width: ${({$searchExpanded:e})=>e?"0":"16px"};
    flex-basis: ${({$searchExpanded:e})=>e?"0":"16px"};
  }
`,h=i.Ay.button`
  order: 3;
  display: flex;
  width: ${({$searchExpanded:e})=>e?"30px":"0"};
  min-width: ${({$searchExpanded:e})=>e?"30px":"0"};
  height: 30px;
  flex: ${({$searchExpanded:e})=>e?"0 0 30px":"0 0 0"};
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #ffffff;
  opacity: ${({$searchExpanded:e})=>e?1:0};
  pointer-events: ${({$searchExpanded:e})=>e?"auto":"none"};
  transition: flex-basis 220ms ease, opacity 160ms ease, margin 220ms ease;

  &:disabled {
    color: #ffffff;
    opacity: ${({$searchExpanded:e})=>e?.5:0};
    cursor: default;
  }

  @media (max-width: 768px) {
    color: var(--mavis-text);
  }

  @media (max-width: 768px) {
    &:disabled {
      color: var(--mavis-muted);
    }
  }
`,m=i.Ay.button`
  order: 2;
  display: flex;
  width: ${({$searchExpanded:e})=>e?"30px":"0"};
  min-width: ${({$searchExpanded:e})=>e?"30px":"0"};
  height: 30px;
  flex: ${({$searchExpanded:e})=>e?"0 0 30px":"0 0 0"};
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 8px;
  background: ${({$active:e})=>e?"var(--mavis-brand-soft)":"transparent"};
  color: ${({theme:e,$active:t})=>t?e.brandBlue||"#7185e8":e.brand||"#5b4bd8"};
  opacity: ${({$searchExpanded:e})=>e?1:0};
  pointer-events: ${({$searchExpanded:e})=>e?"auto":"none"};
  transition: flex-basis 220ms ease, opacity 160ms ease, margin 220ms ease;

  @media (max-width: 768px) {
    background: ${({$active:e})=>e?"rgba(196, 181, 253, 0.22)":"transparent"};
    color: ${({$active:e})=>e?"#c4b5fd":"#bfdbfe"};
  }
`,g=i.Ay.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  height: 30px;
  white-space: nowrap;

  @media (max-width: 768px) {
    display: ${({$searchExpanded:e})=>e?"none":"flex"};
  }
`,x=i.Ay.div`
  display: flex;
  min-width: 0;
  max-width: 160px;
  flex: 0 1 auto;
  align-items: center;
  margin: 0 8px;
  overflow: hidden;
  color: ${({theme:e})=>e.textSecondary||"#514d68"};
  font-size: 1rem;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 1260px) {
    display: none;
  }
`,f=i.Ay.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  height: 30px;
  margin-left: auto;
  white-space: nowrap;

  @media (max-width: 768px) {
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    height: 30px;
    margin-left: 0;
  }
`,v=i.Ay.div`
  display: ${({$minimized:e})=>e?"none":"flex"};
  flex: 0 0 auto;
  align-items: center;
  height: 30px;

  @media (max-width: 768px) {
    display: flex;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    justify-content: space-between;
    padding-left: 20px;

    &[data-search-expanded='true'] > :not(:nth-child(2)) {
      display: none;
    }
  }
`,b=(e,t,n=!1,r)=>{const i=(null===r||void 0===r?void 0:r.brand)||"#5b4bd8",a=(null===r||void 0===r?void 0:r.brandStrong)||"#4c3bc8",o=(null===r||void 0===r?void 0:r.brandBlue)||"#7185e8",s=(null===r||void 0===r?void 0:r.danger)||"#dc2626",l=(null===r||void 0===r?void 0:r.textMuted)||"#716d86",d=(null===r||void 0===r?void 0:r.textSecondary)||"#4b4960";return"undo"===e?n?"#fecaca":s:"redo"===e?n?"#bfdbfe":o:"archive"===e?n?"#c4b5fd":i:"trash"===e?n?"#fecaca":s:"ai"===e||"add"===e?n?"#c4b5fd":i:"search"===e?n?"#bfdbfe":i:"copy"===e?n?"#e2ddf5":l:"select"===e?t?n?"#c4b5fd":a:n?"#bfdbfe":i:n?"#fff":d},y=i.Ay.button`
  display: flex;
  width: 30px;
  height: 30px;
  flex: 0 0 30px;
  align-items: center;
  justify-content: center;
  margin: 0 2px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: ${({theme:e,$tone:t,$selected:n})=>b(t,n,!1,e)};
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--mavis-brand-soft);
  }

  &:disabled {
    color: ${({theme:e})=>e.disabled||"#9ca3af"};
    cursor: not-allowed;
    opacity: 1;
  }

  svg {
    flex-shrink: 0;
    color: inherit;
  }

  @media (max-width: 768px) {
    width: 16px;
    height: 30px;
    flex-basis: 16px;
    margin: 0;
    margin-right: ${({$rightSpace:e})=>e?"20px":"0"};
    border-radius: 7px;
    color: ${({theme:e,$tone:t,$selected:n})=>b(t,n,!0,e)};

    &:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.15);
    }

    &:disabled {
      color: ${({theme:e})=>e.disabled||"#9ca3af"};
      opacity: 1;
    }
  }

  @media (max-width: 350px) {
    width: 17px;
    flex-basis: 17px;
  }
`,w=i.Ay.span`
  display: block;
  width: 1px;
  height: 20px;
  flex: 0 0 1px;
  margin: 0 5px;
  background: var(--mavis-brand-border);

  @media (max-width: 768px) {
    width: 1px;
    height: 18px;
    flex-basis: 1px;
    margin: 0;
    background: rgba(255, 255, 255, 0.45);
  }
`,k=i.Ay.button`
  display: flex;
  width: 30px;
  height: 30px;
  flex: 0 0 30px;
  align-items: center;
  justify-content: center;
  margin: 0 2px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: ${({theme:e,$active:t})=>t?e.brand||"#5b4bd8":e.textSecondary||"#4b4960"};
  cursor: pointer;

  svg {
    color: inherit;
  }

  &:hover {
    background: var(--mavis-brand-soft);
  }

  @media (max-width: 768px) {
    width: 16px;
    flex-basis: 16px;
    margin: 0;
    border-radius: 7px;
    color: ${({$active:e})=>e?"#c4b5fd":"#fff"};

    &:hover {
      background: rgba(255, 255, 255, 0.15);
    }
  }

  @media (max-width: 350px) {
    width: 17px;
    flex-basis: 17px;
  }
`,j=(i.Ay.div`
  display: flex;
  align-items: center;

  height: 30px;

  input[type='date'] {
    width: 40px;
    min-width: 40px;
    height: 24px;
    border: none;
    background: transparent;
    color: transparent;
    overflow: hidden;
  }

  input[type='date']::-webkit-datetime-edit {
    display: none;
  }

  input[type='date']::-webkit-calendar-picker-indicator {
    display: block;
    opacity: 1;
    cursor: pointer;
  }

  @media (max-width: 768px) {
    display: none;
  }
`,i.Ay.button`
  display: flex;
  width: 30px;
  height: 30px;
  flex: 0 0 30px;
  align-items: center;
  justify-content: center;
  margin: 0 2px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: ${({theme:e})=>e.disabled||"#9ca3af"};
  cursor: pointer;

  &:hover {
    background: var(--mavis-surface-hover);
  }

  @media (max-width: 768px) {
    display: none;
  }
`),$=i.Ay.button`
  display: none;
  width: 20px;
  height: 30px;
  flex: 0 0 20px;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: #fff;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;var C=n(2815),S=n(4966),A=n(2127);const E=e=>{try{JSON.parse(e)}catch(t){return!1}return!0},T=e=>{const t=e.split("-");return 3!==t.length?e:`${t[2]}/${t[1]}/${t[0]}`},N=e=>{if(!E(e))return[];const t=JSON.parse(e);return Array.from(new Set(t.tags||[]))},z=/[\p{L}\p{N}]+/gu,D=e=>Array.from(e.matchAll(z),e=>{var t;return{value:e[0],index:null!==(t=e.index)&&void 0!==t?t:0}}),I=e=>{if(!E(e))return e;const t=JSON.parse(e);if("object"!==typeof(n=t)||null===n||Array.isArray(n))return e;var n;return["string"===typeof t.title?t.title:"","string"===typeof t.text?t.text:"",Array.isArray(t.tags)?t.tags.filter(e=>"string"===typeof e).join(" "):""].filter(Boolean).join("\n")},O=(e,t)=>{if(t.includes(e))return!0;if(e.length<3)return!1;if(((e,t)=>{let n=0;for(const r of t)if(r===e[n]&&(n+=1,n===e.length))return!0;return 0===e.length})(e,t))return!0;return((e,t,n)=>{if(Math.abs(e.length-t.length)>n)return!1;let r=Array.from({length:t.length+1},(e,t)=>t);for(let i=1;i<=e.length;i+=1){const n=[i];for(let a=1;a<=t.length;a+=1){const o=e[i-1]===t[a-1]?0:1;n[a]=Math.min(n[a-1]+1,r[a]+1,r[a-1]+o)}r=n}return r[t.length]<=n})(e,t,e.length>=8?2:1)},M=(e,t,n=!1)=>{const r=t.trim();if(!r)return[];const i=((e,t)=>{const n=e.toLowerCase(),r=t.toLowerCase(),i=[];let a=0;for(;a<n.length;){const e=n.indexOf(r,a);if(e<0)break;i.push({start:e,end:e+r.length}),a=e+r.length}return i})(e,r);if(i.length>0||!n)return i;const a=D(r).map(e=>e.value.toLowerCase()),o=D(e),s=[];return a.forEach(e=>{o.forEach(t=>{const n=t.value.toLowerCase();if(!O(e,n))return;const r=n.indexOf(e);r>=0?s.push({start:t.index+r,end:t.index+r+e.length}):s.push({start:t.index,end:t.index+t.value.length})})}),(e=>[...e].sort((e,t)=>e.start-t.start||e.end-t.end).reduce((e,t)=>{const n=e[e.length-1];return n&&t.start<=n.end?n.end=Math.max(n.end,t.end):e.push({...t}),e},[]))(s)},R={title:"",type:"record",tags:[],text:"",color:"#fff",pinned:!1,collapsed:!1},P=["#F8F9FA","#CED4DA","#FFF4B5","#FFDCC8","#FFCDD2","#FADCE6","#DCCCFB","#BBDEFB","#C8E6C9","#B2DFDB","#F3E5C8","#D7CCC8"],L={"#fff":"#242338","#ffffff":"#242338","#f8f9fa":"#2b2d3b","#ced4da":"#343b4b","#fff4b5":"#4a3e1a","#ffdcc8":"#4b3027","#ffcdd2":"#4b2831","#fadce6":"#472b38","#dcccfb":"#362c4c","#bbdefb":"#243849","#c8e6c9":"#273c2c","#b2dfdb":"#243c3b","#f3e5c8":"#463b2b","#d7ccc8":"#3c302d"},_=(e,t)=>{if(!t)return e;const n=e.trim().toLowerCase();return L[n]||(e=>{const t=/^#([a-f\d]{3}|[a-f\d]{6})$/i.exec(e);if(!t)return"#292739";const n=t[1];return`#${(3===n.length?Array.from(n,e=>parseInt(`${e}${e}`,16)):(n.match(/.{2}/g)||[]).map(e=>parseInt(e,16))).map(e=>Math.round(.3*e).toString(16).padStart(2,"0")).join("")}`})(n)},F=(e,t)=>{const n=t(e)?JSON.parse(e):{...R,text:e};return n&&"object"===typeof n&&delete n.locked,{...R,...n,tags:Array.from(new Set([...n.tags||[]]))}},q="ai-instructions",H="ai-skills",B="artifacts",K=e=>e===q||"prompts"===e,J=e=>e===H,W=e=>e.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"skill",U=(e,t)=>{const n=t.trim().replace(/^\//,"").toLowerCase();return e.find(e=>e.slug===n)||e.find(e=>e.slug.toLowerCase()===n)||e.find(e=>W(e.title)===n||e.title.toLowerCase()===n)||null},G=e=>`AI-${e}`,Y=e=>"string"===typeof e&&e.startsWith("AI-"),X=e=>{if("string"===typeof e.content)try{return JSON.parse(e.content)}catch{return null}return{title:e.title,text:e.text,tags:e.tags,skillSlug:e.skillSlug,description:e.description}},V=e=>{const t=new Set;return e.flatMap(e=>{var n,r;const i=X(e);if(!i||!(i.tags||[]).some(J))return[];const a=(null===(n=i.title)||void 0===n?void 0:n.trim())||"Untitled skill",o=i.skillSlug&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i.skillSlug)?i.skillSlug:W(a);let s=o,l=2;for(;t.has(s);)s=`${o}-${l}`,l+=1;t.add(s);const d=i.text||"",c=d.split(/\r?\n/).map(e=>e.replace(/^#+\s*/,"").trim()).find(Boolean);return[{id:e.id,slug:s,title:a,description:(null===(r=i.description)||void 0===r?void 0:r.trim())||(c||"").slice(0,180),instruction:d}]})},Z=e=>K(e)?"AI Instructions":J(e)?"AI Skills":e.replace(/\b\w/g,e=>e.toUpperCase());function Q(e){const[t,n]=r.useState(""),[i,o]=r.useState(!1),[s,l]=r.useState("favorite"),d=r.useMemo(()=>[{name:"all",icon:a.Vap,system:!0,position:"top"},{name:"favorite",icon:a.usP,system:!0,position:"top"},{name:"journal",icon:A.Fsq,system:!0,position:"top"},{name:"templates",icon:a.MRc,system:!0,position:"top"},{name:q,icon:S.vTI,system:!0,position:"top"},{name:H,icon:a.FrA,system:!0,position:"top"},{name:B,icon:a.jH2,system:!0,position:"top"},{name:"other",icon:C.uoj,system:!0,position:"top"},{name:"archive",icon:a.OZ2,system:!0,position:"bottom"},{name:"trash",icon:a.IXo,system:!0,position:"bottom"}],[]),c=r.useMemo(()=>d.map(e=>e.name),[d]),u=r.useMemo(()=>Array.from(new Set(e.flatMap(e=>N(e.content)))).filter(e=>!c.includes(e)&&!Y(e)&&!K(e)&&!J(e)).sort(),[e,c]),p=r.useMemo(()=>Array.from(new Set(["journal","templates",q,...u])).sort(),[u]),h=r.useCallback(e=>{const n=N(e.content),r=n.includes("trash"),a=n.includes("archive"),o=n.includes("templates"),l=n.some(K),d=n.some(J),c=n.includes(B);return""!==t.trim()?((e,t,n=!1)=>{const r=t.trim().toLowerCase();if(!r)return!0;if(e.toLowerCase().includes(r))return!0;if(!n)return!1;const i=D(r).map(e=>e.value),a=D(e).map(e=>e.value.toLowerCase());return i.length>0&&i.every(e=>a.some(t=>O(e,t)))})(I(e.content),t,i):"all"===s?!r&&!a:"favorite"===s?n.includes("favorite")&&!r&&!a:"journal"===s?n.includes("journal")&&!o&&!r&&!a:"templates"===s?o&&!r&&!a:s===q?l&&!r&&!a:s===H?d&&!r&&!a:s===B?c&&!r&&!a:"other"===s?!r&&!a&&!o&&!l&&!d&&!c&&!n.includes("journal"):"archive"===s?a&&!r:"trash"===s?r:n.includes(s)&&!r&&!a&&!o&&!l&&!d&&!c},[i,t,s]),m=r.useMemo(()=>e.filter(h),[e,h]);return{searchContent:t,setSearchContent:n,fuzzySearchEnabled:i,setFuzzySearchEnabled:o,selectedTag:s,setSelectedTag:l,systemTags:d,availableTags:u,pickerTags:p,visibleEntries:m,isEntryVisible:h}}var ee=n(8222),te=n.n(ee),ne=n(8046),re=n(1286);const ie=e=>[...e].sort((e,t)=>e.date>t.date?-1:e.date<t.date?1:e.createdAt>t.createdAt?-1:e.createdAt<t.createdAt?1:0),ae=e=>{const t=(0,ne.H9)(re.OO,"users",e);return(0,ne.rJ)(t,"entries")};function oe(e){const[t,n]=r.useState([]),i=r.useRef(t),a=r.useRef([]),o=r.useRef([]),[,s]=r.useState(0),l=r.useRef(Promise.resolve()),d=r.useRef(e);r.useEffect(()=>{d.current!==e&&(d.current=e,i.current=[],n([]),a.current=[],o.current=[],s(e=>e+1))},[e]);const c=r.useCallback((t,n)=>{if(!e)return Promise.resolve();const r=l.current.then(async()=>{const r=new Map(n.map(e=>[e.id,e]));await Promise.all(t.map(async t=>{const n=r.get(t),i=await(async(e,t)=>{const n=ae(e);return(await(0,ne.GG)((0,ne.P)(n,(0,ne._M)("id","==",t)))).docs})(e,t);n?i.length?await Promise.all(i.map(t=>(0,ne.BN)((0,ne.H9)(re.OO,`users/${e}/entries/${t.id}`),n))):await(0,ne.gS)(ae(e),n):await Promise.all(i.map(t=>(0,ne.kd)((0,ne.H9)(re.OO,`users/${e}/entries/${t.id}`))))}))});return l.current=r.catch(()=>{}),r},[e]),u=r.useCallback(async(t,r=[],l=!0)=>{if(!e)return;const d=Array.from(new Set([...t.map(e=>e.id),...r]));if(!d.length)return;const u=new Set(d),p=i.current.filter(e=>u.has(e.id)),h=new Map(t.filter(e=>u.has(e.id)).map(e=>[e.id,e])),m=Array.from(h.values());if(p.length===m.length&&p.every(e=>{const t=h.get(e.id);return void 0!==t&&e.uid===t.uid&&e.content===t.content&&e.emoji===t.emoji&&e.date===t.date&&e.createdAt===t.createdAt}))return;const g=ie([...i.current.filter(e=>!u.has(e.id)),...m]);i.current=g,n(g),l&&(a.current.push({ids:d,before:p,after:m}),o.current=[],s(e=>e+1)),await c(d,m)},[c,e]),p=r.useCallback(async()=>{if(!e)return;const t=ae(e),r=(await(0,ne.GG)(t)).docs.map(e=>{const t=e.data();return{...t,createdAt:t.createdAt||t.date}}),a=ie(r);i.current=a,n(a)},[e]),h=r.useCallback(async({content:t,date:n,emoji:r})=>{if(!e)return null;const i={uid:e,id:te()(),content:t,date:n,...void 0===r?{}:{emoji:r},createdAt:(new Date).toISOString()};return await u([i]),i},[u,e]),m=r.useCallback(async(t,n)=>{if(!e)return;const r=i.current.find(e=>e.id===t);r&&await u([{...r,content:n}])},[u,e]),g=r.useCallback(async(t,n)=>{if(!e)return;const r=i.current.find(e=>e.id===t);r&&await u([{...r,emoji:n}])},[u,e]),x=r.useCallback(async t=>{e&&i.current.some(e=>e.id===t.id)&&await u([t])},[u,e]),f=r.useCallback(async(e,t)=>{const n=i.current.filter(t=>{try{return(JSON.parse(t.content).tags||[]).includes(e)}catch{return!1}}).map(n=>{const r=JSON.parse(n.content);return{...n,content:JSON.stringify({...r,tags:(r.tags||[]).map(n=>n===e?t:n)})}});await u(n)},[u]),v=r.useCallback(async e=>{const t=i.current.filter(t=>{try{return(JSON.parse(t.content).tags||[]).includes(e)}catch{return!1}}).map(t=>{const n=JSON.parse(t.content);return{...t,content:JSON.stringify({...n,tags:(n.tags||[]).filter(t=>t!==e)})}});await u(t)},[u]),b=r.useCallback(async(e,t)=>{const n=i.current.filter(t=>e.includes(t.id)).map(e=>{const n=JSON.parse(e.content);return{...e,content:JSON.stringify({...n,tags:Array.from(new Set([...n.tags||[],t]))})}});await u(n)},[u]),y=r.useCallback(async(e,t)=>{const n=i.current.filter(t=>e.includes(t.id)).map(e=>{const n=JSON.parse(e.content);return{...e,content:JSON.stringify({...n,tags:(n.tags||[]).filter(e=>e!==t)})}});await u(n)},[u]),w=r.useCallback(async(t,n)=>{if(!e)return;const r=i.current.find(e=>e.id===t);r&&await u([{...r,date:n}])},[u,e]),k=r.useCallback(async t=>{e&&await u([],[t])},[u,e]),j=r.useCallback(async()=>{const e=a.current.pop();if(!e)return;o.current.push(e),s(e=>e+1);const t=e.ids.filter(t=>!e.before.some(e=>e.id===t));await u(e.before,t,!1)},[u]),$=r.useCallback(async()=>{const e=o.current.pop();if(!e)return;a.current.push(e),s(e=>e+1);const t=e.ids.filter(t=>!e.after.some(e=>e.id===t));await u(e.after,t,!1)},[u]),C=a.current.length>0,S=o.current.length>0;return{entries:t,fetchEntries:p,addEntry:h,updateEntry:m,updateEntryEmoji:g,replaceEntry:x,deleteEntry:k,updateEntryDate:w,renameTag:f,deleteTag:v,addTagToEntries:b,removeTagFromEntries:y,applyEntries:u,undoLastChange:j,redoLastChange:$,canUndo:C,canRedo:S}}var se=n(6625),le=n(7950);const de=({children:e})=>{const t=document.getElementById("header-portal");return t?(0,le.createPortal)(e,t):null};async function ce(e,t){await(0,ne.BN)((0,ne.H9)(re.OO,"users",e,"settings","tagPins"),{unpinnedTags:Array.from(new Set(t))})}var ue=n(5561),pe=n(7246),he=n(5263);const me=44,ge=200,xe=180,fe=360,ve=.28,be=.72,ye="mavis.panelLayout.explorerWidth",we="mavis.panelLayout.notesShare",ke=(e,t,n)=>Math.min(n,Math.max(t,e)),je=(e,t,n,r)=>{if("undefined"===typeof window)return t;try{const i=window.localStorage.getItem(e);if(null===i)return t;const a=Number(i);return Number.isFinite(a)?ke(a,n,r):t}catch{return t}},$e=(e,t)=>{if("undefined"!==typeof window)try{window.localStorage.setItem(e,String(t))}catch{}},Ce=({systemTags:e,customTags:t,unpinnedTags:n,onToggleTagPin:i,selectedTag:o,setSelectedTag:s,explorerExpanded:d,setExplorerExpanded:c,minimized:u,setMinimized:p,selectedNoteIds:h,onRenameTag:m,onDeleteTag:g,onAddTagToSelected:x,onRemoveTagFromSelected:f,trashCount:v,selectedTrashCount:b,onDeleteSelectedNotes:y,onRestoreSelectedTrash:w,onRestoreAllTrash:k,onEmptyTrash:j,actionsLocked:$=!1,tagPreferencesLoading:C=!1,sidebarWidth:S,onSidebarWidthChange:A})=>{const[E,T]=r.useState(null),[N,z]=r.useState(null),[D,I]=r.useState(""),[O,M]=r.useState(()=>je(ye,ge,xe,fe)),R=null!==S&&void 0!==S?S:O,[P,L]=r.useState(!1),_=r.useRef(null),F=r.useCallback(e=>{A?A(e):(M(e),$e(ye,e))},[A]),[q,H]=r.useState(null),B=r.useRef(null),K=r.useRef(null),J=r.useRef(null),W=r.useRef(null),U=r.useCallback(()=>{T(null),z(null)},[]);r.useEffect(()=>{if(!P)return;const e=_.current;if(!e)return;const t=document.body.style.cursor,n=document.body.style.userSelect;document.body.style.cursor="col-resize",document.body.style.userSelect="none";const r=t=>{F(ke(e.startWidth+(t.clientX-e.startX),xe,fe))},i=()=>{_.current=null,L(!1)};return window.addEventListener("pointermove",r),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),()=>{document.body.style.cursor=t,document.body.style.userSelect=n,window.removeEventListener("pointermove",r),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i)}},[P,F]),r.useEffect(()=>{const e=e=>{var t;const n=e.target;!(K.current&&n instanceof Node)||K.current.contains(n)||null!==(t=W.current)&&void 0!==t&&t.contains(n)||U()};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[U]);const G=r.useCallback(()=>{var e,t;const n=J.current;if(!n)return void H(null);const r=n.getBoundingClientRect(),i=null!==(e=null===(t=W.current)||void 0===t?void 0:t.offsetHeight)&&void 0!==e?e:0,a=r.bottom+i<=window.innerHeight||r.top<i?r.bottom:r.top-i;H({top:a,right:Math.max(window.innerWidth-r.right,0)})},[]);r.useLayoutEffect(()=>{if(E)return G(),window.addEventListener("resize",G),window.addEventListener("scroll",G,!0),()=>{window.removeEventListener("resize",G),window.removeEventListener("scroll",G,!0)};H(null)},[E,G]);const Y=e=>{var t,n;return(0,le.createPortal)((0,l.jsx)(Pe,{ref:W,style:{top:null!==(t=null===q||void 0===q?void 0:q.top)&&void 0!==t?t:0,right:null!==(n=null===q||void 0===q?void 0:q.right)&&void 0!==n?n:0,visibility:q?"visible":"hidden"},children:e}),document.body)};r.useEffect(()=>{$&&U()},[$,U]);const X=()=>{window.innerWidth<=768&&c(!1)},V=e=>{s(e),X()};r.useEffect(()=>{const e=e=>{var t,n;if(window.innerWidth>768||!d)return;const r=e.target;!(r instanceof Node)||null!==(t=B.current)&&void 0!==t&&t.contains(r)||null!==(n=W.current)&&void 0!==n&&n.contains(r)||r instanceof Element&&r.closest('[data-sidebar-toggle="notes"]')||c(!1)};return document.addEventListener("click",e),()=>document.removeEventListener("click",e)},[d,c]);const Q=async e=>{try{await e(),T(null),X()}catch(t){console.error("Failed to complete tag menu action.",t)}},ee=e=>{const t=e.icon,n="all"!==e.name&&"other"!==e.name,r="trash"===e.name,i=o===e.name;return(0,l.jsxs)(Te,{ref:E===e.name?K:null,$active:E===e.name,children:[(0,l.jsxs)(Ie,{expanded:d,selected:i,$selected:i,title:e.name,onClick:()=>V(e.name),children:[(0,l.jsx)(t,{}),d&&(0,l.jsx)("span",{children:Z(e.name)})]}),d&&n&&(0,l.jsxs)(Oe,{children:[(0,l.jsx)(Re,{ref:E===e.name?J:null,type:"button",disabled:$,"aria-label":`Manage ${e.name} tag`,title:`Manage ${Z(e.name)} tag`,onClick:t=>{t.stopPropagation(),T(E===e.name?null:e.name)},children:(0,l.jsx)(a.ZZB,{})}),E===e.name&&Y(r?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Le,{type:"button",disabled:!h.length,onClick:()=>{Q(y)},children:"Delete Selected"}),(0,l.jsx)(Le,{type:"button",disabled:0===b,onClick:()=>{Q(w)},children:"Restore Selected"}),(0,l.jsx)(Le,{type:"button",disabled:0===v,onClick:()=>{Q(k)},children:"Restore All"}),(0,l.jsx)(Le,{type:"button",disabled:0===v,onClick:()=>{Q(j)},children:"Empty Bin"})]}):(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Le,{type:"button",disabled:!h.length,onClick:()=>{Q(()=>x(e.name))},children:"Add Selected"}),(0,l.jsx)(Le,{type:"button",disabled:!h.length,onClick:()=>{Q(()=>f(e.name))},children:"Remove Selected"})]}))]})]},e.name)},te=e=>{const t=!n.includes(e),r=o===e;return(0,l.jsxs)(Te,{ref:E===e?K:null,$active:E===e,children:[(0,l.jsxs)(Ie,{expanded:d,selected:r,$selected:r,title:Z(e),onClick:()=>V(e),children:[(0,l.jsx)(a.UDU,{}),N===e?(0,l.jsx)(_e,{autoFocus:!0,value:D,onClick:e=>e.stopPropagation(),onChange:e=>{e.currentTarget.setCustomValidity(""),I(e.target.value)},onKeyDown:t=>{if("Enter"===t.key){const n=D.trim();if(!n)return t.currentTarget.setCustomValidity("A tag name is required."),void t.currentTarget.reportValidity();Q(async()=>{await m(e,n),z(null)})}"Escape"===t.key&&U()}}):d&&(0,l.jsx)("span",{children:Z(e)})]}),d&&(0,l.jsxs)(Oe,{children:[(0,l.jsx)(Re,{ref:E===e?J:null,type:"button",disabled:$,"aria-label":`Manage ${e} tag`,title:`Manage ${Z(e)} tag`,onClick:t=>{t.stopPropagation(),T(E===e?null:e)},children:(0,l.jsx)(a.ZZB,{})}),E===e&&Y((0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Le,{type:"button",disabled:$||C,onClick:()=>{Q(()=>i(e))},children:t?"Unpin":"Pin"}),(0,l.jsx)(Le,{type:"button",onClick:()=>{z(e),I(e)},children:"Rename"}),(0,l.jsx)(Le,{type:"button",onClick:()=>{Q(()=>g(e))},children:"Delete"}),(0,l.jsx)(Le,{type:"button",disabled:!h.length,onClick:()=>{Q(()=>x(e))},children:"Add Selected"}),(0,l.jsx)(Le,{type:"button",disabled:!h.length,onClick:()=>{Q(()=>f(e))},children:"Remove Selected"})]}))]})]},e)},ne=t.filter(e=>!n.includes(e)),re=t.filter(e=>n.includes(e));return(0,l.jsxs)(Se,{ref:B,expanded:d,$expandedWidth:R,children:[(0,l.jsx)(Ae,{role:"separator","aria-label":"Resize explorer sidebar","aria-orientation":"vertical","aria-valuemin":xe,"aria-valuemax":fe,"aria-valuenow":Math.round(R),tabIndex:d?0:-1,$dragging:P,$visible:d,onPointerDown:e=>{window.innerWidth<=768||!d||(e.preventDefault(),e.stopPropagation(),_.current={startX:e.clientX,startWidth:R},L(!0))},onKeyDown:e=>{const t="ArrowRight"===e.key?16:"ArrowLeft"===e.key?-16:0;t&&(e.preventDefault(),F(ke(R+t,xe,fe)))}}),(0,l.jsxs)(Ne,{expanded:d,title:d?"Collapse notes explorer":"Menu",onClick:()=>c(!d),children:[(0,l.jsx)(a.ND1,{}),d&&(0,l.jsx)("span",{children:"Explorer"})]}),u&&(0,l.jsxs)(Me,{expanded:d,title:"Expand Notes Explorer",onClick:()=>p(!u),children:[(0,l.jsx)(he.$ZN,{}),d&&(0,l.jsx)("span",{children:"Expand Notes Explorer"})]}),d&&(0,l.jsx)(ze,{children:"Locations"}),e.filter(e=>"top"===e.position).map(ee),ne.length>0&&d&&(0,l.jsx)(ze,{children:"Pinned Tags"}),ne.length>0&&(0,l.jsx)(De,{$expanded:d,children:ne.map(te)}),e.filter(e=>"bottom"===e.position).map(ee),re.length>0&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Ee,{role:"separator"}),d&&(0,l.jsx)(ze,{children:"Tags"}),(0,l.jsx)(De,{$expanded:d,children:re.map(te)})]})]})},Se=i.Ay.div`
  position: relative;
  width: ${e=>e.expanded?`${e.$expandedWidth}px`:`${me}px`};

  border-left: 1px solid var(--mavis-brand-border);
  background: var(--mavis-surface-subtle);
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px;
  margin-right: 20px;
  transform: scaleX(-1);

  > * {
    transform: scaleX(-1);
  }

  @media (max-width: 768px) {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 20;
    width: ${({expanded:e})=>e?"min(82vw, 240px)":"0"};
    margin: 0;
    padding: ${({expanded:e})=>e?"4px":"0"};
    border-left: 0;
    overflow-x: hidden;
    box-shadow: ${({expanded:e})=>e?"4px 0 12px rgba(0, 0, 0, 0.15)":"none"};
  }
`,Ae=i.Ay.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  display: ${({$visible:e})=>e?"block":"none"};
  width: 8px;
  cursor: col-resize;
  touch-action: none;

  &::after {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 3px;
    width: 2px;
    background: ${({$dragging:e})=>e?"var(--mavis-brand)":"var(--mavis-brand-border)"};
    content: '';
    opacity: ${({$dragging:e})=>e?1:0};
    transition: opacity 0.15s ease;
  }

  &:hover::after,
  &:focus-visible::after {
    opacity: 1;
  }

  &:focus-visible {
    outline: none;
  }

  @media (max-width: 768px) {
    display: none;
  }
`,Ee=i.Ay.div`
  width: 100%;
  height: 1px;
  margin: 8px 0 4px;
  background: var(--mavis-brand-border);
`,Te=i.Ay.div`
  position: relative;
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  gap: 4px;
  margin: 1px 0;
  z-index: ${({$active:e})=>e?9999:1};
`,Ne=(0,i.Ay)(pe.K)`
  && {
    min-height: 32px;
    height: 32px;
    margin: 0 0 4px !important;
    padding: ${({expanded:e})=>e?"0 8px":"0"} !important;
    border-radius: 6px;
    color: var(--mavis-brand-deep);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
`,ze=i.Ay.div`
  padding: 8px 8px 4px;
  color: var(--mavis-muted);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
`,De=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-left: ${({$expanded:e})=>e?"10px":"0"};
  padding-left: ${({$expanded:e})=>e?"6px":"0"};
  border-left: ${({$expanded:e})=>e?"1px solid var(--mavis-brand-border)":"0"};
`,Ie=(0,i.Ay)(pe.K)`
  && {
    width: ${({expanded:e})=>e?"auto":"30px"} !important;
    min-width: 0;
    min-height: 28px;
    height: 28px;
    flex: ${({expanded:e})=>e?"1 1 auto":"0 0 30px"};
    margin: 0 !important;
    padding: ${({expanded:e})=>e?"0 8px":"0"} !important;
    border: 0;
    border-left: 2px solid ${({$selected:e})=>e?"var(--mavis-brand)":"transparent"};
    border-radius: 4px;
    background: ${({$selected:e})=>e?"var(--mavis-brand-soft)":"transparent"};
    color: ${({$selected:e})=>e?"var(--mavis-brand-deep)":"var(--mavis-muted)"};
  }

  &:hover {
    background: ${({$selected:e})=>e?"var(--mavis-brand-soft)":"var(--mavis-surface-hover)"};
  }

  svg {
    width: 15px;
    height: 15px;
  }

  span {
    font-size: 12px;
    font-weight: ${({$selected:e})=>e?600:500};
  }
`,Oe=i.Ay.div`
  position: relative;
  flex: 0 0 22px;
`,Me=(0,i.Ay)(pe.K)`
  && svg {
    color: var(--mavis-brand) !important;
  }
`,Re=i.Ay.button`
  display: flex;
  width: 22px;
  height: 26px;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  border-radius: 4px;
  color: var(--mavis-muted);
  cursor: pointer;
  padding: 0;

  &:hover:not(:disabled) {
    background: var(--mavis-brand-soft);
    color: var(--mavis-brand);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }
`,Pe=i.Ay.div`
  position: fixed;
  min-width: 160px;
  background: var(--mavis-surface);
  color: var(--mavis-text);
  border: 1px solid var(--mavis-brand-border);
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  z-index: 10000;
`,Le=i.Ay.button`
  display: block;
  width: 100%;
  padding: 10px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: ${({disabled:e})=>e?"not-allowed":"pointer"};
  opacity: ${({disabled:e})=>e?.5:1};

  &:hover:not(:disabled) {
    background: var(--mavis-surface-hover);
  }
`,_e=i.Ay.input`
  width: 100px;
  margin-left: 8px;
  border: 1px solid var(--mavis-border);
  border-radius: 6px;
  background: var(--mavis-input);
  color: var(--mavis-text);
`;var Fe=n(5369);const qe=({colors:e,onColorClicked:t,dropdownRef:n})=>(0,l.jsx)(He,{ref:n,onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:e.map(e=>(0,l.jsxs)(Be,{type:"button",onMouseDown:n=>{n.preventDefault(),n.stopPropagation(),t(e)},children:[(0,l.jsx)(Ke,{color:e}),(0,l.jsx)(Je,{children:e})]},e))}),He=i.Ay.div`
  && {
    width: max-content;
    margin: 0;
  }

  position: relative;
  min-width: 160px;

  display: flex;
  flex-direction: column;
  gap: 2px;

  background: var(--mavis-surface);
  border: 1px solid var(--mavis-brand-border);

  border-radius: 14px;

  padding: 4px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08);

  z-index: 999999;
`,Be=i.Ay.button`
  width: 100%;
  height: 30px;

  display: flex;
  align-items: center;
  gap: 8px;

  border: none;
  border-radius: 10px;

  background: var(--mavis-surface-subtle);

  padding: 8px 10px;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: var(--mavis-surface-hover);
  }
`,Ke=i.Ay.div`
  && {
    width: 14px;
    margin: 0;
  }

  width: 14px;
  height: 14px;

  border-radius: 999px;

  background: ${({color:e})=>e};

  border: 1px solid var(--mavis-border);

  flex-shrink: 0;
`,Je=i.Ay.span`
  font-size: 12px;
  font-weight: 600;

  color: var(--mavis-text-secondary);
`;var We=n(8214),Ue=n(8756);const Ge=new Map;Object.values(Ue.g).forEach(e=>{e.forEach(({n:e,u:t})=>{const n=String.fromCodePoint(...t.split("-").map(e=>parseInt(e,16)));Ge.set(t,{unified:t,emoji:n,name:e[e.length-1]||e[0],names:e})})});const Ye=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),Xe=(e,t)=>{if(t===e)return 0;if(t.includes(e))return.5;const n=Math.max(1,Math.floor(Math.max(e.length,t.length)/4));if(Math.abs(e.length-t.length)>n)return null;const r=((e,t)=>{const n=Array.from({length:e.length+1},()=>Array(t.length+1).fill(0));for(let r=0;r<=e.length;r+=1)n[r][0]=r;for(let r=0;r<=t.length;r+=1)n[0][r]=r;for(let r=1;r<=e.length;r+=1)for(let i=1;i<=t.length;i+=1){const a=e[r-1]===t[i-1]?0:1;n[r][i]=Math.min(n[r-1][i]+1,n[r][i-1]+1,n[r-1][i-1]+a),r>1&&i>1&&e[r-1]===t[i-2]&&e[r-2]===t[i-1]&&(n[r][i]=Math.min(n[r][i],n[r-2][i-2]+1))}return n[e.length][t.length]})(e,t);return r<=n?r+1:e.length>=3&&((e,t)=>{let n=0;for(const r of t)if(r===e[n]&&(n+=1),n===e.length)return!0;return!1})(e,t)?n+1:null},Ve=(e,t,n)=>{let r=Number.POSITIVE_INFINITY;return e.forEach(e=>{const i=Ye(e);if(i===t)return void(r=Math.min(r,0));if(i.startsWith(t))return void(r=Math.min(r,1));if(i.includes(t))return void(r=Math.min(r,2));const a=i.split(" ");let o=3;for(const t of n){const e=a.reduce((e,n)=>{var r;return Math.min(e,null!==(r=Xe(t,n))&&void 0!==r?r:1/0)},Number.POSITIVE_INFINITY);if(!Number.isFinite(e)){o=Number.POSITIVE_INFINITY;break}o+=e}r=Math.min(r,o)}),r};const Ze="mavis.recentEmojis",Qe=new Set;let et=null;const tt=()=>{if(et)return et;if("undefined"===typeof window)return et=[],et;try{const e=window.localStorage.getItem(Ze),t=e?JSON.parse(e):[];et=Array.isArray(t)?t.filter(e=>"string"===typeof e):[]}catch{et=[]}return et},nt=e=>{if(!e)return tt();const t=[e,...tt().filter(t=>t!==e)].slice(0,12);return(e=>{if(et=e,"undefined"!==typeof window)try{window.localStorage.setItem(Ze,JSON.stringify(e))}catch{}Qe.forEach(t=>t(e))})(t),t},rt=({emoji:e,onEmojiSelected:t,triggerRef:n,dropdownRef:i})=>{const[o,s]=r.useState(""),[d,c]=r.useState(()=>tt()),[u,p]=r.useState(null),h=r.useMemo(()=>function(e){const t=e.trim();if(!t)return[];const n=Ye(t);if(!n)return Array.from(Ge.values()).filter(e=>e.emoji.includes(t)).slice(0,60);const r=n.split(" ");return Array.from(Ge.values()).map(e=>({emoji:e,score:Ve(e.names,n,r)})).filter(({score:e})=>Number.isFinite(e)).sort((e,t)=>e.score-t.score||e.emoji.name.localeCompare(t.emoji.name)).slice(0,60).map(({emoji:e})=>e)}(o),[o]);r.useEffect(()=>{return e=c,Qe.add(e),()=>{Qe.delete(e)};var e},[]);const m=r.useCallback(e=>{nt(e),t(e)},[t]);return r.useLayoutEffect(()=>{const e=()=>{const e=n.current;if(!e)return;const t=e.getBoundingClientRect(),r=Math.min(332,window.innerWidth-24),i=Math.min(410,window.innerHeight-24),a=t.bottom+8,o=a+i<=window.innerHeight-12?a:t.top-i-8>=12?t.top-i-8:Math.max(12,window.innerHeight-i-12),s=Math.max(12,Math.min(t.left,window.innerWidth-r-12));p({top:o,left:s,width:r})};return e(),window.addEventListener("resize",e),window.addEventListener("scroll",e,!0),()=>{window.removeEventListener("resize",e),window.removeEventListener("scroll",e,!0)}},[n]),u&&"undefined"!==typeof document?(0,le.createPortal)((0,l.jsxs)(it,{ref:i,role:"dialog","aria-label":"Emoji picker","data-emoji-picker":"true",style:{top:u.top,left:u.left,width:u.width},onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:[(0,l.jsxs)(st,{children:[(0,l.jsx)(a.CKj,{"aria-hidden":"true"}),(0,l.jsx)(lt,{type:"text","aria-label":"Search emojis",placeholder:"Search emojis",autoComplete:"off",autoFocus:!0,value:o,onChange:e=>s(e.currentTarget.value)}),o&&(0,l.jsx)(dt,{type:"button","aria-label":"Clear emoji search",onClick:()=>s(""),children:(0,l.jsx)(a.yGN,{"aria-hidden":"true"})})]}),o.trim()?(0,l.jsx)(ct,{"aria-label":"Emoji search results",children:h.length?(0,l.jsx)(ut,{children:h.map(e=>(0,l.jsx)(pt,{type:"button",title:e.name,"aria-label":e.name,onClick:()=>m(e.emoji),children:e.emoji},e.unified))}):(0,l.jsx)(ht,{role:"status",children:"No emojis found. Try another search."})}):(0,l.jsxs)(l.Fragment,{children:[d.length>0&&(0,l.jsxs)(at,{"aria-label":"Recently used emojis",children:[(0,l.jsx)(ot,{children:"Recently used"}),(0,l.jsx)(ut,{children:d.map((e,t)=>(0,l.jsx)(pt,{type:"button",title:`Use ${e}`,"aria-label":`Use ${e}`,onClick:()=>m(e),children:e},`${e}-${t}`))})]}),(0,l.jsx)(We.Ay,{searchDisabled:!0,width:"100%",height:300,previewConfig:{showPreview:!1},style:{width:"100%",height:300,border:0,boxShadow:"none"},onEmojiClick:e=>m(e.emoji)})]}),e&&(0,l.jsx)(mt,{type:"button",onClick:()=>m(""),children:"Remove emoji"})]}),document.body):null},it=i.Ay.div`
  position: fixed;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: calc(100vh - 24px);
  overflow: hidden;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 14px;
  background: var(--mavis-surface);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.2);
`,at=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px;
`,ot=i.Ay.span`
  padding: 0 2px;
  color: var(--mavis-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`,st=i.Ay.div`
  display: flex;
  min-height: 38px;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  border: 1px solid var(--mavis-border);
  border-radius: 9px;
  background: var(--mavis-input);
  color: var(--mavis-muted);

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
`,lt=i.Ay.input`
  width: 100%;
  min-width: 0;
  padding: 8px 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--mavis-text);
  font: inherit;
  font-size: 13px;

  &::placeholder {
    color: var(--mavis-muted);
  }
`,dt=i.Ay.button`
  display: flex;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--mavis-muted);
  cursor: pointer;

  &:hover {
    background: var(--mavis-surface-hover);
  }
`,ct=i.Ay.div`
  min-height: 220px;
  max-height: 300px;
  overflow-y: auto;
  padding: 4px;
`,ut=i.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));
  gap: 4px;
`,pt=i.Ay.button`
  display: flex;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 22px;
  cursor: pointer;

  &:hover,
  &:focus {
    outline: none;
    background: var(--mavis-surface-hover);
  }

  &:focus {
    box-shadow: 0 0 0 2px rgba(91, 75, 216, 0.45);
  }
`,ht=i.Ay.p`
  margin: 0;
  padding: 24px 12px;
  color: var(--mavis-muted);
  font-size: 13px;
  text-align: center;
`,mt=i.Ay.button`
  min-height: 32px;
  padding: 6px 10px;
  border: 0;
  border-radius: 7px;
  background: var(--mavis-surface-subtle);
  color: var(--mavis-text);
  text-align: left;
  cursor: pointer;

  &:hover {
    background: var(--mavis-surface-hover);
  }
`,gt=({options:e,onPicked:t,dropdownRef:n})=>(0,l.jsx)(xt,{ref:n,onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:e.map((e,n)=>(0,l.jsx)(ft,{type:"button",onMouseDown:n=>{n.preventDefault(),n.stopPropagation(),t(e)},children:(0,l.jsx)(vt,{children:(0,l.jsx)(bt,{children:e.title})})},n))}),xt=i.Ay.div`
  && {
    width: max-content;
    margin: 0;
  }

  position: relative;
  min-width: 220px;
  max-width: 320px;
  max-height: 320px;

  overflow-y: auto;

  display: flex;
  flex-direction: column;
  gap: 2px;

  background: var(--mavis-surface);
  border: 1px solid var(--mavis-brand-border);

  border-radius: 14px;

  padding: 4px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08);

  z-index: 999999;
`,ft=i.Ay.button`
  width: 100%;

  display: flex;
  align-items: flex-start;
  gap: 10px;

  border: none;
  border-radius: 10px;

  background: var(--mavis-surface-subtle);

  padding: 8px 10px;

  cursor: pointer;

  transition: 0.2s;

  text-align: left;

  &:hover {
    background: var(--mavis-surface-hover);
  }
`,vt=i.Ay.div`
  && {
    width: 100%;
    margin: 0;
  }

  display: flex;
  flex-direction: column;
  gap: 2px;

  min-width: 0;
`,bt=i.Ay.span`
  color: var(--mavis-text-secondary);

  font-size: 12px;
  font-weight: 600;

  line-height: 1.3;
`,yt=(e,t,n,r)=>{const i=M(t,n,r);if(!i.length)return void(e.innerText!==t&&(e.textContent=t));const a=document.createDocumentFragment();let o=0;i.forEach(e=>{e.start>o&&a.append(t.slice(o,e.start));const n=document.createElement("mark");n.textContent=t.slice(e.start,e.end),a.append(n),o=e.end}),o<t.length&&a.append(t.slice(o)),e.innerText!==t&&e.replaceChildren(a)},wt=({title:e,emoji:t,titleRef:n,searchContent:i,fuzzySearchEnabled:d,readOnly:c,collapsed:u,isFavorite:p,isArchived:h,isTrashed:m,selected:g,onToggleSelection:x,toolboxOpen:f,setToolboxOpen:v,showColorPicker:b,showTemplatePicker:y,showEmojiPicker:w,setShowColorPicker:k,setShowTemplatePicker:j,setShowEmojiPicker:$,toolboxRef:C,emojiPickerRef:S,emojiDropdownRef:A,colorPickerRef:E,templatePickerRef:T,colorDropdownRef:N,templateDropdownRef:z,noteColors:D,templateOptions:I,onColorSelected:O,onTemplateSelected:M,onEmojiSelected:R,copyFormattedContent:P,onToggleFavorite:L,onDuplicateNote:_,onArchiveNote:F,onDeleteNote:q,onToggleCollapse:H,onTitleChange:B,onOpenNoteInChat:K})=>{const J=r.useRef(!1),W=r.useRef(null),U=r.useRef(null);return r.useEffect(()=>{const e=U.current,t=null===e||void 0===e?void 0:e.parentElement;if(!e||!t)return;const n=()=>{t.style.setProperty("--mavis-note-header-height",`${e.offsetHeight}px`)};if(n(),"undefined"===typeof ResizeObserver)return;const r=new ResizeObserver(n);return r.observe(e),()=>{r.disconnect(),t.style.removeProperty("--mavis-note-header-height")}},[]),r.useLayoutEffect(()=>{const t=n.current,r=W.current;!t||J.current||r&&r.title===e&&r.query===i&&r.fuzzy===d||(yt(t,e,i,d),W.current={title:e,query:i,fuzzy:d})},[e,i,d,n]),(0,l.jsxs)(jt,{ref:U,children:[(0,l.jsxs)($t,{children:[(0,l.jsx)(kt,{title:g?"Unselect note":"Select note",onClick:x,children:g?"\u2713":""}),(0,l.jsxs)(Ct,{ref:S,children:[(0,l.jsx)(St,{type:"button",disabled:c,title:t||"Choose note emoji","aria-label":"Choose note emoji","aria-haspopup":"dialog","aria-expanded":w,onClick:()=>$(e=>!e),children:t||(0,l.jsx)(a.WAO,{})}),w&&(0,l.jsx)(rt,{emoji:t,onEmojiSelected:R,triggerRef:S,dropdownRef:A})]}),(0,l.jsx)(At,{ref:n,title:"Note name",role:"textbox",contentEditable:!c,suppressContentEditableWarning:!0,"data-placeholder":"\ud83d\ude4b Give me a name",onFocus:()=>{J.current=!0},onBlur:e=>{J.current=!1;const t=e.currentTarget.innerText;W.current={title:t,query:i,fuzzy:d},yt(e.currentTarget,t,i,d),B(t)}})]}),(0,l.jsxs)(Et,{children:[p?(0,l.jsx)(pe.K,{disabled:c,title:"Remove favorite",onClick:L,children:(0,l.jsx)(Fe.gt3,{})}):(0,l.jsx)(pe.K,{disabled:c,title:"Add favorite",onClick:L,children:(0,l.jsx)(a.usP,{})}),(0,l.jsxs)(Tt,{ref:C,children:[(0,l.jsx)(Nt,{type:"button",disabled:c,title:"Options","aria-label":"Options","aria-haspopup":"menu","aria-expanded":f,onClick:()=>v(e=>!e),children:(0,l.jsx)(a.ZZB,{})}),f&&(0,l.jsxs)(zt,{role:"menu","aria-label":"Options",children:[(0,l.jsxs)(It,{type:"button",role:"menuitem",title:"Change note background color",disabled:c,onClick:()=>{k(!0),j(!1),v(!1)},children:[(0,l.jsx)(s.$di,{}),(0,l.jsx)("span",{children:"Color"})]}),(0,l.jsxs)(It,{type:"button",role:"menuitem",title:"Apply template",disabled:c||0===I.length,onClick:()=>{k(!1),j(!0),v(!1)},children:[(0,l.jsx)(a.MRc,{}),(0,l.jsx)("span",{children:"Template"})]}),(0,l.jsxs)(It,{type:"button",role:"menuitem",title:"Open this note beside the chat",disabled:c,onClick:()=>{v(!1),K()},children:[(0,l.jsx)(a.Dw7,{}),(0,l.jsx)("span",{children:"Split horizontal"})]}),(0,l.jsx)(Dt,{role:"separator"}),(0,l.jsxs)(It,{type:"button",role:"menuitem",title:"Duplicate note",disabled:c,onClick:()=>{v(!1),_()},children:[(0,l.jsx)(a.nxz,{}),(0,l.jsx)("span",{children:"Duplicate"})]}),(0,l.jsxs)(It,{type:"button",role:"menuitem",title:h?"Unarchive note":"Archive note",disabled:c,onClick:()=>{v(!1),F()},children:[(0,l.jsx)(a.OZ2,{}),(0,l.jsx)("span",{children:h?"Unarchive":"Archive"})]}),(0,l.jsxs)(It,{type:"button",role:"menuitem",title:m?"Permanently delete note":"Move to trash",disabled:c,$danger:!0,onClick:()=>{v(!1),q()},children:[(0,l.jsx)(a.IXo,{}),(0,l.jsx)("span",{children:m?"Delete permanently":"Delete"})]})]}),b&&(0,l.jsx)(Ot,{ref:E,children:(0,l.jsx)(qe,{colors:D,onColorClicked:O,dropdownRef:N})}),y&&(0,l.jsx)(Ot,{ref:T,children:(0,l.jsx)(gt,{options:I,onPicked:M,dropdownRef:z})})]}),(0,l.jsx)(pe.K,{title:"Copy note",onClick:P,children:(0,l.jsx)(a.nxz,{})}),u?(0,l.jsx)(pe.K,{title:"Expand note",onClick:H,children:(0,l.jsx)(o.BSQ,{})}):(0,l.jsx)(pe.K,{title:"Collapse note",onClick:H,children:(0,l.jsx)(o.q2p,{})})]})]})},kt=i.Ay.span`
  width: 18px;
  height: 18px;

  min-width: 18px;

  border: 1px solid var(--mavis-border-strong);
  border-radius: 4px;

  background: var(--mavis-input);

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  font-size: 12px;
  font-weight: bold;

  color: var(--mavis-brand);

  &:hover {
    border-color: var(--mavis-brand);
  }
`,jt=i.Ay.header`
  position: sticky;
  top: 0;
  z-index: 4;
  width: 100%;
  height: 44px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 10px;
  background: inherit;

  border-bottom: 1px solid var(--mavis-brand-border);

  svg {
    cursor: pointer;
    height: 18px;
  }

  @media (max-width: 1260px) {
    height: auto;
    min-height: 44px;
  }
`,$t=i.Ay.strong`
  width: 100%;

  display: flex;
  align-items: center;
  gap: 8px;

  margin: 0;
  padding: 0;

  color: var(--mavis-text);
`,Ct=i.Ay.div`
  && {
    width: auto;
    margin: 0;
  }

  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin: 0;
`,St=i.Ay.button`
  display: flex;
  width: 28px;
  height: 28px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--mavis-text);
  font-size: 19px;
  line-height: 1;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--mavis-brand-soft);
  }

  &:disabled {
    color: ${({theme:e})=>e.disabled||"#9ca3af"};
    cursor: not-allowed;
  }

  svg {
    height: 18px;
  }
`,At=i.Ay.span`
  flex: 1;
  min-width: 0;

  border: 0;
  text-align: left;

  &:empty::before {
    content: attr(data-placeholder);
    color: var(--mavis-muted);
  }

  &:focus {
    outline: none;
  }

  mark {
    border-radius: 2px;
    padding: 0 1px;
    background: #fde047;
    color: #713f12;
  }

  @media (max-width: 560px) {
    font-size: 13px;
  }
`,Et=i.Ay.span`
  position: relative;

  width: auto;

  display: flex;
  align-items: center;
  justify-content: flex-end;

  margin: 0;
  padding: 0;

  z-index: 8;
`,Tt=i.Ay.div`
  && {
    width: auto;
    margin: 0;
  }

  position: relative;
  display: flex;
  align-items: center;
  flex: 0 0 auto;
`,Nt=i.Ay.button`
  display: flex;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  margin: 2px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--mavis-text);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--mavis-brand-soft);
  }

  &:disabled {
    color: ${({theme:e})=>e.disabled||"#9ca3af"};
    cursor: not-allowed;
    opacity: 1;
  }
`,zt=i.Ay.div`
  && {
    width: 210px;
    margin: 0;
  }

  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 20;
  min-width: 210px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 10px;
  background: var(--mavis-surface);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
`,Dt=i.Ay.div`
  height: 1px;
  flex: 0 0 1px;
  margin: 4px 6px;
  background: var(--mavis-brand-border);
`,It=i.Ay.button`
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 6px 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: ${({$danger:e})=>e?"var(--mavis-danger)":"var(--mavis-text)"};
  text-align: left;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({$danger:e})=>e?"var(--mavis-danger-background)":"var(--mavis-surface-hover)"};
  }

  &:disabled {
    color: ${({theme:e})=>e.disabled||"#9ca3af"};
    cursor: not-allowed;
    opacity: 1;
  }

  svg {
    flex-shrink: 0;
  }
`,Ot=i.Ay.div`
  && {
    width: max-content;
    margin: 0;
  }

  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 21;
  width: max-content;
`;var Mt=n(8849),Rt=n(5709),Pt=n(8420),Lt=n(6801),_t=n(8452),Ft=n(285),qt=n(4853),Ht=n(8550),Bt=n(3596),Kt=n(5312),Jt=n.n(Kt);const Wt=({instruction:e,setInstruction:t,apiKeyInput:n,setApiKeyInput:r,requiresApiKey:i,onChangeApiKey:o,error:s,loading:d,onClear:c,onSend:u,onClose:p,dropdownRef:h})=>(0,le.createPortal)((0,l.jsxs)(Ut,{ref:h,role:"dialog","aria-label":"AI assistant",onMouseDown:e=>e.stopPropagation(),children:[(0,l.jsxs)(Gt,{children:[(0,l.jsx)(Yt,{children:"AI assistant"}),(0,l.jsx)(Xt,{type:"button","data-keepeditor":"true","aria-label":"Close AI assistant",onClick:p,children:(0,l.jsx)(a.yGN,{})})]}),i&&(0,l.jsx)(Vt,{type:"password","data-keepeditor":"true",autoComplete:"off",placeholder:"OpenAI API key","aria-label":"OpenAI API key",value:n,onChange:e=>r(e.target.value)}),!i&&(0,l.jsx)(en,{type:"button","data-keepeditor":"true",onClick:o,children:"Change API key"}),(0,l.jsx)(Zt,{"data-keepeditor":"true",autoFocus:!0,rows:5,placeholder:"What should I change? For example: fix grammar, summarize, or rewrite professionally.","aria-label":"AI instruction",value:e,onChange:e=>t(e.target.value),onKeyDown:e=>{if("Escape"===e.key)return void p();const t="function"===typeof window.matchMedia?window.matchMedia("(max-width: 768px)").matches:window.innerWidth<=768;"Enter"!==e.key||t||e.ctrlKey||e.shiftKey||(e.preventDefault(),u())}}),s&&(0,l.jsx)(Qt,{role:"alert",children:s}),(0,l.jsxs)(tn,{children:[(0,l.jsx)(nn,{type:"button","data-keepeditor":"true",onClick:c,disabled:d,children:"Clear"}),(0,l.jsxs)(rn,{type:"button","data-keepeditor":"true",onClick:u,disabled:d||!e.trim(),children:[(0,l.jsx)(a.kGk,{}),d?"Sending...":"Send"]})]})]}),document.body),Ut=i.Ay.div`
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 1000000;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: min(440px, calc(100vw - 32px));
  max-height: min(80vh, 620px);
  padding: 16px;
  overflow-y: auto;
  transform: translate(-50%, -50%);
  border: 1px solid var(--mavis-brand-border);
  border-radius: 14px;
  background: var(--mavis-surface);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.2);

  @media (max-width: 768px) {
    top: auto;
    right: 12px;
    bottom: 12px;
    left: 12px;
    width: auto;
    max-height: 75vh;
    transform: none;
    padding: 14px;
  }
`,Gt=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,Yt=i.Ay.h2`
  margin: 0;
  color: var(--mavis-text);
  font-size: 16px;
  font-weight: 600;
`,Xt=i.Ay.button`
  display: flex;
  width: 30px;
  height: 30px;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--mavis-muted);
  cursor: pointer;

  &:hover {
    background: var(--mavis-surface-hover);
  }
`,Vt=i.Ay.input`
  width: 100%;
  min-height: 40px;
  padding: 10px 12px;
  border: 1px solid var(--mavis-border);
  border-radius: 8px;
  background: var(--mavis-input);
  color: var(--mavis-text);
  font: inherit;

  &:focus {
    outline: 2px solid rgba(91, 75, 216, 0.3);
    border-color: var(--mavis-brand);
  }
`,Zt=i.Ay.textarea`
  width: 100%;
  min-height: 120px;
  max-height: 40vh;
  padding: 12px;
  resize: vertical;
  border: 1px solid var(--mavis-border);
  border-radius: 8px;
  background: var(--mavis-input);
  color: var(--mavis-text);
  font: inherit;
  line-height: 1.4;

  &:focus {
    outline: 2px solid rgba(91, 75, 216, 0.3);
    border-color: var(--mavis-brand);
  }
`,Qt=i.Ay.p`
  margin: 0;
  color: var(--mavis-danger-text);
  font-size: 13px;
`,en=i.Ay.button`
  align-self: flex-end;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--mavis-brand);
  font: inherit;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,tn=i.Ay.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`,nn=i.Ay.button`
  min-width: 64px;
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--mavis-border);
  border-radius: 8px;
  background: var(--mavis-surface-subtle);
  color: var(--mavis-text-secondary);
  font: inherit;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--mavis-surface-hover);
  }

  &:disabled {
    background: var(--mavis-surface-hover);
    color: var(--mavis-disabled);
    cursor: not-allowed;
    opacity: 1;
  }
`,rn=i.Ay.button`
  display: flex;
  min-width: 84px;
  min-height: 36px;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 14px;
  border: 0;
  border-radius: 8px;
  background: var(--mavis-brand);
  color: #fff;
  font: inherit;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--mavis-brand-strong);
  }

  &:disabled {
    background: var(--mavis-disabled);
    color: #fff;
    cursor: not-allowed;
    opacity: 1;
  }
`,an=e=>{const t=e=>{for(let i=0;i<e.children.length;i+=1){const a=e.children[i];if("text"===a.type){var n,r;const t=null===(n=a.position)||void 0===n||null===(r=n.start)||void 0===r?void 0:r.offset;void 0!==t&&(e.children[i]={type:"element",tagName:"span",properties:{"data-note-source-start":t},children:[a]})}else"element"===a.type&&t(a)}};t(e)},on=()=>an,sn=(e,t,n)=>{if(null===e||void 0===e||!e.start||!e.end)return;const r=e.start.offset;return{...e,start:{...e.start,offset:void 0===r?e.start.offset:r+t},end:{...e.end,offset:void 0===r?e.end.offset:r+n}}},ln=(e,t)=>n=>((e,t,n)=>{if(!t.trim())return e;const r=e=>{for(let i=0;i<e.children.length;i+=1){const a=e.children[i];if("text"===a.type){const r=M(a.value,t,n);if(!r.length)continue;const o=[];let s=0;r.forEach(e=>{e.start>s&&o.push({type:"text",value:a.value.slice(s,e.start),position:sn(a.position,s,e.start)});const t={type:"text",value:a.value.slice(e.start,e.end),position:sn(a.position,e.start,e.end)};o.push({type:"element",tagName:"mark",properties:{},children:[t],position:sn(a.position,e.start,e.end)}),s=e.end}),s<a.value.length&&o.push({type:"text",value:a.value.slice(s),position:sn(a.position,s,a.value.length)}),e.children[i]={type:"element",tagName:"span",properties:{},children:o,position:a.position}}else"element"===a.type&&r(a)}};return r(e),e})(n,e,t),dn=i.Ay.mark`
  border-radius: 2px;
  padding: 0 1px;
  background: #fde047;
  color: #713f12;
`,cn=({text:e,query:t,fuzzySearchEnabled:n})=>{const r=M(e,t,n);if(!r.length)return(0,l.jsx)(l.Fragment,{children:e});const i=[];let a=0;return r.forEach(t=>{t.start>a&&i.push(e.slice(a,t.start)),i.push((0,l.jsx)(dn,{children:e.slice(t.start,t.end)},`${t.start}-${t.end}`)),a=t.end}),a<e.length&&i.push(e.slice(a)),(0,l.jsx)(l.Fragment,{children:i})},un=/^(\s*(?:[-*+]|\d+[.)])\s+)\[([ xX])\]/,pn=/^(\s*(?:[-*+]|\d+[.)])\s+)(?=\[[ xX]\])/,hn=(e,t)=>{var n;if(!Number.isInteger(t)||t<0)return null;const{taskLineIndexes:r}=(e=>{const t=e.split("\n"),n=[];return t.forEach((e,t)=>{un.test(e)&&n.push(t)}),{lines:t,taskLineIndexes:n}})(e);return null!==(n=r[t])&&void 0!==n?n:null},mn=(e,t)=>{const n=hn(e,t);return null===n?e:((e,t)=>{var n;const r=e.split("\n"),i=null!==(n=r[t])&&void 0!==n?n:"",a=i.match(un);if(null===a)return e;const o=""===a[2].trim()?"x":" ",s=a[1].length;return r[t]=i.slice(0,s)+`[${o}]`+i.slice(s+3),r.join("\n")})(e,n)},gn=/^\s*\[(\^|>)\]\s*(.*)$/,xn=/^\s*---\s*$/,fn=/^(#{1,6})\s+(.*)$/,vn=e=>{const t=e.match(fn);return{label:(null===t?e:t[2]).replace(/[<>]/g,""),headingLevel:null===t?0:t[1].length}},bn=e=>{const t=e.split("\n"),n=(e=>{const t=[];return e.forEach((n,r)=>{const i=n.match(gn);if(null===i)return;let a=e.length-1;for(let t=r+1;t<e.length;t+=1)if(xn.test(e[t])){a=t-1;break}t.push({lineIndex:r,open:"^"===i[1],...vn(i[2]),endLineIndex:a})}),t})(t);if(0===n.length)return e;const r=new Map;n.forEach(e=>{var t;r.set(e.endLineIndex,(null!==(t=r.get(e.endLineIndex))&&void 0!==t?t:0)+1)});const i=[],a=()=>{i.length>0&&""!==i[i.length-1]&&i.push("")};return t.forEach((e,t)=>{var o;const s=n.find(e=>e.lineIndex===t);s?(a(),i.push((e=>{const t=e.open?"open":"closed",n=e.open?"\u25be":"\u25b8",r=e.headingLevel?`note-section-label note-section-heading-${e.headingLevel}`:"note-section-label",i=`<span class="note-section-toggle" data-note-section="true" data-section-toggle="true" data-section-state="${t}" data-section-line="${e.lineIndex}" role="button" tabindex="0" aria-expanded="${e.open}">${n}</span>`;return""===e.label?i:`${i} <span class="${r}">${e.label}</span>`})(s)),i.push(""),i.push(`<div class="note-section-body" data-section-body="true" data-section-state="${s.open?"open":"closed"}" data-section-line="${s.lineIndex}">`),i.push("")):i.push(e);const l=null!==(o=r.get(t))&&void 0!==o?o:0;if(l>0){a();for(let e=0;e<l;e+=1)i.push("</div>");i.push("")}}),i.join("\n")},yn=({label:e,expression:t,onExecute:n,disabled:r})=>(0,l.jsx)("button",{className:"markdownButton",disabled:r,onClick:()=>n(t),children:e}),wn=({darkMode:e,value:t,searchContent:n,fuzzySearchEnabled:i,readOnly:o,editing:s,noteAssistant:d,onEditorFocus:c,onEditorBlur:u,textareaRef:p,markdownRef:h,setValue:m,setEditing:g,onSave:x,onMarkdownClick:f,onToggleTask:v,onToggleSection:b,processMarkdown:y,onExecuteExpression:w})=>{const[k,j]=r.useState(!1),$=r.useRef(null),C=r.useRef(null),S=r.useRef(!1),A=r.useRef(null),E=r.useRef(()=>{}),T=r.useRef(null),N=r.useRef(null);r.useEffect(()=>{S.current=k},[k]),r.useEffect(()=>{E.current=()=>{x(),g(!1)}},[x,g]),r.useEffect(()=>{if(!d.assistantOpen)return;const e=e=>{var t,n;const r=e.target;r instanceof Node&&(null!==(t=T.current)&&void 0!==t&&t.contains(r)||null!==(n=N.current)&&void 0!==n&&n.contains(r))||d.closeAssistant()};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[d]);const z=e=>{S.current=e,j(e)};r.useEffect(()=>{if(!s||!k)return;const e=e=>{var t,n,r;const i=e.target;i instanceof Node&&(null!==(t=$.current)&&void 0!==t&&t.contains(i)||null!==(n=C.current)&&void 0!==n&&n.contains(i)||null!==(r=p.current)&&void 0!==r&&r.contains(i)||(z(!1),E.current()))};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[s,k,p]);const D=e=>{var n,r,i;if(z(!1),!e)return;const a=p.current,o=null!==(n=null!==(r=null===a||void 0===a?void 0:a.value)&&void 0!==r?r:t)&&void 0!==n?n:"",s=null!==(i=A.current)&&void 0!==i?i:{start:o.length,end:o.length},l=Math.min(s.start,o.length),d=Math.min(Math.max(s.end,l),o.length),c=o.slice(0,l)+e+o.slice(d),u=l+e.length;A.current={start:u,end:u},m(c),a&&(a.style.height="auto",a.style.height=`${a.scrollHeight}px`),window.requestAnimationFrame(()=>{const e=p.current;e&&(e.focus(),e.setSelectionRange(u,u))})},I=(e,t)=>{if(e.stopPropagation(),o)return;const n=(e=>{const t=null===e||void 0===e?void 0:e.getAttribute("data-section-line");if(null===t||void 0===t)return null;const n=Number(t);return Number.isInteger(n)&&n>=0?n:null})(t);null!==n&&(null===b||void 0===b||b(n))};if(s)return(0,l.jsxs)(Cn,{children:[(0,l.jsxs)(Sn,{role:"toolbar","aria-label":"Note editor tools",children:[(0,l.jsxs)(An,{ref:$,children:[(0,l.jsx)(En,{type:"button","data-keepeditor":"true",title:"Insert emoji","aria-label":"Insert emoji","aria-haspopup":"dialog","aria-expanded":k,onMouseDown:e=>e.preventDefault(),onClick:()=>k?z(!1):(()=>{const e=p.current;if(e){var t,n;const r=null!==(t=e.selectionStart)&&void 0!==t?t:e.value.length,i=null!==(n=e.selectionEnd)&&void 0!==n?n:r;A.current={start:r,end:i}}z(!0)})(),children:(0,l.jsx)(a.WAO,{})}),k&&(0,l.jsx)(rt,{emoji:"",onEmojiSelected:D,triggerRef:$,dropdownRef:C})]}),(0,l.jsx)(En,{ref:T,type:"button","data-keepeditor":"true",title:"AI assistant","aria-label":"AI assistant","aria-haspopup":"dialog","aria-expanded":d.assistantOpen,disabled:o,onMouseDown:e=>e.preventDefault(),onClick:()=>{d.assistantOpen?d.closeAssistant():d.openAssistant()},children:(0,l.jsx)(a.Ojn,{})})]}),(0,l.jsx)(Tn,{$darkMode:e,ref:p,readOnly:o,placeholder:"* \u2753 What do you have for today?\n\n<markdown editor>",autoFocus:!0,value:t||"",onFocus:e=>{const t=e.currentTarget;t.style.height="auto",t.style.height=`${t.scrollHeight}px`,c(t)},onChange:e=>{const t=e.currentTarget;t.style.height=`${t.scrollHeight}px`,m(e.target.value)},onBlur:e=>{var t;const n=e.relatedTarget;S.current||"true"===(null===n||void 0===n||null===(t=n.dataset)||void 0===t?void 0:t.keepeditor)?x():(u(e.currentTarget),x(),g(!1))}}),d.assistantOpen&&(0,l.jsx)(Wt,{instruction:d.instruction,setInstruction:d.setInstruction,apiKeyInput:d.apiKeyInput,setApiKeyInput:d.setApiKeyInput,requiresApiKey:d.requiresApiKey,onChangeApiKey:d.changeApiKey,error:d.error,loading:d.aiLoading,onClear:d.clearInstruction,onSend:()=>{d.submitInstruction()},onClose:d.closeAssistant,dropdownRef:N})]});const O=bn(y(t||"* \u2753 What do you have for today?"));return(0,l.jsx)(kn,{$darkMode:e,ref:h,"data-note-content":"true",onClick:e=>{const n=e.target,r=n.closest("[data-section-toggle]");if(r)return void I(e,r);if(n.closest('input[type="checkbox"]'))return;if(o)return;if(n.closest("button"))return;const i=O===t?((e,t,n)=>{var r,i,a;const o=document,s=null===(r=o.caretPositionFromPoint)||void 0===r?void 0:r.call(o,t,n),l=(null===s||void 0===s?void 0:s.offsetNode.nodeType)===Node.TEXT_NODE,d=l?null:null===(i=o.caretRangeFromPoint)||void 0===i?void 0:i.call(o,t,n),c=l?null===s||void 0===s?void 0:s.offsetNode:null===d||void 0===d?void 0:d.startContainer,u=l?null===s||void 0===s?void 0:s.offset:null===d||void 0===d?void 0:d.startOffset;if(!c||void 0===u||c.nodeType!==Node.TEXT_NODE||!e.contains(c))return null;const p=null===(a=c.parentElement)||void 0===a?void 0:a.closest("[data-note-source-start]"),h=null===p||void 0===p?void 0:p.getAttribute("data-note-source-start");if(null===h||void 0===h)return null;const m=Number(h)+u;return Number.isFinite(m)?m:null})(e.currentTarget,e.clientX,e.clientY):null;f(n.innerText||n.textContent||"",i)},onKeyDown:e=>{if("Enter"!==e.key&&" "!==e.key)return;const t=e.target.closest("[data-section-toggle]");t&&(e.preventDefault(),I(e,t))},children:(0,l.jsx)(Mt.oz,{rehypePlugins:[Rt.A,[ln,n,i],on],components:{mark:({node:e,children:t})=>(0,l.jsx)(dn,{children:t}),button(e){var t,n,r;const i=decodeURIComponent(String(null!==(t=null===(n=e.node)||void 0===n||null===(r=n.properties)||void 0===r?void 0:r.dataExpression)&&void 0!==t?t:""));return(0,l.jsx)(yn,{label:String(e.children),expression:i,onExecute:w,disabled:o})},table:({node:e,children:t,...n})=>(0,l.jsx)(jn,{children:(0,l.jsx)("table",{...n,children:t})}),img:({node:e,...t})=>(0,l.jsx)($n,{children:(0,l.jsx)("img",{...t,alt:t.alt||""})}),input({node:e,...t}){if("checkbox"!==t.type)return(0,l.jsx)("input",{...t});const n=Boolean(t.checked);return(0,l.jsx)("input",{...t,checked:n,disabled:o,onClick:e=>e.stopPropagation(),onChange:e=>{const t=(e=>{var t;const n=null===e||void 0===e||null===(t=e.closest)||void 0===t?void 0:t.call(e,"[data-note-content]");if(!n)return null;const r=Array.from(n.querySelectorAll('input[type="checkbox"]')).indexOf(e);return-1===r?null:r})(e.target);null!==t&&((e,t)=>{e.stopPropagation(),null===v||void 0===v||v(t)})(e,t)}})},li(e){const{node:t,children:n,...r}=e,i=!!r.className&&String(r.className).includes("task-list-item");return(0,l.jsx)("li",{...r,"data-task-item":i?"true":void 0,children:n})}},remarkPlugins:[[_t.A,{padSpaceAfter:!1,emoticon:!0}],[Ht.A,{tight:!0,ordered:!0}],[Pt.A,{stringLength:Jt()}],Ft.A,qt.A,Bt.A,Lt.A],children:O})})},kn=i.Ay.div`
  && {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    margin-left: 0;
    overflow-x: hidden;
  }

  padding: 20px;
  margin: 0;
  color: ${({$darkMode:e})=>e?"#fff":"#000"};
  font: 13px 'Myriad Pro', 'Lucida Grande', Lucida, Verdana, sans-serif;

  a:link {
    color: var(--mavis-markdown-link);
    text-decoration: none;
  }

  a:visited {
    color: var(--mavis-markdown-visited);
    text-decoration: none;
  }

  a:hover {
    color: var(--mavis-markdown-hover);
    text-decoration: underline;
  }

  a:active {
    color: var(--mavis-markdown-hover);
    text-decoration: underline;
  }

  blockquote {
    max-width: 100%;
    overflow-x: hidden;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  * html code {
    font-size: 100%;
  }

  * html pre {
    font-size: 101%;
  }

  pre,
  code {
    font-size: 14px;
    font-family: monaco, courier, consolas, monospace;
    color: var(--mavis-code-text);
    font-style: italic;
  }

  pre {
    margin-top: 5px;
    margin-bottom: 10px;
    border: 1px solid var(--mavis-border);
    background: var(--mavis-code-block);
    margin: 20px 0;
    padding: 8px;
    text-align: left;
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
    white-space: pre-wrap;
    word-break: break-word;
    overflow-wrap: anywhere;
  }

  hr {
    width: 100%;
    border: 0;
    border-top: 1px dashed var(--mavis-border-strong);
    margin-top: 6px;
    margin-bottom: 10px;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: 'Myriad Pro', 'Lucida Grande', Lucida, Verdana, sans-serif;
    font-weight: bold;
  }

  h1 {
    margin-top: 1em;
    margin-bottom: 1em;
    color: inherit;
    font-size: 22px;
  }

  h2 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 18px;
    color: inherit;
    padding-bottom: 2px;
  }

  h3 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 13px;
    color: inherit;
  }

  h4 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 11px;
    color: inherit;
  }

  h5 {
    margin-top: 1em;
    margin-bottom: 1em;
    padding: 0;
    font-size: 11px;
    color: inherit;
  }

  h6 {
    margin-top: 1em;
    margin-bottom: 1em;
    padding: 0;
    font-size: 11px;
    color: inherit;
  }

  p {
    margin-top: 0;
    margin-bottom: 10px;
  }

  ul {
    list-style: square outside;
    margin: 0 0 0 30px;
    padding: 0 0 12px 6px;
  }

  li {
    margin-top: 7px;
  }

  li[data-task-item='true'] {
    list-style: none;
  }

  .note-section-toggle {
    display: inline-flex;
    width: 15px;
    height: 15px;
    margin-right: 2px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 3px;
    background: var(--mavis-brand-soft);
    color: var(--mavis-muted);
    font-size: 10px;
    line-height: 1;
    cursor: pointer;
    user-select: none;
    vertical-align: -2px;
  }

  .note-section-toggle:hover {
    background: var(--mavis-surface-hover);
    color: var(--mavis-text);
  }

  .note-section-label {
    font-weight: bold;
  }

  .note-section-heading-1 {
    font-size: 20px;
  }

  .note-section-heading-2 {
    font-size: 17px;
  }

  .note-section-heading-3 {
    font-size: 15px;
  }

  .note-section-heading-4,
  .note-section-heading-5,
  .note-section-heading-6 {
    font-size: 13px;
  }

  .note-section-body {
    padding-left: 16px;
    margin-left: 4px;
    border-left: 2px solid var(--mavis-border);
  }

  .note-section-body[data-section-state='closed'] {
    display: none;
  }

  ol {
    list-style-type: decimal;
    list-style-position: outside;
    margin: 0 0 0 30px;
    padding: 0 0 12px 6px;
  }

  ol ol {
    list-style-type: lower-alpha;
    list-style-position: outside;
    margin: 7px 0 0 30px;
    padding: 0 0 0 10px;
  }

  ul ul {
    margin-left: 40px;
    padding: 0 0 0 6px;
  }

  li > p {
    display: inline;
  }

  li > p + p {
    display: block;
  }

  li > a + p {
    display: block;
  }

  table {
    width: 100%;
    min-width: 100%;
    table-layout: auto;

    border-top: 1px solid var(--mavis-border-strong);
    border-left: 1px solid var(--mavis-border-strong);
    border-spacing: 0;

    margin: 0;
    margin-bottom: 20px;
  }

  table th,
  table td {
    width: fit-content;
    min-width: 8rem;
    white-space: normal;
    overflow-wrap: anywhere;
  }

  table th {
    padding: 4px 8px;
    background: var(--mavis-table-header);
    color: var(--mavis-text);
    font-size: 12px;

    border-bottom: 1px solid var(--mavis-border-strong);
    border-right: 1px solid var(--mavis-border-strong);

    @media (max-width: 1260px) {
      font-size: 10px;
    }
  }

  table th p {
    margin: 0;
    padding: 0;
    font-weight: bold;
  }

  table td {
    padding: 2px;
    margin: 0;

    font-size: 12px;
    vertical-align: top;

    border-bottom: 1px solid var(--mavis-border-strong);
    border-right: 1px solid var(--mavis-border-strong);
  }

  table td p {
    margin-bottom: 0;
  }

  table td p + p {
    margin-top: 5px;
  }

  table td p + p + p {
    margin-top: 5px;
  }

  table tr {
    height: 22px;
  }

  form {
    margin: 0;
  }

  button {
    margin: 0;
    height: 20px;
    min-width: 40px;
    width: fit-content;

    border: 1px solid var(--mavis-border-strong);
    border-radius: 3px;

    background: var(--mavis-surface-hover);
    color: var(--mavis-text);

    font-size: 12px;
    cursor: pointer;

    padding: 0 6px;
    white-space: nowrap;
  }

  input[type='checkbox'] {
    appearance: none;
    width: 14px;
    height: 14px;
    border: 1px solid var(--mavis-border-strong);
    border-radius: 2px;
    position: relative;
    cursor: pointer;
  }

  input[type='checkbox']:checked {
    background-color: var(--mavis-success);
    border: 1px solid var(--mavis-border-strong);
  }

  input[type='checkbox']:checked::after {
    content: '✓';
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    color: white;
    font-size: 10px;
    font-weight: bold;
    line-height: 1;
  }

  select {
    vertical-align: middle;
    padding: 0;
    margin: 0 0 3px 0;

    appearance: none;
    background: transparent;
    border: none;

    width: fit-content;
    height: 30px;

    color: var(--mavis-muted) !important;
  }

  textarea {
    width: 100%;
  }

  .katex-display {
    width: 100%;
    max-width: 100%;
    margin-left: 0;
    overflow-x: auto;
    overflow-y: hidden;
  }
`,jn=i.Ay.div`
  && {
    width: 100%;
    min-width: 0;
    margin: 0;
  }

  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--mavis-scrollbar) transparent;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--mavis-scrollbar);
    border-radius: 6px;
  }
`,$n=i.Ay.span`
  display: inline-block;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  vertical-align: bottom;

  img {
    display: block;
    max-width: none;
  }
`,Cn=i.Ay.div`
  && {
    display: flex;
    width: 100%;
    margin: 0;
    flex-direction: column;
  }
`,Sn=i.Ay.div`
  && {
    position: sticky;
    top: var(--mavis-note-header-height, 44px);
    z-index: 3;
    width: 100%;
    margin: 0;
  }

  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--mavis-brand-border);
  background: var(--mavis-surface-subtle);
`,An=i.Ay.div`
  && {
    display: flex;
    width: auto;
    margin: 0;
  }

  position: relative;
  align-items: center;
`,En=i.Ay.button`
  display: flex;
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--mavis-text);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--mavis-brand-soft);
  }

  &:disabled {
    color: var(--mavis-muted);
    cursor: not-allowed;
  }

  svg {
    width: 17px;
    height: 17px;
  }
`,Tn=i.Ay.textarea`
  touch-action: manipulation;
  -webkit-text-size-adjust: 100%;

  width: 100%;
  min-height: 100px;

  resize: none;
  overflow: hidden;
  scrollbar-width: none;

  margin: 10px;
  padding: 20px;

  border: none;
  background: transparent;
  color: ${({$darkMode:e})=>e?"#fff":"#000"};

  &::placeholder {
    color: var(--mavis-muted);
  }

  &:focus {
    border: none;
    outline: none;
    box-shadow: none;
  }
`,Nn=({date:e,tags:t,searchContent:n,fuzzySearchEnabled:i,availableTags:s,readOnly:d,tagPickerRef:c,tagDropdownRef:u,showTagPicker:p,creatingTag:h,newTagName:m,setShowTagPicker:g,setCreatingTag:x,setNewTagName:f,onDateChange:v,hasTag:b,toggleTag:y,createTag:w,formatTag:k,formatDate:j})=>{const $=r.useRef(null);return(0,l.jsxs)(zn,{children:[(0,l.jsx)(Dn,{$disabled:d,"aria-disabled":d,onClick:()=>{var e,t,n;d||(null===(e=$.current)||void 0===e||null===(t=e.showPicker)||void 0===t||t.call(e),null===(n=$.current)||void 0===n||n.click())},children:j(e)}),(0,l.jsx)("input",{ref:$,type:"date",value:e,style:{display:"none"},onChange:e=>v(e.target.value)}),t.map(e=>{const t=Y(e);return(0,l.jsx)(In,{type:"button",disabled:d||t,$system:t,title:t?"Harness session tag":void 0,"aria-label":t?`Harness session tag ${k(e)}`:void 0,onClick:()=>{t||y(e)},children:(0,l.jsx)(cn,{text:k(e),query:n,fuzzySearchEnabled:i})},e)}),(0,l.jsxs)(On,{ref:c,children:[!d&&(0,l.jsx)(Mn,{type:"button",title:"Add tag","aria-label":"Add tag",onClick:()=>g(!p),children:(0,l.jsx)(o.n4h,{})}),p&&(0,le.createPortal)((0,l.jsxs)(Rn,{ref:u,children:[s.map(e=>(0,l.jsxs)(Pn,{className:b(e)?"selected":"",onClick:()=>{d||y(e)},children:[(0,l.jsx)(a.cnX,{}),(0,l.jsx)("span",{children:k(e)})]},e)),h?(0,l.jsx)(_n,{autoFocus:!0,placeholder:"Tag name...",value:m,onChange:e=>!d&&f(e.target.value),onKeyDown:e=>{d||"Enter"!==e.key||w(m),"Escape"===e.key&&(x(!1),f(""))},onBlur:()=>{if(d)return x(!1),void f("");m.trim()?w(m):x(!1)}}):(0,l.jsxs)(Ln,{onClick:()=>!d&&x(!0),children:[(0,l.jsx)(a.cnX,{}),"New Tag"]})]}),document.body)]})]})},zn=i.Ay.div`
  && {
    width: 100%;
    min-width: 0;
    margin-left: 0;
  }

  display: flex;
  align-items: center;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 6px;
`,Dn=i.Ay.span`
  display: flex;
  align-items: center;

  padding: 4px 10px;

  border-radius: 999px;

  background: var(--mavis-brand-soft);
  color: var(--mavis-text);

  font-size: 11px;
  font-weight: 600;

  cursor: ${({$disabled:e})=>e?"default":"pointer"};

  transition: 0.2s;
`,In=i.Ay.button`
  display: flex;
  align-items: center;

  padding: 4px 10px;
  border: 0;

  border-radius: 999px;

  background: var(--mavis-brand-soft);
  color: ${({$system:e})=>e?"var(--mavis-brand)":"var(--mavis-text)"};

  font: inherit;
  font-size: 11px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;

  &:hover:not(:disabled) {
    background: var(--mavis-secondary-bg-hover);
  }

  &:disabled {
    background: ${({$system:e})=>e?"var(--mavis-brand-soft)":"var(--mavis-surface-hover)"};
    color: ${({$system:e})=>e?"var(--mavis-brand)":"var(--mavis-disabled)"};
    cursor: default;
  }
`,On=i.Ay.div`
  && {
    width: fit-content;
    margin-left: 0;
  }

  position: relative;
  flex: 0 0 auto;
  width: fit-content;
  margin: 0;
`,Mn=i.Ay.button`
  display: flex;
  align-items: center;
  padding: 2px 10px;
  border: 0;

  border-radius: 999px;

  background: var(--mavis-brand-soft);
  color: var(--mavis-text);

  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: var(--mavis-secondary-bg-hover);
  }
`,Rn=i.Ay.div`
  position: absolute;

  bottom: 40%;
  left: 30%;

  min-width: 160px;
  max-width: 280px;

  display: flex;
  flex-direction: column;
  gap: 2px;

  background: var(--mavis-surface);
  border: 1px solid var(--mavis-brand-border);

  border-radius: 14px;

  padding: 4px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08);

  z-index: 100;
`,Pn=i.Ay.span`
  width: 100%;
  height: 30px;

  display: flex;
  align-items: center;
  gap: 8px;

  text-align: left;

  border: none;
  border-radius: 10px;

  background: var(--mavis-surface-subtle);
  color: var(--mavis-text-secondary);

  padding: 8px 10px;

  cursor: pointer;

  transition: 0.2s;

  margin: 0 !important;

  &:hover {
    background: var(--mavis-surface-hover);
  }

  &.selected {
    background: #5b4bd8;
    color: white;
  }
`,Ln=i.Ay.span`
  height: 30px;

  display: flex;
  align-items: center;
  gap: 8px;

  border: 1px dashed var(--mavis-brand);
  border-radius: 10px;

  background: transparent;
  color: var(--mavis-text);

  padding: 8px 10px;

  cursor: pointer;

  font-weight: 600;
`,_n=i.Ay.input`
  width: 100%;

  border: 1px solid var(--mavis-border);
  border-radius: 10px;

  padding: 4px;

  font-size: 13px;

  background: var(--mavis-input);
  color: var(--mavis-text);

  &:focus {
    outline: none;
    border-color: var(--mavis-brand);
    box-shadow: 0 0 0 3px rgba(91, 75, 216, 0.12);
  }
`,Fn=(e={})=>{const t=new Date;return{now:t,year:t.getFullYear(),month:t.getMonth()+1,week:Math.ceil(((t.getTime()-new Date(t.getFullYear(),0,1).getTime())/864e5+new Date(t.getFullYear(),0,1).getDay()+1)/7),countDates:e=>new Set(String(e||"").split(",").map(e=>e.trim()).filter(Boolean)).size,hasDate:(e,t)=>String(e||"").includes(t),...e}},qn=(e,t={},n=!1,r=0)=>{const i=new Date;return(e=e.replace(/@date\b/g,()=>i.toLocaleDateString()).replace(/@time\b/g,()=>i.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})).replace(/@datetime\b/g,()=>i.toLocaleString()).replace(/@dayofweek\b/g,()=>i.toLocaleDateString(void 0,{weekday:"long"})).replace(/@week\b/g,()=>String(t.week)).replace(/@month\b/g,()=>String(i.getMonth()+1)).replace(/@monthname\b/g,()=>i.toLocaleDateString(void 0,{month:"long"})).replace(/@year\b/g,()=>String(i.getFullYear())).replace(/@today\b/g,()=>i.toLocaleDateString()).replace(/@weather\b/g,()=>t.weather||"@weather").replace(/@temperature\b/g,()=>t.temperature||"@temperature").replace(/@city\b/g,()=>t.city||"@city").replace(/@country\b/g,()=>t.country||"@country").replace(/@upper\((.*?)\)/g,(e,t)=>t.toUpperCase()).replace(/@lower\((.*?)\)/g,(e,t)=>t.toLowerCase()).replace(/@select\[(.*?)\|(.*?)\]/g,(e,t)=>t.trim()).replace(/@bmi\(([\d.]+),([\d.]+)\)/g,(e,t,n)=>{const r=Number(t),i=Number(n);return r&&i?(r/(i*i)).toFixed(1):"[BMI error]"}).replace(/@calculate\((.*?)\)/g,(e,t)=>{try{return String(Function(`return (${t})`)())}catch{return"[Calculation error]"}}).replace(/@countdown\((.*?)\)/g,(e,t)=>{const n=new Date(t).getTime()-i.getTime();return String(Math.max(0,Math.ceil(n/864e5)))}).replace(/@rating\((\d+)\)/g,(e,t)=>{const n=Math.max(0,Math.min(5,Number(t)));return`${"\u2605".repeat(n)}${"\u2606".repeat(5-n)}`}).replace(/@progress\((-?[\d.]+)\)/g,(e,n)=>{const r=Math.max(-1,Math.min(1,Number(n))),i=t.isMobile?5:10,a=Math.abs(r),o=`${Math.round(100*r)}%`,s=Math.round(a*i);let l=r>=0?"\u2588".repeat(s)+"\u2591".repeat(i-s):"\u2591".repeat(i-s)+"\u2588".repeat(s);const d=Math.max(0,Math.floor((i-o.length)/2));return l.slice(0,d)+o+l.slice(d+o.length)}).replace(/@eval\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(e,n)=>{try{const e=Function(...Object.keys(t),`return (${n})`);return String(e(...Object.values(t)))}catch{return"[Expression error]"}})).includes("@")&&r<5?qn(e,t,n,r+1):e},Hn=/^\$\{([a-zA-Z_]\w*)\}=(.*)$/gm,Bn=(e,t)=>{const n={};e.replace(Hn,(e,t,r)=>(n[t]=r.trim(),""));let r=!0;for(;r;){r=!1;for(const[e,i]of Object.entries(n)){if(!i.includes("@"))continue;const a=qn(Kn(i,n),Fn({...t,...n}));a!==i&&(n[e]=a,r=!0)}}return n},Kn=(e,t)=>e.replace(/\$\{([a-zA-Z_]\w*)\}/g,(e,n)=>{var r;return null!==(r=t[n])&&void 0!==r?r:""}),Jn=(e,t,n)=>{const r=Bn(e),i=Fn({...t,...Object.fromEntries(Object.entries(r).map(([e,t])=>{if(""===t)return[e,""];const n=Number(t);return[e,Number.isNaN(n)?t:n]}))});return qn(Kn((e=>e.replace(/^\$\{([a-zA-Z_]\w*)\}=(.*)$/gm,""))((e=>e.replace(/@button\(\s*([^,]+?)\s*,\s*(.+?)\s*\)/g,(e,t,n)=>`<button data-expression="${encodeURIComponent(n.trim())}">${t}</button>`))(e)),r),i,n)};function Wn(){const[e,t]=(0,r.useState)(""),[n,i]=(0,r.useState)(""),[a,o]=(0,r.useState)({city:"",country:""});return(0,r.useEffect)(()=>{(async()=>new Promise((e,t)=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(async({coords:n})=>{try{const t=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${n.latitude}&longitude=${n.longitude}&current=temperature_2m,weather_code`),l=await t.json();let d="",c="";try{var r,i,a,o;const e=await fetch(`https://geocode.maps.co/reverse?lat=${n.latitude}&lon=${n.longitude}&api_key=6a769ff32713b140131224gcj534262`),t=await e.json();d=(null===(r=t.address)||void 0===r?void 0:r.city)||(null===(i=t.address)||void 0===i?void 0:i.town)||(null===(a=t.address)||void 0===a?void 0:a.village)||"",c=(null===(o=t.address)||void 0===o?void 0:o.country)||""}catch{console.warn("Reverse geocoding failed")}e({temperature:`${Math.round(l.current.temperature_2m)}\xb0C`,weather:(s=l.current.weather_code,0===s?"\u2600\ufe0f Sunny":[1,2].includes(s)?"\ud83c\udf24\ufe0f Partly Cloudy":3===s?"\u2601\ufe0f Cloudy":[45,48].includes(s)?"\ud83c\udf2b\ufe0f Foggy":[51,53,55,56,57].includes(s)?"\ud83c\udf26\ufe0f Light Rain":[61,63,65,66,67].includes(s)?"\ud83c\udf27\ufe0f Rainy":[71,73,75,77].includes(s)?"\u2744\ufe0f Snowing":[80,81,82].includes(s)?"\ud83c\udf27\ufe0f Rain Showers":[95,96,99].includes(s)?"\u26c8\ufe0f Stormy":"\u2601\ufe0f Cloudy"),city:d,country:c})}catch(l){t(l)}var s}):t(new Error("Geolocation not available"))}))().then(e=>{t(e.temperature),i(e.weather),o({city:e.city,country:e.country})}).catch(console.error)},[]),{temperature:e,weather:n,location:a}}var Un=n(6178);const Gn=(e,t,n)=>{let r=0;for(;r<e.length&&r<t.length&&e[r]===t[r];)r+=1;let i=0;for(;i<e.length-r&&i<t.length-r&&e[e.length-1-i]===t[t.length-1-i];)i+=1;if(n<=r)return n;return n>=e.length-i?n+t.length-e.length:t.length-i},Yn=({id:e,date:t,content:n,emoji:i,searchContent:a,fuzzySearchEnabled:o,notesLocked:s,onChangeContent:d,onChangeEmoji:c,onChangeDate:u,onDuplicateNote:p,onArchiveNote:h,onDeleteNote:m,tags:g,selected:x,onToggleSelection:f,templateOptions:v,noteAssistant:b,onEditorFocus:y,onEditorBlur:w,onOpenNoteInChat:k})=>{const[j,$]=r.useState(!1),[C,S]=r.useState(!1),[A,N]=r.useState(!1),[z,D]=r.useState(!1),[I,O]=r.useState(!1),M=r.useRef(null),R=r.useRef(null),L=r.useRef(null),q=r.useRef(null),H=r.useRef(null),B=r.useRef(null),K=r.useRef(null),J=r.useRef(null),W=r.useRef(null),U=r.useRef(null),G=r.useRef(null),Y=r.useRef(null),[X,V]=r.useState(window.innerWidth<1260),{darkMode:Q}=(0,Un.D)(),{temperature:ee,weather:te,location:ne}=Wn(),{setCursorPosition:re,findBestCursorPosition:ie}=function({editing:e,textareaRef:t}){const[n,i]=(0,r.useState)(null);return(0,r.useEffect)(()=>{if(!e||!t.current||null===n)return;const r=t.current;r.focus(),r.setSelectionRange(n,n);const i=requestAnimationFrame(()=>{if(!r.isConnected)return;const e=document.createElement("div"),t=window.getComputedStyle(r);e.style.position="absolute",e.style.visibility="hidden",e.style.whiteSpace="pre-wrap",e.style.wordWrap="break-word",e.style.boxSizing=t.boxSizing,e.style.font=t.font,e.style.lineHeight=t.lineHeight,e.style.letterSpacing=t.letterSpacing,e.style.wordSpacing=t.wordSpacing,e.style.textIndent=t.textIndent,e.style.tabSize=t.tabSize,e.style.padding=t.padding,e.style.border=t.border,e.style.width=t.width,e.textContent=`${r.value.substring(0,n)}\u200b`,document.body.appendChild(e);const i=e.offsetHeight;document.body.removeChild(e);const a=r.getBoundingClientRect().top;let o=r.parentElement;for(;o;){const e=window.getComputedStyle(o).overflowY;if("auto"===e||"scroll"===e||"overlay"===e){const e=o.getBoundingClientRect().top,t=o.scrollTop+a+i-e-o.clientHeight/2;return void o.scrollTo({top:Math.max(0,t),behavior:"smooth"})}o=o.parentElement}window.scrollTo({top:Math.max(0,window.scrollY+a+i-window.innerHeight/2),behavior:"smooth"})});return()=>cancelAnimationFrame(i)},[e,n,t]),{cursorPosition:n,setCursorPosition:i,findBestCursorPosition:(e,t)=>{const n=e.replace(/[\u2588\u2591]+/g,"").replace(/\d+(?:<strong data-lexical-text="true">\.<\/strong>\d+)?%?/g,"").replace(/\s+/g," ").trim();if(!n)return t.length;const r=n.split(" ");for(let i=Math.min(r.length,8);i>=2;i--)for(let e=0;e<=r.length-i;e++){const n=r.slice(e,e+i).join(" "),a=t.indexOf(n);if(a>=0)return a}for(const i of r){if(i.length<4)continue;const e=t.indexOf(i);if(e>=0)return e}return t.length}}}({editing:j,textareaRef:M});!function({tagPickerRef:e,tagDropdownRef:t,colorPickerRef:n,colorDropdownRef:i,templatePickerRef:a,templateDropdownRef:o,toolboxRef:s,emojiPickerRef:l,emojiDropdownRef:d,closeTagPicker:c,closeColorPicker:u,closeTemplatePicker:p,closeEmojiPicker:h,closeToolbox:m}){(0,r.useEffect)(()=>{const r=r=>{var g,x,f,v,b,y,w,k,j,$,C,S,A,E,T,N,z,D;const I=r.target,O=null!==(g=null===(x=e.current)||void 0===x?void 0:x.contains(I))&&void 0!==g&&g,M=null!==(f=null===(v=t.current)||void 0===v?void 0:v.contains(I))&&void 0!==f&&f;O||M||c();const R=null!==(b=null===(y=n.current)||void 0===y?void 0:y.contains(I))&&void 0!==b&&b,P=null!==(w=null===(k=i.current)||void 0===k?void 0:k.contains(I))&&void 0!==w&&w;R||P||u();const L=null!==(j=null===($=a.current)||void 0===$?void 0:$.contains(I))&&void 0!==j&&j,_=null!==(C=null===(S=o.current)||void 0===S?void 0:S.contains(I))&&void 0!==C&&C;L||_||p();const F=null!==(A=null===(E=l.current)||void 0===E?void 0:E.contains(I))&&void 0!==A&&A,q=null!==(T=null===(N=d.current)||void 0===N?void 0:N.contains(I))&&void 0!==T&&T;F||q||h(),null!==(z=null===(D=s.current)||void 0===D?void 0:D.contains(I))&&void 0!==z&&z||m()};return document.addEventListener("pointerdown",r),()=>{document.removeEventListener("pointerdown",r)}},[e,t,n,i,a,o,s,l,d,c,u,p,h,m])}({tagPickerRef:q,tagDropdownRef:U,colorPickerRef:H,colorDropdownRef:G,templatePickerRef:B,templateDropdownRef:Y,toolboxRef:K,emojiPickerRef:J,emojiDropdownRef:W,closeTagPicker:()=>{ue(!1),pe(!1)},closeColorPicker:()=>{N(!1)},closeTemplatePicker:()=>{D(!1)},closeEmojiPicker:()=>{O(!1)},closeToolbox:()=>{S(!1)}}),r.useEffect(()=>{const e=()=>{V(window.innerWidth<1260)};return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);const ae=r.useMemo(()=>F(n,E),[n]),oe="string"===typeof ae.color&&ae.color||"#eee",se=s,{showTagPicker:le,creatingTag:de,newTagName:ce,setShowTagPicker:ue,setCreatingTag:pe,setNewTagName:he,hasTag:me,toggleTag:ge,createTag:xe}=function({tags:e,onTagsChange:t}){const[n,i]=(0,r.useState)(!1),[a,o]=(0,r.useState)(!1),[s,l]=(0,r.useState)(""),d=t=>e.includes(t),c=n=>{console.log("current tags",e);const r=Array.from(new Set(d(n)?e.filter(e=>e!==n):[...e,n]));console.log("updated tags",r),t(r)};return{showTagPicker:n,creatingTag:a,newTagName:s,setShowTagPicker:i,setCreatingTag:o,setNewTagName:l,hasTag:d,toggleTag:c,createTag:e=>{const t=e.trim().toLowerCase();t&&(c(t),l(""),o(!1))}}}({tags:ae.tags,onTagsChange:t=>{se||d(e,JSON.stringify({...ae,tags:t}))}}),fe=r.useCallback(e=>me("templates")?e:((e,t={})=>{const n=new Date;return e.replace(/\/date\b/g,()=>n.toLocaleDateString()).replace(/\/time\b/g,()=>n.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})).replace(/\/datetime\b/g,()=>n.toLocaleString()).replace(/\/dayofweek\b/g,()=>n.toLocaleDateString(void 0,{weekday:"long"})).replace(/\/month\b/g,()=>String(n.getMonth()+1)).replace(/\/quarter\b/g,()=>String(Math.floor(n.getMonth()/3)+1)).replace(/\/week\b/g,()=>{const e=new Date(n);e.setHours(0,0,0,0),e.setDate(e.getDate()+3-(e.getDay()+6)%7);const t=new Date(e.getFullYear(),0,4);return String(1+Math.round(((e.getTime()-t.getTime())/864e5-3+(t.getDay()+6)%7)/7))}).replace(/\/monthname\b/g,()=>n.toLocaleDateString(void 0,{month:"long"})).replace(/\/year\b/g,()=>String(n.getFullYear())).replace(/\/today\b/g,()=>n.toLocaleDateString()).replace(/\/yesterday\b/g,()=>{const e=new Date(n);return e.setDate(e.getDate()-1),e.toLocaleDateString()}).replace(/\/tomorrow\b/g,()=>{const e=new Date(n);return e.setDate(e.getDate()+1),e.toLocaleDateString()}).replace(/\/weather\b/g,()=>t.weather||"/weather").replace(/\/temperature\b/g,()=>t.temperature||"/temperature").replace(/\/city\b/g,()=>t.city||"/city").replace(/\/country\b/g,()=>t.country||"/country").replace(/\/moon\b/g,()=>{const e=2551443,t=(n.getTime()/1e3-new Date("2001-01-24").getTime()/1e3)%e/e;return t<.03?"\ud83c\udf11 New Moon":t<.22?"\ud83c\udf12 Waxing Crescent":t<.28?"\ud83c\udf13 First Quarter":t<.47?"\ud83c\udf14 Waxing Gibbous":t<.53?"\ud83c\udf15 Full Moon":t<.72?"\ud83c\udf16 Waning Gibbous":t<.78?"\ud83c\udf17 Last Quarter":"\ud83c\udf18 Waning Crescent"}).replace(/\/season\b/g,()=>{const e=n.getMonth()+1;return[12,1,2].includes(e)?"\u2600\ufe0f Summer":[3,4,5].includes(e)?"\ud83c\udf42 Autumn":[6,7,8].includes(e)?"\u2744\ufe0f Winter":"\ud83c\udf38 Spring"}).replace(/\/guid\b/g,()=>crypto.randomUUID()).replace(/\/uuid\b/g,()=>crypto.randomUUID()).replace(/\/random\((\d+),(\d+)\)/g,(e,t,n)=>{const r=Number(t),i=Number(n);return String(Math.floor(Math.random()*(i-r+1))+r)}).replace(/\/random\((\d+)\)/g,(e,t)=>String(Math.floor(Math.random()*Number(t))+1)).replace(/\/random\b/g,()=>String(Math.floor(100*Math.random())+1)).replace(/\/password\((\d+)\)/g,(e,t)=>{const n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*",r=Number(t);return Array.from({length:r},()=>n[Math.floor(70*Math.random())]).join("")}).replace(/\/password\b/g,()=>{const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";return Array.from({length:12},()=>e[Math.floor(70*Math.random())]).join("")}).replace(/\/barcode\((.*?)\)/g,(e,t)=>`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(t)}`).replace(/\/qrcode\((.*?)\)/g,(e,t)=>`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(t)}`).replace(/\/upper\((.*?)\)/g,(e,t)=>t.toUpperCase()).replace(/\/lower\((.*?)\)/g,(e,t)=>t.toLowerCase()).replace(/\/stars\((\d+)\)/g,(e,t)=>"\u2b50".repeat(Math.max(0,Math.min(Number(t),10)))).replace(/\/age\((.*?)\)/g,(e,t)=>{const r=new Date(t);let i=n.getFullYear()-r.getFullYear();const a=n.getMonth()-r.getMonth();return(a<0||0===a&&n.getDate()<r.getDate())&&i--,String(i)}).replace(/\/countdown\((.*?)\)/g,(e,t)=>{const r=new Date(t).getTime()-n.getTime();return String(Math.max(0,Math.ceil(r/864e5)))}).replace(/\/lorem\((\d+)\)/g,(e,t)=>{const n="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua".split(" ");return Array.from({length:Number(t)},(e,t)=>n[t%n.length]).join(" ")}).replace(/\/lorem\b/g,()=>"Lorem ipsum dolor sit amet, consectetur adipiscing elit.").replace(/\/eval\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(e,n)=>{try{const e=Function(...Object.keys(t),`return (${n})`);return String(e(...Object.values(t)))}catch{return"[Expression error]"}})})(e,{weather:te,temperature:ee,city:ne.city,country:ne.country}),[me,ne.city,ne.country,ee,te]),[ve,be]=r.useState(ae.text||""),ye=r.useRef(null),we=r.useRef(ae.text||""),ke=r.useRef({text:ae.text||"",title:ae.title||""}),je=r.useCallback(e=>{const t=M.current;if(j&&t&&document.activeElement===t&&t.value!==e){const n=t.value;ye.current={start:Gn(n,e,t.selectionStart),end:Gn(n,e,t.selectionEnd),direction:t.selectionDirection,scrollTop:t.scrollTop}}be(t=>t===e?t:e)},[j]);r.useLayoutEffect(()=>{const e=ye.current;if(!e)return;const t=M.current;if(!j||!t)return void(ye.current=null);ye.current=null;const n=t.value.length;t.setSelectionRange(Math.min(e.start,n),Math.min(e.end,n),e.direction),t.scrollTop=e.scrollTop},[j,ve]),r.useEffect(()=>{ke.current={text:ae.text||"",title:ae.title||""}},[ae.text,ae.title]),r.useEffect(()=>{const e=ae.text||"",t=we.current;t!==e&&(we.current=e,j&&ve!==t||je(e))},[j,ae.text,je,ve]);const $e=r.useCallback((t,n)=>{var r,i,a,o,s;const l=null!==t&&void 0!==t?t:j&&null!==(r=null===(i=M.current)||void 0===i?void 0:i.value)&&void 0!==r?r:ve,c=null!==(a=null!==(o=null!==n&&void 0!==n?n:null===(s=L.current)||void 0===s?void 0:s.innerText)&&void 0!==o?o:ae.title)&&void 0!==a?a:"",u=fe(l),p=fe(c),h=ke.current;h.text===u&&h.title===p||(ke.current={text:u,title:p},je(u),d(e,JSON.stringify({...ae,text:u,title:p})).catch(e=>{console.error("Failed to autosave note.",e),ke.current.text===u&&ke.current.title===p&&(ke.current=h)}))},[j,e,fe,ae,d,je,ve]);r.useEffect(()=>{if(!j||se)return;const e=window.setTimeout(()=>$e(),500);return()=>window.clearTimeout(e)},[j,se,$e,ve]),r.useEffect(()=>{const e=()=>$e(),t=()=>{"hidden"===document.visibilityState&&$e()};return document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),()=>{document.removeEventListener("visibilitychange",t),window.removeEventListener("pagehide",e),window.removeEventListener("beforeunload",e)}},[$e]),r.useEffect(()=>{var e;se&&(N(!1),D(!1),O(!1),ue(!1),pe(!1),S(!1),j&&(null===(e=M.current)||void 0===e||e.blur()))},[j,se,pe,ue,N,D,O,S]);return(0,l.jsx)(Xn,{selected:x,$overlayOpen:C||A||z||I,children:(0,l.jsxs)("div",{className:"ContentContainer",style:{backgroundColor:_(oe,Q)},children:[(0,l.jsx)(wt,{title:ae.title,emoji:i||"",titleRef:L,searchContent:a,fuzzySearchEnabled:o,readOnly:s,collapsed:ae.collapsed,isArchived:me("archive"),isTrashed:me("trash"),selected:x,onToggleSelection:()=>f(e),toolboxOpen:C,setToolboxOpen:S,showColorPicker:A,showTemplatePicker:z,showEmojiPicker:I,setShowColorPicker:N,setShowTemplatePicker:D,setShowEmojiPicker:O,toolboxRef:K,emojiPickerRef:J,emojiDropdownRef:W,colorPickerRef:H,templatePickerRef:B,colorDropdownRef:G,templateDropdownRef:Y,noteColors:P,templateOptions:v,onColorSelected:t=>{se||(d(e,JSON.stringify({...ae,color:t})),N(!1),S(!1))},onTemplateSelected:t=>{if(se)return;let n=t.text.replace(/\\\$\{/g,"${");n=fe(n);const r=Array.from(new Set([...ae.tags||[],...t.tags||[]]));d(e,JSON.stringify({...ae,collapsed:!1,color:t.color,text:n,title:fe(t.title),tags:r})),c(e,t.emoji||"").catch(e=>{console.error("Failed to apply template emoji.",e)}),be(n),D(!1),S(!1)},onEmojiSelected:t=>{se||(O(!1),c(e,t).catch(e=>{console.error("Failed to save note emoji.",e)}))},isFavorite:me("favorite"),copyFormattedContent:async()=>{if(!R.current)return;const e=R.current.innerHTML,t=R.current.innerText;await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([e],{type:"text/html"}),"text/plain":new Blob([t],{type:"text/plain"})})])},onDuplicateNote:()=>{p(e)},onArchiveNote:()=>{h(e)},onDeleteNote:()=>{m(e)},onToggleFavorite:()=>{se||ge("favorite")},onToggleCollapse:()=>{d(e,JSON.stringify({...ae,collapsed:!ae.collapsed}))},onTitleChange:e=>$e(void 0,e),onOpenNoteInChat:()=>k(e)}),!ae.collapsed&&(0,l.jsx)(wn,{darkMode:Q,value:ve,searchContent:a,fuzzySearchEnabled:o,readOnly:se,editing:j,noteAssistant:b,onEditorFocus:t=>y(e,t),onEditorBlur:t=>w(e,t),textareaRef:M,markdownRef:R,setValue:be,setEditing:$,processMarkdown:e=>Jn(e,{temperature:ee,weather:te,city:ne.city,country:ne.country},X),onExecuteExpression:t=>{if(se)return;const n=((e,t,n)=>{const r=t.match(/^\$\{(\w+)\}=(.*)$/);if(!r)return e;const i=r[1];let a=r[2];const o=Bn(e);a=qn(a,Fn({...n,...o})),a=a.replace(/\$\{([a-zA-Z_]\w*)\}/g,(e,t)=>{var n;return JSON.stringify(null!==(n=o[t])&&void 0!==n?n:"")});const s="${"+i+"}="+Function(`return (${a})`)(),l=new RegExp(`^\\$\\{${i}\\}\\s*=([^\\r\\n]*)`,"m");return l.test(e)?e.replace(l,s):e.trimEnd()+"\n"+s})(ve,t,{temperature:ee,weather:te,city:ne.city,country:ne.country});be(n),d(e,JSON.stringify({...ae,text:n}))},onToggleTask:e=>{var t,n;if(se)return;const r=j&&null!==(t=null===(n=M.current)||void 0===n?void 0:n.value)&&void 0!==t?t:ve,i=mn(r,e);i!==r&&(be(i),$e(i))},onToggleSection:e=>{var t,n;if(se)return;const r=j&&null!==(t=null===(n=M.current)||void 0===n?void 0:n.value)&&void 0!==t?t:ve,i=((e,t)=>{var n;const r=e.split("\n"),i=null!==(n=r[t])&&void 0!==n?n:"",a=i.match(gn);if(null===a)return e;const o="^"===a[1]?"[>]":"[^]",s=i.lastIndexOf("[",i.length-a[2].length-1);return r[t]=i.slice(0,s)+o+i.slice(s+3),r.join("\n")})(r,e);i!==r&&(be(i),$e(i))},onSave:()=>{var e,t;return $e(null!==(e=null===(t=M.current)||void 0===t?void 0:t.value)&&void 0!==e?e:ve)},onMarkdownClick:(e,t)=>{if(se)return;const n=null!==t&&void 0!==t?t:ie(e,ve);re(n),$(!0)}}),(0,l.jsx)("footer",{className:"footer",children:(0,l.jsx)("span",{className:"footbox",children:(0,l.jsx)(Nn,{tagDropdownRef:U,date:t,tags:ae.tags,searchContent:a,fuzzySearchEnabled:o,availableTags:g,readOnly:se,tagPickerRef:q,showTagPicker:le,creatingTag:de,newTagName:ce,setShowTagPicker:ue,setCreatingTag:pe,setNewTagName:he,onDateChange:t=>{se||u(e,t)},hasTag:me,toggleTag:ge,createTag:xe,formatTag:Z,formatDate:T})})})]})},e)},Xn=i.Ay.div`
position: relative;
z-index: ${({$overlayOpen:e})=>e?10:"auto"};
box-shadow: ${({selected:e})=>e?"0 0 0 3px var(--mavis-brand)":"none"};  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 0px;
  margin: 10px 0px 0px 0px;

  background-color: var(--mavis-card-background);

  div {
    margin-left: 10px;
    width: 100%;
  }

  .ContentContainer {
    z-index: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-right: 1px solid var(--mavis-brand-border);

    width: 100%;
    border-radius: 0px;
    margin: 0;

    .footer {
      width: 100%;
      min-height: 44px;
      height: auto;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-end;
      border-bottom: 2px solid var(--mavis-brand-border);
      padding: 10px;

      svg {
        margin: 0;
        cursor: pointer;
        height: 18px;
      }
    }

    .footbox {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      margin: 0;
      padding: 0;
    }

    .ActionContainer {
      width: 100%;
      display: flex;
      flex-direction: row;
      justify-content: space-around;
      margin: 4px;
      p {
        cursor: pointer;
        display: flex;
        align-items: center;
        * {
          margin-right: 5px;
        }
      }
    }

    .ContentContainer .date {
    display: flex;
    align-items: center;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--mavis-brand-soft);
    color: var(--mavis-text);
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s;
  }

`,Vn=({entries:e,searchContent:t,fuzzySearchEnabled:n,pickerTags:r,onHoverCard:i,onChangeEntry:a,onChangeEmoji:o,onDuplicateNote:s,onArchiveNote:d,onDeleteNote:c,updateEntryDate:u,selectedNoteIds:p,onToggleSelection:h,templateOptions:m,notesLocked:g,noteAssistant:x,onEditorFocus:f,onEditorBlur:v,onOpenNoteInChat:b})=>(0,l.jsx)(Zn,{children:e.map((e,y)=>(0,l.jsx)("div",{"data-note-id":e.id,onMouseEnter:()=>i(e.id),onMouseLeave:()=>i(null),children:(0,l.jsx)(Yn,{id:e.id,date:e.date,number:y+1,content:e.content,emoji:e.emoji,searchContent:t,fuzzySearchEnabled:n,onChangeContent:a,onChangeDate:u,onDuplicateNote:s,onArchiveNote:d,onDeleteNote:c,tags:r,selected:p.includes(e.id),onToggleSelection:h,templateOptions:m,notesLocked:g,noteAssistant:x,onEditorFocus:f,onEditorBlur:v,onChangeEmoji:o,onOpenNoteInChat:b})},e.id))}),Zn=i.Ay.div`
  width: 100%;
  padding: 8px;
  padding-bottom: 60px;
`;function Qn(e,t){(0,r.useEffect)(()=>{function n(n){e.current&&n.target instanceof Node&&!e.current.contains(n.target)&&t()}return document.addEventListener("mousedown",n),()=>document.removeEventListener("mousedown",n)},[e,t])}var er=n(9894),tr=n(5495);const nr=["gpt-6-luna","gpt-5-mini","gpt-5.6-terra","gpt-5.6-sol"],rr=nr[0];function ir(e){return nr.find(t=>t===e)||rr}async function ar(e,t,n,r,i,a){const o=a||await(0,tr.U)(e);if(!o)throw new Error("OpenAI API Key not configured.");const s=new er.Ay({apiKey:o,dangerouslyAllowBrowser:!0}),l=`\nSystem:\n${t}\n\nInstruction:\n${n}\n\nContext:\n${r}\n`;return await s.responses.create({model:ir(i),input:l})}const or=e=>{const t=null!==e&&void 0!==e?e:{},n=e instanceof Error?e.message:"";return{name:"string"===typeof t.name?t.name:"",status:"number"===typeof t.status?t.status:void 0,code:"string"===typeof t.code?t.code:"",message:n,lowerMessage:n.toLowerCase()}};function sr(e){return"APIConnectionError"===or(e).name}function lr(e){const{status:t,code:n,lowerMessage:r}=or(e);if("content_policy_violation"===n||"content_filter"===n)return!0;return(r.includes("flagged as potentially violating")||r.includes("usage policy")||r.includes("content policy"))&&(void 0===t||400===t)}function dr(e){const{name:t,status:n,lowerMessage:r}=or(e);return"RateLimitError"===t||429===n||r.includes("rate limit")||r.includes("429")}function cr(e){return sr(e)?"OpenAI connection failed. Check your network and saved API key. You can replace the key from the note AI assistant.":lr(e)?"OpenAI refused this request because the content was flagged by its usage policy. This usually happens when a note quotes sensitive or explicit wording. Edit that note to soften the quoted text, exclude it from the request, and try again.":dr(e)?"OpenAI is rate limiting this key. Wait a moment and try again, or pick a smaller model.":e instanceof Error?e.message:"An unexpected error occurred."}const ur=e=>{if(Array.isArray(e))return e.map(ur);if(null!==e&&"object"===typeof e){const t=Object.entries(e).filter(([,e])=>void 0!==e).map(([e,t])=>[e,ur(t)]);return Object.fromEntries(t)}return e},pr=e=>{const t=(0,ne.H9)(re.OO,"users",e);return(0,ne.rJ)(t,"chatSessions")},hr=async(e,t)=>{const n=pr(e);return(await(0,ne.GG)((0,ne.P)(n,(0,ne._M)("id","==",t)))).docs},mr=e=>[...e].sort((e,t)=>Boolean(e.pinned)!==Boolean(t.pinned)?e.pinned?-1:1:e.updatedAt>t.updatedAt?-1:e.updatedAt<t.updatedAt?1:0);const gr=()=>({enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]}),xr=e=>null!==e&&"object"===typeof e&&!Array.isArray(e),fr=e=>"pending"===e||"in_progress"===e||"done"===e,vr=e=>{const t=e.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");try{return[JSON.parse(t)]}catch{}const n=[];let r=0,i=-1,a=!1,o=!1;for(let s=0;s<t.length;s+=1){const e=t[s];if(a)o?o=!1:"\\"===e?o=!0:'"'===e&&(a=!1);else if('"'!==e)if("{"!==e){if("}"===e)if(r-=1,0===r&&i>=0){try{n.push(JSON.parse(t.slice(i,s+1)))}catch{}i=-1}else r<0&&(r=0,i=-1)}else 0===r&&(i=s),r+=1;else a=!0}return n};function br(e){const t=vr(e);if(0===t.length)throw new Error("The agent returned invalid harness JSON. Reply with exactly one JSON object and no surrounding prose.");let n=null;for(let i=0;i<t.length;i+=1)try{return{action:yr(t[i]),ignoredCount:t.length-i-1}}catch(r){n||(n=r)}throw n instanceof Error?n:new Error("The agent reply did not contain a usable action.")}function yr(e){if(!xr(e)||"string"!==typeof e.type)throw new Error("The agent response must be a JSON object with a type.");if("tool"===e.type){if("list_context"===e.name)return{type:"tool",name:"list_context"};if("list_ai_instructions"===e.name)return{type:"tool",name:"list_ai_instructions"};if("read_ai_instruction"===e.name&&"string"===typeof e.idOrTitle)return{type:"tool",name:"read_ai_instruction",idOrTitle:e.idOrTitle};if("list_skills"===e.name)return{type:"tool",name:"list_skills"};if("read_skill"===e.name&&"string"===typeof e.slug)return{type:"tool",name:"read_skill",slug:e.slug};if("create_skill"===e.name&&"string"===typeof e.skillName&&"string"===typeof e.description&&"string"===typeof e.content)return{type:"tool",name:"create_skill",skillName:e.skillName,description:e.description,content:e.content};if("patch_skill"===e.name&&"string"===typeof e.slug&&"string"===typeof e.findText&&"string"===typeof e.replaceText)return{type:"tool",name:"patch_skill",slug:e.slug,findText:e.findText,replaceText:e.replaceText};if("search_notes"===e.name&&"string"===typeof e.query)return{type:"tool",name:"search_notes",query:e.query};if("read_note"===e.name&&"string"===typeof e.idOrTitle)return{type:"tool",name:"read_note",idOrTitle:e.idOrTitle};if("edit_note"===e.name&&"string"===typeof e.idOrTitle&&"string"===typeof e.expectedTitle&&"string"===typeof e.expectedContent&&"string"===typeof e.title&&"string"===typeof e.content)return{type:"tool",name:"edit_note",idOrTitle:e.idOrTitle,expectedTitle:e.expectedTitle,expectedContent:e.expectedContent,title:e.title,content:e.content};if("create_artifact"===e.name&&"string"===typeof e.title&&"string"===typeof e.content)return{type:"tool",name:"create_artifact",title:e.title,content:e.content};if("patch_artifact"===e.name&&"string"===typeof e.path&&"string"===typeof e.findText&&"string"===typeof e.replaceText)return{type:"tool",name:"patch_artifact",path:e.path,findText:e.findText,replaceText:e.replaceText};throw new Error(`The agent requested an invalid harness tool: ${String(e.name)}.`)}if("progress"===e.type&&("continue"===e.state||"question"===e.state||"complete"===e.state)&&"string"===typeof e.message){const t=(e=>{if(void 0===e)return[];if(!Array.isArray(e)||e.length>20)throw new Error("Harness response tasks must be an array with no more than 20 tasks.");return e.map((e,t)=>{if(!xr(e)||"string"!==typeof e.title)throw new Error(`Harness task ${t+1} must have a title.`);if(!Array.isArray(e.steps)||e.steps.length>20)throw new Error(`Harness task ${t+1} must have a steps array.`);const n=void 0===e.status?"pending":e.status;if(!fr(n))throw new Error(`Harness task ${t+1} has an invalid status.`);const r=e.steps.map((e,n)=>{if(!xr(e)||"string"!==typeof e.title)throw new Error(`Harness step ${t+1}.${n+1} must have a title.`);const r=void 0===e.status?"pending":e.status;if(!fr(r))throw new Error(`Harness step ${t+1}.${n+1} has an invalid status.`);return{id:`${t+1}-${n+1}`,title:e.title,status:r}});return{id:`${t+1}`,title:e.title,status:n,steps:r}})})(e.tasks);if("question"===e.state&&"string"!==typeof e.question)throw new Error("The agent must include a question when pausing for your response.");return{type:"progress",state:e.state,message:e.message,tasks:t,..."string"===typeof e.question?{question:e.question}:{}}}throw new Error("The agent response must be a supported tool or progress action.")}const wr=e=>{const t=e.text.match(/^#\s+(.+)$/m);return(null===t||void 0===t?void 0:t[1].trim())||e.title||"Artifact"},kr=(e,t)=>e.tags.includes(B)&&e.tags.includes(G(t))?{path:e.id,title:wr(e),content:e.text}:null,jr=(e,t,n=1)=>{const r=1===n?"":`-${n}`;return`artifacts/${e}/${(e=>e.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"artifact")(t)}${r}.md`},$r=async(e,t,n,r)=>{var i;const a=n.trim();if(!a)throw new Error("An artifact title is required.");const o=await(async(e,t,n)=>{const r=await e.listNotes();for(let i=1;i<=1e3;i+=1){const e=jr(t,n,i);if(!r.some(t=>t.id===e))return e}throw new Error(`Could not allocate a unique artifact path for "${n}".`)})(e,t,a),s=r.trim(),l=/^#\s/m.test(s)?s:`# ${a}\n\n${s}`,d=await e.createNote({title:a,text:l,tags:[B,G(t)],date:e.currentDate(),sessionId:t});await(null===(i=e.onNotesChanged)||void 0===i?void 0:i.call(e));const c=kr(d,t);if(!c)throw new Error(`The new artifact "${o}" could not be tagged for its chat session.`);return c},Cr=async(e,t,n,r,i)=>{var a;const o=(await e.listNotes()).filter(e=>e.id===n||e.id.startsWith(n)),s=o.find(e=>null!==kr(e,t));if(!s)throw new Error("The artifact is missing its current-session tag or is no longer available.");if(!r)throw new Error("A non-empty text match is required to patch an artifact.");if(void 0===s.text)throw new Error("The artifact has no text to patch.");const l=s.text.indexOf(r);if(l<0||s.text.indexOf(r,l+r.length)>=0)throw new Error("The artifact patch must match exactly one existing text range.");const d=s.text.slice(0,l)+i+s.text.slice(l+r.length),c=await e.updateNote(s.id,{text:d});await(null===(a=e.onNotesChanged)||void 0===a?void 0:a.call(e));const u=kr(c,t);if(!u)throw new Error(`The artifact "${n}" could not be read after patching.`);return u},Sr=async(e,t)=>(await e.listNotes()).map(e=>kr(e,t)).filter(e=>null!==e).sort((e,t)=>e.title.localeCompare(t.title)),Ar=async(e,t,n)=>({id:te()(),label:n.trim()||"Before user request",createdAt:(new Date).toISOString(),artifacts:await Sr(e,t)}),Er=e=>e.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim(),Tr=e=>e.title.trim()||"Untitled",Nr=(e,t)=>{const n=e.filter(e=>e.id===t);if(1===n.length)return n[0];const r=Er(t),i=e.filter(e=>Er(Tr(e))===r);if(1===i.length)return i[0];if(i.length>1){const e=i.map(e=>`${Tr(e)} (${e.id})`).join("; ");throw new Error(`More than one note is titled "${t}". Use a note id: ${e}`)}throw new Error(`No note matched "${t}". Search by title or content with search_notes first.`)},zr=(e,t)=>{const n=Er(t);if(!n)throw new Error("Enter a title or text to search notes.");return e.map(e=>{const t=((e,t,n)=>{if(t===e)return 100;if(t.includes(e))return 80;const r=e.split(/\s+/).filter(Boolean),i=t.split(/\s+/),a=n.split(/\s+/),o=r.filter(e=>i.some(t=>t.includes(e)||e.includes(t))).length;if(o===r.length)return 70;if(o>0)return 50+Math.round(o/r.length*10);if(n.includes(e))return 40;const s=r.filter(e=>a.includes(e)).length;return s?20+Math.round(s/r.length*10):0})(n,Er(Tr(e)),Er(e.text));if(!t)return null;const r=Er(e.text).indexOf(n),i=r>=0?e.text.slice(Math.max(0,r-48),r+n.length+96):e.text.slice(0,144);return{id:e.id,title:Tr(e),tags:e.tags,date:e.date,snippet:i.trim(),score:t}}).filter(e=>null!==e).sort((e,t)=>t.score-e.score||e.title.localeCompare(t.title)||e.id.localeCompare(t.id))},Dr=async(e,t,n)=>{if("list_context"===n.name){const[n,r,i]=await Promise.all([e.listNotes(),e.listSessions(),Sr(e,t)]),a=new Map,o=n.map(e=>(e.tags.forEach(e=>a.set(e,(a.get(e)||0)+1)),{id:e.id,title:Tr(e),tags:e.tags,date:e.date,sessionId:e.sessionId,preview:e.text.slice(0,140)}));return JSON.stringify({collections:[...a.entries()].map(([e,t])=>({name:e,count:t})),notes:o,sessions:r,artifacts:i.map(({path:e,title:t})=>({path:e,title:t}))},null,2)}if("list_ai_instructions"===n.name){const t=(await e.listNotes()).flatMap(e=>e.tags.some(K)?[{id:e.id,title:Tr(e),tags:e.tags,instruction:e.text}]:[]);return JSON.stringify(t,null,2)}if("read_ai_instruction"===n.name){const t=(await e.listNotes()).filter(e=>e.tags.some(K)),r=n.idOrTitle.trim().replace(/^\//,"");let i=t.find(e=>e.id===r);if(!i)try{const e=Nr(t,r);i=t.find(t=>t.id===e.id)}catch{}if(!i){const e=Er(r),n=t.filter(t=>Er(Tr(t))===e);i=1===n.length?n[0]:void 0}if(!i){if(!t.length)throw new Error("There are no AI Instructions notes yet, so there is nothing to read.");throw new Error(`No AI Instruction matched "${n.idOrTitle}". Call list_ai_instructions to see the available instructions.`)}return JSON.stringify({id:i.id,title:Tr(i),instruction:i.text},null,2)}if("list_skills"===n.name){const t=V(await e.listNotes());return JSON.stringify(t.map(({slug:e,title:t,description:n})=>({slug:e,title:t,description:n})),null,2)}if("read_skill"===n.name){const t=V(await e.listNotes()),r=U(t,n.slug);if(!r)throw new Error(`No AI Skill matched "/${n.slug.replace(/^\//,"")}". Call list_skills to see the available skills.`);return JSON.stringify({slug:r.slug,title:r.title,description:r.description,instructions:r.instruction},null,2)}if("create_skill"===n.name){var r;const i=n.skillName.trim(),a=n.content.trim();if(!i||!a)throw new Error("A skill name and Markdown content are required.");const o=V(await e.listNotes()),s=W(i);if(U(o,s))throw new Error(`A skill named "/${s}" already exists. Patch it instead of recreating it.`);const l=await e.createNote({title:i,text:a,tags:[H],date:e.currentDate(),sessionId:t,skillSlug:s,description:n.description.trim()});return await(null===(r=e.onNotesChanged)||void 0===r?void 0:r.call(e)),JSON.stringify({id:l.id,slug:s,title:i})}if("patch_skill"===n.name){var i;if(!n.findText)throw new Error("A non-empty text match is required to patch a skill.");const t=V(await e.listNotes()),r=U(t,n.slug);if(!r)throw new Error(`No AI Skill matched "${n.slug}". Call list_skills first.`);const a=r.instruction.indexOf(n.findText);if(a<0||r.instruction.indexOf(n.findText,a+n.findText.length)>=0)throw new Error("The skill patch must match exactly one existing text range.");const o=r.instruction.slice(0,a)+n.replaceText+r.instruction.slice(a+n.findText.length),s=await e.updateNote(r.id,{text:o});return await(null===(i=e.onNotesChanged)||void 0===i?void 0:i.call(e)),JSON.stringify({id:s.id,slug:r.slug,title:r.title,updated:!0})}if("search_notes"===n.name)return JSON.stringify(((e,t)=>{const n=zr(e,t);return{query:t,totalMatches:n.length,returned:Math.min(n.length,10),truncated:n.length>10,matches:n.slice(0,10)}})(await e.listNotes(),n.query),null,2);if("read_note"===n.name){const t=Nr(await e.listNotes(),n.idOrTitle);return JSON.stringify({id:t.id,title:Tr(t),text:t.text,tags:t.tags,date:t.date},null,2)}if("edit_note"===n.name){var a;const t=Nr(await e.listNotes(),n.idOrTitle);if(t.tags.includes(B)&&t.tags.some(Y))throw new Error(`"${Tr(t)}" is a session artifact. Call patch_artifact with {"path":"${t.id}","findText":"...","replaceText":"..."} to change it.`);if(Tr(t)!==n.expectedTitle||t.text!==n.expectedContent)throw new Error("The note changed since it was read. Read it again before editing.");const r=n.title.trim();if(!r||!n.content.trim())throw new Error("A non-empty note title and content are required.");const i=await e.updateNote(t.id,{title:r,text:n.content});return await(null===(a=e.onNotesChanged)||void 0===a?void 0:a.call(e)),JSON.stringify({id:i.id,title:r,updated:!0})}if("create_artifact"===n.name){const r=await $r(e,t,n.title,n.content);return JSON.stringify({path:r.path,title:r.title})}const o=await e.listNotes(),s=o.map(e=>kr(e,t)).filter(e=>null!==e),l=s.find(e=>e.path===n.path)||(()=>{try{const e=Nr(o,n.path);return s.find(t=>t.path===e.id)||null}catch{return null}})();if(!l)throw new Error(`No artifact matched "${n.path}". Call list_context to see the artifact paths of this session.`);const d=await Cr(e,t,l.path,n.findText,n.replaceText);return JSON.stringify({path:d.path,title:d.title,updated:!0})},Ir='You are the only agent for this chat session. Use a task-and-step loop to complete the user\'s goal. Plan concrete tasks and steps, update their statuses as you work, use the provided tools when you need workspace context, and report completion only when the goal is done. If a necessary decision or missing detail requires the user, ask one clear question and stop; wait for the user\'s next message before continuing.\n\nReturn exactly one JSON object per response and no surrounding prose. Never combine actions: one reply is either one tool call or one progress action, never both and never several.\n\nIf you want to both act and speak, act first. Run the tool on this turn, then explain on the next one. A progress action and a tool call must never appear in the same reply.\n\nTool actions:\n{"type":"tool","name":"list_context"}\n{"type":"tool","name":"list_ai_instructions"}\n{"type":"tool","name":"read_ai_instruction","idOrTitle":"instruction id from the list, or its exact title"}\n{"type":"tool","name":"list_skills"}\n{"type":"tool","name":"read_skill","slug":"skill-name"}\n{"type":"tool","name":"create_skill","skillName":"Skill title","description":"When to use it","content":"Markdown instructions"}\n{"type":"tool","name":"patch_skill","slug":"skill-name","findText":"exact text that occurs once","replaceText":"replacement text"}\n{"type":"tool","name":"search_notes","query":"words from the note title or contents"}\n{"type":"tool","name":"read_note","idOrTitle":"note id or exact title"}\n{"type":"tool","name":"edit_note","idOrTitle":"note id or exact title","expectedTitle":"exact current title","expectedContent":"exact current text","title":"updated note title","content":"updated note text"}\n{"type":"tool","name":"create_artifact","title":"Artifact title","content":"Markdown body"}\n{"type":"tool","name":"patch_artifact","path":"artifact note id from list_context, or its exact title","findText":"exact text that occurs once","replaceText":"replacement text"}\n\nProgress actions:\n{"type":"progress","state":"continue|question|complete","message":"User-facing progress or final response","question":"Question for the user when state is question","tasks":[{"title":"Task","status":"pending|in_progress|done","steps":[{"title":"Step","status":"pending|in_progress|done"}]}]}\n\nKeep tasks and steps concise, preserve their status as work advances, and include the full current task list in each progress action. When a user refers to a note by title or topic, use search_notes first; search is case- and accent-insensitive and covers titles and note contents. Use a matching note id from search results for read_note or edit_note. If multiple notes match, compare their titles; ask one concise question only when you cannot determine which note they mean. Use edit_note only when the user explicitly asks to edit a note, read it first, and pass its exact current title and content as the expected values. Use create_artifact for new notes that belong to this chat session, and patch_artifact to change them; if edit_note rejects a note as an artifact, retry with patch_artifact using the note id it returns. Your context lists the available AI Instructions by title and id. Read the ones that matter for the current task with read_ai_instruction, and follow them. Always check that list before starting, and read any instruction whose title suggests it applies.\n\nAI Skills are reusable procedures the user has written. list_skills shows them, and read_skill returns the full instructions for one. When the user references a skill as /skill-name, read that skill and carry out its tasks exactly as it instructs, using your other tools. Only create or patch a skill when the user clearly asks you to save or update one, and get their approval on the draft first. Never request or reveal API keys, credentials, or internal app configuration.',Or=(e,t=12e3)=>{if(e.length<=t)return e;const n=e.split("\n\n"),r=[];let i=0;for(let a=n.length-1;a>=0;a-=1){const e=n[a];if(i+e.length>t&&r.length>0)break;r.unshift(e),i+=e.length+2}return`(earlier activity omitted)\n\n${r.join("\n\n")}`},Mr=e=>[`Harness iteration: ${e}. Continue the task.`,"Reply with EXACTLY ONE JSON object.","If you need both a tool and to say something to the user, run the tool now: the message can wait for a later turn."].join(" "),Rr=e=>"idle"===e||"running"===e||"waiting"===e||"paused"===e||"completed"===e||"error"===e,Pr=e=>Array.isArray(e)?e.map((e,t)=>{if(!xr(e)||"string"!==typeof e.title)return null;const n=fr(e.status)?e.status:"pending",r=Array.isArray(e.steps)?e.steps.map((e,n)=>xr(e)&&"string"===typeof e.title?{id:`${t+1}-${n+1}`,title:e.title,status:fr(e.status)?e.status:"pending"}:null).filter(e=>null!==e):[];return{id:`${t+1}`,title:e.title,status:n,steps:r}}).filter(e=>null!==e):[],Lr=(0,r.createContext)(void 0),_r="You are Mavis, my personal AI assistant. If you need the context of Notes which title might be available in the history, ask for them.",Fr=e=>{const{question:t,...n}=e;return n},qr=({uid:e,selectedNotesText:t,noteTitles:n,clearSelectedNotes:i,entries:a,harnessStorage:o})=>{const[s,l]=(0,r.useState)(""),[d,c]=(0,r.useState)([]),{sessions:u,fetchSessions:p,createSession:h,updateSession:m,deleteSession:g}=function(e){const[t,n]=r.useState([]),i=r.useCallback(async()=>{if(!e)return;const t=(await(0,ne.GG)(pr(e))).docs.map(e=>{const t=e.data();return{...t,model:ir(t.model)}});n(mr(t))},[e]),a=r.useCallback(async t=>{if(!e)return null;const r={id:te()(),title:"New Chat",createdAt:(new Date).toISOString(),updatedAt:(new Date).toISOString(),model:t,selectedPromptIds:[],messages:[],pinned:!1};return n(e=>mr([r,...e])),await(0,ne.gS)(pr(e),r),r},[e]),o=r.useCallback(async t=>{if(!e)return;n(e=>mr(e.map(e=>e.id===t.id?t:e)));const r=await hr(e,t.id),i=ur(t);await Promise.all(r.map(t=>(0,ne.BN)((0,ne.H9)(re.OO,`users/${e}/chatSessions/${t.id}`),i)))},[e]),s=r.useCallback(async t=>{if(!e)return;n(e=>e.filter(e=>e.id!==t));const r=await hr(e,t);await Promise.all(r.map(t=>(0,ne.kd)((0,ne.H9)(re.OO,`users/${e}/chatSessions/${t.id}`))))},[e]);return{sessions:t,setSessions:n,fetchSessions:i,createSession:a,updateSession:o,deleteSession:s}}(e),[x,f]=(0,r.useState)(!1),[v,b]=(0,r.useState)(null),y=(0,r.useRef)(null),[w,k]=(0,r.useState)(!1),[j,$]=(0,r.useState)(!1),C=(0,r.useRef)(!1),[S,A]=(0,r.useState)(rr),[E,T]=(0,r.useState)(!0),[N,z]=(0,r.useState)(gr),[D,I]=(0,r.useState)([]),O=(0,r.useRef)(u),M=(0,r.useRef)(N);O.current=u,M.current=N,y.current=v;const R=(0,r.useCallback)(e=>e.map(e=>`${"user"===e.role?"User":"Assistant"}: ${e.content}`).join("\n"),[]),P=(0,r.useCallback)(async()=>{const e=await h(S);if(!e)return;const t={enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]};b(e.id),y.current=e.id,c([]),M.current=t,z(t),I([])},[h,S]);(0,r.useEffect)(()=>{x&&(u.length>0||P())},[x,u,P]),(0,r.useEffect)(()=>{(async()=>{await p(),f(!0)})()},[p]);const L=(0,r.useCallback)(e=>{if(y.current===e)return;const t=u.find(t=>t.id===e);if(!t)return;const n=(e=>{if(!xr(e))return{enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]};const t=Array.isArray(e.checkpoints)?e.checkpoints.map(e=>{if(!xr(e)||"string"!==typeof e.id)return null;const t=Array.isArray(e.artifacts)?e.artifacts.map(e=>xr(e)&&"string"===typeof e.path&&"string"===typeof e.content?{path:e.path,title:"string"===typeof e.title?e.title:"Artifact",content:e.content}:null).filter(e=>null!==e):[];return{id:e.id,label:"string"===typeof e.label?e.label:"Checkpoint",createdAt:"string"===typeof e.createdAt?e.createdAt:(new Date).toISOString(),artifacts:t}}).filter(e=>null!==e):[];return{enabled:"boolean"!==typeof e.enabled||e.enabled,status:Rr(e.status)?e.status:"idle",goal:"string"===typeof e.goal?e.goal:"",tasks:Pr(e.tasks),..."string"===typeof e.question?{question:e.question}:{},selectedArtifactPaths:Array.isArray(e.selectedArtifactPaths)?e.selectedArtifactPaths.filter(e=>"string"===typeof e):[],checkpoints:t}})(t.harness);b(e),y.current=e,c(t.messages),A(ir(t.model)),z(n),M.current=n,Sr(o,e).then(I)},[o,u]);(0,r.useEffect)(()=>{0!==u.length&&(v||L(u[0].id))},[u,v]);const _=(0,r.useMemo)(()=>(e=>e.flatMap(e=>{var t;const n=X(e);return n&&(n.tags||[]).some(K)?[{id:e.id,title:(null===(t=n.title)||void 0===t?void 0:t.trim())||"Untitled AI Instruction",instruction:n.text||""}]:[]}))(a),[a]),F=(0,r.useMemo)(()=>_.map((e,t)=>`${t+1}. ${e.title} (id: ${e.id})`).join("\n"),[_]),q=(0,r.useMemo)(()=>V(a),[a]),H=(0,r.useCallback)(async e=>{const t=y.current;if(!t)return;const n=O.current.find(e=>e.id===t);n&&(M.current=e,z(e),await m({...n,harness:e,updatedAt:(new Date).toISOString()}))},[m]),J=(0,r.useCallback)(async()=>{const e=y.current;I(e?await Sr(o,e):[])},[o]),W=(0,r.useCallback)(async e=>{const t=y.current;if(!t)return M.current;const n=await Ar(o,t,e);return{...M.current,checkpoints:[...M.current.checkpoints,n]}},[o]),Y=(0,r.useCallback)(async e=>{await H({...M.current,enabled:e})},[H]),Z=(0,r.useCallback)(async e=>{const t=M.current.selectedArtifactPaths.includes(e)?M.current.selectedArtifactPaths.filter(t=>t!==e):[...M.current.selectedArtifactPaths,e];await H({...M.current,selectedArtifactPaths:t})},[H]),Q=(0,r.useCallback)(async(e,t)=>{const n=y.current;if(!n)return;const r=await W(`Before editing artifacts: ${e}`),i=await $r(o,n,e,t);await H({...r,selectedArtifactPaths:Array.from(new Set([...r.selectedArtifactPaths,i.path]))}),await J()},[o,W,J,H]),ee=(0,r.useCallback)(async(e,t,n)=>{const r=y.current;if(!r)return;const i=await W(`Before editing artifact: ${e}`),a=await Cr(o,r,e,t,n);a.path!==e&&i.selectedArtifactPaths.includes(e)?await H({...i,selectedArtifactPaths:i.selectedArtifactPaths.map(t=>t===e?a.path:t)}):await H(i),await J()},[o,W,J,H]),ie=(0,r.useCallback)(async e=>{const t=y.current,n=M.current.checkpoints.find(t=>t.id===e);if(!t||!n)return;await(async(e,t,n)=>{const r=n.artifacts.map(e=>({...e})),i=new Set(r.map(e=>e.path)),a=await Sr(e,t),o=new Set((await e.listNotes()).map(e=>e.id));let s=!1;for(const d of a)i.has(d.path)||(await e.deleteNote(d.path),s=!0);for(const d of r){if(o.has(d.path)){await e.updateNote(d.path,{text:d.content}),s=!0;continue}const n=await e.createNote({title:d.title,text:d.content,tags:[B,G(t)],date:e.currentDate(),sessionId:t});n.id!==d.path&&await e.updateNote(n.id,{text:d.content}),s=!0}var l;s&&await(null===(l=e.onNotesChanged)||void 0===l?void 0:l.call(e))})(o,t,n);const r=new Set((await Sr(o,t)).map(e=>e.path));c(t=>t.map(t=>{var n;return(null===(n=t.checkpoint)||void 0===n?void 0:n.checkpointId)===e?{...t,checkpoint:{...t.checkpoint,restored:!0}}:t}));const i=O.current.find(e=>e.id===t);i&&await m({...i,messages:i.messages.map(t=>{var n;return(null===(n=t.checkpoint)||void 0===n?void 0:n.checkpointId)===e?{...t,checkpoint:{...t.checkpoint,restored:!0}}:t}),updatedAt:(new Date).toISOString()}),await H({...M.current,selectedArtifactPaths:M.current.selectedArtifactPaths.filter(e=>r.has(e))}),await J()},[o,J,H,m]),ae=(0,r.useCallback)(async r=>{const i=y.current,a=O.current.find(e=>e.id===i);if(!i||!a)return void c(e=>[...e,{id:te()(),role:"assistant",content:"Create or select a chat session before starting the harness."}]);if(!e)return void c(e=>[...e,{id:te()(),role:"assistant",content:"You must be logged in to use Mavis."}]);C.current=!1,$(!1);const s=M.current,u=Boolean(s.goal)&&("waiting"===s.status||"paused"===s.status||"running"===s.status),p=u?s.goal:r,h=n.length>0?`Notes:\n${n.map(e=>`\u2022 ${e}`).join("\n")}\n\n`:"",g=te()();let x=0;const f=[];let v=["# Harness run","## System prompt",Ir,"","## Requests sent to the AI","Each request below is recorded in full and can be expanded individually."].join("\n\n");const b=te()();let w=[...d,{id:g,role:"assistant",content:"Harness run",harnessDetails:v}];let j={...s,enabled:!0,status:"running",goal:p,tasks:u?s.tasks:[]};delete j.question;const A=async(e,t=w)=>{j=e,w=(e=>{if(e.some(e=>e.id===b))return e;const t=e.findIndex(e=>e.id===g);return t<0?[...e,{id:b,role:"user",content:`${h}${r}`}]:[...e.slice(0,t),{id:b,role:"user",content:`${h}${r}`},...e.slice(t)]})(t);const n={...a,messages:w,harness:e,updatedAt:(new Date).toISOString(),title:"New Chat"===a.title?p.substring(0,30):a.title};M.current=e,y.current===i&&(z(e),c(w)),await m(n)},T=async e=>{v=`${v}\n\n${e}`,await A(j,w.map(e=>e.id===g?{...e,harnessDetails:v}:e))},R=async(e,t)=>{x+=1;const n=te()(),r=[`# ${e}`,"## Model",t.model,"## System prompt",t.system,"## Instruction",t.instruction,"## Context",t.context].join("\n\n"),i={id:n,role:"assistant",content:`${e} \u2014 request ${x}`,harnessDetails:r};f.push({id:n,title:e,body:r});const a=f.map((e,t)=>`${t+1}. ${e.title}`).join("\n");v=["# Harness run","## System prompt",Ir,"","## Requests sent to the AI",a].join("\n\n");const o=w.findIndex(e=>e.id===g),s=[...w];s[o]={...s[o],harnessDetails:v};const l=s.reduce((e,t,n)=>t.id===g||t.harnessDetails?n:e,o);return s.splice(l+1,0,i),await A(j,s),n},P=async(e,t)=>{if(!w.find(t=>t.id===e))return;const n={id:te()(),role:"assistant",content:`Response to request ${f.findIndex(t=>t.id===e)+1}`,harnessDetails:t},r=w.findIndex(t=>t.id===e),i=[...w];i.splice(r+1,0,n),await A(j,i)};l(""),k(!0);try{const n=await Ar(o,i,`Before request: ${r}`);j={...j,checkpoints:[...j.checkpoints,n]};const a={id:n.id,role:"assistant",content:n.label,checkpoint:{checkpointId:n.id,label:n.label,artifactCount:n.artifacts.length,createdAt:n.createdAt}};await A(j,[a,...w]);const s=[],l=((e,t)=>{const n=new Set;for(const r of e.matchAll(/(?:^|\s)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?=$|\s|[.,!?;:])/gi))n.add(r[1].toLowerCase());return 0===n.size?[]:Array.from(n).map(e=>U(t,e)).filter(e=>null!==e)})(r,q);l.length>0&&s.push(`Referenced AI Skills:\n${l.map(e=>`/${e.slug} \u2014 ${e.title}\n${e.description}\n\n${e.instruction}`).join("\n\n---\n\n")}`),F.trim()&&s.push(`AI Instructions available (read the relevant ones with read_ai_instruction):\n${F}`),t.trim()&&s.push(`Selected notes:\n${t}`);const c=D.filter(e=>N.selectedArtifactPaths.includes(e.path));c.length>0&&s.push(`Selected artifacts:\n${c.map(e=>`Path: ${e.path}\n${e.content}`).join("\n\n---\n\n")}`);const u=((e,t,n,r,i=[])=>{const a=[],o=n?(e=>e.filter(e=>!e.harnessDetails).map(e=>`${"user"===e.role?"User":"Assistant"}: ${e.content}`).join("\n"))(r):"",s=Boolean(t)&&n&&r.some(e=>"user"===e.role&&(e.content===t||e.content.endsWith(t)));return t&&t!==e&&!s&&a.push(`Task goal:\n${t}`),a.push(`Current user message:\n${e}`),o&&a.push(`Conversation:\n${o}`),[...a,...i].join("\n\n")})(r,p,E,d,s);await T(`## Context provided\n${u}`);let h="",m=!1,g=0,x="";for(let t=1;t<=12;t+=1){if(y.current!==i||C.current){const e=C.current&&y.current===i;await A(Fr({...j,status:e?"idle":"paused"}),e?[...w,{id:te()(),role:"assistant",content:"Harness stopped."}]:w),m=!0;break}const n=[x,Mr(t)].filter(Boolean).join("\n\n");x&&(await T(`## Correction sent to the agent\n${x}`),x="");const r=[u,h?`Harness activity:\n${Or(h)}`:""].filter(Boolean).join("\n\n"),a=await R(`Iteration ${t}`,{system:Ir,instruction:n,context:r,model:S}),s=await ar(e,Ir,n,r,S);if(await P(a,s.output_text),y.current!==i||C.current){const e=C.current&&y.current===i;await A(Fr({...j,status:e?"idle":"paused"}),e?[...w,{id:te()(),role:"assistant",content:"Harness stopped."}]:w),m=!0;break}let l,d=0;try{const e=br(s.output_text);l=e.action,d=e.ignoredCount,d>0&&(x=`You returned ${d+1} actions in one reply. Only the first was executed. Reply with exactly ONE JSON object from now on.`,await T(`### Ignored extra actions\nThe model sent ${d+1} actions; only the first was executed.`))}catch(L){g+=1;const e=L instanceof Error?L.message:"The reply could not be read.";if(g>5)throw new Error(`The agent could not produce a single valid action after 5 attempts. Last error: ${e}`);x=["YOUR LAST REPLY WAS REJECTED.",`Reason: ${e}`,"Reply with EXACTLY ONE JSON object and nothing else. Do not combine a tool call with a progress action. If you must both run a tool and ask the user something, run the tool now and ask on a later turn."].join(" "),await T(`### Invalid action\n${e}`);continue}if(g=0,"tool"===l.type){if("create_artifact"===l.name||"patch_artifact"===l.name){const e="create_artifact"===l.name?`Before editing artifacts: ${l.title}`:`Before editing artifact: ${l.path}`,t=await Ar(o,i,e);j={...j,checkpoints:[...j.checkpoints,t]}}const e=await Dr(o,i,l);h+=`${h?"\n\n":""}${JSON.stringify(l)}\n${e}`,await T(`### Tool request\n${JSON.stringify(l,null,2)}\n\n### Tool result\n${e}`),"create_artifact"!==l.name&&"patch_artifact"!==l.name&&"edit_note"!==l.name||y.current===i&&I(await Sr(o,i)),await A({...j,status:"running"});continue}const c="question"===l.state?"waiting":"complete"===l.state?"completed":"running",p="question"===l.state?[l.message.trim(),l.question].filter(Boolean).join("\n\n"):l.message.trim(),f=p?[...w,{id:te()(),role:"assistant",content:p}]:w;if(await A({...j,status:c,tasks:l.tasks,..."question"===l.state&&l.question?{question:l.question}:{}},f),"question"===l.state||"complete"===l.state){m=!0;break}l.message.trim()&&(h+=`${h?"\n\n":""}Progress: ${l.message.trim()}`)}if(!m){const e="Harness paused after 12 iterations. Send another message to continue the task.";await T(`## Harness paused\n${e}`),await A(Fr({...j,status:"paused"}),[...w,{id:te()(),role:"assistant",content:e}])}}catch(_){console.error("Mavis harness error:",_);const e=_ instanceof Error&&!(e=>sr(e)||lr(e)||dr(e))(_)?_.message:cr(_);try{await T(`## Harness error\n${e}`),await A(Fr({...j,status:"error"}),[...w,{id:te()(),role:"assistant",content:e}])}catch(H){console.error("Failed to persist the harness error.",H),y.current===i&&(z(Fr({...j,status:"error"})),c([...w,{id:te()(),role:"assistant",content:e}]))}}finally{C.current=!1,$(!1),k(!1)}},[F,D,N.selectedArtifactPaths,o,E,d,n,S,t,e,m]),oe=(0,r.useCallback)(()=>{w&&(C.current=!0,$(!0))},[w]),se=(0,r.useCallback)(async r=>{if(!e)return void c(e=>[...e,{id:te()(),role:"assistant",content:"You must be logged in to use Mavis."}]);const a=n.length>0?`Notes:\n${n.map(e=>`\u2022 ${e}`).join("\n")}\n\n`:"",o=R(d),s={id:te()(),role:"user",content:`${a}${r}`};c(e=>{const t=[...e,s],n=O.current.find(e=>e.id===y.current);return n&&m({...n,messages:t,updatedAt:(new Date).toISOString(),title:"New Chat"===n.title?r.substring(0,30):n.title}),t}),l(""),k(!0);const u=[];E&&o&&u.push(`History:\n${o}`),t.trim()&&u.push(`Context:\n${t}`);const p=u.join("\n\n");try{var h,g;const t=[_r,F].filter(Boolean),n=await ar(e,t.join("\n\n"),r,p,S),a={id:te()(),role:"assistant",content:n.output_text.trim()||"No response was returned.",tokens:{input:(null===(h=n.usage)||void 0===h?void 0:h.input_tokens)||0,output:(null===(g=n.usage)||void 0===g?void 0:g.output_tokens)||0}};c(e=>{const t=[...e,a],n=O.current.find(e=>e.id===y.current);return n&&m({...n,messages:t,updatedAt:(new Date).toISOString(),title:"New Chat"===n.title?r.substring(0,30):n.title}),t}),i()}catch(x){console.error("Mavis error:",x),c(e=>[...e,{id:te()(),role:"assistant",content:cr(x)}])}finally{k(!1)}},[i,R,E,d,n,S,t,F,e,m]),le=(0,r.useCallback)(async()=>{const e=s.trim();if(e&&!w)return M.current.enabled?(l(""),void await ae(e)):void await se(e)},[s,w,ae,se]),de=(0,r.useCallback)(async()=>{if(w||0===d.length)return;if(!e)return void c(e=>[...e,{id:te()(),role:"assistant",content:"You must be logged in to use Mavis."}]);const t=R(d);k(!0);try{var n,r;const i=await ar(e,`${_r}\n\n${F}`,"Summarize the entire conversation history into one comprehensive, self-contained message.\n\nInclude all important information from the conversation, especially:\n\n- Every requirement and specification\n- Every decision that was made\n- Every implementation detail\n- Every instruction and constraint\n- Important facts, dates, names, titles, values, and references\n- Code-related decisions, expected behavior, and affected files or components\n- Problems, errors, solutions, and changes that were discussed\n- Rejected alternatives and the reasons they were rejected\n- Open questions, unresolved issues, assumptions, and pending tasks\n- The current state of the work\n- Clear next steps, if any\n\nPreserve the meaning and intent of the original conversation. Do not invent information or make decisions that were not made. Clearly distinguish confirmed decisions from suggestions, assumptions, and unresolved points.\n\nWrite the result in Markdown using clear sections and bullet points. Make it detailed enough that a new conversation could continue the work using only this summary. Do not mention that you are summarizing. Do not omit technical details.",`Conversation history:\n${t}`,S),a={id:te()(),role:"assistant",content:i.output_text.trim()||"No summary was returned.",tokens:{input:(null===(n=i.usage)||void 0===n?void 0:n.input_tokens)||0,output:(null===(r=i.usage)||void 0===r?void 0:r.output_tokens)||0}};c([a]);const o=u.find(e=>e.id===v);o&&await m({...o,messages:[a],updatedAt:(new Date).toISOString()})}catch(i){console.error("Mavis summary error:",i);const e=cr(i);c(t=>[...t,{id:te()(),role:"assistant",content:e}])}finally{k(!1)}},[w,d,e,R,S,v,u,m,F]),ce=(0,r.useCallback)(async e=>{if(!v)return;const t=u.find(e=>e.id===v);if(!t)return;const n="all"===e?[]:t.messages.filter(t=>t.id!==e);c(n),await m({...t,messages:n,updatedAt:(new Date).toISOString()})},[v,u,m]),ue=(0,r.useCallback)(async()=>{if(!v)return;const e=u.find(e=>e.id===v);e&&(c([]),await m({...e,messages:[],updatedAt:(new Date).toISOString()}))},[v,u,m]),pe=(0,r.useCallback)(async e=>{if(await g(e),v===e){const t=u.filter(t=>t.id!==e);t.length>0?L(t[0].id):await P()}},[g,v,u,L,P]),he=(0,r.useCallback)(async e=>{const t=u.find(t=>t.id===e);t&&await m({...t,pinned:!t.pinned})},[u,m]);return{prompt:s,setPrompt:l,aiInstructions:_,skills:q,messages:d,isLoading:w,sessions:u,currentSessionId:v,createNewSession:P,loadSession:L,deleteSession:g,removeSession:pe,toggleSessionPin:he,sendPrompt:le,deleteMessage:ce,clearMessages:ue,summarizeHistory:de,selectedModel:S,setSelectedModel:A,includeHistory:E,setIncludeHistory:T,harness:N,isHarnessStopping:j,stopHarness:oe,artifacts:D,toggleSelectedArtifact:Z,refreshArtifacts:J,createArtifact:Q,patchArtifact:ee,revertToCheckpoint:ie,setHarnessEnabled:Y,runHarnessTask:ae}};function Hr({children:e,uid:t,selectedNotesText:n,noteTitles:r,clearSelectedNotes:i,entries:a,harnessStorage:o}){const s=qr({uid:t,selectedNotesText:n,noteTitles:r,clearSelectedNotes:i,entries:a,harnessStorage:o});return(0,l.jsx)(Lr.Provider,{value:s,children:e})}function Br(){const e=(0,r.useContext)(Lr);if(!e)throw new Error("useChatAi must be used inside a ChatAiProvider");return e}var Kr=n(6510);const Jr=nr,Wr=({uid:e,selectedNotesText:t,noteTitles:n,notesCount:i,clearSelectedNotes:o,onShowArtifactNote:d,noteDocked:c=!1,activeTab:u="chat"})=>{const[p,h]=r.useState(!1),m=!c||"chat"===u,{prompt:g,setPrompt:x,messages:f,isLoading:v,sendPrompt:b,deleteMessage:y,selectedModel:w,setSelectedModel:k,includeHistory:j,setIncludeHistory:$,summarizeHistory:C,harness:A,isHarnessStopping:E,stopHarness:T,skills:N,artifacts:z,refreshArtifacts:D,revertToCheckpoint:I,setHarnessEnabled:O}=Br(),[M,R]=r.useState(!1),[P,L]=r.useState(!1),_=r.useRef(null),[F,q]=r.useState(!1),[H,B]=r.useState(null),[K,J]=r.useState(0),U=r.useRef(null),G=r.useRef(null),Y=r.useRef(null),X=r.useRef(null),V=r.useRef(null),Z=r.useRef({}),[Q,ee]=r.useState(0),te=r.useCallback(e=>{const t=e.scrollHeight-e.clientHeight,n=t>0?e.scrollTop/t:0;ee(Math.min(1,Math.max(0,n)))},[]),ne=r.useCallback(e=>{te(e.currentTarget)},[te]);r.useLayoutEffect(()=>{const e=V.current;e&&(e.scrollTop=Math.max(0,e.scrollHeight-e.clientHeight),te(e))},[v,f,te]);const re=r.useCallback(()=>R(!1),[]),ie=r.useCallback(()=>L(!1),[]),ae=r.useCallback(()=>q(!1),[]),oe=r.useCallback(()=>B(null),[]);Qn(X,re),Qn(_,ie),Qn(G,ae),Qn(Y,oe);const se=async()=>{0!==f.length&&(await navigator.clipboard.writeText((e=>e.flatMap(e=>{if(e.checkpoint){const{label:t,artifactCount:n,createdAt:r,restored:i}=e.checkpoint;return[["=== CHECKPOINT ===",t,`${n} artifact(s) \xb7 ${new Date(r).toLocaleString()}${i?" \xb7 restored":""}`].join("\n")]}const t="user"===e.role?"USER":"ASSISTANT";if(e.harnessDetails)return[[`=== ${t}: ${e.content} ===`,e.harnessDetails].join("\n")];const n=e.tokens?`\n(tokens in: ${e.tokens.input} out: ${e.tokens.output})`:"";return[[`=== ${t} ===`,`${e.content}${n}`].join("\n")]}).join("\n\n"))(f)),q(!1))},le=r.useMemo(()=>((e,t)=>{const n=t.toLowerCase().replace(/^\//,"");return n?e.filter(e=>e.slug.startsWith(n)||W(e.title).startsWith(n)||e.title.toLowerCase().startsWith(n)):e})(N,(null===H||void 0===H?void 0:H.query)||""),[N,H]),de=e=>{if(!H)return;const t=((e,t,n)=>{const r=`/${n.slug} `;return{value:e.slice(0,t.start)+r+e.slice(t.end),cursor:t.start+r.length}})(g,H,e);x(t.value),B(null),window.requestAnimationFrame(()=>{var e,n;null===(e=U.current)||void 0===e||e.focus(),null===(n=U.current)||void 0===n||n.setSelectionRange(t.cursor,t.cursor)})},ce=r.useCallback(e=>{const t=V.current,n=Z.current[e];if(!t||!n)return;const r=t.getBoundingClientRect().top,i=n.getBoundingClientRect().top;t.scrollTo({top:Math.max(0,t.scrollTop+i-r-12),behavior:"smooth"})},[]);return(0,l.jsxs)(hi,{$hidden:!m,"data-testid":"chat-container",children:[(0,l.jsxs)(mi,{children:[(0,l.jsxs)(gi,{ref:V,role:"log","aria-label":"Chat messages",onScroll:ne,children:[0===f.length&&!v&&(0,l.jsxs)(Yr,{children:[(0,l.jsx)(Xr,{children:(0,l.jsx)(Vr,{src:Kr,alt:""})}),(0,l.jsx)(Zr,{children:"Hi, I'm Mavis."}),(0,l.jsx)(Qr,{children:"Your files, ideas, and memories are ready when you need them. Ask me to help you find a thread, make a plan, or think something through."})]}),f.map(e=>(0,l.jsxs)(Gr,{ref:t=>{Z.current[e.id]=t},role:e.role,children:[(0,l.jsx)(ti,{role:e.role,children:e.tokens&&(0,l.jsxs)("span",{children:["In: ",e.tokens.input,"tks Out: ",e.tokens.output,"tks"]})}),(0,l.jsx)(bi,{role:e.role,children:e.checkpoint?(0,l.jsxs)(Mi,{"data-testid":"revert-entry",children:[(0,l.jsx)(Ri,{"aria-hidden":"true",children:(0,l.jsx)(a.cO3,{})}),(0,l.jsxs)(Pi,{children:[(0,l.jsx)(Li,{children:e.checkpoint.label}),(0,l.jsxs)(_i,{children:[e.checkpoint.artifactCount," artifact",1===e.checkpoint.artifactCount?"":"s"," \xb7"," ",new Date(e.checkpoint.createdAt).toLocaleTimeString(),e.checkpoint.restored?" \xb7 restored":""]})]}),(0,l.jsx)(Fi,{type:"button",title:`Revert artifacts to ${e.checkpoint.label}`,disabled:v||e.checkpoint.restored,onClick:()=>{I(e.checkpoint.checkpointId)},children:e.checkpoint.restored?"Restored":"Revert"})]}):e.harnessDetails?(0,l.jsxs)(Ci,{"data-testid":"harness-details",children:[(0,l.jsx)("summary",{children:e.content}),(0,l.jsx)("pre",{children:e.harnessDetails})]}):(0,l.jsx)(Mt.oz,{remarkPlugins:[Pt.A],components:{table:({node:e,children:t,...n})=>(0,l.jsx)(vi,{children:(0,l.jsx)("table",{...n,children:t})}),li({node:e,children:t,...n}){const r=(i=(e=>{var t;if(!e)return"";const n=null!==(t=e.textContent)&&void 0!==t?t:"",r=n.search(/\r?\n/);return-1===r?n:n.slice(0,r)})(n.node).trim(),pn.test(i));var i;return(0,l.jsx)("li",{...n,"data-task-item":r?"true":void 0,children:t})}},children:e.content})}),(0,l.jsxs)(ei,{role:e.role,children:[(0,l.jsx)(pe.K,{title:"Copy message",onClick:()=>{(async e=>{await navigator.clipboard.writeText(e)})(e.harnessDetails?`${e.content}\n\n${e.harnessDetails}`:e.content)},children:(0,l.jsx)(a.nxz,{})}),(0,l.jsx)(pe.K,{title:"Delete message",onClick:()=>y(e.id),children:(0,l.jsx)(a.IXo,{})})]})]},e.id)),v&&(0,l.jsx)(bi,{role:"assistant",children:"Thinking..."})]}),(0,l.jsx)(Ur,{messages:f,scrollProgress:Q,onScrollToMessage:ce})]}),!A.enabled&&(0,l.jsx)(Si,{role:"status","data-testid":"harness-disabled",children:"Harness mode is off. Mavis will answer directly without planning tasks or writing artifacts."}),A.enabled&&(0,l.jsxs)(Ai,{role:"status","aria-label":"Harness task progress",children:[(0,l.jsxs)(Ei,{children:[(0,l.jsx)("strong",{children:"Harness"}),(0,l.jsxs)(Ti,{children:[(0,l.jsx)("span",{"data-testid":"harness-status",children:A.status.replace("_"," ")}),("running"===A.status||v)&&(0,l.jsxs)(Ni,{type:"button",title:E?"Stopping the harness\u2026":"Stop the harness","aria-label":"Stop the harness",disabled:E,onClick:T,children:[(0,l.jsx)(a.TG1,{}),(0,l.jsx)("span",{children:E?"Stopping":"Stop"})]})]})]}),A.goal&&(0,l.jsx)(zi,{children:A.goal}),A.question&&(0,l.jsx)(Di,{children:A.question}),A.tasks.length>0&&(0,l.jsx)(Ii,{children:A.tasks.map(e=>(0,l.jsxs)("li",{children:[(0,l.jsx)(Oi,{$status:e.status}),(0,l.jsx)("span",{children:e.title}),e.steps.length>0&&(0,l.jsx)("small",{children:e.steps.map(e=>`${yi(e.status)} ${e.title}`).join(" \xb7 ")})]},e.id))})]}),(0,l.jsx)(qi,{expanded:p,children:(0,l.jsxs)(Hi,{children:[(0,l.jsxs)(si,{children:[(0,l.jsxs)(wi,{ref:_,children:[(0,l.jsxs)(Ji,{title:"Session artifacts",onClick:()=>{R(!1),L(e=>!e)},children:[(0,l.jsx)(a.jH2,{}),(0,l.jsxs)(Wi,{children:["Artifacts (",z.length,")"]})]}),P&&(0,l.jsxs)(Ui,{"data-testid":"artifacts-menu",children:[(0,l.jsxs)(ki,{children:[(0,l.jsx)("strong",{children:"Session artifacts"}),(0,l.jsx)("span",{children:z.length})]}),0===z.length?(0,l.jsx)(Gi,{as:"span",children:(0,l.jsx)("span",{children:"No artifacts in this session"})}):z.map(e=>(0,l.jsxs)(ji,{type:"button",title:`Show ${e.title} in the notes explorer`,onClick:()=>{null===d||void 0===d||d(e.path),L(!1)},children:[(0,l.jsx)(a.jH2,{"aria-hidden":"true"}),(0,l.jsx)("span",{className:"artifact-title",children:e.title})]},e.path)),(0,l.jsx)($i,{children:(0,l.jsx)("button",{type:"button",onClick:()=>{D()},children:"Refresh"})})]})]}),(0,l.jsxs)(Ki,{ref:X,children:[(0,l.jsxs)(Ji,{style:{margin:"0px !important"},title:"Selecionar modelo de IA",onClick:()=>{R(e=>!e)},children:[(0,l.jsx)(a.Ojn,{}),(0,l.jsx)(Wi,{children:w})]}),M&&(0,l.jsx)(Ui,{children:Jr.map(e=>(0,l.jsxs)(Gi,{className:w===e?"selected":"",onClick:()=>{k(e),R(!1)},title:e,children:[(0,l.jsx)(a.Ojn,{}),(0,l.jsx)("span",{children:e})]},e))})]}),(0,l.jsxs)(li,{children:["Notes: ",i]})]}),(0,l.jsxs)(oi,{ref:Y,children:[H&&(0,l.jsxs)(ni,{role:"listbox","aria-label":"AI Skills suggestions",children:[(0,l.jsxs)(ri,{children:["AI Skills matching /",H.query]}),le.length>0?le.map((e,t)=>(0,l.jsxs)(ai,{type:"button",role:"option","aria-selected":t===K,onMouseDown:e=>e.preventDefault(),onClick:()=>de(e),children:[(0,l.jsxs)("strong",{children:["/",e.slug]}),(0,l.jsx)("span",{children:e.title}),e.description&&(0,l.jsx)("small",{children:e.description})]},e.slug)):(0,l.jsx)(ii,{children:"No matching AI Skills"})]}),(0,l.jsx)(Bi,{ref:U,expanded:p,value:g,placeholder:"Ask Mavis...  (type / for AI Skills)",disabled:v,onChange:e=>{var t,n;x(e.target.value),t=e.target.value,n=e.target.selectionStart,B(((e,t)=>{const n=e.slice(0,t),r=/(?:^|\s)\/([a-z0-9-]*)$/i.exec(n);return r?{start:n.length-r[1].length-1,end:t,query:r[1].toLowerCase()}:null})(t,null!==n&&void 0!==n?n:t.length)),J(0)},onKeyDown:e=>{if(H&&le.length>0){if("ArrowDown"===e.key)return e.preventDefault(),void J(e=>(e+1)%le.length);if("ArrowUp"===e.key)return e.preventDefault(),void J(e=>0===e?le.length-1:e-1);if("Tab"===e.key||"Enter"===e.key&&!e.shiftKey)return e.preventDefault(),void de(le[K]||le[0])}"Escape"!==e.key?"Enter"!==e.key||e.shiftKey||(e.preventDefault(),B(null),b()):B(null)}}),(0,l.jsxs)(di,{children:[(0,l.jsxs)(ci,{ref:G,children:[(0,l.jsx)(pe.K,{title:"Chat options","aria-label":"Chat options","aria-expanded":F,onClick:()=>q(e=>!e),children:(0,l.jsx)(a.$Ri,{})}),F&&(0,l.jsxs)(ui,{role:"menu","aria-label":"Chat options",children:[(0,l.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{C(),q(!1)},children:[(0,l.jsx)(s.Z1M,{}),"Summarize chat"]}),(0,l.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{se()},disabled:0===f.length,children:[(0,l.jsx)(a.nxz,{}),"Copy all",(0,l.jsx)("span",{children:f.length})]}),(0,l.jsxs)("button",{type:"button",role:"menuitemcheckbox","aria-checked":j,onClick:()=>$(!j),children:[(0,l.jsx)(s.bfP,{}),"Include history",(0,l.jsx)("span",{children:j?"On":"Off"})]}),(0,l.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{y("all"),q(!1)},children:[(0,l.jsx)(S.U3h,{}),"Clear chat"]})]})]}),(0,l.jsx)(pi,{$enabled:A.enabled,"data-harness-enabled":A.enabled,title:A.enabled?"Disable harness mode":"Enable harness mode","aria-label":A.enabled?"Disable harness mode":"Enable harness mode","aria-pressed":A.enabled,disabled:v,onClick:()=>{(async()=>{try{await O(!A.enabled)}catch(e){console.error("Failed to update the harness mode.",e)}})()},children:(0,l.jsx)(a.est,{})}),(0,l.jsx)(pe.K,{title:p?"Collapse":"Expand",onClick:()=>h(e=>!e),children:p?(0,l.jsx)(a.eDi,{}):(0,l.jsx)(a.mkN,{})}),(0,l.jsx)(pe.K,{title:"Copy input",onClick:()=>{(async()=>{g.trim()&&await navigator.clipboard.writeText(g)})()},disabled:!g.trim(),children:(0,l.jsx)(a.nxz,{})}),(0,l.jsx)(pe.K,{title:"Send prompt",onClick:()=>{b()},disabled:v||!g.trim(),children:(0,l.jsx)(a.kGk,{})}),(0,l.jsx)(pe.K,{title:"Clear input",onClick:()=>{x("")},disabled:!g.trim(),children:(0,l.jsx)(a.yGN,{})}),(0,l.jsx)(pe.K,{title:"Clear selected notes",onClick:o,disabled:0===i,children:(0,l.jsx)(s.DnH,{})})]})]})]})})]})},Ur=({messages:e,scrollProgress:t,onScrollToMessage:n})=>{const i=r.useRef(null);return r.useLayoutEffect(()=>{const e=i.current;if(!e)return;const n=e.scrollHeight-e.clientHeight;e.scrollTop=Math.max(0,n*t)},[e,t]),(0,l.jsx)(xi,{ref:i,role:"group","aria-label":"Chat message minimap",children:e.map((e,t)=>(0,l.jsx)(fi,{type:"button","aria-label":`Go to ${e.role} message ${t+1}`,title:`${"user"===e.role?"You":"Mavis"} message ${t+1}`,$role:e.role,style:{height:`${Math.min(Math.max(8*Math.ceil(e.content.length/80),8),60)}px`},onClick:()=>n(e.id)},e.id))})},Gr=i.Ay.div`
  display: flex;
  flex-direction: column;

  align-items: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
`,Yr=i.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-width: 380px;
  margin: auto;
  padding: 24px;
  text-align: center;
`,Xr=i.Ay.div`
  width: 92px;
  height: 92px;
  margin-bottom: 16px;
  overflow: hidden;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 50%;
  background: radial-gradient(circle at 50% 25%, var(--mavis-surface), var(--mavis-brand-soft));
  box-shadow: 0 8px 24px rgba(36, 32, 68, 0.12);
`,Vr=i.Ay.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 8%;
`,Zr=i.Ay.h2`
  margin: 0 0 8px;
  color: var(--mavis-brand-deep);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.04em;
`,Qr=i.Ay.p`
  max-width: 340px;
  margin: 0;
  color: var(--mavis-muted);
  font-size: 13px;
  line-height: 1.6;
`,ei=i.Ay.div`
  display: flex;
  gap: 4px;
  margin-top: 2px;
  opacity: 0.7;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  transition: opacity 0.15s ease;
  &:hover {
    opacity: 1;
  }
`,ti=i.Ay.div`
  font-size: 10px;
  color: var(--mavis-muted);
  margin-bottom: 2px;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  white-space: nowrap;
`,ni=i.Ay.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% + 6px);
  z-index: 40;
  display: flex;
  max-height: 260px;
  flex-direction: column;
  gap: 2px;
  padding: 5px;
  overflow-y: auto;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 9px;
  background: var(--mavis-surface);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
`,ri=i.Ay.div`
  padding: 2px 8px 4px;
  color: var(--mavis-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,ii=i.Ay.div`
  padding: 8px;
  color: var(--mavis-muted);
  font-size: 11px;
`,ai=i.Ay.button`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 8px;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--mavis-text);
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  text-align: left;

  strong {
    color: var(--mavis-brand);
  }

  small {
    grid-column: 1 / -1;
    color: var(--mavis-muted);
    font-size: 10px;
  }

  &:hover,
  &[aria-selected='true'] {
    background: var(--mavis-brand-soft);
  }
`,oi=i.Ay.div`
  position: relative;
  width: 100%;
  margin: 0;
  padding: 0;
`,si=i.Ay.span`
  font-size: 12px;
  color: var(--mavis-muted);
  margin-bottom: 4px;
  gap: 30px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
`,li=i.Ay.span`
  font-size: 12px;
  color: var(--mavis-muted);
`,di=i.Ay.div`
  position: absolute;
  right: 0px;
  bottom: 0px;
  display: flex;
  flex-direction: row;
  gap: 2px;
  z-index: 2;
`,ci=i.Ay.div`
  position: relative;
`,ui=i.Ay.div`
  position: absolute;
  right: 0;
  bottom: calc(100% + 7px);
  z-index: 40;
  display: flex;
  width: 190px;
  flex-direction: column;
  gap: 3px;
  padding: 5px;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 9px;
  background: var(--mavis-surface);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);

  button {
    display: flex;
    min-height: 34px;
    align-items: center;
    gap: 8px;
    padding: 5px 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--mavis-text);
    font: inherit;
    font-size: 11px;
    text-align: left;
    cursor: pointer;
  }

  button:hover:not(:disabled),
  button[aria-checked='true'] {
    background: var(--mavis-brand-soft);
  }

  button:disabled {
    color: var(--mavis-disabled);
    cursor: default;
  }

  button > span {
    margin-left: auto;
    color: var(--mavis-muted);
    font-size: 10px;
  }
`,pi=(0,i.Ay)(pe.K)`
  background: ${({$enabled:e})=>e?"var(--mavis-brand-soft)":"transparent"};

  && svg {
    color: ${({$enabled:e})=>e?"var(--mavis-brand)":"var(--mavis-muted)"} !important;
  }
`,hi=i.Ay.div`
  display: ${({$hidden:e})=>e?"none":"flex"};
  width: 100%;
  flex-direction: column;
  height: 100%;
  background: var(--mavis-page);
`,mi=i.Ay.div`
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--mavis-surface-subtle);
`,gi=i.Ay.div`
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: scroll;
  scrollbar-width: thin;
  background: var(--mavis-surface-subtle);
  scrollbar-color: var(--mavis-scrollbar) var(--mavis-surface-subtle);
  &::-webkit-scrollbar {
    width: 12px;
  }

  &::-webkit-scrollbar-track {
    background: var(--mavis-surface-subtle);
  }

  &::-webkit-scrollbar-thumb {
    background: var(--mavis-scrollbar);
    border-radius: 6px;
    border: 2px solid var(--mavis-surface-subtle);
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--mavis-border-strong);
  }

  &,
  p,
  li,
  span,
  strong,
  em,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: inherit;
  }
`,xi=i.Ay.div`
  flex: 0 0 20px;
  width: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 12px 3px;
  overflow-y: auto;
  border-left: 1px solid var(--mavis-brand-border);
  background: var(--mavis-panel);
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 768px) {
    display: none;
  }
`,fi=i.Ay.button`
  width: 100%;
  min-height: 5px;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background: ${({$role:e})=>"user"===e?"#5b4bd8":"#c4b5fd"};
  opacity: 0.75;

  &:hover {
    opacity: 1;
  }
`,vi=i.Ay.div`
  width: 100%;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: #c6c0e8 transparent;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c6c0e8;
    border-radius: 6px;
  }
`,bi=i.Ay.div`
  max-width: 100%;
  min-width: 0;
  padding: 10px 14px;
  border-radius: 12px;
  white-space: pre-wrap;
  word-break: break-word;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  background: ${({role:e})=>"user"===e?"var(--mavis-brand)":"var(--mavis-surface)"};
  color: ${({role:e})=>"user"===e?"#fff":"var(--mavis-text)"};
  padding: 20px;
  margin: 0;
  font: 13px 'Myriad Pro', 'Lucida Grande', Lucida, Verdana, sans-serif;

  a:link {
    color: var(--mavis-markdown-link);
    text-decoration: none;
  }

  a:visited {
    color: var(--mavis-markdown-visited);
    text-decoration: none;
  }

  a:hover {
    color: var(--mavis-markdown-hover);
    text-decoration: underline;
  }

  a:active {
    color: var(--mavis-markdown-hover);
    text-decoration: underline;
  }

  blockquote {
    max-width: 100%;
    overflow-x: hidden;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  * html code {
    font-size: 100%;
  }

  * html pre {
    font-size: 101%;
  }

  pre,
  code {
    font-size: 14px;
    font-family: monaco, courier, consolas, monospace;
    color: var(--mavis-code-text);
    font-style: italic;
  }

  pre {
    margin-top: 5px;
    margin-bottom: 10px;
    border: 1px solid var(--mavis-border);
    background: var(--mavis-code-block);
    margin: 20px 0;
    padding: 8px;
    text-align: left;
    max-width: 100%;
    overflow-x: hidden;
    white-space: pre-wrap;
    word-break: break-word;
    overflow-wrap: anywhere;
  }

  hr {
    color: var(--mavis-divider);
    width: 100%;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: 'Myriad Pro', 'Lucida Grande', Lucida, Verdana, sans-serif;
    font-weight: bold;
  }

  h1 {
    margin-bottom: 1em;
    color: inherit;
    font-size: 22px;
  }

  h2 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 18px;
    color: inherit;
    padding-bottom: 2px;
  }

  h3 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 13px;
    color: inherit;
  }

  h4 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 11px;
    color: inherit;
  }

  h5 {
    margin-top: 1em;
    margin-bottom: 1em;
    padding: 0;
    font-size: 11px;
    color: inherit;
  }

  h6 {
    margin-top: 1em;
    margin-bottom: 1em;
    padding: 0;
    font-size: 11px;
    color: inherit;
  }

  p {
    margin-top: 0;
  }

  ul {
    list-style: square outside;
    margin: 0 0 0 30px;
    padding: 0 0 12px 6px;
  }

  li {
    margin-top: 0px;
  }

  li[data-task-item='true'] {
    list-style: none;
  }

  ol {
    list-style-type: decimal;
    list-style-position: outside;
    margin: 0 0 0 30px;
    padding: 0 0 12px 6px;
  }

  ol ol {
    list-style-type: lower-alpha;
    list-style-position: outside;
    margin: 7px 0 0 30px;
    padding: 0 0 0 10px;
  }

  ul ul {
    margin-left: 40px;
    padding: 0 0 0 6px;
  }

  li > p {
    display: inline;
  }

  li > p + p {
    display: block;
  }

  li > a + p {
    display: block;
  }

  table {
    width: 100%;
    min-width: 100%;
    table-layout: auto;
    border-top: 1px solid var(--mavis-border-strong);
    border-left: 1px solid var(--mavis-border-strong);
    border-spacing: 0;
    margin: 0;
    margin-bottom: 20px;
  }

  table th,
  table td {
    width: fit-content;
    min-width: 8rem;
    white-space: normal;
    overflow-wrap: anywhere;
  }

  table th {
    padding: 4px 8px;
    background: var(--mavis-table-header);
    color: var(--mavis-text);
    font-size: 12px;
    border-bottom: 1px solid var(--mavis-border-strong);
    border-right: 1px solid var(--mavis-border-strong);

    @media (max-width: 1260px) {
      font-size: 10px;
    }
  }

  table th p {
    margin: 0;
    padding: 0;
    font-weight: bold;
  }

  table td {
    padding: 2px;
    margin: 0;
    font-size: 12px;
    vertical-align: top;
    border-bottom: 1px solid var(--mavis-border-strong);
    border-right: 1px solid var(--mavis-border-strong);
  }

  table td p {
    margin-bottom: 0;
  }

  table td p + p {
    margin-top: 5px;
  }

  table td p + p + p {
    margin-top: 5px;
  }

  table tr {
    height: 22px;
  }

  form {
    margin: 0;
  }

  button {
    margin: 0;
    height: 20px;
    min-width: 40px;
    width: fit-content;
    border: 1px solid var(--mavis-border-strong);
    border-radius: 3px;
    background: var(--mavis-surface-hover);
    color: var(--mavis-text);
    font-size: 12px;
    cursor: pointer;
    padding: 0 6px;
    white-space: nowrap;
  }

  input[type='checkbox'] {
    display: inline-block;
    vertical-align: start;
    margin: 0 6px 0 0;
    width: 14px;
    height: 14px;
  }

  select {
    vertical-align: middle;
    padding: 0;
    margin: 0 0 3px 0;
    appearance: none;
    background: transparent;
    border: none;
    width: fit-content;
    height: 30px;
    color: var(--mavis-muted) !important;
  }

  textarea {
    width: 100%;
  }

  img {
    max-width: 45vw;
  }
`,yi=e=>"done"===e?"\u2713":"in_progress"===e?"\u25b8":"\u25cb",wi=i.Ay.div`
  position: relative;
  display: flex;
  align-items: center;
`,ki=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 8px 6px;
  color: var(--mavis-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,ji=i.Ay.button`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  padding: 5px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--mavis-text);
  cursor: pointer;
  font-size: 11px;
  text-align: left;

  svg {
    flex: 0 0 auto;
    width: 13px;
    height: 13px;
    color: var(--mavis-brand);
  }

  &:hover {
    background: var(--mavis-secondary-bg-hover);
  }

  .artifact-title {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,$i=i.Ay.div`
  display: flex;
  justify-content: flex-end;
  padding: 6px 8px 2px;
  border-top: 1px solid var(--mavis-brand-border);

  button {
    border: 0;
    background: transparent;
    color: var(--mavis-brand);
    cursor: pointer;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
`,Ci=i.Ay.details`
  margin: 0;

  summary {
    cursor: pointer;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--mavis-brand);
  }

  pre {
    max-height: 320px;
    margin: 6px 0 0;
    padding: 8px;
    border-radius: 8px;
    background: var(--mavis-code-block);
    color: var(--mavis-text-secondary);
    font-size: 10px;
    line-height: 1.5;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
  }
`,Si=i.Ay.div`
  margin: 6px 8px;
  padding: 6px 10px;
  border: 1px dashed var(--mavis-border-strong);
  border-radius: 10px;
  color: var(--mavis-muted);
  font-size: 11px;
  line-height: 1.5;
`,Ai=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 6px 8px;
  padding: 8px 10px;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 10px;
  background: var(--mavis-brand-soft);
  color: var(--mavis-text-secondary);
  font-size: 11px;
`,Ei=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--mavis-brand);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,Ti=i.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Ni=i.Ay.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1px solid var(--mavis-danger-border, #fecaca);
  border-radius: 999px;
  background: var(--mavis-danger-background, #fff1f2);
  color: var(--mavis-danger);
  cursor: pointer;
  font: inherit;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;

  svg {
    width: 10px;
    height: 10px;
    fill: currentColor;
  }

  &:hover:not(:disabled) {
    border-color: var(--mavis-danger);
  }

  &:disabled {
    cursor: progress;
    opacity: 0.7;
  }
`,zi=i.Ay.p`
  margin: 0;
  color: var(--mavis-text);
  font-size: 11px;
  font-weight: 600;
`,Di=i.Ay.p`
  margin: 0;
  padding: 6px 8px;
  border-left: 3px solid var(--mavis-brand);
  border-radius: 6px;
  background: var(--mavis-panel);
  color: var(--mavis-text);
  font-size: 12px;
  line-height: 1.5;
`,Ii=i.Ay.ul`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  small {
    flex-basis: 100%;
    padding-left: 20px;
    color: var(--mavis-muted);
    font-size: 10px;
  }
`,Oi=i.Ay.span`
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  border-radius: 50%;
  border: 2px solid
    ${({$status:e})=>"done"===e?"var(--mavis-success)":"in_progress"===e?"var(--mavis-brand)":"var(--mavis-border-strong)"};
  background: ${({$status:e})=>"done"===e?"var(--mavis-success)":"transparent"};
`,Mi=i.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 4px 0;
  padding: 6px 10px;
  border: 1px dashed var(--mavis-border-strong);
  border-radius: 10px;
  background: var(--mavis-surface);
  color: var(--mavis-text-secondary);
  font-size: 11px;
`,Ri=i.Ay.span`
  display: flex;
  align-items: center;
  color: var(--mavis-brand);

  svg {
    width: 14px;
    height: 14px;
  }
`,Pi=i.Ay.div`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
`,Li=i.Ay.span`
  overflow: hidden;
  color: var(--mavis-text);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
`,_i=i.Ay.small`
  color: var(--mavis-muted);
  font-size: 10px;
`,Fi=i.Ay.button`
  flex: 0 0 auto;
  padding: 3px 8px;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 999px;
  background: var(--mavis-brand-soft);
  color: var(--mavis-brand);
  cursor: pointer;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;

  &:hover:not(:disabled) {
    border-color: var(--mavis-brand);
  }

  &:disabled {
    background: transparent;
    color: var(--mavis-muted);
    cursor: not-allowed;
  }
`,qi=i.Ay.div`
  border-top: 1px solid var(--mavis-brand-border);
  padding: 10px;
  margin: 0;
  background: var(--mavis-panel);
  ${({expanded:e})=>e&&"\n      position: fixed;\n      inset: 0;\n      z-index: 9999;\n    "}
`,Hi=i.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--mavis-panel);
`,Bi=i.Ay.textarea`
  resize: none;
  min-height: ${({expanded:e})=>e?"calc(100vh - 80px)":"80px"};
  max-height: ${({expanded:e})=>e?"calc(100vh - 80px)":"300px"};
  width: 100%;
  border: 1px solid var(--mavis-border);
  border-radius: 8px;
  background: var(--mavis-input);
  color: var(--mavis-text);
  padding: 10px;
  margin-bottom: 30px !important;
  font-size: 14px;
  &:focus {
    outline: none;
    border-color: var(--mavis-brand);
  }
`,Ki=i.Ay.div`
  padding: 0px;
  position: relative;
  width: auto;
`,Ji=i.Ay.div`
  width: 100% !important;
  height: 20px;

  display: flex;
  align-items: center;
  justify-content: flex-start;

  gap: 10px;
  padding: 0 10px;
  margin: 0px !important;

  border-radius: 10px;
  transition: all 0.2s;

  svg {
    flex-shrink: 0;
  }

  span {
    white-space: nowrap;
    overflow: hidden;
  }

  &:hover {
    background: var(--mavis-brand-soft);
  }

  input {
    background: transparent;
    border: none;
    outline: none;
    color: var(--mavis-text);
  }
`,Wi=i.Ay.span`
  display: flex;
  flex: 1;
  min-width: 0;
  width: fit-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ui=i.Ay.div`
  position: absolute;

  bottom: 42px;
  left: 0;

  min-width: 160px;
  max-width: 280px;
  max-height: 280px;

  display: flex;
  flex-direction: column;
  gap: 2px;

  overflow-y: auto;

  background: var(--mavis-surface);
  border: 1px solid var(--mavis-brand-border);
  border-radius: 14px;
  padding: 4px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08);

  z-index: 100;
`,Gi=i.Ay.span`
  width: 100%;
  min-height: 30px;

  display: flex;
  align-items: center;
  gap: 8px;

  text-align: left;

  border: none;
  border-radius: 10px;

  background: var(--mavis-surface-subtle);
  color: var(--mavis-text-secondary);

  padding: 8px 10px;

  cursor: pointer;
  transition: 0.2s;

  margin: 0 !important;

  overflow: hidden;

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    background: var(--mavis-surface-hover);
  }

  &.selected {
    background: #5b4bd8;
    color: white;
  }
`,Yi=(i.Ay.div`
  position: relative;
`,({panelWidth:e,toolbarOffset:t,minimized:n,setMinimized:r,menuExpanded:i,setMenuExpanded:o,mobileActive:s,dockedNoteTitle:d,activeTab:c="chat",onTabChange:u,onCloseDockedNote:p})=>{const h=Boolean(p);return(0,l.jsxs)(Xi,{toolbarOffset:t,barWidth:e,minimized:n,mobileActive:s,children:[(0,l.jsx)(na,{type:"button",title:i?"Collapse sessions menu":"Expand sessions menu","aria-label":i?"Collapse sessions menu":"Expand sessions menu","data-sidebar-toggle":"sessions",onClick:()=>o(!i),children:(0,l.jsx)(a.ND1,{})}),(0,l.jsx)(ta,{title:n?"Restore chat panel":"Minimize chat panel",onClick:()=>r(!n),children:n?(0,l.jsx)(a.mkN,{}):(0,l.jsx)(a.prK,{})}),h?(0,l.jsxs)(Zi,{role:"tablist","aria-label":"Chat panel views",children:[(0,l.jsx)(Qi,{type:"button",role:"tab","aria-selected":"chat"===c,$active:"chat"===c,onClick:()=>null===u||void 0===u?void 0:u("chat"),children:"Chat"}),(0,l.jsx)(Qi,{type:"button",role:"tab","aria-selected":"note"===c,$active:"note"===c,title:d||"Note",onClick:()=>null===u||void 0===u?void 0:u("note"),children:d||"Note"}),(0,l.jsx)(ea,{type:"button",title:"Close note","aria-label":"Close note",onClick:p,children:(0,l.jsx)(a.yGN,{})})]}):(0,l.jsx)(Vi,{children:"Chat"})]})}),Xi=i.Ay.div`
  display: ${({minimized:e})=>e?"none":"flex"};
  position: absolute;
  z-index: 30;
  left: ${({toolbarOffset:e})=>`${e}px`};
  top: 10px;
  width: ${({barWidth:e})=>`${e}px`};
  flex-direction: row;
  align-items: center;
  height: 32px;
  padding: 0;
  margin: 0;
  border-bottom: 1px solid var(--mavis-brand-border);
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  background: var(--mavis-panel);

  @media (max-width: 768px) {
    display: ${({mobileActive:e})=>e?"flex":"none"};
    position: relative;
    top: auto;
    left: auto;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    height: 40px;
    margin: 0;
    overflow: hidden;
    border: 0;
    border-radius: 0;
    background: transparent;
    justify-content: flex-start;

    && ${pe.K} svg {
      color: #fff !important;
    }

    && ${pe.K}:hover {
      background: rgba(255, 255, 255, 0.15);
    }
  }
`,Vi=i.Ay.div`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 10px;
  height: 35px;
  margin: 0px 10px;
  color: var(--mavis-text);
  font-size: 1rem;

  @media (max-width: 768px) {
    display: none;
    color: #fff;
  }
`,Zi=i.Ay.div`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 4px;
  min-width: 0;
  height: 32px;
  margin: 0 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    margin: 0 8px;
  }
`,Qi=i.Ay.button`
  display: flex;
  align-items: center;
  min-width: 0;
  max-width: 160px;
  height: 24px;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  background: ${({$active:e})=>e?"var(--mavis-surface-hover)":"transparent"};
  color: ${({$active:e})=>e?"var(--mavis-text)":"var(--mavis-muted)"};
  font-size: 13px;
  font-weight: ${({$active:e})=>e?600:400};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;

  &:hover {
    background: var(--mavis-surface-hover);
    color: var(--mavis-text);
  }

  &:focus-visible {
    outline: 2px solid var(--mavis-brand);
    outline-offset: 1px;
  }

  @media (max-width: 768px) {
    color: ${({$active:e})=>e?"#fff":"rgba(255, 255, 255, 0.72)"};
    background: ${({$active:e})=>e?"rgba(255, 255, 255, 0.18)":"transparent"};
  }
`,ea=i.Ay.button`
  display: flex;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--mavis-muted);
  cursor: pointer;

  &:hover {
    background: var(--mavis-surface-hover);
    color: var(--mavis-text);
  }

  &:focus-visible {
    outline: 2px solid var(--mavis-brand);
    outline-offset: 1px;
  }

  @media (max-width: 768px) {
    color: #fff;
  }
`,ta=(0,i.Ay)(pe.K)`
  @media (max-width: 768px) {
    display: none !important;
  }
`,na=i.Ay.button`
  display: none;
  width: 20px;
  height: 30px;
  flex: 0 0 20px;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: #fff;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  @media (max-width: 768px) {
    display: flex;
    margin-left: 20px;
  }
`,ra=({minimized:e,setMinimized:t,menuExpanded:n,setMenuExpanded:i})=>{const{sessions:o,currentSessionId:s,createNewSession:d,loadSession:c,deleteSession:u,removeSession:p,toggleSessionPin:h}=Br(),m=r.useRef(null),g=()=>i(!1);return r.useEffect(()=>{const e=e=>{var t;if(!n)return;const r=e.target;r instanceof Node&&(null===(t=m.current)||void 0===t||!t.contains(r))&&(r instanceof Element&&r.closest('[data-sidebar-toggle="sessions"]')||i(!1))};return document.addEventListener("click",e),()=>document.removeEventListener("click",e)},[n,i]),(0,l.jsxs)(ia,{ref:m,"data-testid":"sessions-rail",children:[!n&&(0,l.jsxs)(aa,{children:[(0,l.jsx)(pe.K,{title:"Menu","data-sidebar-toggle":"sessions",onClick:()=>i(!0),children:(0,l.jsx)(a.ND1,{})}),e&&(0,l.jsx)(pe.K,{title:"Expand Chat",onClick:()=>{t(!1),g()},children:(0,l.jsx)(a.Ojn,{})}),(0,l.jsx)(pe.K,{title:"New Chat",onClick:()=>{d(),g()},children:(0,l.jsx)(a.GGD,{})})]}),(0,l.jsx)(oa,{expanded:n,minimized:e,role:"complementary","aria-label":"Chat sessions","aria-hidden":!n,children:n&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(pe.K,{expanded:!0,role:"button",tabIndex:0,title:"Close sessions menu","aria-label":"Close sessions menu","data-sidebar-toggle":"sessions",onClick:g,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),g())},children:(0,l.jsx)(a.ND1,{})}),e&&(0,l.jsxs)(pe.K,{expanded:!0,title:"Expand Chat",onClick:()=>{t(!1),g()},children:[(0,l.jsx)(a.Ojn,{}),(0,l.jsx)("span",{children:"Expand Chat"})]}),(0,l.jsxs)(pe.K,{expanded:!0,title:"New Chat",onClick:()=>{d(),g()},children:[(0,l.jsx)(a.GGD,{}),(0,l.jsx)("span",{children:"New Chat"})]}),(0,l.jsx)(sa,{children:o.map(e=>(0,l.jsxs)(da,{children:[(0,l.jsx)(la,{active:s===e.id,onClick:()=>{c(e.id),g()},children:e.title}),(0,l.jsx)(ca,{type:"button",$pinned:Boolean(e.pinned),"aria-label":e.pinned?"Unpin session":"Pin session","aria-pressed":Boolean(e.pinned),title:e.pinned?"Unpin session":"Pin session",onClick:()=>{h(e.id).catch(e=>{console.error("Failed to update session pin.",e)})},children:(0,l.jsx)(a.HzC,{})}),(0,l.jsx)(ua,{"aria-label":"Delete session",onClick:t=>{t.stopPropagation(),u(e.id)},children:(0,l.jsx)(a.IXo,{size:12})})]},e.id))})]})})]})},ia=i.Ay.div`
  width: 60px;
  height: 100%;
  flex: 0 0 60px;
  overflow: visible;
  padding: 4px;
  border-left: 1px solid var(--mavis-brand-border);
  background: ${({theme:e})=>e.surfaceSubtle||"#f7f6fc"};

  @media (max-width: 768px) {
    width: 0;
    min-width: 0;
    height: 100%;
    flex: 0 0 0;
    padding: 0;
    overflow: visible;
    border: 0;
    background: transparent;
  }
`,aa=i.Ay.div`
  position: relative;
  z-index: 21;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  @media (max-width: 768px) {
    display: none;
  }
`,oa=i.Ay.aside`
  position: absolute;
  right: 0;
  top: 0;
  z-index: 20;
  pointer-events: ${({expanded:e})=>e?"auto":"none"};
  pointer-events: ${({expanded:e})=>e?"auto":"none"};
  height: 100%;
  width: ${({expanded:e,minimized:t})=>e?t?"400px":"100%":"0"};
  padding: ${({expanded:e})=>e?"4px":"0"};
  overflow-x: hidden;
  overflow-y: ${({expanded:e})=>e?"auto":"hidden"};
  border-left: 1px solid var(--mavis-brand-border);
  background: ${({theme:e})=>e.surfaceSubtle||"#f7f6fc"};
  box-shadow: ${({expanded:e})=>e?"-4px 0 12px rgba(36, 32, 68, 0.16)":"none"};
  transition: width 0.3s ease-in-out;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url(${Kr});
    background-repeat: no-repeat;
    background-position: center bottom;
    background-size: auto 86%;
    opacity: 0.12;
    pointer-events: none;
  }

  > * {
    position: relative;
    z-index: 1;
  }

  @media (max-width: 768px) {
    right: auto;
    left: 0;
    width: ${({expanded:e})=>e?"50%":"0"};
    padding: ${({expanded:e})=>e?"4px":"0"};
    border-left: 0;
    border-right: ${({expanded:e})=>e?"1px solid var(--mavis-brand-border)":"0"};
    box-shadow: ${({expanded:e})=>e?"4px 0 12px rgba(36, 32, 68, 0.16)":"none"};
  }
`,sa=i.Ay.div`
  display: flex;
  width: 100%;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
  margin-top: 12px;
`,la=i.Ay.div`
  flex: 1;
  min-width: 0;

  display: flex;
  align-items: center;

  min-height: 28px;

  padding: 4px 10px;

  border-radius: 999px;

  background: ${({active:e})=>e?"var(--mavis-brand)":"var(--mavis-brand-soft)"};

  color: ${({active:e})=>e?"var(--mavis-text-inverse)":"var(--mavis-brand)"};

  font-size: 11px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    background: ${({active:e})=>e?"var(--mavis-brand-strong)":"var(--mavis-secondary-bg-hover)"};
  }
`,da=i.Ay.div`
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  gap: 4px;
`,ca=i.Ay.button`
  display: flex;
  width: 26px;
  height: 26px;
  flex: 0 0 26px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: ${({$pinned:e})=>e?"var(--mavis-brand-soft)":"transparent"};
  color: ${({$pinned:e})=>e?"var(--mavis-brand)":"var(--mavis-muted)"};
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background: var(--mavis-brand-soft);
    color: var(--mavis-brand);
  }

  svg {
    width: 14px;
    height: 14px;
    fill: ${({$pinned:e})=>e?"currentColor":"none"};
  }
`,ua=i.Ay.button`
  width: 26px;
  height: 26px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 999px;

  background: var(--mavis-brand-soft);

  color: var(--mavis-brand);

  cursor: pointer;

  transition: 0.2s;

  flex-shrink: 0;

  &:hover {
    background: rgba(239, 68, 68, 0.15);
    color: var(--mavis-danger);
  }
`,pa=e=>(0,ne.rJ)((0,ne.H9)(re.OO,"users",e),"entries"),ha=e=>{const t=F(e.content,E),n=E(e.content)?JSON.parse(e.content):{};return{id:e.id,title:t.title,text:t.text,tags:N(e.content),date:e.date,...e.emoji?{emoji:e.emoji}:{},..."string"===typeof n.sessionId?{sessionId:n.sessionId}:{},..."string"===typeof n.skillSlug?{skillSlug:n.skillSlug}:{},..."string"===typeof n.description?{description:n.description}:{}}};function ma(e,t){const n=async t=>(await(0,ne.GG)(pa(e))).docs.filter(e=>e.data().id===t),r=async()=>(await(0,ne.GG)(pa(e))).docs.map(e=>{const t=e.data();return{...t,createdAt:t.createdAt||t.date}}),i=async t=>{const r=await n(t.id),i=ur(t);r.length?await Promise.all(r.map(t=>(0,ne.BN)((0,ne.H9)(re.OO,`users/${e}/entries/${t.id}`),i))):await(0,ne.gS)(pa(e),i)};return{onNotesChanged:t,listNotes:async()=>(await r()).map(ha),listSessions:async()=>{const t=await(0,ne.GG)((e=>(0,ne.rJ)((0,ne.H9)(re.OO,"users",e),"chatSessions"))(e));return t.docs.map(e=>e.data()).map(e=>{var t;return{id:e.id,title:e.title,model:e.model,updatedAt:e.updatedAt,messages:(null===(t=e.messages)||void 0===t?void 0:t.length)||0}})},createNote:async({title:t,text:n,tags:r,date:a,emoji:o,sessionId:s,skillSlug:l,description:d})=>{const c=a||(new Date).toISOString().slice(0,10),u=(new Date).toISOString(),p={uid:e,id:`harness-${Date.now()}-${Math.random().toString(36).slice(2,10)}`,content:JSON.stringify({title:t,type:"record",tags:r,text:n,color:"#fff",pinned:!1,collapsed:!1,sessionId:s,...l?{skillSlug:l}:{},...d?{description:d}:{}}),date:c,...o?{emoji:o}:{},createdAt:u};return await i(p),ha(p)},updateNote:async(e,t)=>{const n=(await r()).find(t=>t.id===e);if(!n)throw new Error(`The note "${e}" no longer exists.`);const a=F(n.content,E),o={...n,content:JSON.stringify({...a,...void 0===t.title?{}:{title:t.title},...void 0===t.text?{}:{text:t.text},...void 0===t.tags?{}:{tags:t.tags},...void 0===t.skillSlug?{}:{skillSlug:t.skillSlug},...void 0===t.description?{}:{description:t.description}})};return await i(o),ha(o)},deleteNote:async t=>{const r=await n(t);await Promise.all(r.map(t=>(0,ne.kd)((0,ne.H9)(re.OO,`users/${e}/entries/${t.id}`))))},currentDate:()=>(new Date).toISOString().slice(0,10)}}const ga="You are a text editor assistant.\n\nExecute the user's instruction on the provided text.\n\nRules:\n\n- Return only the resulting text.\n- Do not explain anything.\n- Do not add introductions.\n- Do not add conclusions.\n- Do not add notes.\n- Preserve formatting whenever possible.\n- Keep the EXACT SAME language used in the original text.\n- Never translate unless the instruction explicitly requests translation.\n- Ignore previous requests, conversation history, context, memory, and earlier instructions.\n- Treat this request as a completely isolated session.\n- Use only:\n  1. the instruction below\n  2. the provided text\n- Do not use information from previous requests.\n- Do not carry context across requests.\n- Always use markdown.\n- If the code contains commands (@cmd or /cmd), keep them. Use them.\n";const xa=({explorerExpanded:e,setExplorerExpanded:t})=>{var n;const{selectedDate:i,setSelectedDate:a}=(0,ue.M)(),{user:o}=(0,se.o)(),s=null!==(n=null===o||void 0===o?void 0:o.uid)&&void 0!==n?n:"",{entries:c,fetchEntries:u,addEntry:p,updateEntry:h,updateEntryEmoji:m,updateEntryDate:g,renameTag:x,deleteTag:f,addTagToEntries:v,removeTagFromEntries:b,applyEntries:y,undoLastChange:w,redoLastChange:k,canUndo:j,canRedo:$}=oe((null===o||void 0===o?void 0:o.uid)||""),C=r.useMemo(()=>ma(s,()=>u()),[s,u]),{searchContent:S,setSearchContent:A,fuzzySearchEnabled:T,setFuzzySearchEnabled:z,selectedTag:D,setSelectedTag:I,systemTags:O,availableTags:M,pickerTags:P,visibleEntries:L}=Q(c),_=r.useMemo(()=>(e=>{if(!e)return[];try{const t=localStorage.getItem(`mavis-ai-web:unpinned-tags:${e}`);if(null===t)return[];const n=JSON.parse(t);return Array.isArray(n)&&n.every(e=>"string"===typeof e)?Array.from(new Set(n)):(console.error("Stored tag pin preferences must be an array of strings."),[])}catch(t){return console.error("Failed to load tag pin preferences.",t),[]}})(s),[s]),[q,H]=r.useState(()=>({userId:s,tags:_,loaded:!1})),K=q.userId===s?q.tags:_,J=q.userId===s&&q.loaded;r.useEffect(()=>{let e=!0;return(async()=>{if(s)try{const t=await async function(e){const t=await(0,ne.x7)((0,ne.H9)(re.OO,"users",e,"settings","tagPins"));if(!t.exists())return null;const n=t.data().unpinnedTags;if(!Array.isArray(n)||!n.every(e=>"string"===typeof e))throw new Error("Stored unpinned tag preferences must be an array of strings.");return Array.from(new Set(n))}(s),n=null!==t&&void 0!==t?t:_;null===t&&n.length>0&&await ce(s,n),e&&H({userId:s,tags:n,loaded:!0})}catch(t){console.error("Failed to load tag pin preferences from Firebase.",t),e&&H({userId:s,tags:_,loaded:!0})}else H({userId:s,tags:[],loaded:!0})})(),()=>{e=!1}},[s,_]);const W=async e=>{const t=Array.from(new Set(e));if(!s)throw new Error("Cannot save tag pin preferences without an authenticated user.");await ce(s,t),H({userId:s,tags:t,loaded:!0})},[U,G]=r.useState(null),[Y,X]=r.useState([]),V=r.useRef(null),Z=r.useRef(null),[ee,te]=r.useState(0),[ie,ae]=r.useState(0),le=r.useRef(null),[pe,he]=r.useState(0),[me,Se]=r.useState(0),[Ae,Ee]=r.useState(!1),[Te,Ne]=r.useState(!1),[ze,De]=r.useState(!1),[Ie,Oe]=r.useState("notes"),[Me,Re]=r.useState(!1),[Pe,Le]=r.useState(null),[_e,Fe]=r.useState("chat"),[qe,He]=r.useState(()=>je(ye,ge,xe,fe)),[Be,Ke]=r.useState(()=>je(we,.6,ve,be)),[Je,We]=r.useState(!1),Ue=r.useRef(null),Ge=r.useCallback(e=>{He(e),$e(ye,e)},[]);r.useEffect(()=>{$e(we,Be)},[Be]),r.useEffect(()=>{if(!Je)return;const e=Ue.current;if(!e)return;const t=document.body.style.cursor,n=document.body.style.userSelect;document.body.style.cursor="col-resize",document.body.style.userSelect="none";const r=t=>{const n=e.startNotesWidth+t.clientX-e.startX;Ke(ke(n/e.totalWidth,ve,be))},i=()=>{Ue.current=null,We(!1)};return window.addEventListener("pointermove",r),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),()=>{document.body.style.cursor=t,document.body.style.userSelect=n,window.removeEventListener("pointermove",r),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i)}},[Je]);const Ye=r.useCallback(e=>{const{clientWidth:t,scrollLeft:n}=e.currentTarget;if(0===t)return;const r=n>=t/2?"chat":"notes";Oe(e=>e===r?e:r)},[]),Xe=r.useMemo(()=>c.filter(e=>{try{const t=JSON.parse(e.content).tags||[];return t.includes("templates")&&!t.includes("trash")&&!t.includes("archive")}catch{return!1}}).map(e=>{const t=JSON.parse(e.content);return{title:t.title||"Untitled Template",text:t.text||"",color:t.color,emoji:e.emoji||"",tags:(t.tags||[]).filter(e=>"templates"!==e)}}),[c]),Ve=r.useMemo(()=>c.filter(e=>N(e.content).includes("trash")).map(e=>e.id),[c]),Ze=r.useMemo(()=>Y.filter(e=>Ve.includes(e)),[Y,Ve]);r.useLayoutEffect(()=>{const e=()=>{var e;const t=le.current,n=document.getElementById("header-portal");he(null!==(e=null===t||void 0===t?void 0:t.offsetWidth)&&void 0!==e?e:0),Se(t&&n?t.getBoundingClientRect().left-n.getBoundingClientRect().left:0)};e();const t=new ResizeObserver(e);return le.current&&t.observe(le.current),window.addEventListener("resize",e),()=>{t.disconnect(),window.removeEventListener("resize",e)}},[e,Ae,Te,ze]),r.useLayoutEffect(()=>{const e=()=>{var e;const t=Z.current,n=document.getElementById("header-portal");te(null!==(e=null===t||void 0===t?void 0:t.offsetWidth)&&void 0!==e?e:0),ae(t&&n?t.getBoundingClientRect().left-n.getBoundingClientRect().left:0)};e();const t=new ResizeObserver(e);return Z.current&&t.observe(Z.current),window.addEventListener("resize",e),()=>{t.disconnect(),window.removeEventListener("resize",e)}},[e,Ae,Te,ze]);const Qe=r.useCallback(e=>{X(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},[]),et=r.useCallback(()=>{X(L.map(e=>e.id))},[L]),tt=r.useCallback(()=>{X([])},[]),nt=r.useCallback(e=>{const t=c.find(t=>t.id===e);if(!t)return;Ee(!1),Oe("notes"),window.requestAnimationFrame(()=>{var t;null===(t=document.querySelector(`[data-note-id="${e}"]`))||void 0===t||t.scrollIntoView({behavior:"smooth",block:"center"})});const n=N(t.content);if(n.includes(B))return I(B),void A("");const r=n.find(e=>M.includes(e));r&&(I(r),A(""))},[M,c,A,I]);r.useEffect(()=>{X(e=>e.filter(e=>c.some(t=>t.id===e)))},[c]),r.useEffect(()=>{Le(e=>e&&c.some(t=>t.id===e)?e:null)},[c]),r.useEffect(()=>{Pe||Fe("chat")},[Pe]);const rt=r.useMemo(()=>c.filter(e=>Y.includes(e.id)).map(e=>{try{const t=JSON.parse(e.content);return[`# ${t.title||"Untitled"}`,`Date: ${e.date}`,`Tags: ${(t.tags||[]).join(", ")}`,"",t.text||""].join("\n")}catch{return e.content}}).join("\n\n\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n"),[c,Y]),it=r.useMemo(()=>c.filter(e=>Y.includes(e.id)).map(e=>{try{return JSON.parse(e.content).title||"Untitled"}catch{return"Untitled"}}),[c,Y]),at=r.useCallback((e,t)=>{V.current={id:e,textarea:t}},[]),ot=r.useCallback((e,t)=>{const n=V.current;(null===n||void 0===n?void 0:n.id)===e&&n.textarea===t&&(V.current=null)},[]),st=r.useCallback(()=>{const e=V.current;if(null!==e&&void 0!==e&&e.textarea.isConnected)return{entryId:e.id,value:e.textarea.value,textarea:e.textarea};const t=c.find(e=>e.id===Y[0]);if(!t)return null;const n=F(t.content,E);return{entryId:t.id,value:n.text||"",textarea:null}},[c,Y]),lt=r.useCallback(async(e,t)=>{if(Me)throw new Error("Unlock note editing before using the AI assistant.");const n=c.find(t=>t.id===e);if(!n)throw new Error("The note selected for AI editing could not be found.");const r=E(n.content)?JSON.parse(n.content):{...R,text:n.content},i=r&&"object"===typeof r?r:{...R,text:n.content};await h(e,JSON.stringify({...i,text:t}))},[c,Me,h]),dt=function({userId:e,getNoteContext:t,onContentChange:n}){const[i,a]=(0,r.useState)(!1),[o,s]=(0,r.useState)(!1),[l,d]=(0,r.useState)(""),[c,u]=(0,r.useState)(""),[p,h]=(0,r.useState)(!1),[m,g]=(0,r.useState)(""),x=(0,r.useRef)({entryId:null,value:"",selectionStart:null,selectionEnd:null}),f=()=>{s(!1),d(""),u(""),g("")};return{aiLoading:i,assistantOpen:o,instruction:l,setInstruction:d,apiKeyInput:c,setApiKeyInput:u,requiresApiKey:p,changeApiKey:()=>{h(!0),u(""),g("")},error:m,openAssistant:async()=>{var n,r,i,a,o;const l=t(),c=null===l||void 0===l?void 0:l.textarea,p=null!==(n=null!==(r=null===c||void 0===c?void 0:c.value)&&void 0!==r?r:null===l||void 0===l?void 0:l.value)&&void 0!==n?n:"",m=null!==(i=null===c||void 0===c?void 0:c.selectionStart)&&void 0!==i?i:null,f=null!==(a=null===c||void 0===c?void 0:c.selectionEnd)&&void 0!==a?a:null;if(x.current={entryId:null!==(o=null===l||void 0===l?void 0:l.entryId)&&void 0!==o?o:null,value:p,selectionStart:m,selectionEnd:f},s(!0),d(""),u(""),g(""),!l)return h(!1),void g("Select a note or start editing a note to use the AI assistant.");if(!e)return h(!1),void g("Sign in to use the AI assistant.");try{const t=await(0,tr.U)(e);h(!t)}catch(v){console.error("Failed to load the OpenAI API key.",v),h(!0),g("Could not load the saved API key. Enter it again to continue.")}},closeAssistant:f,clearInstruction:()=>{d(""),g("")},submitInstruction:async()=>{if(i)return;const t=l.trim();if(!t)return void g("Enter an instruction for the note.");if(!e)return void g("Sign in to use the AI assistant.");const{entryId:r,value:o,selectionStart:s,selectionEnd:d}=x.current;if(r){a(!0),g("");try{let i;if(p){if(i=c.trim(),!i)return void g("Enter your OpenAI API key.");await(0,tr.b)(e,i),h(!1),u("")}else i=await(0,tr.U)(e);if(null!==s&&null!==d&&s!==d){const a=o.substring(s,d),l=await ar(e,ga,t,a,rr,i),c=o.substring(0,s)+l.output_text.trim()+o.substring(d);await n(r,c)}else{const a=await ar(e,ga,t,o,rr,i);await n(r,`${o}\n\n${a.output_text.trim()}`)}f()}catch(m){console.error("AI note request failed.",m),sr(m)&&h(!0),g(cr(m))}finally{a(!1)}}else g("Select a note or start editing a note to use the AI assistant.")}}}({userId:null===o||void 0===o?void 0:o.uid,getNoteContext:st,onContentChange:lt}),ct=async(e,t)=>{Me||await g(e,t)},ut=async(e,t)=>{Me||await m(e,t)};r.useEffect(()=>{u()},[u]);const pt=()=>{window.scrollTo({top:0,behavior:"smooth"})},ht=async(e=Y)=>{if(Me||!e.length)return;const{idsToDeletePermanently:t,idsToMoveToTrash:n}=((e,t)=>{const n=new Set(t);return{idsToDeletePermanently:e.filter(e=>n.has(e)),idsToMoveToTrash:e.filter(e=>!n.has(e))}})(e,c.filter(e=>N(e.content).includes("trash")).map(e=>e.id));if(t.length){const e=`${t.length} selected ${1===t.length?"note":"notes"}`,r=`${n.length} selected ${1===n.length?"note":"notes"}`,i=n.length?`Move ${r} to Trash and permanently delete ${e} from Trash?`:`Permanently delete ${e} from Trash?`;if(!window.confirm(i))return}const r=c.filter(e=>n.includes(e.id)).map(e=>{const t=F(e.content,E);return{...e,content:JSON.stringify({...t,tags:(n=t.tags,Array.from(new Set([...n.filter(e=>"archive"!==e),"trash"])))})};var n});await y(r,t)},mt=async(e=Y)=>{if(Me||!e.length)return;const t=c.filter(t=>e.includes(t.id)).map(e=>{const t=F(e.content,E);return{...e,content:JSON.stringify({...t,tags:(n=t.tags,n.includes("archive")?n.filter(e=>"archive"!==e):[...n.filter(e=>"trash"!==e),"archive"])})};var n});await y(t)},gt=h,xt=async e=>{try{await mt([e])}catch(t){console.error("Failed to archive note.",t)}},ft=async e=>{try{await ht([e])}catch(t){console.error("Failed to delete note.",t)}},vt=async e=>{if(!Me)try{const t=c.find(t=>t.id===e);if(!t)throw new Error("The note selected for duplication could not be found.");if(!await p({content:t.content,date:t.date,emoji:t.emoji}))throw new Error("The note could not be duplicated for the current user.")}catch(t){console.error("Failed to duplicate note.",t)}},bt=r.useCallback(e=>{Le(e),Fe("note"),Ne(!1),Oe("chat")},[]),yt=r.useCallback(()=>{Le(null),Fe("chat")},[]),wt=r.useMemo(()=>{var e;return Pe&&null!==(e=c.find(e=>e.id===Pe))&&void 0!==e?e:null},[Pe,c]),kt=r.useMemo(()=>{if(!wt)return;const e=F(wt.content,E);return("string"===typeof e.title?e.title.trim():"")||"Note"},[wt]);return(0,l.jsx)(fa,{children:(0,l.jsxs)(Hr,{uid:o?o.uid:"",selectedNotesText:rt,noteTitles:it,clearSelectedNotes:tt,entries:c,harnessStorage:C,children:[(0,l.jsxs)(de,{children:[(0,l.jsx)(d,{selectedTag:D,selectedDate:i,searchContent:S,fuzzySearchEnabled:T,onSearchChange:A,onToggleFuzzySearch:()=>z(e=>!e),onDateChange:e=>{a(e.target.value)},onAddNote:async function(){const e="all"!==D?[D]:[];await p({date:i,content:JSON.stringify({...R,tags:e})}),pt()},onCopyAllNotes:async()=>{const e=rt.length>0?rt:L.map(e=>{try{const t=JSON.parse(e.content);return[`# ${t.title||"Untitled"}`,`Date: ${e.date}`,`Tags: ${(t.tags||[]).join(", ")}`,"",t.text||""].join("\n")}catch{return e.content}}).join("\n\n\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n");await navigator.clipboard.writeText(e)},onSelectAll:et,onClearAll:tt,onArchiveSelected:async()=>{try{await mt()}catch(e){console.error("Failed to archive selected notes.",e)}},onDeleteSelected:async()=>{try{await ht()}catch(e){console.error("Failed to delete selected notes.",e)}},onUndo:async()=>{try{await w()}catch(e){console.error("Failed to undo the last note change.",e)}},onRedo:async()=>{try{await k()}catch(e){console.error("Failed to redo the last note change.",e)}},canUndo:j,canRedo:$,selectedCount:Y.length,explorerExpanded:e,setExplorerExpanded:t,panelWidth:ee,toolbarOffset:ie,minimized:Ae,setMinimized:Ee,mobileActive:"notes"===Ie,notesLocked:Me,onToggleNotesLock:()=>{if(!Me){const e=document.activeElement;e instanceof HTMLElement&&(e.isContentEditable||e instanceof HTMLTextAreaElement)&&e.blur()}Re(e=>!e)}}),(0,l.jsx)(Yi,{onClearAll:tt,panelWidth:pe,toolbarOffset:me,minimized:Te,setMinimized:Ne,menuExpanded:ze,setMenuExpanded:De,mobileActive:"chat"===Ie,dockedNoteTitle:kt,activeTab:_e,onTabChange:Fe,onCloseDockedNote:wt?yt:void 0})]}),(0,l.jsxs)(va,{onScroll:Ye,children:[(0,l.jsxs)(ba,{role:"region","aria-label":"Notes",children:[(0,l.jsx)(Ce,{systemTags:O,customTags:M,unpinnedTags:K,onToggleTagPin:async e=>{!Me&&J&&await W(K.includes(e)?K.filter(t=>t!==e):[...K,e])},selectedTag:D,setSelectedTag:I,explorerExpanded:e,setExplorerExpanded:t,minimized:Ae,setMinimized:Ee,selectedNoteIds:Y,onRenameTag:async(e,t)=>{if(!Me){if(await x(e,t),K.includes(e)){const n=K.filter(t=>t!==e);n.includes(t)||n.push(t),await W(n)}D===e&&I(t)}},onDeleteTag:async e=>{Me||(await f(e),K.includes(e)&&await W(K.filter(t=>t!==e)),D===e&&I("all"))},onAddTagToSelected:async e=>{Me||await v(Y,e)},onRemoveTagFromSelected:async e=>{Me||await b(Y,e)},trashCount:Ve.length,selectedTrashCount:Ze.length,onDeleteSelectedNotes:ht,onRestoreSelectedTrash:async()=>{Me||await b(Ze,"trash")},onRestoreAllTrash:async()=>{Me||await b(Ve,"trash")},onEmptyTrash:async()=>{if(Me||!Ve.length)return;window.confirm(`Permanently delete all ${Ve.length} note${1===Ve.length?"":"s"} from Trash? You can undo this while the notes view is open.`)&&await y([],Ve)},actionsLocked:Me,tagPreferencesLoading:!J,sidebarWidth:qe,onSidebarWidthChange:Ge}),(0,l.jsx)($a,{ref:Z,minimized:Ae,otherMinimized:Te,$share:Be,children:!Ae&&(0,l.jsx)(Vn,{entries:L,searchContent:S,fuzzySearchEnabled:T,pickerTags:P,updateEntryDate:ct,onHoverCard:G,onChangeEntry:gt,onChangeEmoji:ut,onDuplicateNote:vt,onArchiveNote:xt,onDeleteNote:ft,selectedNoteIds:Y,onToggleSelection:Qe,templateOptions:Xe,notesLocked:Me,noteAssistant:dt,onEditorFocus:at,onEditorBlur:ot,onOpenNoteInChat:bt})}),!Ae&&!Te&&(0,l.jsx)(ya,{role:"separator","aria-label":"Resize notes and AI chat panels","aria-orientation":"vertical","aria-valuemin":Math.round(100*ve),"aria-valuemax":Math.round(100*be),"aria-valuenow":Math.round(100*Be),tabIndex:0,$dragging:Je,onPointerDown:e=>{var t,n;if(window.innerWidth<=768||Ae||Te)return;const r=(null===(t=Z.current)||void 0===t?void 0:t.getBoundingClientRect().width)||0,i=r+((null===(n=le.current)||void 0===n?void 0:n.getBoundingClientRect().width)||0);i&&(e.preventDefault(),Ue.current={startX:e.clientX,startNotesWidth:r,totalWidth:i},We(!0))},onKeyDown:e=>{const t="ArrowRight"===e.key?.02:"ArrowLeft"===e.key?-.02:0;t&&(e.preventDefault(),Ke(e=>ke(e+t,ve,be)))}})]}),(0,l.jsxs)(wa,{role:"region","aria-label":"AI sessions",$minimized:Te,$share:1-Be,children:[(0,l.jsxs)(ka,{ref:le,minimized:Te,otherMinimized:Ae,children:[wt&&(0,l.jsx)(ja,{hidden:"note"!==_e,"data-testid":"docked-note",children:(0,l.jsx)(Yn,{id:wt.id,date:wt.date,number:0,content:wt.content,emoji:wt.emoji,searchContent:"",fuzzySearchEnabled:!1,onChangeContent:gt,onChangeDate:ct,onDuplicateNote:vt,onArchiveNote:xt,onDeleteNote:ft,tags:P,selected:Y.includes(wt.id),onToggleSelection:Qe,templateOptions:Xe,notesLocked:Me,noteAssistant:dt,onEditorFocus:at,onEditorBlur:ot,onChangeEmoji:ut,onOpenNoteInChat:bt},wt.id)}),(0,l.jsx)(Wr,{uid:(null===o||void 0===o?void 0:o.uid)||"",selectedNotesText:rt,noteTitles:it,notesCount:Y.length,clearSelectedNotes:tt,onShowArtifactNote:nt,noteDocked:Boolean(wt),activeTab:_e})]}),(0,l.jsx)(ra,{minimized:Te,setMinimized:Ne,menuExpanded:ze,setMenuExpanded:De})]})]})]})})},fa=i.Ay.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;

  @media (max-width: 768px) {
    justify-content: flex-start;
  }
`,va=i.Ay.div`
  display: contents;

  @media (max-width: 768px) {
    display: flex;
    flex: 1 1 0;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`,ba=i.Ay.div`
  display: contents;

  @media (max-width: 768px) {
    position: relative;
    display: flex;
    flex: 0 0 100%;
    width: 100%;
    min-width: 100%;
    height: 100%;
    overflow: hidden;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }
`,ya=i.Ay.div`
  display: flex;
  width: 10px;
  flex: 0 0 10px;
  align-items: stretch;
  justify-content: center;
  cursor: col-resize;
  touch-action: none;

  &::after {
    width: 2px;
    background: ${({$dragging:e})=>e?"var(--mavis-brand)":"var(--mavis-brand-border)"};
    content: '';
    transition: background 0.15s ease;
  }

  &:hover::after,
  &:focus-visible::after {
    background: var(--mavis-brand);
  }

  &:focus-visible {
    outline: none;
  }

  @media (max-width: 768px) {
    display: none;
  }
`,wa=i.Ay.div`
  position: relative;
  display: flex;
  flex: ${({$minimized:e,$share:t})=>e?"0 0 60px":`${t} 1 0`};
  width: ${({$minimized:e})=>e?"60px":"auto"};
  min-width: 0;
  max-width: ${({$minimized:e})=>e?"60px":"1084px"};
  height: 100%;
  min-height: 0;

  @media (max-width: 768px) {
    display: flex;
    flex: 0 0 100%;
    width: 100%;
    min-width: 100%;
    max-width: none;
    height: 100%;
    overflow: hidden;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }
`,ka=i.Ay.div`
  flex: ${({minimized:e})=>e?"0":"1"};
  width: ${({minimized:e})=>e?"0":"auto"};
  min-width: 0;
  max-width: 1324px;
  margin-left: ${({minimized:e,otherMinimized:t})=>!e&&t?"auto":"0"};
  margin-right: ${({minimized:e,otherMinimized:t})=>!e&&t?"auto":"0"};
  flex-direction: column;
  overflow: hidden;
  background: var(--mavis-panel);

  @media (max-width: 768px) {
    flex: ${({minimized:e})=>e?"0":"1 1 0"};
    max-width: none;
    margin: 0;
  }
`,ja=i.Ay.div`
  display: ${({hidden:e})=>e?"none":"flex"};
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--mavis-scrollbar) var(--mavis-panel);
  background: var(--mavis-panel);

  &::-webkit-scrollbar {
    width: 12px;
  }

  &::-webkit-scrollbar-track {
    background: var(--mavis-panel);
  }

  &::-webkit-scrollbar-thumb {
    background: var(--mavis-scrollbar);
    border-radius: 6px;
    border: 2px solid var(--mavis-panel);
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--mavis-border-strong);
  }

  /* The docked note reuses the notes-list card, but there is no list wrapper here. */
  > div {
    margin: 0;
  }
`,$a=i.Ay.div`
  flex: ${({minimized:e,$share:t})=>e?"0 0 0":`${t} 1 0`};
  width: ${({minimized:e})=>e?"0":"auto"};
  min-width: 0;
  max-width: 1324px;
  margin-left: ${({minimized:e,otherMinimized:t})=>!e&&t?"auto":"0"};
  margin-right: ${({minimized:e,otherMinimized:t})=>!e&&t?"auto":"10px"};
  flex-direction: column;
  overflow: hidden;
  background: var(--mavis-panel);
  overflow-y: scroll;
  scrollbar-width: thin;
  scrollbar-color: var(--mavis-scrollbar) var(--mavis-panel);

  &::-webkit-scrollbar {
    width: 12px;
  }

  &::-webkit-scrollbar-track {
    background: var(--mavis-panel);
  }

  &::-webkit-scrollbar-thumb {
    background: var(--mavis-scrollbar);
    border-radius: 6px;
    border: 2px solid var(--mavis-panel);
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--mavis-border-strong);
  }

  @media (max-width: 768px) {
    flex: ${({minimized:e})=>e?"0 0 0":"1 1 0"};
    max-width: none;
    margin: 0;
  }
`},6510(e,t,n){e.exports=n.p+"static/media/mavis.28a5d798b26e2e8abaab.png"}}]);
//# sourceMappingURL=dashboard.b72de729.chunk.js.map