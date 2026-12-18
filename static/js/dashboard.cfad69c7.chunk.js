"use strict";(Array.isArray(globalThis.webpackChunkmavis_ai_web)?globalThis.webpackChunkmavis_ai_web:globalThis.webpackChunkmavis_ai_web=[]).push([[945],{6485(e,t,n){n.r(t),n.d(t,{default:()=>br});var r=n(5043),o=n(2816),i=n(1009),a=n(4960),s=n(7149),d=n(7950),l=n(579);const c=({instruction:e,setInstruction:t,apiKeyInput:n,setApiKeyInput:r,requiresApiKey:o,onChangeApiKey:a,error:s,loading:c,onClear:k,onSend:j,onClose:C,dropdownRef:$})=>(0,d.createPortal)((0,l.jsxs)(p,{ref:$,role:"dialog","aria-label":"AI assistant",onMouseDown:e=>e.stopPropagation(),children:[(0,l.jsxs)(u,{children:[(0,l.jsx)(h,{children:"AI assistant"}),(0,l.jsx)(m,{type:"button","data-keepeditor":"true","aria-label":"Close AI assistant",onClick:C,children:(0,l.jsx)(i.yGN,{})})]}),o&&(0,l.jsx)(x,{type:"password","data-keepeditor":"true",autoComplete:"off",placeholder:"OpenAI API key","aria-label":"OpenAI API key",value:n,onChange:e=>r(e.target.value)}),!o&&(0,l.jsx)(v,{type:"button","data-keepeditor":"true",onClick:a,children:"Change API key"}),(0,l.jsx)(g,{"data-keepeditor":"true",autoFocus:!0,rows:5,placeholder:"What should I change? For example: fix grammar, summarize, or rewrite professionally.","aria-label":"AI instruction",value:e,onChange:e=>t(e.target.value),onKeyDown:e=>{if("Escape"===e.key)return void C();const t="function"===typeof window.matchMedia?window.matchMedia("(max-width: 768px)").matches:window.innerWidth<=768;"Enter"!==e.key||t||e.ctrlKey||e.shiftKey||(e.preventDefault(),j())}}),s&&(0,l.jsx)(f,{role:"alert",children:s}),(0,l.jsxs)(b,{children:[(0,l.jsx)(y,{type:"button","data-keepeditor":"true",onClick:k,disabled:c,children:"Clear"}),(0,l.jsxs)(w,{type:"button","data-keepeditor":"true",onClick:j,disabled:c||!e.trim(),children:[(0,l.jsx)(i.kGk,{}),c?"Sending...":"Send"]})]})]}),document.body),p=o.Ay.div`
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
`,u=o.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,h=o.Ay.h2`
  margin: 0;
  color: var(--mavis-text);
  font-size: 16px;
  font-weight: 600;
`,m=o.Ay.button`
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
`,x=o.Ay.input`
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
`,g=o.Ay.textarea`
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
`,f=o.Ay.p`
  margin: 0;
  color: var(--mavis-danger-text);
  font-size: 13px;
`,v=o.Ay.button`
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
`,b=o.Ay.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`,y=o.Ay.button`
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
`,w=o.Ay.button`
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
`,k=({selectedTag:e,selectedDate:t,searchContent:n,fuzzySearchEnabled:o,onSearchChange:d,onToggleFuzzySearch:p,onDateChange:u,onAddNote:h,onCopyAllNotes:m,onSelectAll:x,onClearAll:g,onArchiveSelected:f,onDeleteSelected:v,onUndo:b,onRedo:y,canUndo:w,canRedo:k,noteAssistant:M,selectedCount:L,explorerExpanded:F,setExplorerExpanded:K,panelWidth:B,toolbarOffset:U,minimized:H,setMinimized:J,mobileActive:W,notesLocked:q,onToggleNotesLock:_})=>{const[G,Y]=r.useState(!1),V=r.useRef(null),Z=r.useRef(null),X=r.useRef(null),Q=r.useRef(null);r.useEffect(()=>{if(!G)return;const e=e=>{var t;const n=e.target;n instanceof Node&&null!==(t=V.current)&&void 0!==t&&t.contains(n)||Y(!1)};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[G]),r.useEffect(()=>{var e;G&&(null===(e=Z.current)||void 0===e||e.focus())},[G]),r.useEffect(()=>{W||Y(!1)},[W]),r.useEffect(()=>{if(!M.assistantOpen)return;const e=e=>{var t,n;const r=e.target;r instanceof Node&&(null!==(t=X.current)&&void 0!==t&&t.contains(r)||null!==(n=Q.current)&&void 0!==n&&n.contains(r))||M.closeAssistant()};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[M]);const ee=L>0?g:x,te=""===n.trim()?e.charAt(0).toUpperCase()+e.slice(1):"Search";return(0,l.jsxs)(j,{role:"toolbar","aria-label":`${te} notes tools`,title:`${te} notes`,toolbarOffset:U,barWidth:B,minimized:H,mobileActive:W,children:[(0,l.jsxs)(E,{$searchExpanded:G,children:[!H&&(0,l.jsx)(I,{type:"button",title:"Minimize notes panel","aria-label":"Minimize notes panel",onClick:()=>J(!0),children:(0,l.jsx)(i.prK,{})}),!H&&(0,l.jsx)(T,{children:te})]}),(0,l.jsx)(z,{children:(0,l.jsxs)(N,{$minimized:H,"data-search-expanded":G,children:[(0,l.jsx)(O,{type:"button",title:F?"Collapse notes menu":"Expand notes menu","aria-label":F?"Collapse notes menu":"Expand notes menu","data-sidebar-toggle":"notes",onClick:()=>K(!F),children:(0,l.jsx)(i.ND1,{})}),(0,l.jsxs)(C,{ref:V,$searchExpanded:G,children:[(0,l.jsx)($,{$searchExpanded:G,type:"button","aria-label":"Open search","aria-expanded":G,tabIndex:G?-1:0,onClick:()=>Y(!0),children:(0,l.jsx)(i.CKj,{})}),(0,l.jsx)("input",{ref:Z,"aria-hidden":!G,tabIndex:G?0:-1,placeholder:"Search",value:n,onChange:e=>d(e.target.value),onKeyDown:e=>{"Enter"!==e.key&&"Escape"!==e.key||(e.preventDefault(),e.currentTarget.blur(),Y(!1))}}),(0,l.jsx)(A,{$searchExpanded:G,$active:o,type:"button","aria-label":o?"Disable fuzzy search":"Enable fuzzy search","aria-pressed":o,title:o?"Disable fuzzy search":"Enable fuzzy search",tabIndex:G?0:-1,onClick:p,children:(0,l.jsx)(i.FrA,{})}),(0,l.jsx)(S,{$searchExpanded:G,type:"button","aria-label":"Clear search",title:"Clear search",tabIndex:G?0:-1,disabled:!n,onClick:()=>d(""),children:(0,l.jsx)(s.rOP,{})})]}),(0,l.jsx)(R,{type:"button",$active:q,title:q?"Unlock note editing":"Lock note editing","aria-label":q?"Unlock note editing":"Lock note editing","aria-pressed":q,onClick:_,children:q?(0,l.jsx)(i.F5$,{}):(0,l.jsx)(i.K4k,{})}),(0,l.jsx)(D,{type:"button",$tone:"add",title:"Add note","aria-label":"Add note",onClick:h,children:(0,l.jsx)(a.n4h,{})}),(0,l.jsx)(D,{ref:X,type:"button",$tone:"ai",title:"AI assistant","aria-label":"AI assistant","aria-expanded":M.assistantOpen,disabled:q,onMouseDown:e=>e.preventDefault(),onClick:()=>{M.assistantOpen?M.closeAssistant():M.openAssistant()},children:(0,l.jsx)(i.Ojn,{})}),(0,l.jsx)(D,{type:"button",$tone:"copy",title:"Copy selected or visible notes","aria-label":"Copy selected or visible notes",onClick:m,children:(0,l.jsx)(i.nxz,{})}),(0,l.jsx)(D,{type:"button",$tone:"redo",title:"Redo last note change","aria-label":"Redo last note change",disabled:q||!k,onClick:y,children:(0,l.jsx)(i.VI6,{})}),(0,l.jsx)(D,{type:"button",$tone:"undo",title:"Undo last note change","aria-label":"Undo last note change",disabled:q||!w,onClick:b,children:(0,l.jsx)(i.cO3,{})}),(0,l.jsx)(P,{"aria-hidden":"true"}),(0,l.jsx)(D,{type:"button",$selected:L>0,$tone:"select",title:L>0?"Deselect all notes":"Select all visible notes","aria-label":L>0?"Deselect all notes":"Select all visible notes","aria-pressed":L>0,onClick:ee,children:L>0?(0,l.jsx)(i.TG1,{}):(0,l.jsx)(i.NLe,{})}),(0,l.jsx)(D,{type:"button",$tone:"archive",title:"Archive selected notes","aria-label":"Archive selected notes",disabled:q||0===L,onClick:f,children:(0,l.jsx)(i.OZ2,{})}),(0,l.jsx)(D,{type:"button",$tone:"trash",$rightSpace:!0,title:"Delete selected notes","aria-label":"Delete selected notes",disabled:q||0===L,onClick:v,children:(0,l.jsx)(i.IXo,{})})]})}),M.assistantOpen&&(0,l.jsx)(c,{instruction:M.instruction,setInstruction:M.setInstruction,apiKeyInput:M.apiKeyInput,setApiKeyInput:M.setApiKeyInput,requiresApiKey:M.requiresApiKey,onChangeApiKey:M.changeApiKey,error:M.error,loading:M.aiLoading,onClear:M.clearInstruction,onSend:()=>{M.submitInstruction()},onClose:M.closeAssistant,dropdownRef:Q})]})},j=o.Ay.div`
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
`,C=o.Ay.div`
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
`,$=o.Ay.button`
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
`,S=o.Ay.button`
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
  color: ${({theme:e})=>e.brand||"#5b4bd8"};
  opacity: ${({$searchExpanded:e})=>e?1:0};
  pointer-events: ${({$searchExpanded:e})=>e?"auto":"none"};
  transition: flex-basis 220ms ease, opacity 160ms ease, margin 220ms ease;

  &:disabled {
    color: ${({theme:e})=>e.disabled||"#9ca3af"};
    cursor: default;
  }

  @media (max-width: 768px) {
    color: #bfdbfe;
  }
`,A=o.Ay.button`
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
`,E=o.Ay.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  height: 30px;
  white-space: nowrap;

  @media (max-width: 768px) {
    display: ${({$searchExpanded:e})=>e?"none":"flex"};
  }
`,T=o.Ay.div`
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
`,z=o.Ay.div`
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
`,N=o.Ay.div`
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
`,M=(e,t,n=!1,r)=>{const o=(null===r||void 0===r?void 0:r.brand)||"#5b4bd8",i=(null===r||void 0===r?void 0:r.brandStrong)||"#4c3bc8",a=(null===r||void 0===r?void 0:r.brandBlue)||"#7185e8",s=(null===r||void 0===r?void 0:r.danger)||"#dc2626",d=(null===r||void 0===r?void 0:r.textMuted)||"#716d86",l=(null===r||void 0===r?void 0:r.textSecondary)||"#4b4960";return"undo"===e?n?"#fecaca":s:"redo"===e?n?"#bfdbfe":a:"archive"===e?n?"#c4b5fd":o:"trash"===e?n?"#fecaca":s:"ai"===e||"add"===e?n?"#c4b5fd":o:"search"===e?n?"#bfdbfe":o:"copy"===e?n?"#e2ddf5":d:"select"===e?t?n?"#c4b5fd":i:n?"#bfdbfe":o:n?"#fff":l},D=o.Ay.button`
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
  color: ${({theme:e,$tone:t,$selected:n})=>M(t,n,!1,e)};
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
    color: ${({theme:e,$tone:t,$selected:n})=>M(t,n,!0,e)};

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
`,P=o.Ay.span`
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
`,R=o.Ay.button`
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
`,I=(o.Ay.div`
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
`,o.Ay.button`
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
`),O=o.Ay.button`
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
`;var L=n(2815),F=n(4966),K=n(2127);const B=e=>{try{JSON.parse(e)}catch(t){return!1}return!0},U=e=>{const t=e.split("-");return 3!==t.length?e:`${t[2]}/${t[1]}/${t[0]}`},H=e=>{if(!B(e))return[];const t=JSON.parse(e);return Array.from(new Set(t.tags||[]))},J=/[\p{L}\p{N}]+/gu,W=e=>Array.from(e.matchAll(J),e=>{var t;return{value:e[0],index:null!==(t=e.index)&&void 0!==t?t:0}}),q=e=>{if(!B(e))return e;const t=JSON.parse(e);if("object"!==typeof(n=t)||null===n||Array.isArray(n))return e;var n;return["string"===typeof t.title?t.title:"","string"===typeof t.text?t.text:"",Array.isArray(t.tags)?t.tags.filter(e=>"string"===typeof e).join(" "):""].filter(Boolean).join("\n")},_=(e,t)=>{if(t.includes(e))return!0;if(e.length<3)return!1;if(((e,t)=>{let n=0;for(const r of t)if(r===e[n]&&(n+=1,n===e.length))return!0;return 0===e.length})(e,t))return!0;return((e,t,n)=>{if(Math.abs(e.length-t.length)>n)return!1;let r=Array.from({length:t.length+1},(e,t)=>t);for(let o=1;o<=e.length;o+=1){const n=[o];for(let i=1;i<=t.length;i+=1){const a=e[o-1]===t[i-1]?0:1;n[i]=Math.min(n[i-1]+1,r[i]+1,r[i-1]+a)}r=n}return r[t.length]<=n})(e,t,e.length>=8?2:1)},G=(e,t,n=!1)=>{const r=t.trim();if(!r)return[];const o=((e,t)=>{const n=e.toLowerCase(),r=t.toLowerCase(),o=[];let i=0;for(;i<n.length;){const e=n.indexOf(r,i);if(e<0)break;o.push({start:e,end:e+r.length}),i=e+r.length}return o})(e,r);if(o.length>0||!n)return o;const i=W(r).map(e=>e.value.toLowerCase()),a=W(e),s=[];return i.forEach(e=>{a.forEach(t=>{const n=t.value.toLowerCase();if(!_(e,n))return;const r=n.indexOf(e);r>=0?s.push({start:t.index+r,end:t.index+r+e.length}):s.push({start:t.index,end:t.index+t.value.length})})}),(e=>[...e].sort((e,t)=>e.start-t.start||e.end-t.end).reduce((e,t)=>{const n=e[e.length-1];return n&&t.start<=n.end?n.end=Math.max(n.end,t.end):e.push({...t}),e},[]))(s)};function Y(e){const[t,n]=r.useState(""),[o,a]=r.useState(!1),[s,d]=r.useState("favorite"),l=r.useMemo(()=>[{name:"all",icon:i.Vap,system:!0,position:"top"},{name:"favorite",icon:i.usP,system:!0,position:"top"},{name:"journal",icon:K.Fsq,system:!0,position:"top"},{name:"templates",icon:i.MRc,system:!0,position:"top"},{name:"prompts",icon:F.vTI,system:!0,position:"top"},{name:"other",icon:L.uoj,system:!0,position:"top"},{name:"archive",icon:i.OZ2,system:!0,position:"bottom"},{name:"trash",icon:i.IXo,system:!0,position:"bottom"}],[]),c=r.useMemo(()=>l.map(e=>e.name),[l]),p=r.useMemo(()=>Array.from(new Set(e.flatMap(e=>H(e.content)))).filter(e=>!c.includes(e)).sort(),[e,c]),u=r.useMemo(()=>Array.from(new Set(["journal","templates","prompts",...p])).sort(),[p]),h=r.useCallback(e=>{const n=H(e.content),r=n.includes("trash"),i=n.includes("archive"),a=n.includes("templates"),d=n.includes("prompts");return""!==t.trim()?((e,t,n=!1)=>{const r=t.trim().toLowerCase();if(!r)return!0;if(e.toLowerCase().includes(r))return!0;if(!n)return!1;const o=W(r).map(e=>e.value),i=W(e).map(e=>e.value.toLowerCase());return o.length>0&&o.every(e=>i.some(t=>_(e,t)))})(q(e.content),t,o):"all"===s?!r&&!i:"favorite"===s?n.includes("favorite")&&!r&&!i:"journal"===s?n.includes("journal")&&!a&&!r&&!i:"templates"===s?a&&!r&&!i:"prompts"===s?d&&!r&&!i:"other"===s?!r&&!i&&!a&&!d&&!n.includes("journal"):"archive"===s?i&&!r:"trash"===s?r:n.includes(s)&&!r&&!i&&!a&&!d},[o,t,s]),m=r.useMemo(()=>e.filter(h),[e,h]);return{searchContent:t,setSearchContent:n,fuzzySearchEnabled:o,setFuzzySearchEnabled:a,selectedTag:s,setSelectedTag:d,systemTags:l,availableTags:p,pickerTags:u,visibleEntries:m,isEntryVisible:h}}var V=n(8222),Z=n.n(V),X=n(8046),Q=n(1286);const ee=e=>[...e].sort((e,t)=>e.date>t.date?-1:e.date<t.date?1:e.createdAt>t.createdAt?-1:e.createdAt<t.createdAt?1:0),te=e=>{const t=(0,X.H9)(Q.OO,"users",e);return(0,X.rJ)(t,"entries")};function ne(e){const[t,n]=r.useState([]),o=r.useRef(t),i=r.useRef([]),a=r.useRef([]),[,s]=r.useState(0),d=r.useRef(Promise.resolve()),l=r.useRef(e);r.useEffect(()=>{l.current!==e&&(l.current=e,o.current=[],n([]),i.current=[],a.current=[],s(e=>e+1))},[e]);const c=r.useCallback((t,n)=>{if(!e)return Promise.resolve();const r=d.current.then(async()=>{const r=new Map(n.map(e=>[e.id,e]));await Promise.all(t.map(async t=>{const n=r.get(t),o=await(async(e,t)=>{const n=te(e);return(await(0,X.GG)((0,X.P)(n,(0,X._M)("id","==",t)))).docs})(e,t);n?o.length?await Promise.all(o.map(t=>(0,X.BN)((0,X.H9)(Q.OO,`users/${e}/entries/${t.id}`),n))):await(0,X.gS)(te(e),n):await Promise.all(o.map(t=>(0,X.kd)((0,X.H9)(Q.OO,`users/${e}/entries/${t.id}`))))}))});return d.current=r.catch(()=>{}),r},[e]),p=r.useCallback(async(t,r=[],d=!0)=>{if(!e)return;const l=Array.from(new Set([...t.map(e=>e.id),...r]));if(!l.length)return;const p=new Set(l),u=o.current.filter(e=>p.has(e.id)),h=new Map(t.filter(e=>p.has(e.id)).map(e=>[e.id,e])),m=Array.from(h.values());if(u.length===m.length&&u.every(e=>{const t=h.get(e.id);return void 0!==t&&e.uid===t.uid&&e.content===t.content&&e.emoji===t.emoji&&e.date===t.date&&e.createdAt===t.createdAt}))return;const x=ee([...o.current.filter(e=>!p.has(e.id)),...m]);o.current=x,n(x),d&&(i.current.push({ids:l,before:u,after:m}),a.current=[],s(e=>e+1)),await c(l,m)},[c,e]),u=r.useCallback(async()=>{if(!e)return;const t=te(e),r=(await(0,X.GG)(t)).docs.map(e=>{const t=e.data();return{...t,createdAt:t.createdAt||t.date}}),i=ee(r);o.current=i,n(i)},[e]),h=r.useCallback(async({content:t,date:n,emoji:r})=>{if(!e)return null;const o={uid:e,id:Z()(),content:t,date:n,...void 0===r?{}:{emoji:r},createdAt:(new Date).toISOString()};return await p([o]),o},[p,e]),m=r.useCallback(async(t,n)=>{if(!e)return;const r=o.current.find(e=>e.id===t);r&&await p([{...r,content:n}])},[p,e]),x=r.useCallback(async(t,n)=>{if(!e)return;const r=o.current.find(e=>e.id===t);r&&await p([{...r,emoji:n}])},[p,e]),g=r.useCallback(async t=>{e&&o.current.some(e=>e.id===t.id)&&await p([t])},[p,e]),f=r.useCallback(async(e,t)=>{const n=o.current.filter(t=>{try{return(JSON.parse(t.content).tags||[]).includes(e)}catch{return!1}}).map(n=>{const r=JSON.parse(n.content);return{...n,content:JSON.stringify({...r,tags:(r.tags||[]).map(n=>n===e?t:n)})}});await p(n)},[p]),v=r.useCallback(async e=>{const t=o.current.filter(t=>{try{return(JSON.parse(t.content).tags||[]).includes(e)}catch{return!1}}).map(t=>{const n=JSON.parse(t.content);return{...t,content:JSON.stringify({...n,tags:(n.tags||[]).filter(t=>t!==e)})}});await p(t)},[p]),b=r.useCallback(async(e,t)=>{const n=o.current.filter(t=>e.includes(t.id)).map(e=>{const n=JSON.parse(e.content);return{...e,content:JSON.stringify({...n,tags:Array.from(new Set([...n.tags||[],t]))})}});await p(n)},[p]),y=r.useCallback(async(e,t)=>{const n=o.current.filter(t=>e.includes(t.id)).map(e=>{const n=JSON.parse(e.content);return{...e,content:JSON.stringify({...n,tags:(n.tags||[]).filter(e=>e!==t)})}});await p(n)},[p]),w=r.useCallback(async(t,n)=>{if(!e)return;const r=o.current.find(e=>e.id===t);r&&await p([{...r,date:n}])},[p,e]),k=r.useCallback(async t=>{e&&await p([],[t])},[p,e]),j=r.useCallback(async()=>{const e=i.current.pop();if(!e)return;a.current.push(e),s(e=>e+1);const t=e.ids.filter(t=>!e.before.some(e=>e.id===t));await p(e.before,t,!1)},[p]),C=r.useCallback(async()=>{const e=a.current.pop();if(!e)return;i.current.push(e),s(e=>e+1);const t=e.ids.filter(t=>!e.after.some(e=>e.id===t));await p(e.after,t,!1)},[p]),$=i.current.length>0,S=a.current.length>0;return{entries:t,fetchEntries:u,addEntry:h,updateEntry:m,updateEntryEmoji:x,replaceEntry:g,deleteEntry:k,updateEntryDate:w,renameTag:f,deleteTag:v,addTagToEntries:b,removeTagFromEntries:y,applyEntries:p,undoLastChange:j,redoLastChange:C,canUndo:$,canRedo:S}}var re=n(6625);const oe=({children:e})=>{const t=document.getElementById("header-portal");return t?(0,d.createPortal)(e,t):null},ie={title:"",type:"record",tags:[],text:"",color:"#fff",pinned:!1,collapsed:!1},ae=["#F8F9FA","#CED4DA","#FFF4B5","#FFDCC8","#FFCDD2","#FADCE6","#DCCCFB","#BBDEFB","#C8E6C9","#B2DFDB","#F3E5C8","#D7CCC8"],se={"#fff":"#242338","#ffffff":"#242338","#f8f9fa":"#2b2d3b","#ced4da":"#343b4b","#fff4b5":"#4a3e1a","#ffdcc8":"#4b3027","#ffcdd2":"#4b2831","#fadce6":"#472b38","#dcccfb":"#362c4c","#bbdefb":"#243849","#c8e6c9":"#273c2c","#b2dfdb":"#243c3b","#f3e5c8":"#463b2b","#d7ccc8":"#3c302d"},de=(e,t)=>{if(!t)return e;const n=e.trim().toLowerCase();return se[n]||(e=>{const t=/^#([a-f\d]{3}|[a-f\d]{6})$/i.exec(e);if(!t)return"#292739";const n=t[1];return`#${(3===n.length?Array.from(n,e=>parseInt(`${e}${e}`,16)):(n.match(/.{2}/g)||[]).map(e=>parseInt(e,16))).map(e=>Math.round(.3*e).toString(16).padStart(2,"0")).join("")}`})(n)},le=(e,t)=>{const n=t(e)?JSON.parse(e):{...ie,text:e};return n&&"object"===typeof n&&delete n.locked,{...ie,...n,tags:Array.from(new Set([...n.tags||[]]))}},ce=e=>e.replace(/\b\w/g,e=>e.toUpperCase());async function pe(e,t){await(0,X.BN)((0,X.H9)(Q.OO,"users",e,"settings","tagPins"),{unpinnedTags:Array.from(new Set(t))})}var ue=n(5561),he=n(7246),me=n(5263);const xe=({systemTags:e,customTags:t,unpinnedTags:n,onToggleTagPin:o,selectedTag:a,setSelectedTag:s,explorerExpanded:c,setExplorerExpanded:p,minimized:u,setMinimized:h,selectedNoteIds:m,onRenameTag:x,onDeleteTag:g,onAddTagToSelected:f,onRemoveTagFromSelected:v,trashCount:b,selectedTrashCount:y,onDeleteSelectedNotes:w,onRestoreSelectedTrash:k,onRestoreAllTrash:j,onEmptyTrash:C,actionsLocked:$=!1,tagPreferencesLoading:S=!1})=>{const A=e=>e.replace(/\b\w/g,e=>e.toUpperCase()),[E,T]=r.useState(null),[z,N]=r.useState(null),[M,D]=r.useState(""),[P,R]=r.useState(null),I=r.useRef(null),O=r.useRef(null),L=r.useRef(null),F=r.useRef(null),K=r.useCallback(()=>{T(null),N(null)},[]);r.useEffect(()=>{const e=e=>{var t;const n=e.target;!(O.current&&n instanceof Node)||O.current.contains(n)||null!==(t=F.current)&&void 0!==t&&t.contains(n)||K()};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[K]);const B=r.useCallback(()=>{var e,t;const n=L.current;if(!n)return void R(null);const r=n.getBoundingClientRect(),o=null!==(e=null===(t=F.current)||void 0===t?void 0:t.offsetHeight)&&void 0!==e?e:0,i=r.bottom+o<=window.innerHeight||r.top<o?r.bottom:r.top-o;R({top:i,right:Math.max(window.innerWidth-r.right,0)})},[]);r.useLayoutEffect(()=>{if(E)return B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0)};R(null)},[E,B]);const U=e=>{var t,n;return(0,d.createPortal)((0,l.jsx)(Se,{ref:F,style:{top:null!==(t=null===P||void 0===P?void 0:P.top)&&void 0!==t?t:0,right:null!==(n=null===P||void 0===P?void 0:P.right)&&void 0!==n?n:0,visibility:P?"visible":"hidden"},children:e}),document.body)};r.useEffect(()=>{$&&K()},[$,K]);const H=()=>{window.innerWidth<=768&&p(!1)},J=e=>{s(e),H()};r.useEffect(()=>{const e=e=>{var t,n;if(window.innerWidth>768||!c)return;const r=e.target;!(r instanceof Node)||null!==(t=I.current)&&void 0!==t&&t.contains(r)||null!==(n=F.current)&&void 0!==n&&n.contains(r)||r instanceof Element&&r.closest('[data-sidebar-toggle="notes"]')||p(!1)};return document.addEventListener("click",e),()=>document.removeEventListener("click",e)},[c,p]);const W=async e=>{try{await e(),T(null),H()}catch(t){console.error("Failed to complete tag menu action.",t)}},q=e=>{const t=e.icon,n="all"!==e.name&&"other"!==e.name,r="trash"===e.name,o=a===e.name;return(0,l.jsxs)(ve,{ref:E===e.name?O:null,$active:E===e.name,children:[(0,l.jsxs)(ke,{expanded:c,selected:o,$selected:o,title:e.name,onClick:()=>J(e.name),children:[(0,l.jsx)(t,{}),c&&(0,l.jsx)("span",{children:A(e.name)})]}),c&&n&&(0,l.jsxs)(je,{children:[(0,l.jsx)($e,{ref:E===e.name?L:null,type:"button",disabled:$,"aria-label":`Manage ${e.name} tag`,title:`Manage ${A(e.name)} tag`,onClick:t=>{t.stopPropagation(),T(E===e.name?null:e.name)},children:(0,l.jsx)(i.ZZB,{})}),E===e.name&&U(r?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Ae,{type:"button",disabled:!m.length,onClick:()=>{W(w)},children:"Delete Selected"}),(0,l.jsx)(Ae,{type:"button",disabled:0===y,onClick:()=>{W(k)},children:"Restore Selected"}),(0,l.jsx)(Ae,{type:"button",disabled:0===b,onClick:()=>{W(j)},children:"Restore All"}),(0,l.jsx)(Ae,{type:"button",disabled:0===b,onClick:()=>{W(C)},children:"Empty Bin"})]}):(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Ae,{type:"button",disabled:!m.length,onClick:()=>{W(()=>f(e.name))},children:"Add Selected"}),(0,l.jsx)(Ae,{type:"button",disabled:!m.length,onClick:()=>{W(()=>v(e.name))},children:"Remove Selected"})]}))]})]},e.name)},_=e=>{const t=!n.includes(e),r=a===e;return(0,l.jsxs)(ve,{ref:E===e?O:null,$active:E===e,children:[(0,l.jsxs)(ke,{expanded:c,selected:r,$selected:r,title:A(e),onClick:()=>J(e),children:[(0,l.jsx)(i.UDU,{}),z===e?(0,l.jsx)(Ee,{autoFocus:!0,value:M,onClick:e=>e.stopPropagation(),onChange:e=>{e.currentTarget.setCustomValidity(""),D(e.target.value)},onKeyDown:t=>{if("Enter"===t.key){const n=M.trim();if(!n)return t.currentTarget.setCustomValidity("A tag name is required."),void t.currentTarget.reportValidity();W(async()=>{await x(e,n),N(null)})}"Escape"===t.key&&K()}}):c&&(0,l.jsx)("span",{children:A(e)})]}),c&&(0,l.jsxs)(je,{children:[(0,l.jsx)($e,{ref:E===e?L:null,type:"button",disabled:$,"aria-label":`Manage ${e} tag`,title:`Manage ${A(e)} tag`,onClick:t=>{t.stopPropagation(),T(E===e?null:e)},children:(0,l.jsx)(i.ZZB,{})}),E===e&&U((0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(Ae,{type:"button",disabled:$||S,onClick:()=>{W(()=>o(e))},children:t?"Unpin":"Pin"}),(0,l.jsx)(Ae,{type:"button",onClick:()=>{N(e),D(e)},children:"Rename"}),(0,l.jsx)(Ae,{type:"button",onClick:()=>{W(()=>g(e))},children:"Delete"}),(0,l.jsx)(Ae,{type:"button",disabled:!m.length,onClick:()=>{W(()=>f(e))},children:"Add Selected"}),(0,l.jsx)(Ae,{type:"button",disabled:!m.length,onClick:()=>{W(()=>v(e))},children:"Remove Selected"})]}))]})]},e)},G=t.filter(e=>!n.includes(e)),Y=t.filter(e=>n.includes(e));return(0,l.jsxs)(ge,{ref:I,expanded:c,children:[(0,l.jsxs)(be,{expanded:c,title:c?"Collapse notes explorer":"Menu",onClick:()=>p(!c),children:[(0,l.jsx)(i.ND1,{}),c&&(0,l.jsx)("span",{children:"Explorer"})]}),u&&(0,l.jsxs)(Ce,{expanded:c,title:"Expand Notes Explorer",onClick:()=>h(!u),children:[(0,l.jsx)(me.$ZN,{}),c&&(0,l.jsx)("span",{children:"Expand Notes Explorer"})]}),c&&(0,l.jsx)(ye,{children:"Locations"}),e.filter(e=>"top"===e.position).map(q),G.length>0&&c&&(0,l.jsx)(ye,{children:"Pinned Tags"}),G.length>0&&(0,l.jsx)(we,{$expanded:c,children:G.map(_)}),e.filter(e=>"bottom"===e.position).map(q),Y.length>0&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(fe,{role:"separator"}),c&&(0,l.jsx)(ye,{children:"Tags"}),(0,l.jsx)(we,{$expanded:c,children:Y.map(_)})]})]})},ge=o.Ay.div`
  width: ${e=>e.expanded?"200px":"44px"};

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
`,fe=o.Ay.div`
  width: 100%;
  height: 1px;
  margin: 8px 0 4px;
  background: var(--mavis-brand-border);
`,ve=o.Ay.div`
  position: relative;
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  gap: 4px;
  margin: 1px 0;
  z-index: ${({$active:e})=>e?9999:1};
`,be=(0,o.Ay)(he.K)`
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
`,ye=o.Ay.div`
  padding: 8px 8px 4px;
  color: var(--mavis-muted);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
`,we=o.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-left: ${({$expanded:e})=>e?"10px":"0"};
  padding-left: ${({$expanded:e})=>e?"6px":"0"};
  border-left: ${({$expanded:e})=>e?"1px solid var(--mavis-brand-border)":"0"};
`,ke=(0,o.Ay)(he.K)`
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
`,je=o.Ay.div`
  position: relative;
  flex: 0 0 22px;
`,Ce=(0,o.Ay)(he.K)`
  && svg {
    color: var(--mavis-brand) !important;
  }
`,$e=o.Ay.button`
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
`,Se=o.Ay.div`
  position: fixed;
  min-width: 160px;
  background: var(--mavis-surface);
  color: var(--mavis-text);
  border: 1px solid var(--mavis-brand-border);
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  z-index: 10000;
`,Ae=o.Ay.button`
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
`,Ee=o.Ay.input`
  width: 100px;
  margin-left: 8px;
  border: 1px solid var(--mavis-border);
  border-radius: 6px;
  background: var(--mavis-input);
  color: var(--mavis-text);
`;var Te=n(5369);const ze=({colors:e,onColorClicked:t,dropdownRef:n})=>(0,l.jsx)(Ne,{ref:n,onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:e.map(e=>(0,l.jsxs)(Me,{type:"button",onMouseDown:n=>{n.preventDefault(),n.stopPropagation(),t(e)},children:[(0,l.jsx)(De,{color:e}),(0,l.jsx)(Pe,{children:e})]},e))}),Ne=o.Ay.div`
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
`,Me=o.Ay.button`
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
`,De=o.Ay.div`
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
`,Pe=o.Ay.span`
  font-size: 12px;
  font-weight: 600;

  color: var(--mavis-text-secondary);
`;var Re=n(8214),Ie=n(8756);const Oe=new Map;Object.values(Ie.g).forEach(e=>{e.forEach(({n:e,u:t})=>{const n=String.fromCodePoint(...t.split("-").map(e=>parseInt(e,16)));Oe.set(t,{unified:t,emoji:n,name:e[e.length-1]||e[0],names:e})})});const Le=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),Fe=(e,t)=>{if(t===e)return 0;if(t.includes(e))return.5;const n=Math.max(1,Math.floor(Math.max(e.length,t.length)/4));if(Math.abs(e.length-t.length)>n)return null;const r=((e,t)=>{const n=Array.from({length:e.length+1},()=>Array(t.length+1).fill(0));for(let r=0;r<=e.length;r+=1)n[r][0]=r;for(let r=0;r<=t.length;r+=1)n[0][r]=r;for(let r=1;r<=e.length;r+=1)for(let o=1;o<=t.length;o+=1){const i=e[r-1]===t[o-1]?0:1;n[r][o]=Math.min(n[r-1][o]+1,n[r][o-1]+1,n[r-1][o-1]+i),r>1&&o>1&&e[r-1]===t[o-2]&&e[r-2]===t[o-1]&&(n[r][o]=Math.min(n[r][o],n[r-2][o-2]+1))}return n[e.length][t.length]})(e,t);return r<=n?r+1:e.length>=3&&((e,t)=>{let n=0;for(const r of t)if(r===e[n]&&(n+=1),n===e.length)return!0;return!1})(e,t)?n+1:null},Ke=(e,t,n)=>{let r=Number.POSITIVE_INFINITY;return e.forEach(e=>{const o=Le(e);if(o===t)return void(r=Math.min(r,0));if(o.startsWith(t))return void(r=Math.min(r,1));if(o.includes(t))return void(r=Math.min(r,2));const i=o.split(" ");let a=3;for(const t of n){const e=i.reduce((e,n)=>{var r;return Math.min(e,null!==(r=Fe(t,n))&&void 0!==r?r:1/0)},Number.POSITIVE_INFINITY);if(!Number.isFinite(e)){a=Number.POSITIVE_INFINITY;break}a+=e}r=Math.min(r,a)}),r};const Be=({emoji:e,onEmojiSelected:t,triggerRef:n,dropdownRef:o})=>{const[a,s]=r.useState(""),[c,p]=r.useState(null),u=r.useMemo(()=>function(e){const t=e.trim();if(!t)return[];const n=Le(t);if(!n)return Array.from(Oe.values()).filter(e=>e.emoji.includes(t)).slice(0,60);const r=n.split(" ");return Array.from(Oe.values()).map(e=>({emoji:e,score:Ke(e.names,n,r)})).filter(({score:e})=>Number.isFinite(e)).sort((e,t)=>e.score-t.score||e.emoji.name.localeCompare(t.emoji.name)).slice(0,60).map(({emoji:e})=>e)}(a),[a]);return r.useLayoutEffect(()=>{const e=()=>{const e=n.current;if(!e)return;const t=e.getBoundingClientRect(),r=Math.min(332,window.innerWidth-24),o=Math.min(410,window.innerHeight-24),i=t.bottom+8,a=i+o<=window.innerHeight-12?i:t.top-o-8>=12?t.top-o-8:Math.max(12,window.innerHeight-o-12),s=Math.max(12,Math.min(t.left,window.innerWidth-r-12));p({top:a,left:s,width:r})};return e(),window.addEventListener("resize",e),window.addEventListener("scroll",e,!0),()=>{window.removeEventListener("resize",e),window.removeEventListener("scroll",e,!0)}},[n]),c&&"undefined"!==typeof document?(0,d.createPortal)((0,l.jsxs)(Ue,{ref:o,role:"dialog","aria-label":"Emoji picker",style:{top:c.top,left:c.left,width:c.width},onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:[(0,l.jsxs)(He,{children:[(0,l.jsx)(i.CKj,{"aria-hidden":"true"}),(0,l.jsx)(Je,{type:"text","aria-label":"Search emojis",placeholder:"Search emojis",autoComplete:"off",autoFocus:!0,value:a,onChange:e=>s(e.currentTarget.value)}),a&&(0,l.jsx)(We,{type:"button","aria-label":"Clear emoji search",onClick:()=>s(""),children:(0,l.jsx)(i.yGN,{"aria-hidden":"true"})})]}),a.trim()?(0,l.jsx)(qe,{"aria-label":"Emoji search results",children:u.length?(0,l.jsx)(_e,{children:u.map(e=>(0,l.jsx)(Ge,{type:"button",title:e.name,"aria-label":e.name,onClick:()=>t(e.emoji),children:e.emoji},e.unified))}):(0,l.jsx)(Ye,{role:"status",children:"No emojis found. Try another search."})}):(0,l.jsx)(Re.Ay,{searchDisabled:!0,width:"100%",height:300,previewConfig:{showPreview:!1},style:{width:"100%",height:300,border:0,boxShadow:"none"},onEmojiClick:e=>t(e.emoji)}),e&&(0,l.jsx)(Ve,{type:"button",onClick:()=>t(""),children:"Remove emoji"})]}),document.body):null},Ue=o.Ay.div`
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
`,He=o.Ay.div`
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
`,Je=o.Ay.input`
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
`,We=o.Ay.button`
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
`,qe=o.Ay.div`
  min-height: 220px;
  max-height: 300px;
  overflow-y: auto;
  padding: 4px;
`,_e=o.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));
  gap: 4px;
`,Ge=o.Ay.button`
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
`,Ye=o.Ay.p`
  margin: 0;
  padding: 24px 12px;
  color: var(--mavis-muted);
  font-size: 13px;
  text-align: center;
`,Ve=o.Ay.button`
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
`,Ze=({options:e,onPicked:t,dropdownRef:n})=>(0,l.jsx)(Xe,{ref:n,onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:e.map((e,n)=>(0,l.jsx)(Qe,{type:"button",onMouseDown:n=>{n.preventDefault(),n.stopPropagation(),t(e)},children:(0,l.jsx)(et,{children:(0,l.jsx)(tt,{children:e.title})})},n))}),Xe=o.Ay.div`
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
`,Qe=o.Ay.button`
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
`,et=o.Ay.div`
  && {
    width: 100%;
    margin: 0;
  }

  display: flex;
  flex-direction: column;
  gap: 2px;

  min-width: 0;
`,tt=o.Ay.span`
  color: var(--mavis-text-secondary);

  font-size: 12px;
  font-weight: 600;

  line-height: 1.3;
`,nt=o.Ay.mark`
  border-radius: 2px;
  padding: 0 1px;
  background: #fde047;
  color: #713f12;
`,rt=({text:e,query:t,fuzzySearchEnabled:n})=>{const r=G(e,t,n);if(!r.length)return(0,l.jsx)(l.Fragment,{children:e});const o=[];let i=0;return r.forEach(t=>{t.start>i&&o.push(e.slice(i,t.start)),o.push((0,l.jsx)(nt,{children:e.slice(t.start,t.end)},`${t.start}-${t.end}`)),i=t.end}),i<e.length&&o.push(e.slice(i)),(0,l.jsx)(l.Fragment,{children:o})},ot=({title:e,emoji:t,titleRef:n,searchContent:r,fuzzySearchEnabled:o,readOnly:d,collapsed:c,isFavorite:p,isArchived:u,isTrashed:h,selected:m,onToggleSelection:x,toolboxOpen:g,setToolboxOpen:f,showColorPicker:v,showTemplatePicker:b,showEmojiPicker:y,setShowColorPicker:w,setShowTemplatePicker:k,setShowEmojiPicker:j,toolboxRef:C,emojiPickerRef:$,emojiDropdownRef:S,colorPickerRef:A,templatePickerRef:E,colorDropdownRef:T,templateDropdownRef:z,noteColors:N,templateOptions:M,onColorSelected:D,onTemplateSelected:P,onEmojiSelected:R,copyFormattedContent:I,onToggleFavorite:O,onDuplicateNote:L,onArchiveNote:F,onDeleteNote:K,onToggleCollapse:B,onTitleChange:U})=>(0,l.jsxs)(at,{children:[(0,l.jsxs)(st,{children:[(0,l.jsx)(it,{title:m?"Unselect note":"Select note",onClick:x,children:m?"\u2713":""}),(0,l.jsxs)(dt,{ref:$,children:[(0,l.jsx)(lt,{type:"button",disabled:d,title:t||"Choose note emoji","aria-label":"Choose note emoji","aria-haspopup":"dialog","aria-expanded":y,onClick:()=>j(e=>!e),children:t||(0,l.jsx)(i.WAO,{})}),y&&(0,l.jsx)(Be,{emoji:t,onEmojiSelected:R,triggerRef:$,dropdownRef:S})]}),(0,l.jsx)(ct,{ref:n,title:"Note name",role:"textbox",contentEditable:!d,suppressContentEditableWarning:!0,"data-placeholder":"\ud83d\ude4b Give me a name",onBlur:e=>U(e.currentTarget.innerText),children:(0,l.jsx)(rt,{text:e,query:r,fuzzySearchEnabled:o})})]}),(0,l.jsxs)(pt,{children:[p?(0,l.jsx)(he.K,{disabled:d,title:"Remove favorite",onClick:O,children:(0,l.jsx)(Te.gt3,{})}):(0,l.jsx)(he.K,{disabled:d,title:"Add favorite",onClick:O,children:(0,l.jsx)(i.usP,{})}),(0,l.jsxs)(ut,{ref:C,children:[(0,l.jsx)(ht,{type:"button",disabled:d,title:"Options","aria-label":"Options","aria-haspopup":"menu","aria-expanded":g,onClick:()=>f(e=>!e),children:(0,l.jsx)(i.ZZB,{})}),g&&(0,l.jsxs)(mt,{role:"menu","aria-label":"Options",children:[(0,l.jsxs)(gt,{type:"button",role:"menuitem",title:"Change note background color",disabled:d,onClick:()=>{w(!0),k(!1),f(!1)},children:[(0,l.jsx)(s.$di,{}),(0,l.jsx)("span",{children:"Color"})]}),(0,l.jsxs)(gt,{type:"button",role:"menuitem",title:"Apply template",disabled:d||0===M.length,onClick:()=>{w(!1),k(!0),f(!1)},children:[(0,l.jsx)(i.MRc,{}),(0,l.jsx)("span",{children:"Template"})]}),(0,l.jsx)(xt,{role:"separator"}),(0,l.jsxs)(gt,{type:"button",role:"menuitem",title:"Duplicate note",disabled:d,onClick:()=>{f(!1),L()},children:[(0,l.jsx)(i.nxz,{}),(0,l.jsx)("span",{children:"Duplicate"})]}),(0,l.jsxs)(gt,{type:"button",role:"menuitem",title:u?"Unarchive note":"Archive note",disabled:d,onClick:()=>{f(!1),F()},children:[(0,l.jsx)(i.OZ2,{}),(0,l.jsx)("span",{children:u?"Unarchive":"Archive"})]}),(0,l.jsxs)(gt,{type:"button",role:"menuitem",title:h?"Permanently delete note":"Move to trash",disabled:d,$danger:!0,onClick:()=>{f(!1),K()},children:[(0,l.jsx)(i.IXo,{}),(0,l.jsx)("span",{children:h?"Delete permanently":"Delete"})]})]}),v&&(0,l.jsx)(ft,{ref:A,children:(0,l.jsx)(ze,{colors:N,onColorClicked:D,dropdownRef:T})}),b&&(0,l.jsx)(ft,{ref:E,children:(0,l.jsx)(Ze,{options:M,onPicked:P,dropdownRef:z})})]}),(0,l.jsx)(he.K,{title:"Copy note",onClick:I,children:(0,l.jsx)(i.nxz,{})}),c?(0,l.jsx)(he.K,{title:"Expand note",onClick:B,children:(0,l.jsx)(a.BSQ,{})}):(0,l.jsx)(he.K,{title:"Collapse note",onClick:B,children:(0,l.jsx)(a.q2p,{})})]})]}),it=o.Ay.span`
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
`,at=o.Ay.header`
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
`,st=o.Ay.strong`
  width: 100%;

  display: flex;
  align-items: center;
  gap: 8px;

  margin: 0;
  padding: 0;

  color: var(--mavis-text);
`,dt=o.Ay.div`
  && {
    width: auto;
    margin: 0;
  }

  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin: 0;
`,lt=o.Ay.button`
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
`,ct=o.Ay.span`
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

  @media (max-width: 560px) {
    font-size: 13px;
  }
`,pt=o.Ay.span`
  position: relative;

  width: auto;

  display: flex;
  align-items: center;
  justify-content: flex-end;

  margin: 0;
  padding: 0;

  z-index: 8;
`,ut=o.Ay.div`
  && {
    width: auto;
    margin: 0;
  }

  position: relative;
  display: flex;
  align-items: center;
  flex: 0 0 auto;
`,ht=o.Ay.button`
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
`,mt=o.Ay.div`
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
`,xt=o.Ay.div`
  height: 1px;
  flex: 0 0 1px;
  margin: 4px 6px;
  background: var(--mavis-brand-border);
`,gt=o.Ay.button`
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
`,ft=o.Ay.div`
  && {
    width: max-content;
    margin: 0;
  }

  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 21;
  width: max-content;
`;var vt=n(8849),bt=n(5709),yt=n(8420),wt=n(6801),kt=n(8452),jt=n(285),Ct=n(4853),$t=n(8550),St=n(3596),At=n(5312),Et=n.n(At);const Tt=e=>{const t=e=>{for(let o=0;o<e.children.length;o+=1){const i=e.children[o];if("text"===i.type){var n,r;const t=null===(n=i.position)||void 0===n||null===(r=n.start)||void 0===r?void 0:r.offset;void 0!==t&&(e.children[o]={type:"element",tagName:"span",properties:{"data-note-source-start":t},children:[i]})}else"element"===i.type&&t(i)}};t(e)},zt=()=>Tt,Nt=(e,t,n)=>{if(null===e||void 0===e||!e.start||!e.end)return;const r=e.start.offset;return{...e,start:{...e.start,offset:void 0===r?e.start.offset:r+t},end:{...e.end,offset:void 0===r?e.end.offset:r+n}}},Mt=(e,t)=>n=>((e,t,n)=>{if(!t.trim())return e;const r=e=>{for(let o=0;o<e.children.length;o+=1){const i=e.children[o];if("text"===i.type){const r=G(i.value,t,n);if(!r.length)continue;const a=[];let s=0;r.forEach(e=>{e.start>s&&a.push({type:"text",value:i.value.slice(s,e.start),position:Nt(i.position,s,e.start)});const t={type:"text",value:i.value.slice(e.start,e.end),position:Nt(i.position,e.start,e.end)};a.push({type:"element",tagName:"mark",properties:{},children:[t],position:Nt(i.position,e.start,e.end)}),s=e.end}),s<i.value.length&&a.push({type:"text",value:i.value.slice(s),position:Nt(i.position,s,i.value.length)}),e.children[o]={type:"element",tagName:"span",properties:{},children:a,position:i.position}}else"element"===i.type&&r(i)}};return r(e),e})(n,e,t),Dt=({label:e,expression:t,onExecute:n,disabled:r})=>(0,l.jsx)("button",{className:"markdownButton",disabled:r,onClick:()=>n(t),children:e}),Pt=({darkMode:e,value:t,searchContent:n,fuzzySearchEnabled:r,readOnly:o,editing:i,onEditorFocus:a,onEditorBlur:s,textareaRef:d,markdownRef:c,setValue:p,setEditing:u,onSave:h,onMarkdownClick:m,processMarkdown:x,onExecuteExpression:g})=>{if(i)return(0,l.jsx)(Lt,{$darkMode:e,ref:d,readOnly:o,placeholder:"* \u2753 What do you have for today?\n\n<markdown editor>",autoFocus:!0,value:t||"",onFocus:e=>{const t=e.currentTarget;t.style.height="auto",t.style.height=`${t.scrollHeight}px`,a(t)},onChange:e=>{const t=e.currentTarget;t.style.height=`${t.scrollHeight}px`,p(e.target.value)},onBlur:e=>{var t;const n=e.relatedTarget;"true"!==(null===n||void 0===n||null===(t=n.dataset)||void 0===t?void 0:t.keepeditor)?(s(e.currentTarget),h(),u(!1)):h()}});const f=x(t||"* \u2753 What do you have for today?");return(0,l.jsx)(Rt,{$darkMode:e,ref:c,onClick:e=>{if(o)return;const n=e.target;if(n.closest("button"))return;const r=f===t?((e,t,n)=>{var r,o,i;const a=document,s=null===(r=a.caretPositionFromPoint)||void 0===r?void 0:r.call(a,t,n),d=(null===s||void 0===s?void 0:s.offsetNode.nodeType)===Node.TEXT_NODE,l=d?null:null===(o=a.caretRangeFromPoint)||void 0===o?void 0:o.call(a,t,n),c=d?null===s||void 0===s?void 0:s.offsetNode:null===l||void 0===l?void 0:l.startContainer,p=d?null===s||void 0===s?void 0:s.offset:null===l||void 0===l?void 0:l.startOffset;if(!c||void 0===p||c.nodeType!==Node.TEXT_NODE||!e.contains(c))return null;const u=null===(i=c.parentElement)||void 0===i?void 0:i.closest("[data-note-source-start]"),h=null===u||void 0===u?void 0:u.getAttribute("data-note-source-start");if(null===h||void 0===h)return null;const m=Number(h)+p;return Number.isFinite(m)?m:null})(e.currentTarget,e.clientX,e.clientY):null;m(n.innerText||n.textContent||"",r)},children:(0,l.jsx)(vt.oz,{rehypePlugins:[bt.A,[Mt,n,r],zt],components:{mark:({node:e,children:t})=>(0,l.jsx)(nt,{children:t}),button(e){var t,n,r;const i=decodeURIComponent(String(null!==(t=null===(n=e.node)||void 0===n||null===(r=n.properties)||void 0===r?void 0:r.dataExpression)&&void 0!==t?t:""));return(0,l.jsx)(Dt,{label:String(e.children),expression:i,onExecute:g,disabled:o})},table:({node:e,children:t,...n})=>(0,l.jsx)(It,{children:(0,l.jsx)("table",{...n,children:t})}),img:({node:e,...t})=>(0,l.jsx)(Ot,{children:(0,l.jsx)("img",{...t,alt:t.alt||""})})},remarkPlugins:[[kt.A,{padSpaceAfter:!1,emoticon:!0}],[$t.A,{tight:!0,ordered:!0}],[yt.A,{stringLength:Et()}],jt.A,Ct.A,St.A,wt.A],children:f})})},Rt=o.Ay.div`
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
`,It=o.Ay.div`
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
`,Ot=o.Ay.span`
  display: inline-block;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  vertical-align: bottom;

  img {
    display: block;
    max-width: none;
  }
`,Lt=o.Ay.textarea`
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
`,Ft=({date:e,tags:t,searchContent:n,fuzzySearchEnabled:o,availableTags:s,readOnly:c,tagPickerRef:p,tagDropdownRef:u,showTagPicker:h,creatingTag:m,newTagName:x,setShowTagPicker:g,setCreatingTag:f,setNewTagName:v,onDateChange:b,hasTag:y,toggleTag:w,createTag:k,formatTag:j,formatDate:C})=>{const $=r.useRef(null);return(0,l.jsxs)(Kt,{children:[(0,l.jsx)(Bt,{$disabled:c,"aria-disabled":c,onClick:()=>{var e,t,n;c||(null===(e=$.current)||void 0===e||null===(t=e.showPicker)||void 0===t||t.call(e),null===(n=$.current)||void 0===n||n.click())},children:C(e)}),(0,l.jsx)("input",{ref:$,type:"date",value:e,style:{display:"none"},onChange:e=>b(e.target.value)}),t.map(e=>(0,l.jsx)(Ut,{type:"button",disabled:c,onClick:()=>w(e),children:(0,l.jsx)(rt,{text:j(e),query:n,fuzzySearchEnabled:o})},e)),(0,l.jsxs)(Ht,{ref:p,children:[!c&&(0,l.jsx)(Jt,{type:"button",title:"Add tag","aria-label":"Add tag",onClick:()=>g(!h),children:(0,l.jsx)(a.n4h,{})}),h&&(0,d.createPortal)((0,l.jsxs)(Wt,{ref:u,children:[s.map(e=>(0,l.jsxs)(qt,{className:y(e)?"selected":"",onClick:()=>{c||w(e)},children:[(0,l.jsx)(i.cnX,{}),(0,l.jsx)("span",{children:j(e)})]},e)),m?(0,l.jsx)(Gt,{autoFocus:!0,placeholder:"Tag name...",value:x,onChange:e=>!c&&v(e.target.value),onKeyDown:e=>{c||"Enter"!==e.key||k(x),"Escape"===e.key&&(f(!1),v(""))},onBlur:()=>{if(c)return f(!1),void v("");x.trim()?k(x):f(!1)}}):(0,l.jsxs)(_t,{onClick:()=>!c&&f(!0),children:[(0,l.jsx)(i.cnX,{}),"New Tag"]})]}),document.body)]})]})},Kt=o.Ay.div`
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
`,Bt=o.Ay.span`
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
`,Ut=o.Ay.button`
  display: flex;
  align-items: center;

  padding: 4px 10px;
  border: 0;

  border-radius: 999px;

  background: var(--mavis-brand-soft);
  color: var(--mavis-text);

  font: inherit;
  font-size: 11px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;

  &:hover:not(:disabled) {
    background: var(--mavis-secondary-bg-hover);
  }

  &:disabled {
    background: var(--mavis-surface-hover);
    color: var(--mavis-disabled);
    cursor: default;
  }
`,Ht=o.Ay.div`
  && {
    width: fit-content;
    margin-left: 0;
  }

  position: relative;
  flex: 0 0 auto;
  width: fit-content;
  margin: 0;
`,Jt=o.Ay.button`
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
`,Wt=o.Ay.div`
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
`,qt=o.Ay.span`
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
`,_t=o.Ay.span`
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
`,Gt=o.Ay.input`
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
`,Yt=(e={})=>{const t=new Date;return{now:t,year:t.getFullYear(),month:t.getMonth()+1,week:Math.ceil(((t.getTime()-new Date(t.getFullYear(),0,1).getTime())/864e5+new Date(t.getFullYear(),0,1).getDay()+1)/7),countDates:e=>new Set(String(e||"").split(",").map(e=>e.trim()).filter(Boolean)).size,hasDate:(e,t)=>String(e||"").includes(t),...e}},Vt=(e,t={},n=!1,r=0)=>{const o=new Date;return(e=e.replace(/@date\b/g,()=>o.toLocaleDateString()).replace(/@time\b/g,()=>o.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})).replace(/@datetime\b/g,()=>o.toLocaleString()).replace(/@dayofweek\b/g,()=>o.toLocaleDateString(void 0,{weekday:"long"})).replace(/@week\b/g,()=>String(t.week)).replace(/@month\b/g,()=>String(o.getMonth()+1)).replace(/@monthname\b/g,()=>o.toLocaleDateString(void 0,{month:"long"})).replace(/@year\b/g,()=>String(o.getFullYear())).replace(/@today\b/g,()=>o.toLocaleDateString()).replace(/@weather\b/g,()=>t.weather||"@weather").replace(/@temperature\b/g,()=>t.temperature||"@temperature").replace(/@city\b/g,()=>t.city||"@city").replace(/@country\b/g,()=>t.country||"@country").replace(/@upper\((.*?)\)/g,(e,t)=>t.toUpperCase()).replace(/@lower\((.*?)\)/g,(e,t)=>t.toLowerCase()).replace(/@select\[(.*?)\|(.*?)\]/g,(e,t)=>t.trim()).replace(/@bmi\(([\d.]+),([\d.]+)\)/g,(e,t,n)=>{const r=Number(t),o=Number(n);return r&&o?(r/(o*o)).toFixed(1):"[BMI error]"}).replace(/@calculate\((.*?)\)/g,(e,t)=>{try{return String(Function(`return (${t})`)())}catch{return"[Calculation error]"}}).replace(/@countdown\((.*?)\)/g,(e,t)=>{const n=new Date(t).getTime()-o.getTime();return String(Math.max(0,Math.ceil(n/864e5)))}).replace(/@rating\((\d+)\)/g,(e,t)=>{const n=Math.max(0,Math.min(5,Number(t)));return`${"\u2605".repeat(n)}${"\u2606".repeat(5-n)}`}).replace(/@progress\((-?[\d.]+)\)/g,(e,n)=>{const r=Math.max(-1,Math.min(1,Number(n))),o=t.isMobile?5:10,i=Math.abs(r),a=`${Math.round(100*r)}%`,s=Math.round(i*o);let d=r>=0?"\u2588".repeat(s)+"\u2591".repeat(o-s):"\u2591".repeat(o-s)+"\u2588".repeat(s);const l=Math.max(0,Math.floor((o-a.length)/2));return d.slice(0,l)+a+d.slice(l+a.length)}).replace(/@eval\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(e,n)=>{try{const e=Function(...Object.keys(t),`return (${n})`);return String(e(...Object.values(t)))}catch{return"[Expression error]"}})).includes("@")&&r<5?Vt(e,t,n,r+1):e},Zt=/^\$\{([a-zA-Z_]\w*)\}=(.*)$/gm,Xt=(e,t)=>{const n={};e.replace(Zt,(e,t,r)=>(n[t]=r.trim(),""));let r=!0;for(;r;){r=!1;for(const[e,o]of Object.entries(n)){if(!o.includes("@"))continue;const i=Vt(Qt(o,n),Yt({...t,...n}));i!==o&&(n[e]=i,r=!0)}}return n},Qt=(e,t)=>e.replace(/\$\{([a-zA-Z_]\w*)\}/g,(e,n)=>{var r;return null!==(r=t[n])&&void 0!==r?r:""}),en=(e,t,n)=>{const r=Xt(e),o=Yt({...t,...Object.fromEntries(Object.entries(r).map(([e,t])=>{if(""===t)return[e,""];const n=Number(t);return[e,Number.isNaN(n)?t:n]}))});return Vt(Qt((e=>e.replace(/^\$\{([a-zA-Z_]\w*)\}=(.*)$/gm,""))((e=>e.replace(/@button\(\s*([^,]+?)\s*,\s*(.+?)\s*\)/g,(e,t,n)=>`<button data-expression="${encodeURIComponent(n.trim())}">${t}</button>`))(e)),r),o,n)};function tn(){const[e,t]=(0,r.useState)(""),[n,o]=(0,r.useState)(""),[i,a]=(0,r.useState)({city:"",country:""});return(0,r.useEffect)(()=>{(async()=>new Promise((e,t)=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(async({coords:n})=>{try{const t=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${n.latitude}&longitude=${n.longitude}&current=temperature_2m,weather_code`),d=await t.json();let l="",c="";try{var r,o,i,a;const e=await fetch(`https://geocode.maps.co/reverse?lat=${n.latitude}&lon=${n.longitude}&api_key=6a769ff32713b140131224gcj534262`),t=await e.json();l=(null===(r=t.address)||void 0===r?void 0:r.city)||(null===(o=t.address)||void 0===o?void 0:o.town)||(null===(i=t.address)||void 0===i?void 0:i.village)||"",c=(null===(a=t.address)||void 0===a?void 0:a.country)||""}catch{console.warn("Reverse geocoding failed")}e({temperature:`${Math.round(d.current.temperature_2m)}\xb0C`,weather:(s=d.current.weather_code,0===s?"\u2600\ufe0f Sunny":[1,2].includes(s)?"\ud83c\udf24\ufe0f Partly Cloudy":3===s?"\u2601\ufe0f Cloudy":[45,48].includes(s)?"\ud83c\udf2b\ufe0f Foggy":[51,53,55,56,57].includes(s)?"\ud83c\udf26\ufe0f Light Rain":[61,63,65,66,67].includes(s)?"\ud83c\udf27\ufe0f Rainy":[71,73,75,77].includes(s)?"\u2744\ufe0f Snowing":[80,81,82].includes(s)?"\ud83c\udf27\ufe0f Rain Showers":[95,96,99].includes(s)?"\u26c8\ufe0f Stormy":"\u2601\ufe0f Cloudy"),city:l,country:c})}catch(d){t(d)}var s}):t(new Error("Geolocation not available"))}))().then(e=>{t(e.temperature),o(e.weather),a({city:e.city,country:e.country})}).catch(console.error)},[]),{temperature:e,weather:n,location:i}}var nn=n(6178);const rn=(e,t,n)=>{let r=0;for(;r<e.length&&r<t.length&&e[r]===t[r];)r+=1;let o=0;for(;o<e.length-r&&o<t.length-r&&e[e.length-1-o]===t[t.length-1-o];)o+=1;if(n<=r)return n;return n>=e.length-o?n+t.length-e.length:t.length-o},on=({id:e,date:t,content:n,emoji:o,searchContent:i,fuzzySearchEnabled:a,notesLocked:s,onChangeContent:d,onChangeEmoji:c,onChangeDate:p,onDuplicateNote:u,onArchiveNote:h,onDeleteNote:m,tags:x,selected:g,onToggleSelection:f,templateOptions:v,onEditorFocus:b,onEditorBlur:y})=>{const[w,k]=r.useState(!1),[j,C]=r.useState(!1),[$,S]=r.useState(!1),[A,E]=r.useState(!1),[T,z]=r.useState(!1),N=r.useRef(null),M=r.useRef(null),D=r.useRef(null),P=r.useRef(null),R=r.useRef(null),I=r.useRef(null),O=r.useRef(null),L=r.useRef(null),F=r.useRef(null),K=r.useRef(null),H=r.useRef(null),J=r.useRef(null),[W,q]=r.useState(window.innerWidth<1260),{darkMode:_}=(0,nn.D)(),{temperature:G,weather:Y,location:V}=tn(),{setCursorPosition:Z,findBestCursorPosition:X}=function({editing:e,textareaRef:t}){const[n,o]=(0,r.useState)(null);return(0,r.useEffect)(()=>{if(!e||!t.current||null===n)return;const r=t.current;r.focus(),r.setSelectionRange(n,n);const o=requestAnimationFrame(()=>{if(!r.isConnected)return;const e=document.createElement("div"),t=window.getComputedStyle(r);e.style.position="absolute",e.style.visibility="hidden",e.style.whiteSpace="pre-wrap",e.style.wordWrap="break-word",e.style.boxSizing=t.boxSizing,e.style.font=t.font,e.style.lineHeight=t.lineHeight,e.style.letterSpacing=t.letterSpacing,e.style.wordSpacing=t.wordSpacing,e.style.textIndent=t.textIndent,e.style.tabSize=t.tabSize,e.style.padding=t.padding,e.style.border=t.border,e.style.width=t.width,e.textContent=`${r.value.substring(0,n)}\u200b`,document.body.appendChild(e);const o=e.offsetHeight;document.body.removeChild(e);const i=r.getBoundingClientRect().top;let a=r.parentElement;for(;a;){const e=window.getComputedStyle(a).overflowY;if("auto"===e||"scroll"===e||"overlay"===e){const e=a.getBoundingClientRect().top,t=a.scrollTop+i+o-e-a.clientHeight/2;return void a.scrollTo({top:Math.max(0,t),behavior:"smooth"})}a=a.parentElement}window.scrollTo({top:Math.max(0,window.scrollY+i+o-window.innerHeight/2),behavior:"smooth"})});return()=>cancelAnimationFrame(o)},[e,n,t]),{cursorPosition:n,setCursorPosition:o,findBestCursorPosition:(e,t)=>{const n=e.replace(/[\u2588\u2591]+/g,"").replace(/\d+(?:<strong data-lexical-text="true">\.<\/strong>\d+)?%?/g,"").replace(/\s+/g," ").trim();if(!n)return t.length;const r=n.split(" ");for(let o=Math.min(r.length,8);o>=2;o--)for(let e=0;e<=r.length-o;e++){const n=r.slice(e,e+o).join(" "),i=t.indexOf(n);if(i>=0)return i}for(const o of r){if(o.length<4)continue;const e=t.indexOf(o);if(e>=0)return e}return t.length}}}({editing:w,textareaRef:N});!function({tagPickerRef:e,tagDropdownRef:t,colorPickerRef:n,colorDropdownRef:o,templatePickerRef:i,templateDropdownRef:a,toolboxRef:s,emojiPickerRef:d,emojiDropdownRef:l,closeTagPicker:c,closeColorPicker:p,closeTemplatePicker:u,closeEmojiPicker:h,closeToolbox:m}){(0,r.useEffect)(()=>{const r=r=>{var x,g,f,v,b,y,w,k,j,C,$,S,A,E,T,z,N,M;const D=r.target,P=null!==(x=null===(g=e.current)||void 0===g?void 0:g.contains(D))&&void 0!==x&&x,R=null!==(f=null===(v=t.current)||void 0===v?void 0:v.contains(D))&&void 0!==f&&f;P||R||c();const I=null!==(b=null===(y=n.current)||void 0===y?void 0:y.contains(D))&&void 0!==b&&b,O=null!==(w=null===(k=o.current)||void 0===k?void 0:k.contains(D))&&void 0!==w&&w;I||O||p();const L=null!==(j=null===(C=i.current)||void 0===C?void 0:C.contains(D))&&void 0!==j&&j,F=null!==($=null===(S=a.current)||void 0===S?void 0:S.contains(D))&&void 0!==$&&$;L||F||u();const K=null!==(A=null===(E=d.current)||void 0===E?void 0:E.contains(D))&&void 0!==A&&A,B=null!==(T=null===(z=l.current)||void 0===z?void 0:z.contains(D))&&void 0!==T&&T;K||B||h(),null!==(N=null===(M=s.current)||void 0===M?void 0:M.contains(D))&&void 0!==N&&N||m()};return document.addEventListener("pointerdown",r),()=>{document.removeEventListener("pointerdown",r)}},[e,t,n,o,i,a,s,d,l,c,p,u,h,m])}({tagPickerRef:P,tagDropdownRef:K,colorPickerRef:R,colorDropdownRef:H,templatePickerRef:I,templateDropdownRef:J,toolboxRef:O,emojiPickerRef:L,emojiDropdownRef:F,closeTagPicker:()=>{ie(!1),se(!1)},closeColorPicker:()=>{S(!1)},closeTemplatePicker:()=>{E(!1)},closeEmojiPicker:()=>{z(!1)},closeToolbox:()=>{C(!1)}}),r.useEffect(()=>{const e=()=>{q(window.innerWidth<1260)};return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);const Q=r.useMemo(()=>le(n,B),[n]),ee="string"===typeof Q.color&&Q.color||"#eee",te=s,{showTagPicker:ne,creatingTag:re,newTagName:oe,setShowTagPicker:ie,setCreatingTag:se,setNewTagName:pe,hasTag:ue,toggleTag:he,createTag:me}=function({tags:e,onTagsChange:t}){const[n,o]=(0,r.useState)(!1),[i,a]=(0,r.useState)(!1),[s,d]=(0,r.useState)(""),l=t=>e.includes(t),c=n=>{console.log("current tags",e);const r=Array.from(new Set(l(n)?e.filter(e=>e!==n):[...e,n]));console.log("updated tags",r),t(r)};return{showTagPicker:n,creatingTag:i,newTagName:s,setShowTagPicker:o,setCreatingTag:a,setNewTagName:d,hasTag:l,toggleTag:c,createTag:e=>{const t=e.trim().toLowerCase();t&&(c(t),d(""),a(!1))}}}({tags:Q.tags,onTagsChange:t=>{te||d(e,JSON.stringify({...Q,tags:t}))}}),xe=r.useCallback(e=>ue("templates")?e:((e,t={})=>{const n=new Date;return e.replace(/\/date\b/g,()=>n.toLocaleDateString()).replace(/\/time\b/g,()=>n.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})).replace(/\/datetime\b/g,()=>n.toLocaleString()).replace(/\/dayofweek\b/g,()=>n.toLocaleDateString(void 0,{weekday:"long"})).replace(/\/month\b/g,()=>String(n.getMonth()+1)).replace(/\/quarter\b/g,()=>String(Math.floor(n.getMonth()/3)+1)).replace(/\/week\b/g,()=>{const e=new Date(n);e.setHours(0,0,0,0),e.setDate(e.getDate()+3-(e.getDay()+6)%7);const t=new Date(e.getFullYear(),0,4);return String(1+Math.round(((e.getTime()-t.getTime())/864e5-3+(t.getDay()+6)%7)/7))}).replace(/\/monthname\b/g,()=>n.toLocaleDateString(void 0,{month:"long"})).replace(/\/year\b/g,()=>String(n.getFullYear())).replace(/\/today\b/g,()=>n.toLocaleDateString()).replace(/\/yesterday\b/g,()=>{const e=new Date(n);return e.setDate(e.getDate()-1),e.toLocaleDateString()}).replace(/\/tomorrow\b/g,()=>{const e=new Date(n);return e.setDate(e.getDate()+1),e.toLocaleDateString()}).replace(/\/weather\b/g,()=>t.weather||"/weather").replace(/\/temperature\b/g,()=>t.temperature||"/temperature").replace(/\/city\b/g,()=>t.city||"/city").replace(/\/country\b/g,()=>t.country||"/country").replace(/\/moon\b/g,()=>{const e=2551443,t=(n.getTime()/1e3-new Date("2001-01-24").getTime()/1e3)%e/e;return t<.03?"\ud83c\udf11 New Moon":t<.22?"\ud83c\udf12 Waxing Crescent":t<.28?"\ud83c\udf13 First Quarter":t<.47?"\ud83c\udf14 Waxing Gibbous":t<.53?"\ud83c\udf15 Full Moon":t<.72?"\ud83c\udf16 Waning Gibbous":t<.78?"\ud83c\udf17 Last Quarter":"\ud83c\udf18 Waning Crescent"}).replace(/\/season\b/g,()=>{const e=n.getMonth()+1;return[12,1,2].includes(e)?"\u2600\ufe0f Summer":[3,4,5].includes(e)?"\ud83c\udf42 Autumn":[6,7,8].includes(e)?"\u2744\ufe0f Winter":"\ud83c\udf38 Spring"}).replace(/\/guid\b/g,()=>crypto.randomUUID()).replace(/\/uuid\b/g,()=>crypto.randomUUID()).replace(/\/random\((\d+),(\d+)\)/g,(e,t,n)=>{const r=Number(t),o=Number(n);return String(Math.floor(Math.random()*(o-r+1))+r)}).replace(/\/random\((\d+)\)/g,(e,t)=>String(Math.floor(Math.random()*Number(t))+1)).replace(/\/random\b/g,()=>String(Math.floor(100*Math.random())+1)).replace(/\/password\((\d+)\)/g,(e,t)=>{const n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*",r=Number(t);return Array.from({length:r},()=>n[Math.floor(70*Math.random())]).join("")}).replace(/\/password\b/g,()=>{const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";return Array.from({length:12},()=>e[Math.floor(70*Math.random())]).join("")}).replace(/\/barcode\((.*?)\)/g,(e,t)=>`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(t)}`).replace(/\/qrcode\((.*?)\)/g,(e,t)=>`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(t)}`).replace(/\/upper\((.*?)\)/g,(e,t)=>t.toUpperCase()).replace(/\/lower\((.*?)\)/g,(e,t)=>t.toLowerCase()).replace(/\/stars\((\d+)\)/g,(e,t)=>"\u2b50".repeat(Math.max(0,Math.min(Number(t),10)))).replace(/\/age\((.*?)\)/g,(e,t)=>{const r=new Date(t);let o=n.getFullYear()-r.getFullYear();const i=n.getMonth()-r.getMonth();return(i<0||0===i&&n.getDate()<r.getDate())&&o--,String(o)}).replace(/\/countdown\((.*?)\)/g,(e,t)=>{const r=new Date(t).getTime()-n.getTime();return String(Math.max(0,Math.ceil(r/864e5)))}).replace(/\/lorem\((\d+)\)/g,(e,t)=>{const n="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua".split(" ");return Array.from({length:Number(t)},(e,t)=>n[t%n.length]).join(" ")}).replace(/\/lorem\b/g,()=>"Lorem ipsum dolor sit amet, consectetur adipiscing elit.").replace(/\/eval\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(e,n)=>{try{const e=Function(...Object.keys(t),`return (${n})`);return String(e(...Object.values(t)))}catch{return"[Expression error]"}})})(e,{weather:Y,temperature:G,city:V.city,country:V.country}),[ue,V.city,V.country,G,Y]),[ge,fe]=r.useState(Q.text||""),ve=r.useRef(null),be=r.useRef(Q.text||""),ye=r.useRef({text:Q.text||"",title:Q.title||""}),we=r.useCallback(e=>{const t=N.current;if(w&&t&&document.activeElement===t&&t.value!==e){const n=t.value;ve.current={start:rn(n,e,t.selectionStart),end:rn(n,e,t.selectionEnd),direction:t.selectionDirection,scrollTop:t.scrollTop}}fe(t=>t===e?t:e)},[w]);r.useLayoutEffect(()=>{const e=ve.current;if(!e)return;const t=N.current;if(!w||!t)return void(ve.current=null);ve.current=null;const n=t.value.length;t.setSelectionRange(Math.min(e.start,n),Math.min(e.end,n),e.direction),t.scrollTop=e.scrollTop},[w,ge]),r.useEffect(()=>{ye.current={text:Q.text||"",title:Q.title||""}},[Q.text,Q.title]),r.useEffect(()=>{const e=Q.text||"",t=be.current;t!==e&&(be.current=e,w&&ge!==t||we(e))},[w,Q.text,we,ge]);const ke=r.useCallback((t,n)=>{var r,o,i,a,s;const l=null!==t&&void 0!==t?t:w&&null!==(r=null===(o=N.current)||void 0===o?void 0:o.value)&&void 0!==r?r:ge,c=null!==(i=null!==(a=null!==n&&void 0!==n?n:null===(s=D.current)||void 0===s?void 0:s.innerText)&&void 0!==a?a:Q.title)&&void 0!==i?i:"",p=xe(l),u=xe(c),h=ye.current;h.text===p&&h.title===u||(ye.current={text:p,title:u},we(p),d(e,JSON.stringify({...Q,text:p,title:u})).catch(e=>{console.error("Failed to autosave note.",e),ye.current.text===p&&ye.current.title===u&&(ye.current=h)}))},[w,e,xe,Q,d,we,ge]);r.useEffect(()=>{if(!w||te)return;const e=window.setTimeout(()=>ke(),500);return()=>window.clearTimeout(e)},[w,te,ke,ge]),r.useEffect(()=>{const e=()=>ke(),t=()=>{"hidden"===document.visibilityState&&ke()};return document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),()=>{document.removeEventListener("visibilitychange",t),window.removeEventListener("pagehide",e),window.removeEventListener("beforeunload",e)}},[ke]),r.useEffect(()=>{var e;te&&(S(!1),E(!1),z(!1),ie(!1),se(!1),C(!1),w&&(null===(e=N.current)||void 0===e||e.blur()))},[w,te,se,ie,S,E,z,C]);return(0,l.jsx)(an,{selected:g,$overlayOpen:j||$||A||T,children:(0,l.jsxs)("div",{className:"ContentContainer",style:{backgroundColor:de(ee,_)},children:[(0,l.jsx)(ot,{title:Q.title,emoji:o||"",titleRef:D,searchContent:i,fuzzySearchEnabled:a,readOnly:s,collapsed:Q.collapsed,isArchived:ue("archive"),isTrashed:ue("trash"),selected:g,onToggleSelection:()=>f(e),toolboxOpen:j,setToolboxOpen:C,showColorPicker:$,showTemplatePicker:A,showEmojiPicker:T,setShowColorPicker:S,setShowTemplatePicker:E,setShowEmojiPicker:z,toolboxRef:O,emojiPickerRef:L,emojiDropdownRef:F,colorPickerRef:R,templatePickerRef:I,colorDropdownRef:H,templateDropdownRef:J,noteColors:ae,templateOptions:v,onColorSelected:t=>{te||(d(e,JSON.stringify({...Q,color:t})),S(!1),C(!1))},onTemplateSelected:t=>{if(te)return;let n=t.text.replace(/\\\$\{/g,"${");n=xe(n);const r=Array.from(new Set([...Q.tags||[],...t.tags||[]]));d(e,JSON.stringify({...Q,collapsed:!1,color:t.color,text:n,title:xe(t.title),tags:r})),c(e,t.emoji||"").catch(e=>{console.error("Failed to apply template emoji.",e)}),fe(n),E(!1),C(!1)},onEmojiSelected:t=>{te||(z(!1),c(e,t).catch(e=>{console.error("Failed to save note emoji.",e)}))},isFavorite:ue("favorite"),copyFormattedContent:async()=>{if(!M.current)return;const e=M.current.innerHTML,t=M.current.innerText;await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([e],{type:"text/html"}),"text/plain":new Blob([t],{type:"text/plain"})})])},onDuplicateNote:()=>{u(e)},onArchiveNote:()=>{h(e)},onDeleteNote:()=>{m(e)},onToggleFavorite:()=>{te||he("favorite")},onToggleCollapse:()=>{d(e,JSON.stringify({...Q,collapsed:!Q.collapsed}))},onTitleChange:e=>ke(void 0,e)}),!Q.collapsed&&(0,l.jsx)(Pt,{darkMode:_,value:ge,searchContent:i,fuzzySearchEnabled:a,readOnly:te,editing:w,onEditorFocus:t=>b(e,t),onEditorBlur:t=>y(e,t),textareaRef:N,markdownRef:M,setValue:fe,setEditing:k,processMarkdown:e=>en(e,{temperature:G,weather:Y,city:V.city,country:V.country},W),onExecuteExpression:t=>{if(te)return;const n=((e,t,n)=>{const r=t.match(/^\$\{(\w+)\}=(.*)$/);if(!r)return e;const o=r[1];let i=r[2];const a=Xt(e);i=Vt(i,Yt({...n,...a})),i=i.replace(/\$\{([a-zA-Z_]\w*)\}/g,(e,t)=>{var n;return JSON.stringify(null!==(n=a[t])&&void 0!==n?n:"")});const s="${"+o+"}="+Function(`return (${i})`)(),d=new RegExp(`^\\$\\{${o}\\}\\s*=([^\\r\\n]*)`,"m");return d.test(e)?e.replace(d,s):e.trimEnd()+"\n"+s})(ge,t,{temperature:G,weather:Y,city:V.city,country:V.country});fe(n),d(e,JSON.stringify({...Q,text:n}))},onSave:()=>{var e,t;return ke(null!==(e=null===(t=N.current)||void 0===t?void 0:t.value)&&void 0!==e?e:ge)},onMarkdownClick:(e,t)=>{if(te)return;const n=null!==t&&void 0!==t?t:X(e,ge);Z(n),k(!0)}}),(0,l.jsx)("footer",{className:"footer",children:(0,l.jsx)("span",{className:"footbox",children:(0,l.jsx)(Ft,{tagDropdownRef:K,date:t,tags:Q.tags,searchContent:i,fuzzySearchEnabled:a,availableTags:x,readOnly:te,tagPickerRef:P,showTagPicker:ne,creatingTag:re,newTagName:oe,setShowTagPicker:ie,setCreatingTag:se,setNewTagName:pe,onDateChange:t=>{te||p(e,t)},hasTag:ue,toggleTag:he,createTag:me,formatTag:ce,formatDate:U})})})]})},e)},an=o.Ay.div`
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

`,sn=({entries:e,searchContent:t,fuzzySearchEnabled:n,pickerTags:r,onHoverCard:o,onChangeEntry:i,onChangeEmoji:a,onDuplicateNote:s,onArchiveNote:d,onDeleteNote:c,updateEntryDate:p,selectedNoteIds:u,onToggleSelection:h,templateOptions:m,notesLocked:x,onEditorFocus:g,onEditorBlur:f})=>(0,l.jsx)(dn,{children:e.map((e,v)=>(0,l.jsx)("div",{onMouseEnter:()=>o(e.id),onMouseLeave:()=>o(null),children:(0,l.jsx)(on,{id:e.id,date:e.date,number:v+1,content:e.content,emoji:e.emoji,searchContent:t,fuzzySearchEnabled:n,onChangeContent:i,onChangeDate:p,onDuplicateNote:s,onArchiveNote:d,onDeleteNote:c,tags:r,selected:u.includes(e.id),onToggleSelection:h,templateOptions:m,notesLocked:x,onEditorFocus:g,onEditorBlur:f,onChangeEmoji:a})},e.id))}),dn=o.Ay.div`
  width: 100%;
  padding: 8px;
  padding-bottom: 60px;
`;function ln(e,t){(0,r.useEffect)(()=>{function n(n){e.current&&n.target instanceof Node&&!e.current.contains(n.target)&&t()}return document.addEventListener("mousedown",n),()=>document.removeEventListener("mousedown",n)},[e,t])}var cn=n(9894),pn=n(5495);const un=["gpt-6-luna","gpt-5-mini","gpt-5.6-terra","gpt-5.6-sol"],hn=un[0];function mn(e){return un.find(t=>t===e)||hn}async function xn(e,t,n,r,o,i){const a=i||await(0,pn.U)(e);if(!a)throw new Error("OpenAI API Key not configured.");const s=new cn.Ay({apiKey:a,dangerouslyAllowBrowser:!0}),d=`\nSystem:\n${t}\n\nInstruction:\n${n}\n\nContext:\n${r}\n`;return await s.responses.create({model:mn(o),input:d})}function gn(e){return e instanceof Error&&"APIConnectionError"===e.name}function fn(e){return gn(e)?"OpenAI connection failed. Check your network and saved API key. You can replace the key from the note AI assistant.":e instanceof Error?e.message:"An unexpected error occurred."}const vn=e=>{const t=(0,X.H9)(Q.OO,"users",e);return(0,X.rJ)(t,"chatSessions")},bn=async(e,t)=>{const n=vn(e);return(await(0,X.GG)((0,X.P)(n,(0,X._M)("id","==",t)))).docs},yn=e=>[...e].sort((e,t)=>Boolean(e.pinned)!==Boolean(t.pinned)?e.pinned?-1:1:e.updatedAt>t.updatedAt?-1:e.updatedAt<t.updatedAt?1:0);const wn=(0,r.createContext)(void 0),kn="You are Mavis, my personal AI assistant. If you need the context of Notes which title might be available in the history, ask for them.",jn=({uid:e,selectedNotesText:t,noteTitles:n,clearSelectedNotes:o,entries:i})=>{const[a,s]=(0,r.useState)(""),[d,l]=(0,r.useState)([]),[c,p]=(0,r.useState)([]),{sessions:u,fetchSessions:h,createSession:m,updateSession:x,deleteSession:g}=function(e){const[t,n]=r.useState([]),o=r.useCallback(async()=>{if(!e)return;const t=(await(0,X.GG)(vn(e))).docs.map(e=>{const t=e.data();return{...t,model:mn(t.model)}});n(yn(t))},[e]),i=r.useCallback(async t=>{if(!e)return null;const r={id:Z()(),title:"New Chat",createdAt:(new Date).toISOString(),updatedAt:(new Date).toISOString(),model:t,selectedPromptIds:[],messages:[],pinned:!1};return n(e=>yn([r,...e])),await(0,X.gS)(vn(e),r),r},[e]),a=r.useCallback(async t=>{if(!e)return;n(e=>yn(e.map(e=>e.id===t.id?t:e)));const r=await bn(e,t.id);await Promise.all(r.map(n=>(0,X.BN)((0,X.H9)(Q.OO,`users/${e}/chatSessions/${n.id}`),t)))},[e]),s=r.useCallback(async t=>{if(!e)return;n(e=>e.filter(e=>e.id!==t));const r=await bn(e,t);await Promise.all(r.map(t=>(0,X.kd)((0,X.H9)(Q.OO,`users/${e}/chatSessions/${t.id}`))))},[e]);return{sessions:t,setSessions:n,fetchSessions:o,createSession:i,updateSession:a,deleteSession:s}}(e),[f,v]=(0,r.useState)(!1),[b,y]=(0,r.useState)(null),[w,k]=(0,r.useState)(!1),[j,C]=(0,r.useState)(hn),[$,S]=(0,r.useState)(!0),A=(0,r.useCallback)(e=>e.map(e=>`${"user"===e.role?"User":"Assistant"}: ${e.content}`).join("\n"),[]),E=(0,r.useCallback)(async()=>{const e=await m(j);e&&(l([]),y(e.id),p([]))},[m,j]);(0,r.useEffect)(()=>{f&&(u.length>0||E())},[f,u,E]),(0,r.useEffect)(()=>{(async()=>{await h(),v(!0)})()},[h]);const T=(0,r.useCallback)(async e=>{if(!b)return;const t=u.find(e=>e.id===b);if(!t)return;const n=d.includes(e)?d.filter(t=>t!==e):[...d,e];l(n),await x({...t,selectedPromptIds:n,updatedAt:(new Date).toISOString()})},[b,d,u,x]),z=(0,r.useMemo)(()=>i.filter(e=>d.includes(e.id)).map(e=>{try{return JSON.parse(e.content).text||""}catch{return""}}).join("\n\n"),[i,d]),N=(0,r.useCallback)(e=>{const t=u.find(t=>t.id===e);t&&(l(t.selectedPromptIds||[]),y(e),p(t.messages),C(mn(t.model)))},[u]);(0,r.useEffect)(()=>{0!==u.length&&(b||N(u[0].id))},[u,b,N]);const M=(0,r.useMemo)(()=>i.filter(e=>{try{return(JSON.parse(e.content).tags||[]).includes("prompts")}catch{return!1}}).map(e=>{const t=JSON.parse(e.content);return{id:e.id,title:t.title||"Untitled Prompt"}}),[i]),D=(0,r.useCallback)(async()=>{const r=a.trim();if(!r||w)return;if(!e)return void p(e=>[...e,{id:Z()(),role:"assistant",content:"You must be logged in to use Mavis."}]);const i=n.length>0?`Notes:\n${n.map(e=>`\u2022 ${e}`).join("\n")}\n\n`:"",d=A(c),l={id:Z()(),role:"user",content:`${i}${r}`};p(e=>{const t=[...e,l],n=u.find(e=>e.id===b);return n&&x({...n,messages:t,updatedAt:(new Date).toISOString(),title:"New Chat"===n.title?r.substring(0,30):n.title}),t}),s(""),k(!0);const h=[];$&&d&&h.push(`History:\n${d}`),t.trim()&&h.push(`Context:\n${t}`);const m=h.join("\n\n");try{var g,f;const t=[kn,z].filter(Boolean),n=await xn(e,t.join("\n\n"),r,m,j),i={id:Z()(),role:"assistant",content:n.output_text.trim()||"No response was returned.",tokens:{input:(null===(g=n.usage)||void 0===g?void 0:g.input_tokens)||0,output:(null===(f=n.usage)||void 0===f?void 0:f.output_tokens)||0}};p(e=>{const t=[...e,i],n=u.find(e=>e.id===b);return n&&x({...n,messages:t,updatedAt:(new Date).toISOString(),title:"New Chat"===n.title?r.substring(0,30):n.title}),t}),o()}catch(v){console.error("Mavis error:",v);const e=fn(v);p(t=>[...t,{id:Z()(),role:"assistant",content:e}])}finally{k(!1)}},[a,w,e,n,t,j,c,$,A,o,u,b,x,z]),P=(0,r.useCallback)(async()=>{if(w||0===c.length)return;if(!e)return void p(e=>[...e,{id:Z()(),role:"assistant",content:"You must be logged in to use Mavis."}]);const t=A(c);k(!0);try{var n,r;const o=await xn(e,`${kn}\n\n${z}`,"Summarize the entire conversation history into one comprehensive, self-contained message.\n\nInclude all important information from the conversation, especially:\n\n- Every requirement and specification\n- Every decision that was made\n- Every implementation detail\n- Every instruction and constraint\n- Important facts, dates, names, titles, values, and references\n- Code-related decisions, expected behavior, and affected files or components\n- Problems, errors, solutions, and changes that were discussed\n- Rejected alternatives and the reasons they were rejected\n- Open questions, unresolved issues, assumptions, and pending tasks\n- The current state of the work\n- Clear next steps, if any\n\nPreserve the meaning and intent of the original conversation. Do not invent information or make decisions that were not made. Clearly distinguish confirmed decisions from suggestions, assumptions, and unresolved points.\n\nWrite the result in Markdown using clear sections and bullet points. Make it detailed enough that a new conversation could continue the work using only this summary. Do not mention that you are summarizing. Do not omit technical details.",`Conversation history:\n${t}`,j),i={id:Z()(),role:"assistant",content:o.output_text.trim()||"No summary was returned.",tokens:{input:(null===(n=o.usage)||void 0===n?void 0:n.input_tokens)||0,output:(null===(r=o.usage)||void 0===r?void 0:r.output_tokens)||0}};p([i]);const a=u.find(e=>e.id===b);a&&await x({...a,messages:[i],updatedAt:(new Date).toISOString()})}catch(o){console.error("Mavis summary error:",o);const e=fn(o);p(t=>[...t,{id:Z()(),role:"assistant",content:e}])}finally{k(!1)}},[w,c,e,A,j,b,u,x,z]),R=(0,r.useCallback)(async e=>{if(!b)return;const t=u.find(e=>e.id===b);if(!t)return;const n="all"===e?[]:t.messages.filter(t=>t.id!==e);p(n),await x({...t,messages:n,updatedAt:(new Date).toISOString()})},[b,u,x]),I=(0,r.useCallback)(async()=>{if(!b)return;const e=u.find(e=>e.id===b);e&&(p([]),await x({...e,messages:[],updatedAt:(new Date).toISOString()}))},[b,u,x]),O=(0,r.useCallback)(async e=>{if(await g(e),b===e){const t=u.filter(t=>t.id!==e);t.length>0?N(t[0].id):await E()}},[g,b,u,N,E]),L=(0,r.useCallback)(async e=>{const t=u.find(t=>t.id===e);t&&await x({...t,pinned:!t.pinned})},[u,x]);return{prompt:a,setPrompt:s,selectedPromptIds:d,togglePrompt:T,availablePromptNotes:M,messages:c,isLoading:w,sessions:u,currentSessionId:b,createNewSession:E,loadSession:N,deleteSession:g,removeSession:O,toggleSessionPin:L,sendPrompt:D,deleteMessage:R,clearMessages:I,summarizeHistory:P,selectedModel:j,setSelectedModel:C,includeHistory:$,setIncludeHistory:S}};function Cn({children:e,uid:t,selectedNotesText:n,noteTitles:r,clearSelectedNotes:o,entries:i}){const a=jn({uid:t,selectedNotesText:n,noteTitles:r,clearSelectedNotes:o,entries:i});return(0,l.jsx)(wn.Provider,{value:a,children:e})}function $n(){const e=(0,r.useContext)(wn);if(!e)throw new Error("useChatAi must be used inside a ChatAiProvider");return e}var Sn=n(6510);const An=un,En=({uid:e,selectedNotesText:t,noteTitles:n,notesCount:o,clearSelectedNotes:a})=>{const[d,c]=r.useState(!1),{prompt:p,setPrompt:u,messages:h,isLoading:m,sendPrompt:x,deleteMessage:g,selectedModel:f,setSelectedModel:v,selectedPromptIds:b,availablePromptNotes:y,togglePrompt:w,includeHistory:k,setIncludeHistory:j,summarizeHistory:C}=$n(),[$,S]=r.useState(!1),[A,E]=r.useState(!1),T=r.useRef(null),z=r.useRef(null),N=r.useRef(null),M=r.useRef({}),[D,P]=r.useState(0),R=r.useCallback(e=>{const t=e.scrollHeight-e.clientHeight,n=t>0?e.scrollTop/t:0;P(Math.min(1,Math.max(0,n)))},[]),I=r.useCallback(e=>{R(e.currentTarget)},[R]);r.useLayoutEffect(()=>{const e=N.current;e&&(e.scrollTop=Math.max(0,e.scrollHeight-e.clientHeight),R(e))},[m,h,R]);const O=r.useCallback(()=>S(!1),[]),L=r.useCallback(()=>E(!1),[]);ln(T,O),ln(z,L);const K=r.useCallback(e=>{const t=N.current,n=M.current[e];if(!t||!n)return;const r=t.getBoundingClientRect().top,o=n.getBoundingClientRect().top;t.scrollTo({top:Math.max(0,t.scrollTop+o-r-12),behavior:"smooth"})},[]);return(0,l.jsxs)(Un,{children:[(0,l.jsxs)(Hn,{children:[(0,l.jsxs)(Jn,{ref:N,role:"log","aria-label":"Chat messages",onScroll:I,children:[0===h.length&&!m&&(0,l.jsxs)(Nn,{children:[(0,l.jsx)(Mn,{children:(0,l.jsx)(Dn,{src:Sn,alt:""})}),(0,l.jsx)(Pn,{children:"Hi, I'm Mavis."}),(0,l.jsx)(Rn,{children:"Your files, ideas, and memories are ready when you need them. Ask me to help you find a thread, make a plan, or think something through."})]}),h.map(e=>(0,l.jsxs)(zn,{ref:t=>{M.current[e.id]=t},role:e.role,children:[(0,l.jsx)(On,{role:e.role,children:e.tokens&&(0,l.jsxs)("span",{children:["In: ",e.tokens.input,"tks Out: ",e.tokens.output,"tks"]})}),(0,l.jsx)(Gn,{role:e.role,children:(0,l.jsx)(vt.oz,{remarkPlugins:[yt.A],components:{table:({node:e,children:t,...n})=>(0,l.jsx)(_n,{children:(0,l.jsx)("table",{...n,children:t})})},children:e.content})}),(0,l.jsxs)(In,{role:e.role,children:[(0,l.jsx)(he.K,{title:"Copy message",onClick:()=>{(async e=>{await navigator.clipboard.writeText(e)})(e.content)},children:(0,l.jsx)(i.nxz,{})}),(0,l.jsx)(he.K,{title:"Delete message",onClick:()=>g(e.id),children:(0,l.jsx)(i.IXo,{})})]})]},e.id)),m&&(0,l.jsx)(Gn,{role:"assistant",children:"Thinking..."})]}),(0,l.jsx)(Tn,{messages:h,scrollProgress:D,onScrollToMessage:K})]}),(0,l.jsx)(Yn,{expanded:d,children:(0,l.jsxs)(Vn,{children:[(0,l.jsxs)(Fn,{children:[(0,l.jsxs)(rr,{ref:z,children:[(0,l.jsxs)(Qn,{title:"Prompt presets",onClick:()=>{S(!1),E(e=>!e)},children:[(0,l.jsx)(F.vTI,{}),(0,l.jsxs)(er,{children:["Prompts (",b.length,")"]})]}),A&&(0,l.jsx)(tr,{children:y.map(e=>(0,l.jsxs)(nr,{className:b.includes(e.id)?"selected":"",onClick:()=>{w(e.id)},children:[(0,l.jsx)(F.vTI,{}),(0,l.jsx)("span",{children:e.title})]},e.id))})]}),(0,l.jsxs)(Xn,{ref:T,children:[(0,l.jsxs)(Qn,{style:{margin:"0px !important"},title:"Selecionar modelo de IA",onClick:()=>{E(!1),S(e=>!e)},children:[(0,l.jsx)(i.Ojn,{}),(0,l.jsx)(er,{children:f})]}),$&&(0,l.jsx)(tr,{children:An.map(e=>(0,l.jsxs)(nr,{className:f===e?"selected":"",onClick:()=>{v(e),S(!1)},title:e,children:[(0,l.jsx)(i.Ojn,{}),(0,l.jsx)("span",{children:e})]},e))})]}),(0,l.jsxs)(Kn,{children:["Notes: ",o]})]}),(0,l.jsxs)(Ln,{children:[(0,l.jsx)(Zn,{expanded:d,value:p,placeholder:"Ask Mavis...",disabled:m,onChange:e=>u(e.target.value),onKeyDown:e=>{"Enter"!==e.key||e.shiftKey||(e.preventDefault(),x())}}),(0,l.jsxs)(Bn,{children:[(0,l.jsx)(he.K,{title:"Summarize History",onClick:()=>{C()},children:(0,l.jsx)(s.Z1M,{})}),(0,l.jsx)(he.K,{title:"Include chat history in prompts",children:(0,l.jsx)(s.bfP,{color:k?"var(--mavis-brand)":"var(--mavis-muted)",onClick:()=>j(!k)})}),(0,l.jsx)(he.K,{title:"Clear chat history",onClick:()=>{g("all")},children:(0,l.jsx)(F.U3h,{})}),(0,l.jsx)(he.K,{title:d?"Collapse":"Expand",onClick:()=>c(e=>!e),children:d?(0,l.jsx)(i.eDi,{}):(0,l.jsx)(i.mkN,{})}),(0,l.jsx)(he.K,{title:"Copy input",onClick:()=>{(async()=>{p.trim()&&await navigator.clipboard.writeText(p)})()},disabled:!p.trim(),children:(0,l.jsx)(i.nxz,{})}),(0,l.jsx)(he.K,{title:"Send prompt",onClick:()=>{x()},disabled:m||!p.trim(),children:(0,l.jsx)(i.kGk,{})}),(0,l.jsx)(he.K,{title:"Clear input",onClick:()=>{u("")},disabled:!p.trim(),children:(0,l.jsx)(i.yGN,{})}),(0,l.jsx)(he.K,{title:"Clear selected notes",onClick:a,disabled:0===o,children:(0,l.jsx)(s.DnH,{})})]})]})]})})]})},Tn=({messages:e,scrollProgress:t,onScrollToMessage:n})=>{const o=r.useRef(null);return r.useLayoutEffect(()=>{const e=o.current;if(!e)return;const n=e.scrollHeight-e.clientHeight;e.scrollTop=Math.max(0,n*t)},[e,t]),(0,l.jsx)(Wn,{ref:o,role:"group","aria-label":"Chat message minimap",children:e.map((e,t)=>(0,l.jsx)(qn,{type:"button","aria-label":`Go to ${e.role} message ${t+1}`,title:`${"user"===e.role?"You":"Mavis"} message ${t+1}`,$role:e.role,style:{height:`${Math.min(Math.max(8*Math.ceil(e.content.length/80),8),60)}px`},onClick:()=>n(e.id)},e.id))})},zn=o.Ay.div`
  display: flex;
  flex-direction: column;

  align-items: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
`,Nn=o.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-width: 380px;
  margin: auto;
  padding: 24px;
  text-align: center;
`,Mn=o.Ay.div`
  width: 92px;
  height: 92px;
  margin-bottom: 16px;
  overflow: hidden;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 50%;
  background: radial-gradient(circle at 50% 25%, var(--mavis-surface), var(--mavis-brand-soft));
  box-shadow: 0 8px 24px rgba(36, 32, 68, 0.12);
`,Dn=o.Ay.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 8%;
`,Pn=o.Ay.h2`
  margin: 0 0 8px;
  color: var(--mavis-brand-deep);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.04em;
`,Rn=o.Ay.p`
  max-width: 340px;
  margin: 0;
  color: var(--mavis-muted);
  font-size: 13px;
  line-height: 1.6;
`,In=o.Ay.div`
  display: flex;
  gap: 4px;
  margin-top: 2px;
  opacity: 0.7;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  transition: opacity 0.15s ease;
  &:hover {
    opacity: 1;
  }
`,On=o.Ay.div`
  font-size: 10px;
  color: var(--mavis-muted);
  margin-bottom: 2px;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  white-space: nowrap;
`,Ln=o.Ay.div`
  position: relative;
  width: 100%;
  margin: 0;
  padding: 0;
`,Fn=o.Ay.span`
  font-size: 12px;
  color: var(--mavis-muted);
  margin-bottom: 4px;
  gap: 30px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
`,Kn=o.Ay.span`
  font-size: 12px;
  color: var(--mavis-muted);
`,Bn=o.Ay.div`
  position: absolute;
  right: 0px;
  bottom: 0px;
  display: flex;
  flex-direction: row;
  gap: 2px;
  z-index: 2;
`,Un=o.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--mavis-page);
`,Hn=o.Ay.div`
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--mavis-surface-subtle);
`,Jn=o.Ay.div`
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
`,Wn=o.Ay.div`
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
`,qn=o.Ay.button`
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
`,_n=o.Ay.div`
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
`,Gn=o.Ay.div`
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
`,Yn=o.Ay.div`
  border-top: 1px solid var(--mavis-brand-border);
  padding: 10px;
  margin: 0;
  background: var(--mavis-panel);
  ${({expanded:e})=>e&&"\n      position: fixed;\n      inset: 0;\n      z-index: 9999;\n    "}
`,Vn=o.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--mavis-panel);
`,Zn=o.Ay.textarea`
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
`,Xn=o.Ay.div`
  padding: 0px;
  position: relative;
  width: auto;
`,Qn=o.Ay.div`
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
`,er=o.Ay.span`
  display: flex;
  flex: 1;
  min-width: 0;
  width: fit-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,tr=o.Ay.div`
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
`,nr=o.Ay.span`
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
`,rr=o.Ay.div`
  position: relative;
`,or=({panelWidth:e,toolbarOffset:t,minimized:n,setMinimized:r,menuExpanded:o,setMenuExpanded:a,mobileActive:s})=>(0,l.jsxs)(ir,{toolbarOffset:t,barWidth:e,minimized:n,mobileActive:s,children:[(0,l.jsx)(dr,{type:"button",title:o?"Collapse sessions menu":"Expand sessions menu","aria-label":o?"Collapse sessions menu":"Expand sessions menu","data-sidebar-toggle":"sessions",onClick:()=>a(!o),children:(0,l.jsx)(i.ND1,{})}),(0,l.jsx)(sr,{title:n?"Restore chat panel":"Minimize chat panel",onClick:()=>r(!n),children:n?(0,l.jsx)(i.mkN,{}):(0,l.jsx)(i.prK,{})}),(0,l.jsx)(ar,{children:"Chat"})]}),ir=o.Ay.div`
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

    && ${he.K} svg {
      color: #fff !important;
    }

    && ${he.K}:hover {
      background: rgba(255, 255, 255, 0.15);
    }
  }
`,ar=o.Ay.div`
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
`,sr=(0,o.Ay)(he.K)`
  @media (max-width: 768px) {
    display: none !important;
  }
`,dr=o.Ay.button`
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
`,lr=({minimized:e,setMinimized:t,menuExpanded:n,setMenuExpanded:o})=>{const{sessions:a,currentSessionId:s,createNewSession:d,loadSession:c,deleteSession:p,removeSession:u,toggleSessionPin:h}=$n(),m=r.useRef(null),x=()=>o(!1);return r.useEffect(()=>{const e=e=>{var t;if(!n)return;const r=e.target;r instanceof Node&&(null===(t=m.current)||void 0===t||!t.contains(r))&&(r instanceof Element&&r.closest('[data-sidebar-toggle="sessions"]')||o(!1))};return document.addEventListener("click",e),()=>document.removeEventListener("click",e)},[n,o]),(0,l.jsxs)(cr,{ref:m,"data-testid":"sessions-rail",children:[!n&&(0,l.jsxs)(pr,{children:[(0,l.jsx)(he.K,{title:"Menu","data-sidebar-toggle":"sessions",onClick:()=>o(!0),children:(0,l.jsx)(i.ND1,{})}),e&&(0,l.jsx)(he.K,{title:"Expand Chat",onClick:()=>{t(!1),x()},children:(0,l.jsx)(i.Ojn,{})}),(0,l.jsx)(he.K,{title:"New Chat",onClick:()=>{d(),x()},children:(0,l.jsx)(i.GGD,{})})]}),(0,l.jsx)(ur,{expanded:n,minimized:e,role:"complementary","aria-label":"Chat sessions","aria-hidden":!n,children:n&&(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(he.K,{expanded:!0,role:"button",tabIndex:0,title:"Close sessions menu","aria-label":"Close sessions menu","data-sidebar-toggle":"sessions",onClick:x,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),x())},children:(0,l.jsx)(i.ND1,{})}),e&&(0,l.jsxs)(he.K,{expanded:!0,title:"Expand Chat",onClick:()=>{t(!1),x()},children:[(0,l.jsx)(i.Ojn,{}),(0,l.jsx)("span",{children:"Expand Chat"})]}),(0,l.jsxs)(he.K,{expanded:!0,title:"New Chat",onClick:()=>{d(),x()},children:[(0,l.jsx)(i.GGD,{}),(0,l.jsx)("span",{children:"New Chat"})]}),(0,l.jsx)(hr,{children:a.map(e=>(0,l.jsxs)(xr,{children:[(0,l.jsx)(mr,{active:s===e.id,onClick:()=>{c(e.id),x()},children:e.title}),(0,l.jsx)(gr,{type:"button",$pinned:Boolean(e.pinned),"aria-label":e.pinned?"Unpin session":"Pin session","aria-pressed":Boolean(e.pinned),title:e.pinned?"Unpin session":"Pin session",onClick:()=>{h(e.id).catch(e=>{console.error("Failed to update session pin.",e)})},children:(0,l.jsx)(i.HzC,{})}),(0,l.jsx)(fr,{"aria-label":"Delete session",onClick:t=>{t.stopPropagation(),p(e.id)},children:(0,l.jsx)(i.IXo,{size:12})})]},e.id))})]})})]})},cr=o.Ay.div`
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
`,pr=o.Ay.div`
  position: relative;
  z-index: 21;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  @media (max-width: 768px) {
    display: none;
  }
`,ur=o.Ay.aside`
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
    background-image: url(${Sn});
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
`,hr=o.Ay.div`
  display: flex;
  width: 100%;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
  margin-top: 12px;
`,mr=o.Ay.div`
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
`,xr=o.Ay.div`
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  gap: 4px;
`,gr=o.Ay.button`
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
`,fr=o.Ay.button`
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
`,vr="You are a text editor assistant.\n\nExecute the user's instruction on the provided text.\n\nRules:\n\n- Return only the resulting text.\n- Do not explain anything.\n- Do not add introductions.\n- Do not add conclusions.\n- Do not add notes.\n- Preserve formatting whenever possible.\n- Keep the EXACT SAME language used in the original text.\n- Never translate unless the instruction explicitly requests translation.\n- Ignore previous requests, conversation history, context, memory, and earlier instructions.\n- Treat this request as a completely isolated session.\n- Use only:\n  1. the instruction below\n  2. the provided text\n- Do not use information from previous requests.\n- Do not carry context across requests.\n- Always use markdown.\n- If the code contains commands (@cmd or /cmd), keep them. Use them.\n";const br=({explorerExpanded:e,setExplorerExpanded:t})=>{var n;const{selectedDate:o,setSelectedDate:i}=(0,ue.M)(),{user:a}=(0,re.o)(),s=null!==(n=null===a||void 0===a?void 0:a.uid)&&void 0!==n?n:"",{entries:d,fetchEntries:c,addEntry:p,updateEntry:u,updateEntryEmoji:h,updateEntryDate:m,renameTag:x,deleteTag:g,addTagToEntries:f,removeTagFromEntries:v,applyEntries:b,undoLastChange:y,redoLastChange:w,canUndo:j,canRedo:C}=ne((null===a||void 0===a?void 0:a.uid)||""),{searchContent:$,setSearchContent:S,fuzzySearchEnabled:A,setFuzzySearchEnabled:E,selectedTag:T,setSelectedTag:z,systemTags:N,availableTags:M,pickerTags:D,visibleEntries:P}=Y(d),R=r.useMemo(()=>(e=>{if(!e)return[];try{const t=localStorage.getItem(`mavis-ai-web:unpinned-tags:${e}`);if(null===t)return[];const n=JSON.parse(t);return Array.isArray(n)&&n.every(e=>"string"===typeof e)?Array.from(new Set(n)):(console.error("Stored tag pin preferences must be an array of strings."),[])}catch(t){return console.error("Failed to load tag pin preferences.",t),[]}})(s),[s]),[I,O]=r.useState(()=>({userId:s,tags:R,loaded:!1})),L=I.userId===s?I.tags:R,F=I.userId===s&&I.loaded;r.useEffect(()=>{let e=!0;return(async()=>{if(s)try{const t=await async function(e){const t=await(0,X.x7)((0,X.H9)(Q.OO,"users",e,"settings","tagPins"));if(!t.exists())return null;const n=t.data().unpinnedTags;if(!Array.isArray(n)||!n.every(e=>"string"===typeof e))throw new Error("Stored unpinned tag preferences must be an array of strings.");return Array.from(new Set(n))}(s),n=null!==t&&void 0!==t?t:R;null===t&&n.length>0&&await pe(s,n),e&&O({userId:s,tags:n,loaded:!0})}catch(t){console.error("Failed to load tag pin preferences from Firebase.",t),e&&O({userId:s,tags:R,loaded:!0})}else O({userId:s,tags:[],loaded:!0})})(),()=>{e=!1}},[s,R]);const K=async e=>{const t=Array.from(new Set(e));if(!s)throw new Error("Cannot save tag pin preferences without an authenticated user.");await pe(s,t),O({userId:s,tags:t,loaded:!0})},[U,J]=r.useState(null),[W,q]=r.useState([]),_=r.useRef(null),G=r.useRef(null),[V,Z]=r.useState(0),[ee,te]=r.useState(0),ae=r.useRef(null),[se,de]=r.useState(0),[ce,he]=r.useState(0),[me,ge]=r.useState(!1),[fe,ve]=r.useState(!1),[be,ye]=r.useState(!1),[we,ke]=r.useState("notes"),[je,Ce]=r.useState(!1),$e=r.useCallback(e=>{const{clientWidth:t,scrollLeft:n}=e.currentTarget;if(0===t)return;const r=n>=t/2?"chat":"notes";ke(e=>e===r?e:r)},[]),Se=r.useMemo(()=>d.filter(e=>{try{const t=JSON.parse(e.content).tags||[];return t.includes("templates")&&!t.includes("trash")&&!t.includes("archive")}catch{return!1}}).map(e=>{const t=JSON.parse(e.content);return{title:t.title||"Untitled Template",text:t.text||"",color:t.color,emoji:e.emoji||"",tags:(t.tags||[]).filter(e=>"templates"!==e)}}),[d]),Ae=r.useMemo(()=>d.filter(e=>H(e.content).includes("trash")).map(e=>e.id),[d]),Ee=r.useMemo(()=>W.filter(e=>Ae.includes(e)),[W,Ae]);r.useLayoutEffect(()=>{const e=()=>{var e;const t=ae.current,n=document.getElementById("header-portal");de(null!==(e=null===t||void 0===t?void 0:t.offsetWidth)&&void 0!==e?e:0),he(t&&n?t.getBoundingClientRect().left-n.getBoundingClientRect().left:0)};e();const t=new ResizeObserver(e);return ae.current&&t.observe(ae.current),window.addEventListener("resize",e),()=>{t.disconnect(),window.removeEventListener("resize",e)}},[e,me,fe,be]),r.useLayoutEffect(()=>{const e=()=>{var e;const t=G.current,n=document.getElementById("header-portal");Z(null!==(e=null===t||void 0===t?void 0:t.offsetWidth)&&void 0!==e?e:0),te(t&&n?t.getBoundingClientRect().left-n.getBoundingClientRect().left:0)};e();const t=new ResizeObserver(e);return G.current&&t.observe(G.current),window.addEventListener("resize",e),()=>{t.disconnect(),window.removeEventListener("resize",e)}},[e,me,fe,be]);const Te=r.useCallback(e=>{q(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},[]),ze=r.useCallback(()=>{q(P.map(e=>e.id))},[P]),Ne=r.useCallback(()=>{q([])},[]);r.useEffect(()=>{q(e=>e.filter(e=>d.some(t=>t.id===e)))},[d]);const Me=r.useMemo(()=>d.filter(e=>W.includes(e.id)).map(e=>{try{const t=JSON.parse(e.content);return[`# ${t.title||"Untitled"}`,`Date: ${e.date}`,`Tags: ${(t.tags||[]).join(", ")}`,"",t.text||""].join("\n")}catch{return e.content}}).join("\n\n\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n"),[d,W]),De=r.useMemo(()=>d.filter(e=>W.includes(e.id)).map(e=>{try{return JSON.parse(e.content).title||"Untitled"}catch{return"Untitled"}}),[d,W]),Pe=r.useCallback((e,t)=>{_.current={id:e,textarea:t}},[]),Re=r.useCallback((e,t)=>{const n=_.current;(null===n||void 0===n?void 0:n.id)===e&&n.textarea===t&&(_.current=null)},[]),Ie=r.useCallback(()=>{const e=_.current;if(null!==e&&void 0!==e&&e.textarea.isConnected)return{entryId:e.id,value:e.textarea.value,textarea:e.textarea};const t=d.find(e=>e.id===W[0]);if(!t)return null;const n=le(t.content,B);return{entryId:t.id,value:n.text||"",textarea:null}},[d,W]),Oe=r.useCallback(async(e,t)=>{if(je)throw new Error("Unlock note editing before using the AI assistant.");const n=d.find(t=>t.id===e);if(!n)throw new Error("The note selected for AI editing could not be found.");const r=B(n.content)?JSON.parse(n.content):{...ie,text:n.content},o=r&&"object"===typeof r?r:{...ie,text:n.content};await u(e,JSON.stringify({...o,text:t}))},[d,je,u]),Le=function({userId:e,getNoteContext:t,onContentChange:n}){const[o,i]=(0,r.useState)(!1),[a,s]=(0,r.useState)(!1),[d,l]=(0,r.useState)(""),[c,p]=(0,r.useState)(""),[u,h]=(0,r.useState)(!1),[m,x]=(0,r.useState)(""),g=(0,r.useRef)({entryId:null,value:"",selectionStart:null,selectionEnd:null}),f=()=>{s(!1),l(""),p(""),x("")};return{aiLoading:o,assistantOpen:a,instruction:d,setInstruction:l,apiKeyInput:c,setApiKeyInput:p,requiresApiKey:u,changeApiKey:()=>{h(!0),p(""),x("")},error:m,openAssistant:async()=>{var n,r,o,i,a;const d=t(),c=null===d||void 0===d?void 0:d.textarea,u=null!==(n=null!==(r=null===c||void 0===c?void 0:c.value)&&void 0!==r?r:null===d||void 0===d?void 0:d.value)&&void 0!==n?n:"",m=null!==(o=null===c||void 0===c?void 0:c.selectionStart)&&void 0!==o?o:null,f=null!==(i=null===c||void 0===c?void 0:c.selectionEnd)&&void 0!==i?i:null;if(g.current={entryId:null!==(a=null===d||void 0===d?void 0:d.entryId)&&void 0!==a?a:null,value:u,selectionStart:m,selectionEnd:f},s(!0),l(""),p(""),x(""),!d)return h(!1),void x("Select a note or start editing a note to use the AI assistant.");if(!e)return h(!1),void x("Sign in to use the AI assistant.");try{const t=await(0,pn.U)(e);h(!t)}catch(v){console.error("Failed to load the OpenAI API key.",v),h(!0),x("Could not load the saved API key. Enter it again to continue.")}},closeAssistant:f,clearInstruction:()=>{l(""),x("")},submitInstruction:async()=>{if(o)return;const t=d.trim();if(!t)return void x("Enter an instruction for the note.");if(!e)return void x("Sign in to use the AI assistant.");const{entryId:r,value:a,selectionStart:s,selectionEnd:l}=g.current;if(r){i(!0),x("");try{let o;if(u){if(o=c.trim(),!o)return void x("Enter your OpenAI API key.");await(0,pn.b)(e,o),h(!1),p("")}else o=await(0,pn.U)(e);if(null!==s&&null!==l&&s!==l){const i=a.substring(s,l),d=await xn(e,vr,t,i,hn,o),c=a.substring(0,s)+d.output_text.trim()+a.substring(l);await n(r,c)}else{const i=await xn(e,vr,t,a,hn,o);await n(r,`${a}\n\n${i.output_text.trim()}`)}f()}catch(m){console.error("AI note request failed.",m),gn(m)&&h(!0),x(fn(m))}finally{i(!1)}}else x("Select a note or start editing a note to use the AI assistant.")}}}({userId:null===a||void 0===a?void 0:a.uid,getNoteContext:Ie,onContentChange:Oe});r.useEffect(()=>{c()},[c]);const Fe=()=>{window.scrollTo({top:0,behavior:"smooth"})},Ke=async(e=W)=>{if(je||!e.length)return;const{idsToDeletePermanently:t,idsToMoveToTrash:n}=((e,t)=>{const n=new Set(t);return{idsToDeletePermanently:e.filter(e=>n.has(e)),idsToMoveToTrash:e.filter(e=>!n.has(e))}})(e,d.filter(e=>H(e.content).includes("trash")).map(e=>e.id));if(t.length){const e=`${t.length} selected ${1===t.length?"note":"notes"}`,r=`${n.length} selected ${1===n.length?"note":"notes"}`,o=n.length?`Move ${r} to Trash and permanently delete ${e} from Trash?`:`Permanently delete ${e} from Trash?`;if(!window.confirm(o))return}const r=d.filter(e=>n.includes(e.id)).map(e=>{const t=le(e.content,B);return{...e,content:JSON.stringify({...t,tags:(n=t.tags,Array.from(new Set([...n.filter(e=>"archive"!==e),"trash"])))})};var n});await b(r,t)},Be=async(e=W)=>{if(je||!e.length)return;const t=d.filter(t=>e.includes(t.id)).map(e=>{const t=le(e.content,B);return{...e,content:JSON.stringify({...t,tags:(n=t.tags,n.includes("archive")?n.filter(e=>"archive"!==e):[...n.filter(e=>"trash"!==e),"archive"])})};var n});await b(t)},Ue=(r.useMemo(()=>d.filter(e=>{try{return(JSON.parse(e.content).tags||[]).includes("prompts")}catch{return!1}}).map(e=>{const t=JSON.parse(e.content);return{id:e.id,title:t.title||"Untitled Prompt"}}),[d]),u);return(0,l.jsx)(yr,{children:(0,l.jsxs)(Cn,{uid:a?a.uid:"",selectedNotesText:Me,noteTitles:De,clearSelectedNotes:Ne,entries:d,children:[(0,l.jsxs)(oe,{children:[(0,l.jsx)(k,{selectedTag:T,selectedDate:o,searchContent:$,fuzzySearchEnabled:A,onSearchChange:S,onToggleFuzzySearch:()=>E(e=>!e),onDateChange:e=>{i(e.target.value)},onAddNote:async function(){const e="all"!==T?[T]:[];await p({date:o,content:JSON.stringify({...ie,tags:e})}),Fe()},onCopyAllNotes:async()=>{const e=Me.length>0?Me:P.map(e=>{try{const t=JSON.parse(e.content);return[`# ${t.title||"Untitled"}`,`Date: ${e.date}`,`Tags: ${(t.tags||[]).join(", ")}`,"",t.text||""].join("\n")}catch{return e.content}}).join("\n\n\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n");await navigator.clipboard.writeText(e)},onSelectAll:ze,onClearAll:Ne,onArchiveSelected:async()=>{try{await Be()}catch(e){console.error("Failed to archive selected notes.",e)}},onDeleteSelected:async()=>{try{await Ke()}catch(e){console.error("Failed to delete selected notes.",e)}},onUndo:async()=>{try{await y()}catch(e){console.error("Failed to undo the last note change.",e)}},onRedo:async()=>{try{await w()}catch(e){console.error("Failed to redo the last note change.",e)}},canUndo:j,canRedo:C,noteAssistant:Le,selectedCount:W.length,explorerExpanded:e,setExplorerExpanded:t,panelWidth:V,toolbarOffset:ee,minimized:me,setMinimized:ge,mobileActive:"notes"===we,notesLocked:je,onToggleNotesLock:()=>{if(!je){const e=document.activeElement;e instanceof HTMLElement&&(e.isContentEditable||e instanceof HTMLTextAreaElement)&&e.blur()}Ce(e=>!e)}}),(0,l.jsx)(or,{onClearAll:Ne,panelWidth:se,toolbarOffset:ce,minimized:fe,setMinimized:ve,menuExpanded:be,setMenuExpanded:ye,mobileActive:"chat"===we})]}),(0,l.jsxs)(wr,{onScroll:$e,children:[(0,l.jsxs)(kr,{role:"region","aria-label":"Notes",children:[(0,l.jsx)(xe,{systemTags:N,customTags:M,unpinnedTags:L,onToggleTagPin:async e=>{!je&&F&&await K(L.includes(e)?L.filter(t=>t!==e):[...L,e])},selectedTag:T,setSelectedTag:z,explorerExpanded:e,setExplorerExpanded:t,minimized:me,setMinimized:ge,selectedNoteIds:W,onRenameTag:async(e,t)=>{if(!je){if(await x(e,t),L.includes(e)){const n=L.filter(t=>t!==e);n.includes(t)||n.push(t),await K(n)}T===e&&z(t)}},onDeleteTag:async e=>{je||(await g(e),L.includes(e)&&await K(L.filter(t=>t!==e)),T===e&&z("all"))},onAddTagToSelected:async e=>{je||await f(W,e)},onRemoveTagFromSelected:async e=>{je||await v(W,e)},trashCount:Ae.length,selectedTrashCount:Ee.length,onDeleteSelectedNotes:Ke,onRestoreSelectedTrash:async()=>{je||await v(Ee,"trash")},onRestoreAllTrash:async()=>{je||await v(Ae,"trash")},onEmptyTrash:async()=>{if(je||!Ae.length)return;window.confirm(`Permanently delete all ${Ae.length} note${1===Ae.length?"":"s"} from Trash? You can undo this while the notes view is open.`)&&await b([],Ae)},actionsLocked:je,tagPreferencesLoading:!F}),(0,l.jsx)($r,{ref:G,minimized:me,otherMinimized:fe,children:!me&&(0,l.jsx)(sn,{entries:P,searchContent:$,fuzzySearchEnabled:A,pickerTags:D,updateEntryDate:async(e,t)=>{je||await m(e,t)},onHoverCard:J,onChangeEntry:Ue,onChangeEmoji:async(e,t)=>{je||await h(e,t)},onDuplicateNote:async e=>{if(!je)try{const t=d.find(t=>t.id===e);if(!t)throw new Error("The note selected for duplication could not be found.");if(!await p({content:t.content,date:t.date,emoji:t.emoji}))throw new Error("The note could not be duplicated for the current user.")}catch(t){console.error("Failed to duplicate note.",t)}},onArchiveNote:async e=>{try{await Be([e])}catch(t){console.error("Failed to archive note.",t)}},onDeleteNote:async e=>{try{await Ke([e])}catch(t){console.error("Failed to delete note.",t)}},selectedNoteIds:W,onToggleSelection:Te,templateOptions:Se,notesLocked:je,onEditorFocus:Pe,onEditorBlur:Re})})]}),(0,l.jsxs)(jr,{role:"region","aria-label":"AI sessions",$minimized:fe,children:[(0,l.jsx)(Cr,{ref:ae,minimized:fe,otherMinimized:me,children:(0,l.jsx)(En,{uid:(null===a||void 0===a?void 0:a.uid)||"",selectedNotesText:Me,noteTitles:De,notesCount:W.length,clearSelectedNotes:Ne})}),(0,l.jsx)(lr,{minimized:fe,setMinimized:ve,menuExpanded:be,setMenuExpanded:ye})]})]})]})})},yr=o.Ay.div`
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
`,wr=o.Ay.div`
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
`,kr=o.Ay.div`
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
`,jr=o.Ay.div`
  position: relative;
  display: flex;
  flex: ${({$minimized:e})=>e?"0 0 60px":"1 1 60px"};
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
`,Cr=o.Ay.div`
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
`,$r=o.Ay.div`
  flex: ${({minimized:e})=>e?"0 0 0":"1.5"};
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
//# sourceMappingURL=dashboard.cfad69c7.chunk.js.map