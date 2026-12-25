"use strict";(Array.isArray(globalThis.webpackChunkmavis_ai_web)?globalThis.webpackChunkmavis_ai_web:globalThis.webpackChunkmavis_ai_web=[]).push([[945],{7584(e,t,n){n.r(t),n.d(t,{default:()=>Ma});var r=n(5043),a=n(2816),i=n(1009),o=n(4960),s=n(7149),l=n(7950),d=n(579);const c=({instruction:e,setInstruction:t,apiKeyInput:n,setApiKeyInput:r,requiresApiKey:a,onChangeApiKey:o,error:s,loading:c,onClear:k,onSend:j,onClose:$,dropdownRef:C})=>(0,l.createPortal)((0,d.jsxs)(p,{ref:C,role:"dialog","aria-label":"AI assistant",onMouseDown:e=>e.stopPropagation(),children:[(0,d.jsxs)(u,{children:[(0,d.jsx)(h,{children:"AI assistant"}),(0,d.jsx)(m,{type:"button","data-keepeditor":"true","aria-label":"Close AI assistant",onClick:$,children:(0,d.jsx)(i.yGN,{})})]}),a&&(0,d.jsx)(g,{type:"password","data-keepeditor":"true",autoComplete:"off",placeholder:"OpenAI API key","aria-label":"OpenAI API key",value:n,onChange:e=>r(e.target.value)}),!a&&(0,d.jsx)(v,{type:"button","data-keepeditor":"true",onClick:o,children:"Change API key"}),(0,d.jsx)(x,{"data-keepeditor":"true",autoFocus:!0,rows:5,placeholder:"What should I change? For example: fix grammar, summarize, or rewrite professionally.","aria-label":"AI instruction",value:e,onChange:e=>t(e.target.value),onKeyDown:e=>{if("Escape"===e.key)return void $();const t="function"===typeof window.matchMedia?window.matchMedia("(max-width: 768px)").matches:window.innerWidth<=768;"Enter"!==e.key||t||e.ctrlKey||e.shiftKey||(e.preventDefault(),j())}}),s&&(0,d.jsx)(f,{role:"alert",children:s}),(0,d.jsxs)(b,{children:[(0,d.jsx)(y,{type:"button","data-keepeditor":"true",onClick:k,disabled:c,children:"Clear"}),(0,d.jsxs)(w,{type:"button","data-keepeditor":"true",onClick:j,disabled:c||!e.trim(),children:[(0,d.jsx)(i.kGk,{}),c?"Sending...":"Send"]})]})]}),document.body),p=a.Ay.div`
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
`,u=a.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,h=a.Ay.h2`
  margin: 0;
  color: var(--mavis-text);
  font-size: 16px;
  font-weight: 600;
`,m=a.Ay.button`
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
`,g=a.Ay.input`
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
`,x=a.Ay.textarea`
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
`,f=a.Ay.p`
  margin: 0;
  color: var(--mavis-danger-text);
  font-size: 13px;
`,v=a.Ay.button`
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
`,b=a.Ay.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`,y=a.Ay.button`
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
`,w=a.Ay.button`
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
`,k=({selectedTag:e,selectedDate:t,searchContent:n,fuzzySearchEnabled:a,onSearchChange:l,onToggleFuzzySearch:p,onDateChange:u,onAddNote:h,onCopyAllNotes:m,onSelectAll:g,onClearAll:x,onArchiveSelected:f,onDeleteSelected:v,onUndo:b,onRedo:y,canUndo:w,canRedo:k,noteAssistant:D,selectedCount:L,explorerExpanded:_,setExplorerExpanded:F,panelWidth:q,toolbarOffset:H,minimized:B,setMinimized:J,mobileActive:K,notesLocked:U,onToggleNotesLock:W})=>{const G=""!==n.trim(),[Y,V]=r.useState(!1),X=Y||G,Z=r.useRef(null),Q=r.useRef(null),ee=r.useRef(null),te=r.useRef(null);r.useEffect(()=>{if(!X)return;const e=e=>{var t;const n=e.target;n instanceof Node&&null!==(t=Z.current)&&void 0!==t&&t.contains(n)||G||V(!1)};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[X,G]),r.useEffect(()=>{var e;Y&&(null===(e=Q.current)||void 0===e||e.focus())},[Y]),r.useEffect(()=>{K||V(!1)},[K]),r.useEffect(()=>{if(!D.assistantOpen)return;const e=e=>{var t,n;const r=e.target;r instanceof Node&&(null!==(t=ee.current)&&void 0!==t&&t.contains(r)||null!==(n=te.current)&&void 0!==n&&n.contains(r))||D.closeAssistant()};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[D]);const ne=L>0?x:g,re=""===n.trim()?e.charAt(0).toUpperCase()+e.slice(1):"Search";return(0,d.jsxs)(j,{role:"toolbar","aria-label":`${re} notes tools`,title:`${re} notes`,toolbarOffset:H,barWidth:q,minimized:B,mobileActive:K,children:[(0,d.jsxs)(E,{$searchExpanded:X,children:[!B&&(0,d.jsx)(R,{type:"button",title:"Minimize notes panel","aria-label":"Minimize notes panel",onClick:()=>J(!0),children:(0,d.jsx)(i.prK,{})}),!B&&(0,d.jsx)(T,{children:re})]}),(0,d.jsx)(N,{children:(0,d.jsxs)(z,{$minimized:B,"data-search-expanded":X,children:[(0,d.jsx)(P,{type:"button",title:_?"Collapse notes menu":"Expand notes menu","aria-label":_?"Collapse notes menu":"Expand notes menu","data-sidebar-toggle":"notes",onClick:()=>F(!_),children:(0,d.jsx)(i.ND1,{})}),(0,d.jsxs)($,{ref:Z,$searchExpanded:X,children:[(0,d.jsx)(C,{$searchExpanded:X,type:"button","aria-label":"Open search","aria-expanded":X,tabIndex:X?-1:0,onClick:()=>V(!0),children:(0,d.jsx)(i.CKj,{})}),(0,d.jsx)("input",{ref:Q,"aria-hidden":!X,tabIndex:X?0:-1,placeholder:"Search",value:n,onChange:e=>l(e.target.value),onKeyDown:e=>{if("Escape"===e.key)return e.preventDefault(),e.currentTarget.blur(),void V(!1);"Enter"===e.key&&(e.preventDefault(),e.currentTarget.blur(),G||V(!1))}}),(0,d.jsx)(S,{$searchExpanded:X,$active:a,type:"button","aria-label":a?"Disable fuzzy search":"Enable fuzzy search","aria-pressed":a,title:a?"Disable fuzzy search":"Enable fuzzy search",tabIndex:X?0:-1,onClick:p,children:(0,d.jsx)(i.FrA,{})}),(0,d.jsx)(A,{$searchExpanded:X,type:"button","aria-label":"Clear search",title:"Clear search",tabIndex:X?0:-1,disabled:!n,onClick:()=>{l(""),V(!1)},children:(0,d.jsx)(s.rOP,{})})]}),(0,d.jsx)(I,{type:"button",$active:U,title:U?"Unlock note editing":"Lock note editing","aria-label":U?"Unlock note editing":"Lock note editing","aria-pressed":U,onClick:W,children:U?(0,d.jsx)(i.F5$,{}):(0,d.jsx)(i.K4k,{})}),(0,d.jsx)(O,{type:"button",$tone:"add",title:"Add note","aria-label":"Add note",onClick:h,children:(0,d.jsx)(o.n4h,{})}),(0,d.jsx)(O,{ref:ee,type:"button",$tone:"ai",title:"AI assistant","aria-label":"AI assistant","aria-expanded":D.assistantOpen,disabled:U,onMouseDown:e=>e.preventDefault(),onClick:()=>{D.assistantOpen?D.closeAssistant():D.openAssistant()},children:(0,d.jsx)(i.Ojn,{})}),(0,d.jsx)(O,{type:"button",$tone:"copy",title:"Copy selected or visible notes","aria-label":"Copy selected or visible notes",onClick:m,children:(0,d.jsx)(i.nxz,{})}),(0,d.jsx)(O,{type:"button",$tone:"redo",title:"Redo last note change","aria-label":"Redo last note change",disabled:U||!k,onClick:y,children:(0,d.jsx)(i.VI6,{})}),(0,d.jsx)(O,{type:"button",$tone:"undo",title:"Undo last note change","aria-label":"Undo last note change",disabled:U||!w,onClick:b,children:(0,d.jsx)(i.cO3,{})}),(0,d.jsx)(M,{"aria-hidden":"true"}),(0,d.jsx)(O,{type:"button",$selected:L>0,$tone:"select",title:L>0?"Deselect all notes":"Select all visible notes","aria-label":L>0?"Deselect all notes":"Select all visible notes","aria-pressed":L>0,onClick:ne,children:L>0?(0,d.jsx)(i.TG1,{}):(0,d.jsx)(i.NLe,{})}),(0,d.jsx)(O,{type:"button",$tone:"archive",title:"Archive selected notes","aria-label":"Archive selected notes",disabled:U||0===L,onClick:f,children:(0,d.jsx)(i.OZ2,{})}),(0,d.jsx)(O,{type:"button",$tone:"trash",$rightSpace:!0,title:"Delete selected notes","aria-label":"Delete selected notes",disabled:U||0===L,onClick:v,children:(0,d.jsx)(i.IXo,{})})]})}),D.assistantOpen&&(0,d.jsx)(c,{instruction:D.instruction,setInstruction:D.setInstruction,apiKeyInput:D.apiKeyInput,setApiKeyInput:D.setApiKeyInput,requiresApiKey:D.requiresApiKey,onChangeApiKey:D.changeApiKey,error:D.error,loading:D.aiLoading,onClear:D.clearInstruction,onSend:()=>{D.submitInstruction()},onClose:D.closeAssistant,dropdownRef:te})]})},j=a.Ay.div`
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
`,$=a.Ay.div`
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
`,C=a.Ay.button`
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
`,A=a.Ay.button`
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
`,S=a.Ay.button`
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
`,E=a.Ay.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  height: 30px;
  white-space: nowrap;

  @media (max-width: 768px) {
    display: ${({$searchExpanded:e})=>e?"none":"flex"};
  }
`,T=a.Ay.div`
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
`,N=a.Ay.div`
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
`,z=a.Ay.div`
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
`,D=(e,t,n=!1,r)=>{const a=(null===r||void 0===r?void 0:r.brand)||"#5b4bd8",i=(null===r||void 0===r?void 0:r.brandStrong)||"#4c3bc8",o=(null===r||void 0===r?void 0:r.brandBlue)||"#7185e8",s=(null===r||void 0===r?void 0:r.danger)||"#dc2626",l=(null===r||void 0===r?void 0:r.textMuted)||"#716d86",d=(null===r||void 0===r?void 0:r.textSecondary)||"#4b4960";return"undo"===e?n?"#fecaca":s:"redo"===e?n?"#bfdbfe":o:"archive"===e?n?"#c4b5fd":a:"trash"===e?n?"#fecaca":s:"ai"===e||"add"===e?n?"#c4b5fd":a:"search"===e?n?"#bfdbfe":a:"copy"===e?n?"#e2ddf5":l:"select"===e?t?n?"#c4b5fd":i:n?"#bfdbfe":a:n?"#fff":d},O=a.Ay.button`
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
  color: ${({theme:e,$tone:t,$selected:n})=>D(t,n,!1,e)};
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
    color: ${({theme:e,$tone:t,$selected:n})=>D(t,n,!0,e)};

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
`,M=a.Ay.span`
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
`,I=a.Ay.button`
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
`,R=(a.Ay.div`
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
`,a.Ay.button`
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
`),P=a.Ay.button`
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
`;var L=n(2815),_=n(4966),F=n(2127);const q=e=>{try{JSON.parse(e)}catch(t){return!1}return!0},H=e=>{const t=e.split("-");return 3!==t.length?e:`${t[2]}/${t[1]}/${t[0]}`},B=e=>{if(!q(e))return[];const t=JSON.parse(e);return Array.from(new Set(t.tags||[]))},J=/[\p{L}\p{N}]+/gu,K=e=>Array.from(e.matchAll(J),e=>{var t;return{value:e[0],index:null!==(t=e.index)&&void 0!==t?t:0}}),U=e=>{if(!q(e))return e;const t=JSON.parse(e);if("object"!==typeof(n=t)||null===n||Array.isArray(n))return e;var n;return["string"===typeof t.title?t.title:"","string"===typeof t.text?t.text:"",Array.isArray(t.tags)?t.tags.filter(e=>"string"===typeof e).join(" "):""].filter(Boolean).join("\n")},W=(e,t)=>{if(t.includes(e))return!0;if(e.length<3)return!1;if(((e,t)=>{let n=0;for(const r of t)if(r===e[n]&&(n+=1,n===e.length))return!0;return 0===e.length})(e,t))return!0;return((e,t,n)=>{if(Math.abs(e.length-t.length)>n)return!1;let r=Array.from({length:t.length+1},(e,t)=>t);for(let a=1;a<=e.length;a+=1){const n=[a];for(let i=1;i<=t.length;i+=1){const o=e[a-1]===t[i-1]?0:1;n[i]=Math.min(n[i-1]+1,r[i]+1,r[i-1]+o)}r=n}return r[t.length]<=n})(e,t,e.length>=8?2:1)},G=(e,t,n=!1)=>{const r=t.trim();if(!r)return[];const a=((e,t)=>{const n=e.toLowerCase(),r=t.toLowerCase(),a=[];let i=0;for(;i<n.length;){const e=n.indexOf(r,i);if(e<0)break;a.push({start:e,end:e+r.length}),i=e+r.length}return a})(e,r);if(a.length>0||!n)return a;const i=K(r).map(e=>e.value.toLowerCase()),o=K(e),s=[];return i.forEach(e=>{o.forEach(t=>{const n=t.value.toLowerCase();if(!W(e,n))return;const r=n.indexOf(e);r>=0?s.push({start:t.index+r,end:t.index+r+e.length}):s.push({start:t.index,end:t.index+t.value.length})})}),(e=>[...e].sort((e,t)=>e.start-t.start||e.end-t.end).reduce((e,t)=>{const n=e[e.length-1];return n&&t.start<=n.end?n.end=Math.max(n.end,t.end):e.push({...t}),e},[]))(s)},Y={title:"",type:"record",tags:[],text:"",color:"#fff",pinned:!1,collapsed:!1},V=["#F8F9FA","#CED4DA","#FFF4B5","#FFDCC8","#FFCDD2","#FADCE6","#DCCCFB","#BBDEFB","#C8E6C9","#B2DFDB","#F3E5C8","#D7CCC8"],X={"#fff":"#242338","#ffffff":"#242338","#f8f9fa":"#2b2d3b","#ced4da":"#343b4b","#fff4b5":"#4a3e1a","#ffdcc8":"#4b3027","#ffcdd2":"#4b2831","#fadce6":"#472b38","#dcccfb":"#362c4c","#bbdefb":"#243849","#c8e6c9":"#273c2c","#b2dfdb":"#243c3b","#f3e5c8":"#463b2b","#d7ccc8":"#3c302d"},Z=(e,t)=>{if(!t)return e;const n=e.trim().toLowerCase();return X[n]||(e=>{const t=/^#([a-f\d]{3}|[a-f\d]{6})$/i.exec(e);if(!t)return"#292739";const n=t[1];return`#${(3===n.length?Array.from(n,e=>parseInt(`${e}${e}`,16)):(n.match(/.{2}/g)||[]).map(e=>parseInt(e,16))).map(e=>Math.round(.3*e).toString(16).padStart(2,"0")).join("")}`})(n)},Q=(e,t)=>{const n=t(e)?JSON.parse(e):{...Y,text:e};return n&&"object"===typeof n&&delete n.locked,{...Y,...n,tags:Array.from(new Set([...n.tags||[]]))}},ee="ai-instructions",te="ai-skills",ne="artifacts",re=e=>e===ee||"prompts"===e,ae=e=>e===te,ie=e=>e.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"skill",oe=(e,t)=>{const n=t.trim().replace(/^\//,"").toLowerCase();return e.find(e=>e.slug===n)||e.find(e=>e.slug.toLowerCase()===n)||e.find(e=>ie(e.title)===n||e.title.toLowerCase()===n)||null},se=e=>`AI-${e}`,le=e=>"string"===typeof e&&e.startsWith("AI-"),de=e=>{if("string"===typeof e.content)try{return JSON.parse(e.content)}catch{return null}return{title:e.title,text:e.text,tags:e.tags,skillSlug:e.skillSlug,description:e.description}},ce=e=>{const t=new Set;return e.flatMap(e=>{var n,r;const a=de(e);if(!a||!(a.tags||[]).some(ae))return[];const i=(null===(n=a.title)||void 0===n?void 0:n.trim())||"Untitled skill",o=a.skillSlug&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.skillSlug)?a.skillSlug:ie(i);let s=o,l=2;for(;t.has(s);)s=`${o}-${l}`,l+=1;t.add(s);const d=a.text||"",c=d.split(/\r?\n/).map(e=>e.replace(/^#+\s*/,"").trim()).find(Boolean);return[{id:e.id,slug:s,title:i,description:(null===(r=a.description)||void 0===r?void 0:r.trim())||(c||"").slice(0,180),instruction:d}]})},pe=e=>re(e)?"AI Instructions":ae(e)?"AI Skills":e.replace(/\b\w/g,e=>e.toUpperCase());function ue(e){const[t,n]=r.useState(""),[a,o]=r.useState(!1),[s,l]=r.useState("favorite"),d=r.useMemo(()=>[{name:"all",icon:i.Vap,system:!0,position:"top"},{name:"favorite",icon:i.usP,system:!0,position:"top"},{name:"journal",icon:F.Fsq,system:!0,position:"top"},{name:"templates",icon:i.MRc,system:!0,position:"top"},{name:ee,icon:_.vTI,system:!0,position:"top"},{name:te,icon:i.FrA,system:!0,position:"top"},{name:ne,icon:i.jH2,system:!0,position:"top"},{name:"other",icon:L.uoj,system:!0,position:"top"},{name:"archive",icon:i.OZ2,system:!0,position:"bottom"},{name:"trash",icon:i.IXo,system:!0,position:"bottom"}],[]),c=r.useMemo(()=>d.map(e=>e.name),[d]),p=r.useMemo(()=>Array.from(new Set(e.flatMap(e=>B(e.content)))).filter(e=>!c.includes(e)&&!le(e)&&!re(e)&&!ae(e)).sort(),[e,c]),u=r.useMemo(()=>Array.from(new Set(["journal","templates",ee,...p])).sort(),[p]),h=r.useCallback(e=>{const n=B(e.content),r=n.includes("trash"),i=n.includes("archive"),o=n.includes("templates"),l=n.some(re),d=n.some(ae),c=n.includes(ne);return""!==t.trim()?((e,t,n=!1)=>{const r=t.trim().toLowerCase();if(!r)return!0;if(e.toLowerCase().includes(r))return!0;if(!n)return!1;const a=K(r).map(e=>e.value),i=K(e).map(e=>e.value.toLowerCase());return a.length>0&&a.every(e=>i.some(t=>W(e,t)))})(U(e.content),t,a):"all"===s?!r&&!i:"favorite"===s?n.includes("favorite")&&!r&&!i:"journal"===s?n.includes("journal")&&!o&&!r&&!i:"templates"===s?o&&!r&&!i:s===ee?l&&!r&&!i:s===te?d&&!r&&!i:s===ne?c&&!r&&!i:"other"===s?!r&&!i&&!o&&!l&&!d&&!c&&!n.includes("journal"):"archive"===s?i&&!r:"trash"===s?r:n.includes(s)&&!r&&!i&&!o&&!l&&!d&&!c},[a,t,s]),m=r.useMemo(()=>e.filter(h),[e,h]);return{searchContent:t,setSearchContent:n,fuzzySearchEnabled:a,setFuzzySearchEnabled:o,selectedTag:s,setSelectedTag:l,systemTags:d,availableTags:p,pickerTags:u,visibleEntries:m,isEntryVisible:h}}var he=n(8222),me=n.n(he),ge=n(8046),xe=n(1286);const fe=e=>[...e].sort((e,t)=>e.date>t.date?-1:e.date<t.date?1:e.createdAt>t.createdAt?-1:e.createdAt<t.createdAt?1:0),ve=e=>{const t=(0,ge.H9)(xe.OO,"users",e);return(0,ge.rJ)(t,"entries")};function be(e){const[t,n]=r.useState([]),a=r.useRef(t),i=r.useRef([]),o=r.useRef([]),[,s]=r.useState(0),l=r.useRef(Promise.resolve()),d=r.useRef(e);r.useEffect(()=>{d.current!==e&&(d.current=e,a.current=[],n([]),i.current=[],o.current=[],s(e=>e+1))},[e]);const c=r.useCallback((t,n)=>{if(!e)return Promise.resolve();const r=l.current.then(async()=>{const r=new Map(n.map(e=>[e.id,e]));await Promise.all(t.map(async t=>{const n=r.get(t),a=await(async(e,t)=>{const n=ve(e);return(await(0,ge.GG)((0,ge.P)(n,(0,ge._M)("id","==",t)))).docs})(e,t);n?a.length?await Promise.all(a.map(t=>(0,ge.BN)((0,ge.H9)(xe.OO,`users/${e}/entries/${t.id}`),n))):await(0,ge.gS)(ve(e),n):await Promise.all(a.map(t=>(0,ge.kd)((0,ge.H9)(xe.OO,`users/${e}/entries/${t.id}`))))}))});return l.current=r.catch(()=>{}),r},[e]),p=r.useCallback(async(t,r=[],l=!0)=>{if(!e)return;const d=Array.from(new Set([...t.map(e=>e.id),...r]));if(!d.length)return;const p=new Set(d),u=a.current.filter(e=>p.has(e.id)),h=new Map(t.filter(e=>p.has(e.id)).map(e=>[e.id,e])),m=Array.from(h.values());if(u.length===m.length&&u.every(e=>{const t=h.get(e.id);return void 0!==t&&e.uid===t.uid&&e.content===t.content&&e.emoji===t.emoji&&e.date===t.date&&e.createdAt===t.createdAt}))return;const g=fe([...a.current.filter(e=>!p.has(e.id)),...m]);a.current=g,n(g),l&&(i.current.push({ids:d,before:u,after:m}),o.current=[],s(e=>e+1)),await c(d,m)},[c,e]),u=r.useCallback(async()=>{if(!e)return;const t=ve(e),r=(await(0,ge.GG)(t)).docs.map(e=>{const t=e.data();return{...t,createdAt:t.createdAt||t.date}}),i=fe(r);a.current=i,n(i)},[e]),h=r.useCallback(async({content:t,date:n,emoji:r})=>{if(!e)return null;const a={uid:e,id:me()(),content:t,date:n,...void 0===r?{}:{emoji:r},createdAt:(new Date).toISOString()};return await p([a]),a},[p,e]),m=r.useCallback(async(t,n)=>{if(!e)return;const r=a.current.find(e=>e.id===t);r&&await p([{...r,content:n}])},[p,e]),g=r.useCallback(async(t,n)=>{if(!e)return;const r=a.current.find(e=>e.id===t);r&&await p([{...r,emoji:n}])},[p,e]),x=r.useCallback(async t=>{e&&a.current.some(e=>e.id===t.id)&&await p([t])},[p,e]),f=r.useCallback(async(e,t)=>{const n=a.current.filter(t=>{try{return(JSON.parse(t.content).tags||[]).includes(e)}catch{return!1}}).map(n=>{const r=JSON.parse(n.content);return{...n,content:JSON.stringify({...r,tags:(r.tags||[]).map(n=>n===e?t:n)})}});await p(n)},[p]),v=r.useCallback(async e=>{const t=a.current.filter(t=>{try{return(JSON.parse(t.content).tags||[]).includes(e)}catch{return!1}}).map(t=>{const n=JSON.parse(t.content);return{...t,content:JSON.stringify({...n,tags:(n.tags||[]).filter(t=>t!==e)})}});await p(t)},[p]),b=r.useCallback(async(e,t)=>{const n=a.current.filter(t=>e.includes(t.id)).map(e=>{const n=JSON.parse(e.content);return{...e,content:JSON.stringify({...n,tags:Array.from(new Set([...n.tags||[],t]))})}});await p(n)},[p]),y=r.useCallback(async(e,t)=>{const n=a.current.filter(t=>e.includes(t.id)).map(e=>{const n=JSON.parse(e.content);return{...e,content:JSON.stringify({...n,tags:(n.tags||[]).filter(e=>e!==t)})}});await p(n)},[p]),w=r.useCallback(async(t,n)=>{if(!e)return;const r=a.current.find(e=>e.id===t);r&&await p([{...r,date:n}])},[p,e]),k=r.useCallback(async t=>{e&&await p([],[t])},[p,e]),j=r.useCallback(async()=>{const e=i.current.pop();if(!e)return;o.current.push(e),s(e=>e+1);const t=e.ids.filter(t=>!e.before.some(e=>e.id===t));await p(e.before,t,!1)},[p]),$=r.useCallback(async()=>{const e=o.current.pop();if(!e)return;i.current.push(e),s(e=>e+1);const t=e.ids.filter(t=>!e.after.some(e=>e.id===t));await p(e.after,t,!1)},[p]),C=i.current.length>0,A=o.current.length>0;return{entries:t,fetchEntries:u,addEntry:h,updateEntry:m,updateEntryEmoji:g,replaceEntry:x,deleteEntry:k,updateEntryDate:w,renameTag:f,deleteTag:v,addTagToEntries:b,removeTagFromEntries:y,applyEntries:p,undoLastChange:j,redoLastChange:$,canUndo:C,canRedo:A}}var ye=n(6625);const we=({children:e})=>{const t=document.getElementById("header-portal");return t?(0,l.createPortal)(e,t):null};async function ke(e,t){await(0,ge.BN)((0,ge.H9)(xe.OO,"users",e,"settings","tagPins"),{unpinnedTags:Array.from(new Set(t))})}var je=n(5561),$e=n(7246),Ce=n(5263);const Ae=({systemTags:e,customTags:t,unpinnedTags:n,onToggleTagPin:a,selectedTag:o,setSelectedTag:s,explorerExpanded:c,setExplorerExpanded:p,minimized:u,setMinimized:h,selectedNoteIds:m,onRenameTag:g,onDeleteTag:x,onAddTagToSelected:f,onRemoveTagFromSelected:v,trashCount:b,selectedTrashCount:y,onDeleteSelectedNotes:w,onRestoreSelectedTrash:k,onRestoreAllTrash:j,onEmptyTrash:$,actionsLocked:C=!1,tagPreferencesLoading:A=!1})=>{const[S,E]=r.useState(null),[T,N]=r.useState(null),[z,D]=r.useState(""),[O,M]=r.useState(null),I=r.useRef(null),R=r.useRef(null),P=r.useRef(null),L=r.useRef(null),_=r.useCallback(()=>{E(null),N(null)},[]);r.useEffect(()=>{const e=e=>{var t;const n=e.target;!(R.current&&n instanceof Node)||R.current.contains(n)||null!==(t=L.current)&&void 0!==t&&t.contains(n)||_()};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[_]);const F=r.useCallback(()=>{var e,t;const n=P.current;if(!n)return void M(null);const r=n.getBoundingClientRect(),a=null!==(e=null===(t=L.current)||void 0===t?void 0:t.offsetHeight)&&void 0!==e?e:0,i=r.bottom+a<=window.innerHeight||r.top<a?r.bottom:r.top-a;M({top:i,right:Math.max(window.innerWidth-r.right,0)})},[]);r.useLayoutEffect(()=>{if(S)return F(),window.addEventListener("resize",F),window.addEventListener("scroll",F,!0),()=>{window.removeEventListener("resize",F),window.removeEventListener("scroll",F,!0)};M(null)},[S,F]);const q=e=>{var t,n;return(0,l.createPortal)((0,d.jsx)(Pe,{ref:L,style:{top:null!==(t=null===O||void 0===O?void 0:O.top)&&void 0!==t?t:0,right:null!==(n=null===O||void 0===O?void 0:O.right)&&void 0!==n?n:0,visibility:O?"visible":"hidden"},children:e}),document.body)};r.useEffect(()=>{C&&_()},[C,_]);const H=()=>{window.innerWidth<=768&&p(!1)},B=e=>{s(e),H()};r.useEffect(()=>{const e=e=>{var t,n;if(window.innerWidth>768||!c)return;const r=e.target;!(r instanceof Node)||null!==(t=I.current)&&void 0!==t&&t.contains(r)||null!==(n=L.current)&&void 0!==n&&n.contains(r)||r instanceof Element&&r.closest('[data-sidebar-toggle="notes"]')||p(!1)};return document.addEventListener("click",e),()=>document.removeEventListener("click",e)},[c,p]);const J=async e=>{try{await e(),E(null),H()}catch(t){console.error("Failed to complete tag menu action.",t)}},K=e=>{const t=e.icon,n="all"!==e.name&&"other"!==e.name,r="trash"===e.name,a=o===e.name;return(0,d.jsxs)(Te,{ref:S===e.name?R:null,$active:S===e.name,children:[(0,d.jsxs)(Oe,{expanded:c,selected:a,$selected:a,title:e.name,onClick:()=>B(e.name),children:[(0,d.jsx)(t,{}),c&&(0,d.jsx)("span",{children:pe(e.name)})]}),c&&n&&(0,d.jsxs)(Me,{children:[(0,d.jsx)(Re,{ref:S===e.name?P:null,type:"button",disabled:C,"aria-label":`Manage ${e.name} tag`,title:`Manage ${pe(e.name)} tag`,onClick:t=>{t.stopPropagation(),E(S===e.name?null:e.name)},children:(0,d.jsx)(i.ZZB,{})}),S===e.name&&q(r?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Le,{type:"button",disabled:!m.length,onClick:()=>{J(w)},children:"Delete Selected"}),(0,d.jsx)(Le,{type:"button",disabled:0===y,onClick:()=>{J(k)},children:"Restore Selected"}),(0,d.jsx)(Le,{type:"button",disabled:0===b,onClick:()=>{J(j)},children:"Restore All"}),(0,d.jsx)(Le,{type:"button",disabled:0===b,onClick:()=>{J($)},children:"Empty Bin"})]}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Le,{type:"button",disabled:!m.length,onClick:()=>{J(()=>f(e.name))},children:"Add Selected"}),(0,d.jsx)(Le,{type:"button",disabled:!m.length,onClick:()=>{J(()=>v(e.name))},children:"Remove Selected"})]}))]})]},e.name)},U=e=>{const t=!n.includes(e),r=o===e;return(0,d.jsxs)(Te,{ref:S===e?R:null,$active:S===e,children:[(0,d.jsxs)(Oe,{expanded:c,selected:r,$selected:r,title:pe(e),onClick:()=>B(e),children:[(0,d.jsx)(i.UDU,{}),T===e?(0,d.jsx)(_e,{autoFocus:!0,value:z,onClick:e=>e.stopPropagation(),onChange:e=>{e.currentTarget.setCustomValidity(""),D(e.target.value)},onKeyDown:t=>{if("Enter"===t.key){const n=z.trim();if(!n)return t.currentTarget.setCustomValidity("A tag name is required."),void t.currentTarget.reportValidity();J(async()=>{await g(e,n),N(null)})}"Escape"===t.key&&_()}}):c&&(0,d.jsx)("span",{children:pe(e)})]}),c&&(0,d.jsxs)(Me,{children:[(0,d.jsx)(Re,{ref:S===e?P:null,type:"button",disabled:C,"aria-label":`Manage ${e} tag`,title:`Manage ${pe(e)} tag`,onClick:t=>{t.stopPropagation(),E(S===e?null:e)},children:(0,d.jsx)(i.ZZB,{})}),S===e&&q((0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Le,{type:"button",disabled:C||A,onClick:()=>{J(()=>a(e))},children:t?"Unpin":"Pin"}),(0,d.jsx)(Le,{type:"button",onClick:()=>{N(e),D(e)},children:"Rename"}),(0,d.jsx)(Le,{type:"button",onClick:()=>{J(()=>x(e))},children:"Delete"}),(0,d.jsx)(Le,{type:"button",disabled:!m.length,onClick:()=>{J(()=>f(e))},children:"Add Selected"}),(0,d.jsx)(Le,{type:"button",disabled:!m.length,onClick:()=>{J(()=>v(e))},children:"Remove Selected"})]}))]})]},e)},W=t.filter(e=>!n.includes(e)),G=t.filter(e=>n.includes(e));return(0,d.jsxs)(Se,{ref:I,expanded:c,children:[(0,d.jsxs)(Ne,{expanded:c,title:c?"Collapse notes explorer":"Menu",onClick:()=>p(!c),children:[(0,d.jsx)(i.ND1,{}),c&&(0,d.jsx)("span",{children:"Explorer"})]}),u&&(0,d.jsxs)(Ie,{expanded:c,title:"Expand Notes Explorer",onClick:()=>h(!u),children:[(0,d.jsx)(Ce.$ZN,{}),c&&(0,d.jsx)("span",{children:"Expand Notes Explorer"})]}),c&&(0,d.jsx)(ze,{children:"Locations"}),e.filter(e=>"top"===e.position).map(K),W.length>0&&c&&(0,d.jsx)(ze,{children:"Pinned Tags"}),W.length>0&&(0,d.jsx)(De,{$expanded:c,children:W.map(U)}),e.filter(e=>"bottom"===e.position).map(K),G.length>0&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Ee,{role:"separator"}),c&&(0,d.jsx)(ze,{children:"Tags"}),(0,d.jsx)(De,{$expanded:c,children:G.map(U)})]})]})},Se=a.Ay.div`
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
`,Ee=a.Ay.div`
  width: 100%;
  height: 1px;
  margin: 8px 0 4px;
  background: var(--mavis-brand-border);
`,Te=a.Ay.div`
  position: relative;
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  gap: 4px;
  margin: 1px 0;
  z-index: ${({$active:e})=>e?9999:1};
`,Ne=(0,a.Ay)($e.K)`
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
`,ze=a.Ay.div`
  padding: 8px 8px 4px;
  color: var(--mavis-muted);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
`,De=a.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-left: ${({$expanded:e})=>e?"10px":"0"};
  padding-left: ${({$expanded:e})=>e?"6px":"0"};
  border-left: ${({$expanded:e})=>e?"1px solid var(--mavis-brand-border)":"0"};
`,Oe=(0,a.Ay)($e.K)`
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
`,Me=a.Ay.div`
  position: relative;
  flex: 0 0 22px;
`,Ie=(0,a.Ay)($e.K)`
  && svg {
    color: var(--mavis-brand) !important;
  }
`,Re=a.Ay.button`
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
`,Pe=a.Ay.div`
  position: fixed;
  min-width: 160px;
  background: var(--mavis-surface);
  color: var(--mavis-text);
  border: 1px solid var(--mavis-brand-border);
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  z-index: 10000;
`,Le=a.Ay.button`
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
`,_e=a.Ay.input`
  width: 100px;
  margin-left: 8px;
  border: 1px solid var(--mavis-border);
  border-radius: 6px;
  background: var(--mavis-input);
  color: var(--mavis-text);
`;var Fe=n(5369);const qe=({colors:e,onColorClicked:t,dropdownRef:n})=>(0,d.jsx)(He,{ref:n,onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:e.map(e=>(0,d.jsxs)(Be,{type:"button",onMouseDown:n=>{n.preventDefault(),n.stopPropagation(),t(e)},children:[(0,d.jsx)(Je,{color:e}),(0,d.jsx)(Ke,{children:e})]},e))}),He=a.Ay.div`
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
`,Be=a.Ay.button`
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
`,Je=a.Ay.div`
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
`,Ke=a.Ay.span`
  font-size: 12px;
  font-weight: 600;

  color: var(--mavis-text-secondary);
`;var Ue=n(8214),We=n(8756);const Ge=new Map;Object.values(We.g).forEach(e=>{e.forEach(({n:e,u:t})=>{const n=String.fromCodePoint(...t.split("-").map(e=>parseInt(e,16)));Ge.set(t,{unified:t,emoji:n,name:e[e.length-1]||e[0],names:e})})});const Ye=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),Ve=(e,t)=>{if(t===e)return 0;if(t.includes(e))return.5;const n=Math.max(1,Math.floor(Math.max(e.length,t.length)/4));if(Math.abs(e.length-t.length)>n)return null;const r=((e,t)=>{const n=Array.from({length:e.length+1},()=>Array(t.length+1).fill(0));for(let r=0;r<=e.length;r+=1)n[r][0]=r;for(let r=0;r<=t.length;r+=1)n[0][r]=r;for(let r=1;r<=e.length;r+=1)for(let a=1;a<=t.length;a+=1){const i=e[r-1]===t[a-1]?0:1;n[r][a]=Math.min(n[r-1][a]+1,n[r][a-1]+1,n[r-1][a-1]+i),r>1&&a>1&&e[r-1]===t[a-2]&&e[r-2]===t[a-1]&&(n[r][a]=Math.min(n[r][a],n[r-2][a-2]+1))}return n[e.length][t.length]})(e,t);return r<=n?r+1:e.length>=3&&((e,t)=>{let n=0;for(const r of t)if(r===e[n]&&(n+=1),n===e.length)return!0;return!1})(e,t)?n+1:null},Xe=(e,t,n)=>{let r=Number.POSITIVE_INFINITY;return e.forEach(e=>{const a=Ye(e);if(a===t)return void(r=Math.min(r,0));if(a.startsWith(t))return void(r=Math.min(r,1));if(a.includes(t))return void(r=Math.min(r,2));const i=a.split(" ");let o=3;for(const t of n){const e=i.reduce((e,n)=>{var r;return Math.min(e,null!==(r=Ve(t,n))&&void 0!==r?r:1/0)},Number.POSITIVE_INFINITY);if(!Number.isFinite(e)){o=Number.POSITIVE_INFINITY;break}o+=e}r=Math.min(r,o)}),r};const Ze=({emoji:e,onEmojiSelected:t,triggerRef:n,dropdownRef:a})=>{const[o,s]=r.useState(""),[c,p]=r.useState(null),u=r.useMemo(()=>function(e){const t=e.trim();if(!t)return[];const n=Ye(t);if(!n)return Array.from(Ge.values()).filter(e=>e.emoji.includes(t)).slice(0,60);const r=n.split(" ");return Array.from(Ge.values()).map(e=>({emoji:e,score:Xe(e.names,n,r)})).filter(({score:e})=>Number.isFinite(e)).sort((e,t)=>e.score-t.score||e.emoji.name.localeCompare(t.emoji.name)).slice(0,60).map(({emoji:e})=>e)}(o),[o]);return r.useLayoutEffect(()=>{const e=()=>{const e=n.current;if(!e)return;const t=e.getBoundingClientRect(),r=Math.min(332,window.innerWidth-24),a=Math.min(410,window.innerHeight-24),i=t.bottom+8,o=i+a<=window.innerHeight-12?i:t.top-a-8>=12?t.top-a-8:Math.max(12,window.innerHeight-a-12),s=Math.max(12,Math.min(t.left,window.innerWidth-r-12));p({top:o,left:s,width:r})};return e(),window.addEventListener("resize",e),window.addEventListener("scroll",e,!0),()=>{window.removeEventListener("resize",e),window.removeEventListener("scroll",e,!0)}},[n]),c&&"undefined"!==typeof document?(0,l.createPortal)((0,d.jsxs)(Qe,{ref:a,role:"dialog","aria-label":"Emoji picker",style:{top:c.top,left:c.left,width:c.width},onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:[(0,d.jsxs)(et,{children:[(0,d.jsx)(i.CKj,{"aria-hidden":"true"}),(0,d.jsx)(tt,{type:"text","aria-label":"Search emojis",placeholder:"Search emojis",autoComplete:"off",autoFocus:!0,value:o,onChange:e=>s(e.currentTarget.value)}),o&&(0,d.jsx)(nt,{type:"button","aria-label":"Clear emoji search",onClick:()=>s(""),children:(0,d.jsx)(i.yGN,{"aria-hidden":"true"})})]}),o.trim()?(0,d.jsx)(rt,{"aria-label":"Emoji search results",children:u.length?(0,d.jsx)(at,{children:u.map(e=>(0,d.jsx)(it,{type:"button",title:e.name,"aria-label":e.name,onClick:()=>t(e.emoji),children:e.emoji},e.unified))}):(0,d.jsx)(ot,{role:"status",children:"No emojis found. Try another search."})}):(0,d.jsx)(Ue.Ay,{searchDisabled:!0,width:"100%",height:300,previewConfig:{showPreview:!1},style:{width:"100%",height:300,border:0,boxShadow:"none"},onEmojiClick:e=>t(e.emoji)}),e&&(0,d.jsx)(st,{type:"button",onClick:()=>t(""),children:"Remove emoji"})]}),document.body):null},Qe=a.Ay.div`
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
`,et=a.Ay.div`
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
`,tt=a.Ay.input`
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
`,nt=a.Ay.button`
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
`,rt=a.Ay.div`
  min-height: 220px;
  max-height: 300px;
  overflow-y: auto;
  padding: 4px;
`,at=a.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));
  gap: 4px;
`,it=a.Ay.button`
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
`,ot=a.Ay.p`
  margin: 0;
  padding: 24px 12px;
  color: var(--mavis-muted);
  font-size: 13px;
  text-align: center;
`,st=a.Ay.button`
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
`,lt=({options:e,onPicked:t,dropdownRef:n})=>(0,d.jsx)(dt,{ref:n,onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:e.map((e,n)=>(0,d.jsx)(ct,{type:"button",onMouseDown:n=>{n.preventDefault(),n.stopPropagation(),t(e)},children:(0,d.jsx)(pt,{children:(0,d.jsx)(ut,{children:e.title})})},n))}),dt=a.Ay.div`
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
`,ct=a.Ay.button`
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
`,pt=a.Ay.div`
  && {
    width: 100%;
    margin: 0;
  }

  display: flex;
  flex-direction: column;
  gap: 2px;

  min-width: 0;
`,ut=a.Ay.span`
  color: var(--mavis-text-secondary);

  font-size: 12px;
  font-weight: 600;

  line-height: 1.3;
`,ht=a.Ay.mark`
  border-radius: 2px;
  padding: 0 1px;
  background: #fde047;
  color: #713f12;
`,mt=({text:e,query:t,fuzzySearchEnabled:n})=>{const r=G(e,t,n);if(!r.length)return(0,d.jsx)(d.Fragment,{children:e});const a=[];let i=0;return r.forEach(t=>{t.start>i&&a.push(e.slice(i,t.start)),a.push((0,d.jsx)(ht,{children:e.slice(t.start,t.end)},`${t.start}-${t.end}`)),i=t.end}),i<e.length&&a.push(e.slice(i)),(0,d.jsx)(d.Fragment,{children:a})},gt=({title:e,emoji:t,titleRef:n,searchContent:r,fuzzySearchEnabled:a,readOnly:l,collapsed:c,isFavorite:p,isArchived:u,isTrashed:h,selected:m,onToggleSelection:g,toolboxOpen:x,setToolboxOpen:f,showColorPicker:v,showTemplatePicker:b,showEmojiPicker:y,setShowColorPicker:w,setShowTemplatePicker:k,setShowEmojiPicker:j,toolboxRef:$,emojiPickerRef:C,emojiDropdownRef:A,colorPickerRef:S,templatePickerRef:E,colorDropdownRef:T,templateDropdownRef:N,noteColors:z,templateOptions:D,onColorSelected:O,onTemplateSelected:M,onEmojiSelected:I,copyFormattedContent:R,onToggleFavorite:P,onDuplicateNote:L,onArchiveNote:_,onDeleteNote:F,onToggleCollapse:q,onTitleChange:H})=>(0,d.jsxs)(ft,{children:[(0,d.jsxs)(vt,{children:[(0,d.jsx)(xt,{title:m?"Unselect note":"Select note",onClick:g,children:m?"\u2713":""}),(0,d.jsxs)(bt,{ref:C,children:[(0,d.jsx)(yt,{type:"button",disabled:l,title:t||"Choose note emoji","aria-label":"Choose note emoji","aria-haspopup":"dialog","aria-expanded":y,onClick:()=>j(e=>!e),children:t||(0,d.jsx)(i.WAO,{})}),y&&(0,d.jsx)(Ze,{emoji:t,onEmojiSelected:I,triggerRef:C,dropdownRef:A})]}),(0,d.jsx)(wt,{ref:n,title:"Note name",role:"textbox",contentEditable:!l,suppressContentEditableWarning:!0,"data-placeholder":"\ud83d\ude4b Give me a name",onBlur:e=>H(e.currentTarget.innerText),children:(0,d.jsx)(mt,{text:e,query:r,fuzzySearchEnabled:a})})]}),(0,d.jsxs)(kt,{children:[p?(0,d.jsx)($e.K,{disabled:l,title:"Remove favorite",onClick:P,children:(0,d.jsx)(Fe.gt3,{})}):(0,d.jsx)($e.K,{disabled:l,title:"Add favorite",onClick:P,children:(0,d.jsx)(i.usP,{})}),(0,d.jsxs)(jt,{ref:$,children:[(0,d.jsx)($t,{type:"button",disabled:l,title:"Options","aria-label":"Options","aria-haspopup":"menu","aria-expanded":x,onClick:()=>f(e=>!e),children:(0,d.jsx)(i.ZZB,{})}),x&&(0,d.jsxs)(Ct,{role:"menu","aria-label":"Options",children:[(0,d.jsxs)(St,{type:"button",role:"menuitem",title:"Change note background color",disabled:l,onClick:()=>{w(!0),k(!1),f(!1)},children:[(0,d.jsx)(s.$di,{}),(0,d.jsx)("span",{children:"Color"})]}),(0,d.jsxs)(St,{type:"button",role:"menuitem",title:"Apply template",disabled:l||0===D.length,onClick:()=>{w(!1),k(!0),f(!1)},children:[(0,d.jsx)(i.MRc,{}),(0,d.jsx)("span",{children:"Template"})]}),(0,d.jsx)(At,{role:"separator"}),(0,d.jsxs)(St,{type:"button",role:"menuitem",title:"Duplicate note",disabled:l,onClick:()=>{f(!1),L()},children:[(0,d.jsx)(i.nxz,{}),(0,d.jsx)("span",{children:"Duplicate"})]}),(0,d.jsxs)(St,{type:"button",role:"menuitem",title:u?"Unarchive note":"Archive note",disabled:l,onClick:()=>{f(!1),_()},children:[(0,d.jsx)(i.OZ2,{}),(0,d.jsx)("span",{children:u?"Unarchive":"Archive"})]}),(0,d.jsxs)(St,{type:"button",role:"menuitem",title:h?"Permanently delete note":"Move to trash",disabled:l,$danger:!0,onClick:()=>{f(!1),F()},children:[(0,d.jsx)(i.IXo,{}),(0,d.jsx)("span",{children:h?"Delete permanently":"Delete"})]})]}),v&&(0,d.jsx)(Et,{ref:S,children:(0,d.jsx)(qe,{colors:z,onColorClicked:O,dropdownRef:T})}),b&&(0,d.jsx)(Et,{ref:E,children:(0,d.jsx)(lt,{options:D,onPicked:M,dropdownRef:N})})]}),(0,d.jsx)($e.K,{title:"Copy note",onClick:R,children:(0,d.jsx)(i.nxz,{})}),c?(0,d.jsx)($e.K,{title:"Expand note",onClick:q,children:(0,d.jsx)(o.BSQ,{})}):(0,d.jsx)($e.K,{title:"Collapse note",onClick:q,children:(0,d.jsx)(o.q2p,{})})]})]}),xt=a.Ay.span`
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
`,ft=a.Ay.header`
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
`,vt=a.Ay.strong`
  width: 100%;

  display: flex;
  align-items: center;
  gap: 8px;

  margin: 0;
  padding: 0;

  color: var(--mavis-text);
`,bt=a.Ay.div`
  && {
    width: auto;
    margin: 0;
  }

  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin: 0;
`,yt=a.Ay.button`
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
`,wt=a.Ay.span`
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
`,kt=a.Ay.span`
  position: relative;

  width: auto;

  display: flex;
  align-items: center;
  justify-content: flex-end;

  margin: 0;
  padding: 0;

  z-index: 8;
`,jt=a.Ay.div`
  && {
    width: auto;
    margin: 0;
  }

  position: relative;
  display: flex;
  align-items: center;
  flex: 0 0 auto;
`,$t=a.Ay.button`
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
`,Ct=a.Ay.div`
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
`,At=a.Ay.div`
  height: 1px;
  flex: 0 0 1px;
  margin: 4px 6px;
  background: var(--mavis-brand-border);
`,St=a.Ay.button`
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
`,Et=a.Ay.div`
  && {
    width: max-content;
    margin: 0;
  }

  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 21;
  width: max-content;
`;var Tt=n(8849),Nt=n(5709),zt=n(8420),Dt=n(6801),Ot=n(8452),Mt=n(285),It=n(4853),Rt=n(8550),Pt=n(3596),Lt=n(5312),_t=n.n(Lt);const Ft=e=>{const t=e=>{for(let a=0;a<e.children.length;a+=1){const i=e.children[a];if("text"===i.type){var n,r;const t=null===(n=i.position)||void 0===n||null===(r=n.start)||void 0===r?void 0:r.offset;void 0!==t&&(e.children[a]={type:"element",tagName:"span",properties:{"data-note-source-start":t},children:[i]})}else"element"===i.type&&t(i)}};t(e)},qt=()=>Ft,Ht=(e,t,n)=>{if(null===e||void 0===e||!e.start||!e.end)return;const r=e.start.offset;return{...e,start:{...e.start,offset:void 0===r?e.start.offset:r+t},end:{...e.end,offset:void 0===r?e.end.offset:r+n}}},Bt=(e,t)=>n=>((e,t,n)=>{if(!t.trim())return e;const r=e=>{for(let a=0;a<e.children.length;a+=1){const i=e.children[a];if("text"===i.type){const r=G(i.value,t,n);if(!r.length)continue;const o=[];let s=0;r.forEach(e=>{e.start>s&&o.push({type:"text",value:i.value.slice(s,e.start),position:Ht(i.position,s,e.start)});const t={type:"text",value:i.value.slice(e.start,e.end),position:Ht(i.position,e.start,e.end)};o.push({type:"element",tagName:"mark",properties:{},children:[t],position:Ht(i.position,e.start,e.end)}),s=e.end}),s<i.value.length&&o.push({type:"text",value:i.value.slice(s),position:Ht(i.position,s,i.value.length)}),e.children[a]={type:"element",tagName:"span",properties:{},children:o,position:i.position}}else"element"===i.type&&r(i)}};return r(e),e})(n,e,t),Jt=({label:e,expression:t,onExecute:n,disabled:r})=>(0,d.jsx)("button",{className:"markdownButton",disabled:r,onClick:()=>n(t),children:e}),Kt=({darkMode:e,value:t,searchContent:n,fuzzySearchEnabled:r,readOnly:a,editing:i,onEditorFocus:o,onEditorBlur:s,textareaRef:l,markdownRef:c,setValue:p,setEditing:u,onSave:h,onMarkdownClick:m,processMarkdown:g,onExecuteExpression:x})=>{if(i)return(0,d.jsx)(Yt,{$darkMode:e,ref:l,readOnly:a,placeholder:"* \u2753 What do you have for today?\n\n<markdown editor>",autoFocus:!0,value:t||"",onFocus:e=>{const t=e.currentTarget;t.style.height="auto",t.style.height=`${t.scrollHeight}px`,o(t)},onChange:e=>{const t=e.currentTarget;t.style.height=`${t.scrollHeight}px`,p(e.target.value)},onBlur:e=>{var t;const n=e.relatedTarget;"true"!==(null===n||void 0===n||null===(t=n.dataset)||void 0===t?void 0:t.keepeditor)?(s(e.currentTarget),h(),u(!1)):h()}});const f=g(t||"* \u2753 What do you have for today?");return(0,d.jsx)(Ut,{$darkMode:e,ref:c,onClick:e=>{if(a)return;const n=e.target;if(n.closest("button"))return;const r=f===t?((e,t,n)=>{var r,a,i;const o=document,s=null===(r=o.caretPositionFromPoint)||void 0===r?void 0:r.call(o,t,n),l=(null===s||void 0===s?void 0:s.offsetNode.nodeType)===Node.TEXT_NODE,d=l?null:null===(a=o.caretRangeFromPoint)||void 0===a?void 0:a.call(o,t,n),c=l?null===s||void 0===s?void 0:s.offsetNode:null===d||void 0===d?void 0:d.startContainer,p=l?null===s||void 0===s?void 0:s.offset:null===d||void 0===d?void 0:d.startOffset;if(!c||void 0===p||c.nodeType!==Node.TEXT_NODE||!e.contains(c))return null;const u=null===(i=c.parentElement)||void 0===i?void 0:i.closest("[data-note-source-start]"),h=null===u||void 0===u?void 0:u.getAttribute("data-note-source-start");if(null===h||void 0===h)return null;const m=Number(h)+p;return Number.isFinite(m)?m:null})(e.currentTarget,e.clientX,e.clientY):null;m(n.innerText||n.textContent||"",r)},children:(0,d.jsx)(Tt.oz,{rehypePlugins:[Nt.A,[Bt,n,r],qt],components:{mark:({node:e,children:t})=>(0,d.jsx)(ht,{children:t}),button(e){var t,n,r;const i=decodeURIComponent(String(null!==(t=null===(n=e.node)||void 0===n||null===(r=n.properties)||void 0===r?void 0:r.dataExpression)&&void 0!==t?t:""));return(0,d.jsx)(Jt,{label:String(e.children),expression:i,onExecute:x,disabled:a})},table:({node:e,children:t,...n})=>(0,d.jsx)(Wt,{children:(0,d.jsx)("table",{...n,children:t})}),img:({node:e,...t})=>(0,d.jsx)(Gt,{children:(0,d.jsx)("img",{...t,alt:t.alt||""})})},remarkPlugins:[[Ot.A,{padSpaceAfter:!1,emoticon:!0}],[Rt.A,{tight:!0,ordered:!0}],[zt.A,{stringLength:_t()}],Mt.A,It.A,Pt.A,Dt.A],children:f})})},Ut=a.Ay.div`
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
`,Wt=a.Ay.div`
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
`,Gt=a.Ay.span`
  display: inline-block;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  vertical-align: bottom;

  img {
    display: block;
    max-width: none;
  }
`,Yt=a.Ay.textarea`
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
`,Vt=({date:e,tags:t,searchContent:n,fuzzySearchEnabled:a,availableTags:s,readOnly:c,tagPickerRef:p,tagDropdownRef:u,showTagPicker:h,creatingTag:m,newTagName:g,setShowTagPicker:x,setCreatingTag:f,setNewTagName:v,onDateChange:b,hasTag:y,toggleTag:w,createTag:k,formatTag:j,formatDate:$})=>{const C=r.useRef(null);return(0,d.jsxs)(Xt,{children:[(0,d.jsx)(Zt,{$disabled:c,"aria-disabled":c,onClick:()=>{var e,t,n;c||(null===(e=C.current)||void 0===e||null===(t=e.showPicker)||void 0===t||t.call(e),null===(n=C.current)||void 0===n||n.click())},children:$(e)}),(0,d.jsx)("input",{ref:C,type:"date",value:e,style:{display:"none"},onChange:e=>b(e.target.value)}),t.map(e=>{const t=le(e);return(0,d.jsx)(Qt,{type:"button",disabled:c||t,$system:t,title:t?"Harness session tag":void 0,"aria-label":t?`Harness session tag ${j(e)}`:void 0,onClick:()=>{t||w(e)},children:(0,d.jsx)(mt,{text:j(e),query:n,fuzzySearchEnabled:a})},e)}),(0,d.jsxs)(en,{ref:p,children:[!c&&(0,d.jsx)(tn,{type:"button",title:"Add tag","aria-label":"Add tag",onClick:()=>x(!h),children:(0,d.jsx)(o.n4h,{})}),h&&(0,l.createPortal)((0,d.jsxs)(nn,{ref:u,children:[s.map(e=>(0,d.jsxs)(rn,{className:y(e)?"selected":"",onClick:()=>{c||w(e)},children:[(0,d.jsx)(i.cnX,{}),(0,d.jsx)("span",{children:j(e)})]},e)),m?(0,d.jsx)(on,{autoFocus:!0,placeholder:"Tag name...",value:g,onChange:e=>!c&&v(e.target.value),onKeyDown:e=>{c||"Enter"!==e.key||k(g),"Escape"===e.key&&(f(!1),v(""))},onBlur:()=>{if(c)return f(!1),void v("");g.trim()?k(g):f(!1)}}):(0,d.jsxs)(an,{onClick:()=>!c&&f(!0),children:[(0,d.jsx)(i.cnX,{}),"New Tag"]})]}),document.body)]})]})},Xt=a.Ay.div`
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
`,Zt=a.Ay.span`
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
`,Qt=a.Ay.button`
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
`,en=a.Ay.div`
  && {
    width: fit-content;
    margin-left: 0;
  }

  position: relative;
  flex: 0 0 auto;
  width: fit-content;
  margin: 0;
`,tn=a.Ay.button`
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
`,nn=a.Ay.div`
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
`,rn=a.Ay.span`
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
`,an=a.Ay.span`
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
`,on=a.Ay.input`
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
`,sn=(e={})=>{const t=new Date;return{now:t,year:t.getFullYear(),month:t.getMonth()+1,week:Math.ceil(((t.getTime()-new Date(t.getFullYear(),0,1).getTime())/864e5+new Date(t.getFullYear(),0,1).getDay()+1)/7),countDates:e=>new Set(String(e||"").split(",").map(e=>e.trim()).filter(Boolean)).size,hasDate:(e,t)=>String(e||"").includes(t),...e}},ln=(e,t={},n=!1,r=0)=>{const a=new Date;return(e=e.replace(/@date\b/g,()=>a.toLocaleDateString()).replace(/@time\b/g,()=>a.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})).replace(/@datetime\b/g,()=>a.toLocaleString()).replace(/@dayofweek\b/g,()=>a.toLocaleDateString(void 0,{weekday:"long"})).replace(/@week\b/g,()=>String(t.week)).replace(/@month\b/g,()=>String(a.getMonth()+1)).replace(/@monthname\b/g,()=>a.toLocaleDateString(void 0,{month:"long"})).replace(/@year\b/g,()=>String(a.getFullYear())).replace(/@today\b/g,()=>a.toLocaleDateString()).replace(/@weather\b/g,()=>t.weather||"@weather").replace(/@temperature\b/g,()=>t.temperature||"@temperature").replace(/@city\b/g,()=>t.city||"@city").replace(/@country\b/g,()=>t.country||"@country").replace(/@upper\((.*?)\)/g,(e,t)=>t.toUpperCase()).replace(/@lower\((.*?)\)/g,(e,t)=>t.toLowerCase()).replace(/@select\[(.*?)\|(.*?)\]/g,(e,t)=>t.trim()).replace(/@bmi\(([\d.]+),([\d.]+)\)/g,(e,t,n)=>{const r=Number(t),a=Number(n);return r&&a?(r/(a*a)).toFixed(1):"[BMI error]"}).replace(/@calculate\((.*?)\)/g,(e,t)=>{try{return String(Function(`return (${t})`)())}catch{return"[Calculation error]"}}).replace(/@countdown\((.*?)\)/g,(e,t)=>{const n=new Date(t).getTime()-a.getTime();return String(Math.max(0,Math.ceil(n/864e5)))}).replace(/@rating\((\d+)\)/g,(e,t)=>{const n=Math.max(0,Math.min(5,Number(t)));return`${"\u2605".repeat(n)}${"\u2606".repeat(5-n)}`}).replace(/@progress\((-?[\d.]+)\)/g,(e,n)=>{const r=Math.max(-1,Math.min(1,Number(n))),a=t.isMobile?5:10,i=Math.abs(r),o=`${Math.round(100*r)}%`,s=Math.round(i*a);let l=r>=0?"\u2588".repeat(s)+"\u2591".repeat(a-s):"\u2591".repeat(a-s)+"\u2588".repeat(s);const d=Math.max(0,Math.floor((a-o.length)/2));return l.slice(0,d)+o+l.slice(d+o.length)}).replace(/@eval\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(e,n)=>{try{const e=Function(...Object.keys(t),`return (${n})`);return String(e(...Object.values(t)))}catch{return"[Expression error]"}})).includes("@")&&r<5?ln(e,t,n,r+1):e},dn=/^\$\{([a-zA-Z_]\w*)\}=(.*)$/gm,cn=(e,t)=>{const n={};e.replace(dn,(e,t,r)=>(n[t]=r.trim(),""));let r=!0;for(;r;){r=!1;for(const[e,a]of Object.entries(n)){if(!a.includes("@"))continue;const i=ln(pn(a,n),sn({...t,...n}));i!==a&&(n[e]=i,r=!0)}}return n},pn=(e,t)=>e.replace(/\$\{([a-zA-Z_]\w*)\}/g,(e,n)=>{var r;return null!==(r=t[n])&&void 0!==r?r:""}),un=(e,t,n)=>{const r=cn(e),a=sn({...t,...Object.fromEntries(Object.entries(r).map(([e,t])=>{if(""===t)return[e,""];const n=Number(t);return[e,Number.isNaN(n)?t:n]}))});return ln(pn((e=>e.replace(/^\$\{([a-zA-Z_]\w*)\}=(.*)$/gm,""))((e=>e.replace(/@button\(\s*([^,]+?)\s*,\s*(.+?)\s*\)/g,(e,t,n)=>`<button data-expression="${encodeURIComponent(n.trim())}">${t}</button>`))(e)),r),a,n)};function hn(){const[e,t]=(0,r.useState)(""),[n,a]=(0,r.useState)(""),[i,o]=(0,r.useState)({city:"",country:""});return(0,r.useEffect)(()=>{(async()=>new Promise((e,t)=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(async({coords:n})=>{try{const t=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${n.latitude}&longitude=${n.longitude}&current=temperature_2m,weather_code`),l=await t.json();let d="",c="";try{var r,a,i,o;const e=await fetch(`https://geocode.maps.co/reverse?lat=${n.latitude}&lon=${n.longitude}&api_key=6a769ff32713b140131224gcj534262`),t=await e.json();d=(null===(r=t.address)||void 0===r?void 0:r.city)||(null===(a=t.address)||void 0===a?void 0:a.town)||(null===(i=t.address)||void 0===i?void 0:i.village)||"",c=(null===(o=t.address)||void 0===o?void 0:o.country)||""}catch{console.warn("Reverse geocoding failed")}e({temperature:`${Math.round(l.current.temperature_2m)}\xb0C`,weather:(s=l.current.weather_code,0===s?"\u2600\ufe0f Sunny":[1,2].includes(s)?"\ud83c\udf24\ufe0f Partly Cloudy":3===s?"\u2601\ufe0f Cloudy":[45,48].includes(s)?"\ud83c\udf2b\ufe0f Foggy":[51,53,55,56,57].includes(s)?"\ud83c\udf26\ufe0f Light Rain":[61,63,65,66,67].includes(s)?"\ud83c\udf27\ufe0f Rainy":[71,73,75,77].includes(s)?"\u2744\ufe0f Snowing":[80,81,82].includes(s)?"\ud83c\udf27\ufe0f Rain Showers":[95,96,99].includes(s)?"\u26c8\ufe0f Stormy":"\u2601\ufe0f Cloudy"),city:d,country:c})}catch(l){t(l)}var s}):t(new Error("Geolocation not available"))}))().then(e=>{t(e.temperature),a(e.weather),o({city:e.city,country:e.country})}).catch(console.error)},[]),{temperature:e,weather:n,location:i}}var mn=n(6178);const gn=(e,t,n)=>{let r=0;for(;r<e.length&&r<t.length&&e[r]===t[r];)r+=1;let a=0;for(;a<e.length-r&&a<t.length-r&&e[e.length-1-a]===t[t.length-1-a];)a+=1;if(n<=r)return n;return n>=e.length-a?n+t.length-e.length:t.length-a},xn=({id:e,date:t,content:n,emoji:a,searchContent:i,fuzzySearchEnabled:o,notesLocked:s,onChangeContent:l,onChangeEmoji:c,onChangeDate:p,onDuplicateNote:u,onArchiveNote:h,onDeleteNote:m,tags:g,selected:x,onToggleSelection:f,templateOptions:v,onEditorFocus:b,onEditorBlur:y})=>{const[w,k]=r.useState(!1),[j,$]=r.useState(!1),[C,A]=r.useState(!1),[S,E]=r.useState(!1),[T,N]=r.useState(!1),z=r.useRef(null),D=r.useRef(null),O=r.useRef(null),M=r.useRef(null),I=r.useRef(null),R=r.useRef(null),P=r.useRef(null),L=r.useRef(null),_=r.useRef(null),F=r.useRef(null),B=r.useRef(null),J=r.useRef(null),[K,U]=r.useState(window.innerWidth<1260),{darkMode:W}=(0,mn.D)(),{temperature:G,weather:Y,location:X}=hn(),{setCursorPosition:ee,findBestCursorPosition:te}=function({editing:e,textareaRef:t}){const[n,a]=(0,r.useState)(null);return(0,r.useEffect)(()=>{if(!e||!t.current||null===n)return;const r=t.current;r.focus(),r.setSelectionRange(n,n);const a=requestAnimationFrame(()=>{if(!r.isConnected)return;const e=document.createElement("div"),t=window.getComputedStyle(r);e.style.position="absolute",e.style.visibility="hidden",e.style.whiteSpace="pre-wrap",e.style.wordWrap="break-word",e.style.boxSizing=t.boxSizing,e.style.font=t.font,e.style.lineHeight=t.lineHeight,e.style.letterSpacing=t.letterSpacing,e.style.wordSpacing=t.wordSpacing,e.style.textIndent=t.textIndent,e.style.tabSize=t.tabSize,e.style.padding=t.padding,e.style.border=t.border,e.style.width=t.width,e.textContent=`${r.value.substring(0,n)}\u200b`,document.body.appendChild(e);const a=e.offsetHeight;document.body.removeChild(e);const i=r.getBoundingClientRect().top;let o=r.parentElement;for(;o;){const e=window.getComputedStyle(o).overflowY;if("auto"===e||"scroll"===e||"overlay"===e){const e=o.getBoundingClientRect().top,t=o.scrollTop+i+a-e-o.clientHeight/2;return void o.scrollTo({top:Math.max(0,t),behavior:"smooth"})}o=o.parentElement}window.scrollTo({top:Math.max(0,window.scrollY+i+a-window.innerHeight/2),behavior:"smooth"})});return()=>cancelAnimationFrame(a)},[e,n,t]),{cursorPosition:n,setCursorPosition:a,findBestCursorPosition:(e,t)=>{const n=e.replace(/[\u2588\u2591]+/g,"").replace(/\d+(?:<strong data-lexical-text="true">\.<\/strong>\d+)?%?/g,"").replace(/\s+/g," ").trim();if(!n)return t.length;const r=n.split(" ");for(let a=Math.min(r.length,8);a>=2;a--)for(let e=0;e<=r.length-a;e++){const n=r.slice(e,e+a).join(" "),i=t.indexOf(n);if(i>=0)return i}for(const a of r){if(a.length<4)continue;const e=t.indexOf(a);if(e>=0)return e}return t.length}}}({editing:w,textareaRef:z});!function({tagPickerRef:e,tagDropdownRef:t,colorPickerRef:n,colorDropdownRef:a,templatePickerRef:i,templateDropdownRef:o,toolboxRef:s,emojiPickerRef:l,emojiDropdownRef:d,closeTagPicker:c,closeColorPicker:p,closeTemplatePicker:u,closeEmojiPicker:h,closeToolbox:m}){(0,r.useEffect)(()=>{const r=r=>{var g,x,f,v,b,y,w,k,j,$,C,A,S,E,T,N,z,D;const O=r.target,M=null!==(g=null===(x=e.current)||void 0===x?void 0:x.contains(O))&&void 0!==g&&g,I=null!==(f=null===(v=t.current)||void 0===v?void 0:v.contains(O))&&void 0!==f&&f;M||I||c();const R=null!==(b=null===(y=n.current)||void 0===y?void 0:y.contains(O))&&void 0!==b&&b,P=null!==(w=null===(k=a.current)||void 0===k?void 0:k.contains(O))&&void 0!==w&&w;R||P||p();const L=null!==(j=null===($=i.current)||void 0===$?void 0:$.contains(O))&&void 0!==j&&j,_=null!==(C=null===(A=o.current)||void 0===A?void 0:A.contains(O))&&void 0!==C&&C;L||_||u();const F=null!==(S=null===(E=l.current)||void 0===E?void 0:E.contains(O))&&void 0!==S&&S,q=null!==(T=null===(N=d.current)||void 0===N?void 0:N.contains(O))&&void 0!==T&&T;F||q||h(),null!==(z=null===(D=s.current)||void 0===D?void 0:D.contains(O))&&void 0!==z&&z||m()};return document.addEventListener("pointerdown",r),()=>{document.removeEventListener("pointerdown",r)}},[e,t,n,a,i,o,s,l,d,c,p,u,h,m])}({tagPickerRef:M,tagDropdownRef:F,colorPickerRef:I,colorDropdownRef:B,templatePickerRef:R,templateDropdownRef:J,toolboxRef:P,emojiPickerRef:L,emojiDropdownRef:_,closeTagPicker:()=>{le(!1),de(!1)},closeColorPicker:()=>{A(!1)},closeTemplatePicker:()=>{E(!1)},closeEmojiPicker:()=>{N(!1)},closeToolbox:()=>{$(!1)}}),r.useEffect(()=>{const e=()=>{U(window.innerWidth<1260)};return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);const ne=r.useMemo(()=>Q(n,q),[n]),re="string"===typeof ne.color&&ne.color||"#eee",ae=s,{showTagPicker:ie,creatingTag:oe,newTagName:se,setShowTagPicker:le,setCreatingTag:de,setNewTagName:ce,hasTag:ue,toggleTag:he,createTag:me}=function({tags:e,onTagsChange:t}){const[n,a]=(0,r.useState)(!1),[i,o]=(0,r.useState)(!1),[s,l]=(0,r.useState)(""),d=t=>e.includes(t),c=n=>{console.log("current tags",e);const r=Array.from(new Set(d(n)?e.filter(e=>e!==n):[...e,n]));console.log("updated tags",r),t(r)};return{showTagPicker:n,creatingTag:i,newTagName:s,setShowTagPicker:a,setCreatingTag:o,setNewTagName:l,hasTag:d,toggleTag:c,createTag:e=>{const t=e.trim().toLowerCase();t&&(c(t),l(""),o(!1))}}}({tags:ne.tags,onTagsChange:t=>{ae||l(e,JSON.stringify({...ne,tags:t}))}}),ge=r.useCallback(e=>ue("templates")?e:((e,t={})=>{const n=new Date;return e.replace(/\/date\b/g,()=>n.toLocaleDateString()).replace(/\/time\b/g,()=>n.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})).replace(/\/datetime\b/g,()=>n.toLocaleString()).replace(/\/dayofweek\b/g,()=>n.toLocaleDateString(void 0,{weekday:"long"})).replace(/\/month\b/g,()=>String(n.getMonth()+1)).replace(/\/quarter\b/g,()=>String(Math.floor(n.getMonth()/3)+1)).replace(/\/week\b/g,()=>{const e=new Date(n);e.setHours(0,0,0,0),e.setDate(e.getDate()+3-(e.getDay()+6)%7);const t=new Date(e.getFullYear(),0,4);return String(1+Math.round(((e.getTime()-t.getTime())/864e5-3+(t.getDay()+6)%7)/7))}).replace(/\/monthname\b/g,()=>n.toLocaleDateString(void 0,{month:"long"})).replace(/\/year\b/g,()=>String(n.getFullYear())).replace(/\/today\b/g,()=>n.toLocaleDateString()).replace(/\/yesterday\b/g,()=>{const e=new Date(n);return e.setDate(e.getDate()-1),e.toLocaleDateString()}).replace(/\/tomorrow\b/g,()=>{const e=new Date(n);return e.setDate(e.getDate()+1),e.toLocaleDateString()}).replace(/\/weather\b/g,()=>t.weather||"/weather").replace(/\/temperature\b/g,()=>t.temperature||"/temperature").replace(/\/city\b/g,()=>t.city||"/city").replace(/\/country\b/g,()=>t.country||"/country").replace(/\/moon\b/g,()=>{const e=2551443,t=(n.getTime()/1e3-new Date("2001-01-24").getTime()/1e3)%e/e;return t<.03?"\ud83c\udf11 New Moon":t<.22?"\ud83c\udf12 Waxing Crescent":t<.28?"\ud83c\udf13 First Quarter":t<.47?"\ud83c\udf14 Waxing Gibbous":t<.53?"\ud83c\udf15 Full Moon":t<.72?"\ud83c\udf16 Waning Gibbous":t<.78?"\ud83c\udf17 Last Quarter":"\ud83c\udf18 Waning Crescent"}).replace(/\/season\b/g,()=>{const e=n.getMonth()+1;return[12,1,2].includes(e)?"\u2600\ufe0f Summer":[3,4,5].includes(e)?"\ud83c\udf42 Autumn":[6,7,8].includes(e)?"\u2744\ufe0f Winter":"\ud83c\udf38 Spring"}).replace(/\/guid\b/g,()=>crypto.randomUUID()).replace(/\/uuid\b/g,()=>crypto.randomUUID()).replace(/\/random\((\d+),(\d+)\)/g,(e,t,n)=>{const r=Number(t),a=Number(n);return String(Math.floor(Math.random()*(a-r+1))+r)}).replace(/\/random\((\d+)\)/g,(e,t)=>String(Math.floor(Math.random()*Number(t))+1)).replace(/\/random\b/g,()=>String(Math.floor(100*Math.random())+1)).replace(/\/password\((\d+)\)/g,(e,t)=>{const n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*",r=Number(t);return Array.from({length:r},()=>n[Math.floor(70*Math.random())]).join("")}).replace(/\/password\b/g,()=>{const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";return Array.from({length:12},()=>e[Math.floor(70*Math.random())]).join("")}).replace(/\/barcode\((.*?)\)/g,(e,t)=>`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(t)}`).replace(/\/qrcode\((.*?)\)/g,(e,t)=>`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(t)}`).replace(/\/upper\((.*?)\)/g,(e,t)=>t.toUpperCase()).replace(/\/lower\((.*?)\)/g,(e,t)=>t.toLowerCase()).replace(/\/stars\((\d+)\)/g,(e,t)=>"\u2b50".repeat(Math.max(0,Math.min(Number(t),10)))).replace(/\/age\((.*?)\)/g,(e,t)=>{const r=new Date(t);let a=n.getFullYear()-r.getFullYear();const i=n.getMonth()-r.getMonth();return(i<0||0===i&&n.getDate()<r.getDate())&&a--,String(a)}).replace(/\/countdown\((.*?)\)/g,(e,t)=>{const r=new Date(t).getTime()-n.getTime();return String(Math.max(0,Math.ceil(r/864e5)))}).replace(/\/lorem\((\d+)\)/g,(e,t)=>{const n="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua".split(" ");return Array.from({length:Number(t)},(e,t)=>n[t%n.length]).join(" ")}).replace(/\/lorem\b/g,()=>"Lorem ipsum dolor sit amet, consectetur adipiscing elit.").replace(/\/eval\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(e,n)=>{try{const e=Function(...Object.keys(t),`return (${n})`);return String(e(...Object.values(t)))}catch{return"[Expression error]"}})})(e,{weather:Y,temperature:G,city:X.city,country:X.country}),[ue,X.city,X.country,G,Y]),[xe,fe]=r.useState(ne.text||""),ve=r.useRef(null),be=r.useRef(ne.text||""),ye=r.useRef({text:ne.text||"",title:ne.title||""}),we=r.useCallback(e=>{const t=z.current;if(w&&t&&document.activeElement===t&&t.value!==e){const n=t.value;ve.current={start:gn(n,e,t.selectionStart),end:gn(n,e,t.selectionEnd),direction:t.selectionDirection,scrollTop:t.scrollTop}}fe(t=>t===e?t:e)},[w]);r.useLayoutEffect(()=>{const e=ve.current;if(!e)return;const t=z.current;if(!w||!t)return void(ve.current=null);ve.current=null;const n=t.value.length;t.setSelectionRange(Math.min(e.start,n),Math.min(e.end,n),e.direction),t.scrollTop=e.scrollTop},[w,xe]),r.useEffect(()=>{ye.current={text:ne.text||"",title:ne.title||""}},[ne.text,ne.title]),r.useEffect(()=>{const e=ne.text||"",t=be.current;t!==e&&(be.current=e,w&&xe!==t||we(e))},[w,ne.text,we,xe]);const ke=r.useCallback((t,n)=>{var r,a,i,o,s;const d=null!==t&&void 0!==t?t:w&&null!==(r=null===(a=z.current)||void 0===a?void 0:a.value)&&void 0!==r?r:xe,c=null!==(i=null!==(o=null!==n&&void 0!==n?n:null===(s=O.current)||void 0===s?void 0:s.innerText)&&void 0!==o?o:ne.title)&&void 0!==i?i:"",p=ge(d),u=ge(c),h=ye.current;h.text===p&&h.title===u||(ye.current={text:p,title:u},we(p),l(e,JSON.stringify({...ne,text:p,title:u})).catch(e=>{console.error("Failed to autosave note.",e),ye.current.text===p&&ye.current.title===u&&(ye.current=h)}))},[w,e,ge,ne,l,we,xe]);r.useEffect(()=>{if(!w||ae)return;const e=window.setTimeout(()=>ke(),500);return()=>window.clearTimeout(e)},[w,ae,ke,xe]),r.useEffect(()=>{const e=()=>ke(),t=()=>{"hidden"===document.visibilityState&&ke()};return document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),()=>{document.removeEventListener("visibilitychange",t),window.removeEventListener("pagehide",e),window.removeEventListener("beforeunload",e)}},[ke]),r.useEffect(()=>{var e;ae&&(A(!1),E(!1),N(!1),le(!1),de(!1),$(!1),w&&(null===(e=z.current)||void 0===e||e.blur()))},[w,ae,de,le,A,E,N,$]);return(0,d.jsx)(fn,{selected:x,$overlayOpen:j||C||S||T,children:(0,d.jsxs)("div",{className:"ContentContainer",style:{backgroundColor:Z(re,W)},children:[(0,d.jsx)(gt,{title:ne.title,emoji:a||"",titleRef:O,searchContent:i,fuzzySearchEnabled:o,readOnly:s,collapsed:ne.collapsed,isArchived:ue("archive"),isTrashed:ue("trash"),selected:x,onToggleSelection:()=>f(e),toolboxOpen:j,setToolboxOpen:$,showColorPicker:C,showTemplatePicker:S,showEmojiPicker:T,setShowColorPicker:A,setShowTemplatePicker:E,setShowEmojiPicker:N,toolboxRef:P,emojiPickerRef:L,emojiDropdownRef:_,colorPickerRef:I,templatePickerRef:R,colorDropdownRef:B,templateDropdownRef:J,noteColors:V,templateOptions:v,onColorSelected:t=>{ae||(l(e,JSON.stringify({...ne,color:t})),A(!1),$(!1))},onTemplateSelected:t=>{if(ae)return;let n=t.text.replace(/\\\$\{/g,"${");n=ge(n);const r=Array.from(new Set([...ne.tags||[],...t.tags||[]]));l(e,JSON.stringify({...ne,collapsed:!1,color:t.color,text:n,title:ge(t.title),tags:r})),c(e,t.emoji||"").catch(e=>{console.error("Failed to apply template emoji.",e)}),fe(n),E(!1),$(!1)},onEmojiSelected:t=>{ae||(N(!1),c(e,t).catch(e=>{console.error("Failed to save note emoji.",e)}))},isFavorite:ue("favorite"),copyFormattedContent:async()=>{if(!D.current)return;const e=D.current.innerHTML,t=D.current.innerText;await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([e],{type:"text/html"}),"text/plain":new Blob([t],{type:"text/plain"})})])},onDuplicateNote:()=>{u(e)},onArchiveNote:()=>{h(e)},onDeleteNote:()=>{m(e)},onToggleFavorite:()=>{ae||he("favorite")},onToggleCollapse:()=>{l(e,JSON.stringify({...ne,collapsed:!ne.collapsed}))},onTitleChange:e=>ke(void 0,e)}),!ne.collapsed&&(0,d.jsx)(Kt,{darkMode:W,value:xe,searchContent:i,fuzzySearchEnabled:o,readOnly:ae,editing:w,onEditorFocus:t=>b(e,t),onEditorBlur:t=>y(e,t),textareaRef:z,markdownRef:D,setValue:fe,setEditing:k,processMarkdown:e=>un(e,{temperature:G,weather:Y,city:X.city,country:X.country},K),onExecuteExpression:t=>{if(ae)return;const n=((e,t,n)=>{const r=t.match(/^\$\{(\w+)\}=(.*)$/);if(!r)return e;const a=r[1];let i=r[2];const o=cn(e);i=ln(i,sn({...n,...o})),i=i.replace(/\$\{([a-zA-Z_]\w*)\}/g,(e,t)=>{var n;return JSON.stringify(null!==(n=o[t])&&void 0!==n?n:"")});const s="${"+a+"}="+Function(`return (${i})`)(),l=new RegExp(`^\\$\\{${a}\\}\\s*=([^\\r\\n]*)`,"m");return l.test(e)?e.replace(l,s):e.trimEnd()+"\n"+s})(xe,t,{temperature:G,weather:Y,city:X.city,country:X.country});fe(n),l(e,JSON.stringify({...ne,text:n}))},onSave:()=>{var e,t;return ke(null!==(e=null===(t=z.current)||void 0===t?void 0:t.value)&&void 0!==e?e:xe)},onMarkdownClick:(e,t)=>{if(ae)return;const n=null!==t&&void 0!==t?t:te(e,xe);ee(n),k(!0)}}),(0,d.jsx)("footer",{className:"footer",children:(0,d.jsx)("span",{className:"footbox",children:(0,d.jsx)(Vt,{tagDropdownRef:F,date:t,tags:ne.tags,searchContent:i,fuzzySearchEnabled:o,availableTags:g,readOnly:ae,tagPickerRef:M,showTagPicker:ie,creatingTag:oe,newTagName:se,setShowTagPicker:le,setCreatingTag:de,setNewTagName:ce,onDateChange:t=>{ae||p(e,t)},hasTag:ue,toggleTag:he,createTag:me,formatTag:pe,formatDate:H})})})]})},e)},fn=a.Ay.div`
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

`,vn=({entries:e,searchContent:t,fuzzySearchEnabled:n,pickerTags:r,onHoverCard:a,onChangeEntry:i,onChangeEmoji:o,onDuplicateNote:s,onArchiveNote:l,onDeleteNote:c,updateEntryDate:p,selectedNoteIds:u,onToggleSelection:h,templateOptions:m,notesLocked:g,onEditorFocus:x,onEditorBlur:f})=>(0,d.jsx)(bn,{children:e.map((e,v)=>(0,d.jsx)("div",{"data-note-id":e.id,onMouseEnter:()=>a(e.id),onMouseLeave:()=>a(null),children:(0,d.jsx)(xn,{id:e.id,date:e.date,number:v+1,content:e.content,emoji:e.emoji,searchContent:t,fuzzySearchEnabled:n,onChangeContent:i,onChangeDate:p,onDuplicateNote:s,onArchiveNote:l,onDeleteNote:c,tags:r,selected:u.includes(e.id),onToggleSelection:h,templateOptions:m,notesLocked:g,onEditorFocus:x,onEditorBlur:f,onChangeEmoji:o})},e.id))}),bn=a.Ay.div`
  width: 100%;
  padding: 8px;
  padding-bottom: 60px;
`;function yn(e,t){(0,r.useEffect)(()=>{function n(n){e.current&&n.target instanceof Node&&!e.current.contains(n.target)&&t()}return document.addEventListener("mousedown",n),()=>document.removeEventListener("mousedown",n)},[e,t])}var wn=n(9894),kn=n(5495);const jn=["gpt-6-luna","gpt-5-mini","gpt-5.6-terra","gpt-5.6-sol"],$n=jn[0];function Cn(e){return jn.find(t=>t===e)||$n}async function An(e,t,n,r,a,i){const o=i||await(0,kn.U)(e);if(!o)throw new Error("OpenAI API Key not configured.");const s=new wn.Ay({apiKey:o,dangerouslyAllowBrowser:!0}),l=`\nSystem:\n${t}\n\nInstruction:\n${n}\n\nContext:\n${r}\n`;return await s.responses.create({model:Cn(a),input:l})}const Sn=e=>{const t=null!==e&&void 0!==e?e:{},n=e instanceof Error?e.message:"";return{name:"string"===typeof t.name?t.name:"",status:"number"===typeof t.status?t.status:void 0,code:"string"===typeof t.code?t.code:"",message:n,lowerMessage:n.toLowerCase()}};function En(e){return"APIConnectionError"===Sn(e).name}function Tn(e){const{status:t,code:n,lowerMessage:r}=Sn(e);if("content_policy_violation"===n||"content_filter"===n)return!0;return(r.includes("flagged as potentially violating")||r.includes("usage policy")||r.includes("content policy"))&&(void 0===t||400===t)}function Nn(e){const{name:t,status:n,lowerMessage:r}=Sn(e);return"RateLimitError"===t||429===n||r.includes("rate limit")||r.includes("429")}function zn(e){return En(e)?"OpenAI connection failed. Check your network and saved API key. You can replace the key from the note AI assistant.":Tn(e)?"OpenAI refused this request because the content was flagged by its usage policy. This usually happens when a note quotes sensitive or explicit wording. Edit that note to soften the quoted text, exclude it from the request, and try again.":Nn(e)?"OpenAI is rate limiting this key. Wait a moment and try again, or pick a smaller model.":e instanceof Error?e.message:"An unexpected error occurred."}const Dn=e=>{if(Array.isArray(e))return e.map(Dn);if(null!==e&&"object"===typeof e){const t=Object.entries(e).filter(([,e])=>void 0!==e).map(([e,t])=>[e,Dn(t)]);return Object.fromEntries(t)}return e},On=e=>{const t=(0,ge.H9)(xe.OO,"users",e);return(0,ge.rJ)(t,"chatSessions")},Mn=async(e,t)=>{const n=On(e);return(await(0,ge.GG)((0,ge.P)(n,(0,ge._M)("id","==",t)))).docs},In=e=>[...e].sort((e,t)=>Boolean(e.pinned)!==Boolean(t.pinned)?e.pinned?-1:1:e.updatedAt>t.updatedAt?-1:e.updatedAt<t.updatedAt?1:0);const Rn=()=>({enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]}),Pn=e=>null!==e&&"object"===typeof e&&!Array.isArray(e),Ln=e=>"pending"===e||"in_progress"===e||"done"===e,_n=e=>{const t=e.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");try{return[JSON.parse(t)]}catch{}const n=[];let r=0,a=-1,i=!1,o=!1;for(let s=0;s<t.length;s+=1){const e=t[s];if(i)o?o=!1:"\\"===e?o=!0:'"'===e&&(i=!1);else if('"'!==e)if("{"!==e){if("}"===e)if(r-=1,0===r&&a>=0){try{n.push(JSON.parse(t.slice(a,s+1)))}catch{}a=-1}else r<0&&(r=0,a=-1)}else 0===r&&(a=s),r+=1;else i=!0}return n};function Fn(e){const t=_n(e);if(0===t.length)throw new Error("The agent returned invalid harness JSON. Reply with exactly one JSON object and no surrounding prose.");let n=null;for(let a=0;a<t.length;a+=1)try{return{action:qn(t[a]),ignoredCount:t.length-a-1}}catch(r){n||(n=r)}throw n instanceof Error?n:new Error("The agent reply did not contain a usable action.")}function qn(e){if(!Pn(e)||"string"!==typeof e.type)throw new Error("The agent response must be a JSON object with a type.");if("tool"===e.type){if("list_context"===e.name)return{type:"tool",name:"list_context"};if("list_ai_instructions"===e.name)return{type:"tool",name:"list_ai_instructions"};if("read_ai_instruction"===e.name&&"string"===typeof e.idOrTitle)return{type:"tool",name:"read_ai_instruction",idOrTitle:e.idOrTitle};if("list_skills"===e.name)return{type:"tool",name:"list_skills"};if("read_skill"===e.name&&"string"===typeof e.slug)return{type:"tool",name:"read_skill",slug:e.slug};if("create_skill"===e.name&&"string"===typeof e.skillName&&"string"===typeof e.description&&"string"===typeof e.content)return{type:"tool",name:"create_skill",skillName:e.skillName,description:e.description,content:e.content};if("patch_skill"===e.name&&"string"===typeof e.slug&&"string"===typeof e.findText&&"string"===typeof e.replaceText)return{type:"tool",name:"patch_skill",slug:e.slug,findText:e.findText,replaceText:e.replaceText};if("search_notes"===e.name&&"string"===typeof e.query)return{type:"tool",name:"search_notes",query:e.query};if("read_note"===e.name&&"string"===typeof e.idOrTitle)return{type:"tool",name:"read_note",idOrTitle:e.idOrTitle};if("edit_note"===e.name&&"string"===typeof e.idOrTitle&&"string"===typeof e.expectedTitle&&"string"===typeof e.expectedContent&&"string"===typeof e.title&&"string"===typeof e.content)return{type:"tool",name:"edit_note",idOrTitle:e.idOrTitle,expectedTitle:e.expectedTitle,expectedContent:e.expectedContent,title:e.title,content:e.content};if("create_artifact"===e.name&&"string"===typeof e.title&&"string"===typeof e.content)return{type:"tool",name:"create_artifact",title:e.title,content:e.content};if("patch_artifact"===e.name&&"string"===typeof e.path&&"string"===typeof e.findText&&"string"===typeof e.replaceText)return{type:"tool",name:"patch_artifact",path:e.path,findText:e.findText,replaceText:e.replaceText};throw new Error(`The agent requested an invalid harness tool: ${String(e.name)}.`)}if("progress"===e.type&&("continue"===e.state||"question"===e.state||"complete"===e.state)&&"string"===typeof e.message){const t=(e=>{if(void 0===e)return[];if(!Array.isArray(e)||e.length>20)throw new Error("Harness response tasks must be an array with no more than 20 tasks.");return e.map((e,t)=>{if(!Pn(e)||"string"!==typeof e.title)throw new Error(`Harness task ${t+1} must have a title.`);if(!Array.isArray(e.steps)||e.steps.length>20)throw new Error(`Harness task ${t+1} must have a steps array.`);const n=void 0===e.status?"pending":e.status;if(!Ln(n))throw new Error(`Harness task ${t+1} has an invalid status.`);const r=e.steps.map((e,n)=>{if(!Pn(e)||"string"!==typeof e.title)throw new Error(`Harness step ${t+1}.${n+1} must have a title.`);const r=void 0===e.status?"pending":e.status;if(!Ln(r))throw new Error(`Harness step ${t+1}.${n+1} has an invalid status.`);return{id:`${t+1}-${n+1}`,title:e.title,status:r}});return{id:`${t+1}`,title:e.title,status:n,steps:r}})})(e.tasks);if("question"===e.state&&"string"!==typeof e.question)throw new Error("The agent must include a question when pausing for your response.");return{type:"progress",state:e.state,message:e.message,tasks:t,..."string"===typeof e.question?{question:e.question}:{}}}throw new Error("The agent response must be a supported tool or progress action.")}const Hn=e=>{const t=e.text.match(/^#\s+(.+)$/m);return(null===t||void 0===t?void 0:t[1].trim())||e.title||"Artifact"},Bn=(e,t)=>e.tags.includes(ne)&&e.tags.includes(se(t))?{path:e.id,title:Hn(e),content:e.text}:null,Jn=(e,t,n=1)=>{const r=1===n?"":`-${n}`;return`artifacts/${e}/${(e=>e.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"artifact")(t)}${r}.md`},Kn=async(e,t,n,r)=>{var a;const i=n.trim();if(!i)throw new Error("An artifact title is required.");const o=await(async(e,t,n)=>{const r=await e.listNotes();for(let a=1;a<=1e3;a+=1){const e=Jn(t,n,a);if(!r.some(t=>t.id===e))return e}throw new Error(`Could not allocate a unique artifact path for "${n}".`)})(e,t,i),s=r.trim(),l=/^#\s/m.test(s)?s:`# ${i}\n\n${s}`,d=await e.createNote({title:i,text:l,tags:[ne,se(t)],date:e.currentDate(),sessionId:t});await(null===(a=e.onNotesChanged)||void 0===a?void 0:a.call(e));const c=Bn(d,t);if(!c)throw new Error(`The new artifact "${o}" could not be tagged for its chat session.`);return c},Un=async(e,t,n,r,a)=>{var i;const o=(await e.listNotes()).filter(e=>e.id===n||e.id.startsWith(n)),s=o.find(e=>null!==Bn(e,t));if(!s)throw new Error("The artifact is missing its current-session tag or is no longer available.");if(!r)throw new Error("A non-empty text match is required to patch an artifact.");if(void 0===s.text)throw new Error("The artifact has no text to patch.");const l=s.text.indexOf(r);if(l<0||s.text.indexOf(r,l+r.length)>=0)throw new Error("The artifact patch must match exactly one existing text range.");const d=s.text.slice(0,l)+a+s.text.slice(l+r.length),c=await e.updateNote(s.id,{text:d});await(null===(i=e.onNotesChanged)||void 0===i?void 0:i.call(e));const p=Bn(c,t);if(!p)throw new Error(`The artifact "${n}" could not be read after patching.`);return p},Wn=async(e,t)=>(await e.listNotes()).map(e=>Bn(e,t)).filter(e=>null!==e).sort((e,t)=>e.title.localeCompare(t.title)),Gn=async(e,t,n)=>({id:me()(),label:n.trim()||"Before user request",createdAt:(new Date).toISOString(),artifacts:await Wn(e,t)}),Yn=e=>e.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim(),Vn=e=>e.title.trim()||"Untitled",Xn=(e,t)=>{const n=e.filter(e=>e.id===t);if(1===n.length)return n[0];const r=Yn(t),a=e.filter(e=>Yn(Vn(e))===r);if(1===a.length)return a[0];if(a.length>1){const e=a.map(e=>`${Vn(e)} (${e.id})`).join("; ");throw new Error(`More than one note is titled "${t}". Use a note id: ${e}`)}throw new Error(`No note matched "${t}". Search by title or content with search_notes first.`)},Zn=(e,t)=>{const n=Yn(t);if(!n)throw new Error("Enter a title or text to search notes.");return e.map(e=>{const t=((e,t,n)=>{if(t===e)return 100;if(t.includes(e))return 80;const r=e.split(/\s+/).filter(Boolean),a=t.split(/\s+/),i=n.split(/\s+/),o=r.filter(e=>a.some(t=>t.includes(e)||e.includes(t))).length;if(o===r.length)return 70;if(o>0)return 50+Math.round(o/r.length*10);if(n.includes(e))return 40;const s=r.filter(e=>i.includes(e)).length;return s?20+Math.round(s/r.length*10):0})(n,Yn(Vn(e)),Yn(e.text));if(!t)return null;const r=Yn(e.text).indexOf(n),a=r>=0?e.text.slice(Math.max(0,r-48),r+n.length+96):e.text.slice(0,144);return{id:e.id,title:Vn(e),tags:e.tags,date:e.date,snippet:a.trim(),score:t}}).filter(e=>null!==e).sort((e,t)=>t.score-e.score||e.title.localeCompare(t.title)||e.id.localeCompare(t.id))},Qn=async(e,t,n)=>{if("list_context"===n.name){const[n,r,a]=await Promise.all([e.listNotes(),e.listSessions(),Wn(e,t)]),i=new Map,o=n.map(e=>(e.tags.forEach(e=>i.set(e,(i.get(e)||0)+1)),{id:e.id,title:Vn(e),tags:e.tags,date:e.date,sessionId:e.sessionId,preview:e.text.slice(0,140)}));return JSON.stringify({collections:[...i.entries()].map(([e,t])=>({name:e,count:t})),notes:o,sessions:r,artifacts:a.map(({path:e,title:t})=>({path:e,title:t}))},null,2)}if("list_ai_instructions"===n.name){const t=(await e.listNotes()).flatMap(e=>e.tags.some(re)?[{id:e.id,title:Vn(e),tags:e.tags,instruction:e.text}]:[]);return JSON.stringify(t,null,2)}if("read_ai_instruction"===n.name){const t=(await e.listNotes()).filter(e=>e.tags.some(re)),r=n.idOrTitle.trim().replace(/^\//,"");let a=t.find(e=>e.id===r);if(!a)try{const e=Xn(t,r);a=t.find(t=>t.id===e.id)}catch{}if(!a){const e=Yn(r),n=t.filter(t=>Yn(Vn(t))===e);a=1===n.length?n[0]:void 0}if(!a){if(!t.length)throw new Error("There are no AI Instructions notes yet, so there is nothing to read.");throw new Error(`No AI Instruction matched "${n.idOrTitle}". Call list_ai_instructions to see the available instructions.`)}return JSON.stringify({id:a.id,title:Vn(a),instruction:a.text},null,2)}if("list_skills"===n.name){const t=ce(await e.listNotes());return JSON.stringify(t.map(({slug:e,title:t,description:n})=>({slug:e,title:t,description:n})),null,2)}if("read_skill"===n.name){const t=ce(await e.listNotes()),r=oe(t,n.slug);if(!r)throw new Error(`No AI Skill matched "/${n.slug.replace(/^\//,"")}". Call list_skills to see the available skills.`);return JSON.stringify({slug:r.slug,title:r.title,description:r.description,instructions:r.instruction},null,2)}if("create_skill"===n.name){var r;const a=n.skillName.trim(),i=n.content.trim();if(!a||!i)throw new Error("A skill name and Markdown content are required.");const o=ce(await e.listNotes()),s=ie(a);if(oe(o,s))throw new Error(`A skill named "/${s}" already exists. Patch it instead of recreating it.`);const l=await e.createNote({title:a,text:i,tags:[te],date:e.currentDate(),sessionId:t,skillSlug:s,description:n.description.trim()});return await(null===(r=e.onNotesChanged)||void 0===r?void 0:r.call(e)),JSON.stringify({id:l.id,slug:s,title:a})}if("patch_skill"===n.name){var a;if(!n.findText)throw new Error("A non-empty text match is required to patch a skill.");const t=ce(await e.listNotes()),r=oe(t,n.slug);if(!r)throw new Error(`No AI Skill matched "${n.slug}". Call list_skills first.`);const i=r.instruction.indexOf(n.findText);if(i<0||r.instruction.indexOf(n.findText,i+n.findText.length)>=0)throw new Error("The skill patch must match exactly one existing text range.");const o=r.instruction.slice(0,i)+n.replaceText+r.instruction.slice(i+n.findText.length),s=await e.updateNote(r.id,{text:o});return await(null===(a=e.onNotesChanged)||void 0===a?void 0:a.call(e)),JSON.stringify({id:s.id,slug:r.slug,title:r.title,updated:!0})}if("search_notes"===n.name)return JSON.stringify(((e,t)=>{const n=Zn(e,t);return{query:t,totalMatches:n.length,returned:Math.min(n.length,10),truncated:n.length>10,matches:n.slice(0,10)}})(await e.listNotes(),n.query),null,2);if("read_note"===n.name){const t=Xn(await e.listNotes(),n.idOrTitle);return JSON.stringify({id:t.id,title:Vn(t),text:t.text,tags:t.tags,date:t.date},null,2)}if("edit_note"===n.name){var i;const t=Xn(await e.listNotes(),n.idOrTitle);if(t.tags.includes(ne)&&t.tags.some(le))throw new Error(`"${Vn(t)}" is a session artifact. Call patch_artifact with {"path":"${t.id}","findText":"...","replaceText":"..."} to change it.`);if(Vn(t)!==n.expectedTitle||t.text!==n.expectedContent)throw new Error("The note changed since it was read. Read it again before editing.");const r=n.title.trim();if(!r||!n.content.trim())throw new Error("A non-empty note title and content are required.");const a=await e.updateNote(t.id,{title:r,text:n.content});return await(null===(i=e.onNotesChanged)||void 0===i?void 0:i.call(e)),JSON.stringify({id:a.id,title:r,updated:!0})}if("create_artifact"===n.name){const r=await Kn(e,t,n.title,n.content);return JSON.stringify({path:r.path,title:r.title})}const o=await e.listNotes(),s=o.map(e=>Bn(e,t)).filter(e=>null!==e),l=s.find(e=>e.path===n.path)||(()=>{try{const e=Xn(o,n.path);return s.find(t=>t.path===e.id)||null}catch{return null}})();if(!l)throw new Error(`No artifact matched "${n.path}". Call list_context to see the artifact paths of this session.`);const d=await Un(e,t,l.path,n.findText,n.replaceText);return JSON.stringify({path:d.path,title:d.title,updated:!0})},er='You are the only agent for this chat session. Use a task-and-step loop to complete the user\'s goal. Plan concrete tasks and steps, update their statuses as you work, use the provided tools when you need workspace context, and report completion only when the goal is done. If a necessary decision or missing detail requires the user, ask one clear question and stop; wait for the user\'s next message before continuing.\n\nReturn exactly one JSON object per response and no surrounding prose. Never combine actions: one reply is either one tool call or one progress action, never both and never several.\n\nIf you want to both act and speak, act first. Run the tool on this turn, then explain on the next one. A progress action and a tool call must never appear in the same reply.\n\nTool actions:\n{"type":"tool","name":"list_context"}\n{"type":"tool","name":"list_ai_instructions"}\n{"type":"tool","name":"read_ai_instruction","idOrTitle":"instruction id from the list, or its exact title"}\n{"type":"tool","name":"list_skills"}\n{"type":"tool","name":"read_skill","slug":"skill-name"}\n{"type":"tool","name":"create_skill","skillName":"Skill title","description":"When to use it","content":"Markdown instructions"}\n{"type":"tool","name":"patch_skill","slug":"skill-name","findText":"exact text that occurs once","replaceText":"replacement text"}\n{"type":"tool","name":"search_notes","query":"words from the note title or contents"}\n{"type":"tool","name":"read_note","idOrTitle":"note id or exact title"}\n{"type":"tool","name":"edit_note","idOrTitle":"note id or exact title","expectedTitle":"exact current title","expectedContent":"exact current text","title":"updated note title","content":"updated note text"}\n{"type":"tool","name":"create_artifact","title":"Artifact title","content":"Markdown body"}\n{"type":"tool","name":"patch_artifact","path":"artifact note id from list_context, or its exact title","findText":"exact text that occurs once","replaceText":"replacement text"}\n\nProgress actions:\n{"type":"progress","state":"continue|question|complete","message":"User-facing progress or final response","question":"Question for the user when state is question","tasks":[{"title":"Task","status":"pending|in_progress|done","steps":[{"title":"Step","status":"pending|in_progress|done"}]}]}\n\nKeep tasks and steps concise, preserve their status as work advances, and include the full current task list in each progress action. When a user refers to a note by title or topic, use search_notes first; search is case- and accent-insensitive and covers titles and note contents. Use a matching note id from search results for read_note or edit_note. If multiple notes match, compare their titles; ask one concise question only when you cannot determine which note they mean. Use edit_note only when the user explicitly asks to edit a note, read it first, and pass its exact current title and content as the expected values. Use create_artifact for new notes that belong to this chat session, and patch_artifact to change them; if edit_note rejects a note as an artifact, retry with patch_artifact using the note id it returns. Your context lists the available AI Instructions by title and id. Read the ones that matter for the current task with read_ai_instruction, and follow them. Always check that list before starting, and read any instruction whose title suggests it applies.\n\nAI Skills are reusable procedures the user has written. list_skills shows them, and read_skill returns the full instructions for one. When the user references a skill as /skill-name, read that skill and carry out its tasks exactly as it instructs, using your other tools. Only create or patch a skill when the user clearly asks you to save or update one, and get their approval on the draft first. Never request or reveal API keys, credentials, or internal app configuration.',tr=(e,t=12e3)=>{if(e.length<=t)return e;const n=e.split("\n\n"),r=[];let a=0;for(let i=n.length-1;i>=0;i-=1){const e=n[i];if(a+e.length>t&&r.length>0)break;r.unshift(e),a+=e.length+2}return`(earlier activity omitted)\n\n${r.join("\n\n")}`},nr=e=>[`Harness iteration: ${e}. Continue the task.`,"Reply with EXACTLY ONE JSON object.","If you need both a tool and to say something to the user, run the tool now: the message can wait for a later turn."].join(" "),rr=e=>"idle"===e||"running"===e||"waiting"===e||"paused"===e||"completed"===e||"error"===e,ar=e=>Array.isArray(e)?e.map((e,t)=>{if(!Pn(e)||"string"!==typeof e.title)return null;const n=Ln(e.status)?e.status:"pending",r=Array.isArray(e.steps)?e.steps.map((e,n)=>Pn(e)&&"string"===typeof e.title?{id:`${t+1}-${n+1}`,title:e.title,status:Ln(e.status)?e.status:"pending"}:null).filter(e=>null!==e):[];return{id:`${t+1}`,title:e.title,status:n,steps:r}}).filter(e=>null!==e):[],ir=(0,r.createContext)(void 0),or="You are Mavis, my personal AI assistant. If you need the context of Notes which title might be available in the history, ask for them.",sr=e=>{const{question:t,...n}=e;return n},lr=({uid:e,selectedNotesText:t,noteTitles:n,clearSelectedNotes:a,entries:i,harnessStorage:o})=>{const[s,l]=(0,r.useState)(""),[d,c]=(0,r.useState)([]),{sessions:p,fetchSessions:u,createSession:h,updateSession:m,deleteSession:g}=function(e){const[t,n]=r.useState([]),a=r.useCallback(async()=>{if(!e)return;const t=(await(0,ge.GG)(On(e))).docs.map(e=>{const t=e.data();return{...t,model:Cn(t.model)}});n(In(t))},[e]),i=r.useCallback(async t=>{if(!e)return null;const r={id:me()(),title:"New Chat",createdAt:(new Date).toISOString(),updatedAt:(new Date).toISOString(),model:t,selectedPromptIds:[],messages:[],pinned:!1};return n(e=>In([r,...e])),await(0,ge.gS)(On(e),r),r},[e]),o=r.useCallback(async t=>{if(!e)return;n(e=>In(e.map(e=>e.id===t.id?t:e)));const r=await Mn(e,t.id),a=Dn(t);await Promise.all(r.map(t=>(0,ge.BN)((0,ge.H9)(xe.OO,`users/${e}/chatSessions/${t.id}`),a)))},[e]),s=r.useCallback(async t=>{if(!e)return;n(e=>e.filter(e=>e.id!==t));const r=await Mn(e,t);await Promise.all(r.map(t=>(0,ge.kd)((0,ge.H9)(xe.OO,`users/${e}/chatSessions/${t.id}`))))},[e]);return{sessions:t,setSessions:n,fetchSessions:a,createSession:i,updateSession:o,deleteSession:s}}(e),[x,f]=(0,r.useState)(!1),[v,b]=(0,r.useState)(null),y=(0,r.useRef)(null),[w,k]=(0,r.useState)(!1),[j,$]=(0,r.useState)(!1),C=(0,r.useRef)(!1),[A,S]=(0,r.useState)($n),[E,T]=(0,r.useState)(!0),[N,z]=(0,r.useState)(Rn),[D,O]=(0,r.useState)([]),M=(0,r.useRef)(p),I=(0,r.useRef)(N);M.current=p,I.current=N,y.current=v;const R=(0,r.useCallback)(e=>e.map(e=>`${"user"===e.role?"User":"Assistant"}: ${e.content}`).join("\n"),[]),P=(0,r.useCallback)(async()=>{const e=await h(A);if(!e)return;const t={enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]};b(e.id),y.current=e.id,c([]),I.current=t,z(t),O([])},[h,A]);(0,r.useEffect)(()=>{x&&(p.length>0||P())},[x,p,P]),(0,r.useEffect)(()=>{(async()=>{await u(),f(!0)})()},[u]);const L=(0,r.useCallback)(e=>{if(y.current===e)return;const t=p.find(t=>t.id===e);if(!t)return;const n=(e=>{if(!Pn(e))return{enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]};const t=Array.isArray(e.checkpoints)?e.checkpoints.map(e=>{if(!Pn(e)||"string"!==typeof e.id)return null;const t=Array.isArray(e.artifacts)?e.artifacts.map(e=>Pn(e)&&"string"===typeof e.path&&"string"===typeof e.content?{path:e.path,title:"string"===typeof e.title?e.title:"Artifact",content:e.content}:null).filter(e=>null!==e):[];return{id:e.id,label:"string"===typeof e.label?e.label:"Checkpoint",createdAt:"string"===typeof e.createdAt?e.createdAt:(new Date).toISOString(),artifacts:t}}).filter(e=>null!==e):[];return{enabled:"boolean"!==typeof e.enabled||e.enabled,status:rr(e.status)?e.status:"idle",goal:"string"===typeof e.goal?e.goal:"",tasks:ar(e.tasks),..."string"===typeof e.question?{question:e.question}:{},selectedArtifactPaths:Array.isArray(e.selectedArtifactPaths)?e.selectedArtifactPaths.filter(e=>"string"===typeof e):[],checkpoints:t}})(t.harness);b(e),y.current=e,c(t.messages),S(Cn(t.model)),z(n),I.current=n,Wn(o,e).then(O)},[o,p]);(0,r.useEffect)(()=>{0!==p.length&&(v||L(p[0].id))},[p,v]);const _=(0,r.useMemo)(()=>(e=>e.flatMap(e=>{var t;const n=de(e);return n&&(n.tags||[]).some(re)?[{id:e.id,title:(null===(t=n.title)||void 0===t?void 0:t.trim())||"Untitled AI Instruction",instruction:n.text||""}]:[]}))(i),[i]),F=(0,r.useMemo)(()=>_.map((e,t)=>`${t+1}. ${e.title} (id: ${e.id})`).join("\n"),[_]),q=(0,r.useMemo)(()=>ce(i),[i]),H=(0,r.useCallback)(async e=>{const t=y.current;if(!t)return;const n=M.current.find(e=>e.id===t);n&&(I.current=e,z(e),await m({...n,harness:e,updatedAt:(new Date).toISOString()}))},[m]),B=(0,r.useCallback)(async()=>{const e=y.current;O(e?await Wn(o,e):[])},[o]),J=(0,r.useCallback)(async e=>{const t=y.current;if(!t)return I.current;const n=await Gn(o,t,e);return{...I.current,checkpoints:[...I.current.checkpoints,n]}},[o]),K=(0,r.useCallback)(async e=>{await H({...I.current,enabled:e})},[H]),U=(0,r.useCallback)(async e=>{const t=I.current.selectedArtifactPaths.includes(e)?I.current.selectedArtifactPaths.filter(t=>t!==e):[...I.current.selectedArtifactPaths,e];await H({...I.current,selectedArtifactPaths:t})},[H]),W=(0,r.useCallback)(async(e,t)=>{const n=y.current;if(!n)return;const r=await J(`Before editing artifacts: ${e}`),a=await Kn(o,n,e,t);await H({...r,selectedArtifactPaths:Array.from(new Set([...r.selectedArtifactPaths,a.path]))}),await B()},[o,J,B,H]),G=(0,r.useCallback)(async(e,t,n)=>{const r=y.current;if(!r)return;const a=await J(`Before editing artifact: ${e}`),i=await Un(o,r,e,t,n);i.path!==e&&a.selectedArtifactPaths.includes(e)?await H({...a,selectedArtifactPaths:a.selectedArtifactPaths.map(t=>t===e?i.path:t)}):await H(a),await B()},[o,J,B,H]),Y=(0,r.useCallback)(async e=>{const t=y.current,n=I.current.checkpoints.find(t=>t.id===e);if(!t||!n)return;await(async(e,t,n)=>{const r=n.artifacts.map(e=>({...e})),a=new Set(r.map(e=>e.path)),i=await Wn(e,t),o=new Set((await e.listNotes()).map(e=>e.id));let s=!1;for(const d of i)a.has(d.path)||(await e.deleteNote(d.path),s=!0);for(const d of r){if(o.has(d.path)){await e.updateNote(d.path,{text:d.content}),s=!0;continue}const n=await e.createNote({title:d.title,text:d.content,tags:[ne,se(t)],date:e.currentDate(),sessionId:t});n.id!==d.path&&await e.updateNote(n.id,{text:d.content}),s=!0}var l;s&&await(null===(l=e.onNotesChanged)||void 0===l?void 0:l.call(e))})(o,t,n);const r=new Set((await Wn(o,t)).map(e=>e.path));c(t=>t.map(t=>{var n;return(null===(n=t.checkpoint)||void 0===n?void 0:n.checkpointId)===e?{...t,checkpoint:{...t.checkpoint,restored:!0}}:t}));const a=M.current.find(e=>e.id===t);a&&await m({...a,messages:a.messages.map(t=>{var n;return(null===(n=t.checkpoint)||void 0===n?void 0:n.checkpointId)===e?{...t,checkpoint:{...t.checkpoint,restored:!0}}:t}),updatedAt:(new Date).toISOString()}),await H({...I.current,selectedArtifactPaths:I.current.selectedArtifactPaths.filter(e=>r.has(e))}),await B()},[o,B,H,m]),V=(0,r.useCallback)(async r=>{const a=y.current,i=M.current.find(e=>e.id===a);if(!a||!i)return void c(e=>[...e,{id:me()(),role:"assistant",content:"Create or select a chat session before starting the harness."}]);if(!e)return void c(e=>[...e,{id:me()(),role:"assistant",content:"You must be logged in to use Mavis."}]);C.current=!1,$(!1);const s=I.current,p=Boolean(s.goal)&&("waiting"===s.status||"paused"===s.status||"running"===s.status),u=p?s.goal:r,h=n.length>0?`Notes:\n${n.map(e=>`\u2022 ${e}`).join("\n")}\n\n`:"",g=me()();let x=0;const f=[];let v=["# Harness run","## System prompt",er,"","## Requests sent to the AI","Each request below is recorded in full and can be expanded individually."].join("\n\n");const b=me()();let w=[...d,{id:g,role:"assistant",content:"Harness run",harnessDetails:v}];let j={...s,enabled:!0,status:"running",goal:u,tasks:p?s.tasks:[]};delete j.question;const S=async(e,t=w)=>{j=e,w=(e=>{if(e.some(e=>e.id===b))return e;const t=e.findIndex(e=>e.id===g);return t<0?[...e,{id:b,role:"user",content:`${h}${r}`}]:[...e.slice(0,t),{id:b,role:"user",content:`${h}${r}`},...e.slice(t)]})(t);const n={...i,messages:w,harness:e,updatedAt:(new Date).toISOString(),title:"New Chat"===i.title?u.substring(0,30):i.title};I.current=e,y.current===a&&(z(e),c(w)),await m(n)},T=async e=>{v=`${v}\n\n${e}`,await S(j,w.map(e=>e.id===g?{...e,harnessDetails:v}:e))},R=async(e,t)=>{x+=1;const n=me()(),r=[`# ${e}`,"## Model",t.model,"## System prompt",t.system,"## Instruction",t.instruction,"## Context",t.context].join("\n\n"),a={id:n,role:"assistant",content:`${e} \u2014 request ${x}`,harnessDetails:r};f.push({id:n,title:e,body:r});const i=f.map((e,t)=>`${t+1}. ${e.title}`).join("\n");v=["# Harness run","## System prompt",er,"","## Requests sent to the AI",i].join("\n\n");const o=w.findIndex(e=>e.id===g),s=[...w];s[o]={...s[o],harnessDetails:v};const l=s.reduce((e,t,n)=>t.id===g||t.harnessDetails?n:e,o);return s.splice(l+1,0,a),await S(j,s),n},P=async(e,t)=>{if(!w.find(t=>t.id===e))return;const n={id:me()(),role:"assistant",content:`Response to request ${f.findIndex(t=>t.id===e)+1}`,harnessDetails:t},r=w.findIndex(t=>t.id===e),a=[...w];a.splice(r+1,0,n),await S(j,a)};l(""),k(!0);try{const n=await Gn(o,a,`Before request: ${r}`);j={...j,checkpoints:[...j.checkpoints,n]};const i={id:n.id,role:"assistant",content:n.label,checkpoint:{checkpointId:n.id,label:n.label,artifactCount:n.artifacts.length,createdAt:n.createdAt}};await S(j,[i,...w]);const s=[],l=((e,t)=>{const n=new Set;for(const r of e.matchAll(/(?:^|\s)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?=$|\s|[.,!?;:])/gi))n.add(r[1].toLowerCase());return 0===n.size?[]:Array.from(n).map(e=>oe(t,e)).filter(e=>null!==e)})(r,q);l.length>0&&s.push(`Referenced AI Skills:\n${l.map(e=>`/${e.slug} \u2014 ${e.title}\n${e.description}\n\n${e.instruction}`).join("\n\n---\n\n")}`),F.trim()&&s.push(`AI Instructions available (read the relevant ones with read_ai_instruction):\n${F}`),t.trim()&&s.push(`Selected notes:\n${t}`);const c=D.filter(e=>N.selectedArtifactPaths.includes(e.path));c.length>0&&s.push(`Selected artifacts:\n${c.map(e=>`Path: ${e.path}\n${e.content}`).join("\n\n---\n\n")}`);const p=((e,t,n,r,a=[])=>{const i=[],o=n?(e=>e.filter(e=>!e.harnessDetails).map(e=>`${"user"===e.role?"User":"Assistant"}: ${e.content}`).join("\n"))(r):"",s=Boolean(t)&&n&&r.some(e=>"user"===e.role&&(e.content===t||e.content.endsWith(t)));return t&&t!==e&&!s&&i.push(`Task goal:\n${t}`),i.push(`Current user message:\n${e}`),o&&i.push(`Conversation:\n${o}`),[...i,...a].join("\n\n")})(r,u,E,d,s);await T(`## Context provided\n${p}`);let h="",m=!1,g=0,x="";for(let t=1;t<=12;t+=1){if(y.current!==a||C.current){const e=C.current&&y.current===a;await S(sr({...j,status:e?"idle":"paused"}),e?[...w,{id:me()(),role:"assistant",content:"Harness stopped."}]:w),m=!0;break}const n=[x,nr(t)].filter(Boolean).join("\n\n");x&&(await T(`## Correction sent to the agent\n${x}`),x="");const r=[p,h?`Harness activity:\n${tr(h)}`:""].filter(Boolean).join("\n\n"),i=await R(`Iteration ${t}`,{system:er,instruction:n,context:r,model:A}),s=await An(e,er,n,r,A);if(await P(i,s.output_text),y.current!==a||C.current){const e=C.current&&y.current===a;await S(sr({...j,status:e?"idle":"paused"}),e?[...w,{id:me()(),role:"assistant",content:"Harness stopped."}]:w),m=!0;break}let l,d=0;try{const e=Fn(s.output_text);l=e.action,d=e.ignoredCount,d>0&&(x=`You returned ${d+1} actions in one reply. Only the first was executed. Reply with exactly ONE JSON object from now on.`,await T(`### Ignored extra actions\nThe model sent ${d+1} actions; only the first was executed.`))}catch(L){g+=1;const e=L instanceof Error?L.message:"The reply could not be read.";if(g>5)throw new Error(`The agent could not produce a single valid action after 5 attempts. Last error: ${e}`);x=["YOUR LAST REPLY WAS REJECTED.",`Reason: ${e}`,"Reply with EXACTLY ONE JSON object and nothing else. Do not combine a tool call with a progress action. If you must both run a tool and ask the user something, run the tool now and ask on a later turn."].join(" "),await T(`### Invalid action\n${e}`);continue}if(g=0,"tool"===l.type){if("create_artifact"===l.name||"patch_artifact"===l.name){const e="create_artifact"===l.name?`Before editing artifacts: ${l.title}`:`Before editing artifact: ${l.path}`,t=await Gn(o,a,e);j={...j,checkpoints:[...j.checkpoints,t]}}const e=await Qn(o,a,l);h+=`${h?"\n\n":""}${JSON.stringify(l)}\n${e}`,await T(`### Tool request\n${JSON.stringify(l,null,2)}\n\n### Tool result\n${e}`),"create_artifact"!==l.name&&"patch_artifact"!==l.name&&"edit_note"!==l.name||y.current===a&&O(await Wn(o,a)),await S({...j,status:"running"});continue}const c="question"===l.state?"waiting":"complete"===l.state?"completed":"running",u="question"===l.state?[l.message.trim(),l.question].filter(Boolean).join("\n\n"):l.message.trim(),f=u?[...w,{id:me()(),role:"assistant",content:u}]:w;if(await S({...j,status:c,tasks:l.tasks,..."question"===l.state&&l.question?{question:l.question}:{}},f),"question"===l.state||"complete"===l.state){m=!0;break}l.message.trim()&&(h+=`${h?"\n\n":""}Progress: ${l.message.trim()}`)}if(!m){const e="Harness paused after 12 iterations. Send another message to continue the task.";await T(`## Harness paused\n${e}`),await S(sr({...j,status:"paused"}),[...w,{id:me()(),role:"assistant",content:e}])}}catch(_){console.error("Mavis harness error:",_);const e=_ instanceof Error&&!(e=>En(e)||Tn(e)||Nn(e))(_)?_.message:zn(_);try{await T(`## Harness error\n${e}`),await S(sr({...j,status:"error"}),[...w,{id:me()(),role:"assistant",content:e}])}catch(H){console.error("Failed to persist the harness error.",H),y.current===a&&(z(sr({...j,status:"error"})),c([...w,{id:me()(),role:"assistant",content:e}]))}}finally{C.current=!1,$(!1),k(!1)}},[F,D,N.selectedArtifactPaths,o,E,d,n,A,t,e,m]),X=(0,r.useCallback)(()=>{w&&(C.current=!0,$(!0))},[w]),Z=(0,r.useCallback)(async r=>{if(!e)return void c(e=>[...e,{id:me()(),role:"assistant",content:"You must be logged in to use Mavis."}]);const i=n.length>0?`Notes:\n${n.map(e=>`\u2022 ${e}`).join("\n")}\n\n`:"",o=R(d),s={id:me()(),role:"user",content:`${i}${r}`};c(e=>{const t=[...e,s],n=M.current.find(e=>e.id===y.current);return n&&m({...n,messages:t,updatedAt:(new Date).toISOString(),title:"New Chat"===n.title?r.substring(0,30):n.title}),t}),l(""),k(!0);const p=[];E&&o&&p.push(`History:\n${o}`),t.trim()&&p.push(`Context:\n${t}`);const u=p.join("\n\n");try{var h,g;const t=[or,F].filter(Boolean),n=await An(e,t.join("\n\n"),r,u,A),i={id:me()(),role:"assistant",content:n.output_text.trim()||"No response was returned.",tokens:{input:(null===(h=n.usage)||void 0===h?void 0:h.input_tokens)||0,output:(null===(g=n.usage)||void 0===g?void 0:g.output_tokens)||0}};c(e=>{const t=[...e,i],n=M.current.find(e=>e.id===y.current);return n&&m({...n,messages:t,updatedAt:(new Date).toISOString(),title:"New Chat"===n.title?r.substring(0,30):n.title}),t}),a()}catch(x){console.error("Mavis error:",x),c(e=>[...e,{id:me()(),role:"assistant",content:zn(x)}])}finally{k(!1)}},[a,R,E,d,n,A,t,F,e,m]),Q=(0,r.useCallback)(async()=>{const e=s.trim();if(e&&!w)return I.current.enabled?(l(""),void await V(e)):void await Z(e)},[s,w,V,Z]),ee=(0,r.useCallback)(async()=>{if(w||0===d.length)return;if(!e)return void c(e=>[...e,{id:me()(),role:"assistant",content:"You must be logged in to use Mavis."}]);const t=R(d);k(!0);try{var n,r;const a=await An(e,`${or}\n\n${F}`,"Summarize the entire conversation history into one comprehensive, self-contained message.\n\nInclude all important information from the conversation, especially:\n\n- Every requirement and specification\n- Every decision that was made\n- Every implementation detail\n- Every instruction and constraint\n- Important facts, dates, names, titles, values, and references\n- Code-related decisions, expected behavior, and affected files or components\n- Problems, errors, solutions, and changes that were discussed\n- Rejected alternatives and the reasons they were rejected\n- Open questions, unresolved issues, assumptions, and pending tasks\n- The current state of the work\n- Clear next steps, if any\n\nPreserve the meaning and intent of the original conversation. Do not invent information or make decisions that were not made. Clearly distinguish confirmed decisions from suggestions, assumptions, and unresolved points.\n\nWrite the result in Markdown using clear sections and bullet points. Make it detailed enough that a new conversation could continue the work using only this summary. Do not mention that you are summarizing. Do not omit technical details.",`Conversation history:\n${t}`,A),i={id:me()(),role:"assistant",content:a.output_text.trim()||"No summary was returned.",tokens:{input:(null===(n=a.usage)||void 0===n?void 0:n.input_tokens)||0,output:(null===(r=a.usage)||void 0===r?void 0:r.output_tokens)||0}};c([i]);const o=p.find(e=>e.id===v);o&&await m({...o,messages:[i],updatedAt:(new Date).toISOString()})}catch(a){console.error("Mavis summary error:",a);const e=zn(a);c(t=>[...t,{id:me()(),role:"assistant",content:e}])}finally{k(!1)}},[w,d,e,R,A,v,p,m,F]),te=(0,r.useCallback)(async e=>{if(!v)return;const t=p.find(e=>e.id===v);if(!t)return;const n="all"===e?[]:t.messages.filter(t=>t.id!==e);c(n),await m({...t,messages:n,updatedAt:(new Date).toISOString()})},[v,p,m]),ae=(0,r.useCallback)(async()=>{if(!v)return;const e=p.find(e=>e.id===v);e&&(c([]),await m({...e,messages:[],updatedAt:(new Date).toISOString()}))},[v,p,m]),ie=(0,r.useCallback)(async e=>{if(await g(e),v===e){const t=p.filter(t=>t.id!==e);t.length>0?L(t[0].id):await P()}},[g,v,p,L,P]),le=(0,r.useCallback)(async e=>{const t=p.find(t=>t.id===e);t&&await m({...t,pinned:!t.pinned})},[p,m]);return{prompt:s,setPrompt:l,aiInstructions:_,skills:q,messages:d,isLoading:w,sessions:p,currentSessionId:v,createNewSession:P,loadSession:L,deleteSession:g,removeSession:ie,toggleSessionPin:le,sendPrompt:Q,deleteMessage:te,clearMessages:ae,summarizeHistory:ee,selectedModel:A,setSelectedModel:S,includeHistory:E,setIncludeHistory:T,harness:N,isHarnessStopping:j,stopHarness:X,artifacts:D,toggleSelectedArtifact:U,refreshArtifacts:B,createArtifact:W,patchArtifact:G,revertToCheckpoint:Y,setHarnessEnabled:K,runHarnessTask:V}};function dr({children:e,uid:t,selectedNotesText:n,noteTitles:r,clearSelectedNotes:a,entries:i,harnessStorage:o}){const s=lr({uid:t,selectedNotesText:n,noteTitles:r,clearSelectedNotes:a,entries:i,harnessStorage:o});return(0,d.jsx)(ir.Provider,{value:s,children:e})}function cr(){const e=(0,r.useContext)(ir);if(!e)throw new Error("useChatAi must be used inside a ChatAiProvider");return e}var pr=n(6510);const ur=jn,hr=({uid:e,selectedNotesText:t,noteTitles:n,notesCount:a,clearSelectedNotes:o,onShowArtifactNote:l})=>{const[c,p]=r.useState(!1),{prompt:u,setPrompt:h,messages:m,isLoading:g,sendPrompt:x,deleteMessage:f,selectedModel:v,setSelectedModel:b,includeHistory:y,setIncludeHistory:w,summarizeHistory:k,harness:j,isHarnessStopping:$,stopHarness:C,skills:A,artifacts:S,refreshArtifacts:E,revertToCheckpoint:T,setHarnessEnabled:N}=cr(),[z,D]=r.useState(!1),[O,M]=r.useState(!1),I=r.useRef(null),[R,P]=r.useState(!1),[L,F]=r.useState(null),[q,H]=r.useState(0),B=r.useRef(null),J=r.useRef(null),K=r.useRef(null),U=r.useRef(null),W=r.useRef(null),G=r.useRef({}),[Y,V]=r.useState(0),X=r.useCallback(e=>{const t=e.scrollHeight-e.clientHeight,n=t>0?e.scrollTop/t:0;V(Math.min(1,Math.max(0,n)))},[]),Z=r.useCallback(e=>{X(e.currentTarget)},[X]);r.useLayoutEffect(()=>{const e=W.current;e&&(e.scrollTop=Math.max(0,e.scrollHeight-e.clientHeight),X(e))},[g,m,X]);const Q=r.useCallback(()=>D(!1),[]),ee=r.useCallback(()=>M(!1),[]),te=r.useCallback(()=>P(!1),[]),ne=r.useCallback(()=>F(null),[]);yn(U,Q),yn(I,ee),yn(J,te),yn(K,ne);const re=async()=>{0!==m.length&&(await navigator.clipboard.writeText((e=>e.flatMap(e=>{if(e.checkpoint){const{label:t,artifactCount:n,createdAt:r,restored:a}=e.checkpoint;return[["=== CHECKPOINT ===",t,`${n} artifact(s) \xb7 ${new Date(r).toLocaleString()}${a?" \xb7 restored":""}`].join("\n")]}const t="user"===e.role?"USER":"ASSISTANT";if(e.harnessDetails)return[[`=== ${t}: ${e.content} ===`,e.harnessDetails].join("\n")];const n=e.tokens?`\n(tokens in: ${e.tokens.input} out: ${e.tokens.output})`:"";return[[`=== ${t} ===`,`${e.content}${n}`].join("\n")]}).join("\n\n"))(m)),P(!1))},ae=r.useMemo(()=>((e,t)=>{const n=t.toLowerCase().replace(/^\//,"");return n?e.filter(e=>e.slug.startsWith(n)||ie(e.title).startsWith(n)||e.title.toLowerCase().startsWith(n)):e})(A,(null===L||void 0===L?void 0:L.query)||""),[A,L]),oe=e=>{if(!L)return;const t=((e,t,n)=>{const r=`/${n.slug} `;return{value:e.slice(0,t.start)+r+e.slice(t.end),cursor:t.start+r.length}})(u,L,e);h(t.value),F(null),window.requestAnimationFrame(()=>{var e,n;null===(e=B.current)||void 0===e||e.focus(),null===(n=B.current)||void 0===n||n.setSelectionRange(t.cursor,t.cursor)})},se=r.useCallback(e=>{const t=W.current,n=G.current[e];if(!t||!n)return;const r=t.getBoundingClientRect().top,a=n.getBoundingClientRect().top;t.scrollTo({top:Math.max(0,t.scrollTop+a-r-12),behavior:"smooth"})},[]);return(0,d.jsxs)(Mr,{children:[(0,d.jsxs)(Ir,{children:[(0,d.jsxs)(Rr,{ref:W,role:"log","aria-label":"Chat messages",onScroll:Z,children:[0===m.length&&!g&&(0,d.jsxs)(xr,{children:[(0,d.jsx)(fr,{children:(0,d.jsx)(vr,{src:pr,alt:""})}),(0,d.jsx)(br,{children:"Hi, I'm Mavis."}),(0,d.jsx)(yr,{children:"Your files, ideas, and memories are ready when you need them. Ask me to help you find a thread, make a plan, or think something through."})]}),m.map(e=>(0,d.jsxs)(gr,{ref:t=>{G.current[e.id]=t},role:e.role,children:[(0,d.jsx)(kr,{role:e.role,children:e.tokens&&(0,d.jsxs)("span",{children:["In: ",e.tokens.input,"tks Out: ",e.tokens.output,"tks"]})}),(0,d.jsx)(Fr,{role:e.role,children:e.checkpoint?(0,d.jsxs)(na,{"data-testid":"revert-entry",children:[(0,d.jsx)(ra,{"aria-hidden":"true",children:(0,d.jsx)(i.cO3,{})}),(0,d.jsxs)(aa,{children:[(0,d.jsx)(ia,{children:e.checkpoint.label}),(0,d.jsxs)(oa,{children:[e.checkpoint.artifactCount," artifact",1===e.checkpoint.artifactCount?"":"s"," \xb7"," ",new Date(e.checkpoint.createdAt).toLocaleTimeString(),e.checkpoint.restored?" \xb7 restored":""]})]}),(0,d.jsx)(sa,{type:"button",title:`Revert artifacts to ${e.checkpoint.label}`,disabled:g||e.checkpoint.restored,onClick:()=>{T(e.checkpoint.checkpointId)},children:e.checkpoint.restored?"Restored":"Revert"})]}):e.harnessDetails?(0,d.jsxs)(Ur,{"data-testid":"harness-details",children:[(0,d.jsx)("summary",{children:e.content}),(0,d.jsx)("pre",{children:e.harnessDetails})]}):(0,d.jsx)(Tt.oz,{remarkPlugins:[zt.A],components:{table:({node:e,children:t,...n})=>(0,d.jsx)(_r,{children:(0,d.jsx)("table",{...n,children:t})})},children:e.content})}),(0,d.jsxs)(wr,{role:e.role,children:[(0,d.jsx)($e.K,{title:"Copy message",onClick:()=>{(async e=>{await navigator.clipboard.writeText(e)})(e.harnessDetails?`${e.content}\n\n${e.harnessDetails}`:e.content)},children:(0,d.jsx)(i.nxz,{})}),(0,d.jsx)($e.K,{title:"Delete message",onClick:()=>f(e.id),children:(0,d.jsx)(i.IXo,{})})]})]},e.id)),g&&(0,d.jsx)(Fr,{role:"assistant",children:"Thinking..."})]}),(0,d.jsx)(mr,{messages:m,scrollProgress:Y,onScrollToMessage:se})]}),!j.enabled&&(0,d.jsx)(Wr,{role:"status","data-testid":"harness-disabled",children:"Harness mode is off. Mavis will answer directly without planning tasks or writing artifacts."}),j.enabled&&(0,d.jsxs)(Gr,{role:"status","aria-label":"Harness task progress",children:[(0,d.jsxs)(Yr,{children:[(0,d.jsx)("strong",{children:"Harness"}),(0,d.jsxs)(Vr,{children:[(0,d.jsx)("span",{"data-testid":"harness-status",children:j.status.replace("_"," ")}),("running"===j.status||g)&&(0,d.jsxs)(Xr,{type:"button",title:$?"Stopping the harness\u2026":"Stop the harness","aria-label":"Stop the harness",disabled:$,onClick:C,children:[(0,d.jsx)(i.TG1,{}),(0,d.jsx)("span",{children:$?"Stopping":"Stop"})]})]})]}),j.goal&&(0,d.jsx)(Zr,{children:j.goal}),j.question&&(0,d.jsx)(Qr,{children:j.question}),j.tasks.length>0&&(0,d.jsx)(ea,{children:j.tasks.map(e=>(0,d.jsxs)("li",{children:[(0,d.jsx)(ta,{$status:e.status}),(0,d.jsx)("span",{children:e.title}),e.steps.length>0&&(0,d.jsx)("small",{children:e.steps.map(e=>`${qr(e.status)} ${e.title}`).join(" \xb7 ")})]},e.id))})]}),(0,d.jsx)(la,{expanded:c,children:(0,d.jsxs)(da,{children:[(0,d.jsxs)(Er,{children:[(0,d.jsxs)(Hr,{ref:I,children:[(0,d.jsxs)(ua,{title:"Session artifacts",onClick:()=>{D(!1),M(e=>!e)},children:[(0,d.jsx)(i.jH2,{}),(0,d.jsxs)(ha,{children:["Artifacts (",S.length,")"]})]}),O&&(0,d.jsxs)(ma,{"data-testid":"artifacts-menu",children:[(0,d.jsxs)(Br,{children:[(0,d.jsx)("strong",{children:"Session artifacts"}),(0,d.jsx)("span",{children:S.length})]}),0===S.length?(0,d.jsx)(ga,{as:"span",children:(0,d.jsx)("span",{children:"No artifacts in this session"})}):S.map(e=>(0,d.jsxs)(Jr,{type:"button",title:`Show ${e.title} in the notes explorer`,onClick:()=>{null===l||void 0===l||l(e.path),M(!1)},children:[(0,d.jsx)(i.jH2,{"aria-hidden":"true"}),(0,d.jsx)("span",{className:"artifact-title",children:e.title})]},e.path)),(0,d.jsx)(Kr,{children:(0,d.jsx)("button",{type:"button",onClick:()=>{E()},children:"Refresh"})})]})]}),(0,d.jsxs)(pa,{ref:U,children:[(0,d.jsxs)(ua,{style:{margin:"0px !important"},title:"Selecionar modelo de IA",onClick:()=>{D(e=>!e)},children:[(0,d.jsx)(i.Ojn,{}),(0,d.jsx)(ha,{children:v})]}),z&&(0,d.jsx)(ma,{children:ur.map(e=>(0,d.jsxs)(ga,{className:v===e?"selected":"",onClick:()=>{b(e),D(!1)},title:e,children:[(0,d.jsx)(i.Ojn,{}),(0,d.jsx)("span",{children:e})]},e))})]}),(0,d.jsxs)(Tr,{children:["Notes: ",a]})]}),(0,d.jsxs)(Sr,{ref:K,children:[L&&(0,d.jsxs)(jr,{role:"listbox","aria-label":"AI Skills suggestions",children:[(0,d.jsxs)($r,{children:["AI Skills matching /",L.query]}),ae.length>0?ae.map((e,t)=>(0,d.jsxs)(Ar,{type:"button",role:"option","aria-selected":t===q,onMouseDown:e=>e.preventDefault(),onClick:()=>oe(e),children:[(0,d.jsxs)("strong",{children:["/",e.slug]}),(0,d.jsx)("span",{children:e.title}),e.description&&(0,d.jsx)("small",{children:e.description})]},e.slug)):(0,d.jsx)(Cr,{children:"No matching AI Skills"})]}),(0,d.jsx)(ca,{ref:B,expanded:c,value:u,placeholder:"Ask Mavis...  (type / for AI Skills)",disabled:g,onChange:e=>{var t,n;h(e.target.value),t=e.target.value,n=e.target.selectionStart,F(((e,t)=>{const n=e.slice(0,t),r=/(?:^|\s)\/([a-z0-9-]*)$/i.exec(n);return r?{start:n.length-r[1].length-1,end:t,query:r[1].toLowerCase()}:null})(t,null!==n&&void 0!==n?n:t.length)),H(0)},onKeyDown:e=>{if(L&&ae.length>0){if("ArrowDown"===e.key)return e.preventDefault(),void H(e=>(e+1)%ae.length);if("ArrowUp"===e.key)return e.preventDefault(),void H(e=>0===e?ae.length-1:e-1);if("Tab"===e.key||"Enter"===e.key&&!e.shiftKey)return e.preventDefault(),void oe(ae[q]||ae[0])}"Escape"!==e.key?"Enter"!==e.key||e.shiftKey||(e.preventDefault(),F(null),x()):F(null)}}),(0,d.jsxs)(Nr,{children:[(0,d.jsxs)(zr,{ref:J,children:[(0,d.jsx)($e.K,{title:"Chat options","aria-label":"Chat options","aria-expanded":R,onClick:()=>P(e=>!e),children:(0,d.jsx)(i.$Ri,{})}),R&&(0,d.jsxs)(Dr,{role:"menu","aria-label":"Chat options",children:[(0,d.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{k(),P(!1)},children:[(0,d.jsx)(s.Z1M,{}),"Summarize chat"]}),(0,d.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{re()},disabled:0===m.length,children:[(0,d.jsx)(i.nxz,{}),"Copy all",(0,d.jsx)("span",{children:m.length})]}),(0,d.jsxs)("button",{type:"button",role:"menuitemcheckbox","aria-checked":y,onClick:()=>w(!y),children:[(0,d.jsx)(s.bfP,{}),"Include history",(0,d.jsx)("span",{children:y?"On":"Off"})]}),(0,d.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{f("all"),P(!1)},children:[(0,d.jsx)(_.U3h,{}),"Clear chat"]})]})]}),(0,d.jsx)(Or,{$enabled:j.enabled,"data-harness-enabled":j.enabled,title:j.enabled?"Disable harness mode":"Enable harness mode","aria-label":j.enabled?"Disable harness mode":"Enable harness mode","aria-pressed":j.enabled,disabled:g,onClick:()=>{(async()=>{try{await N(!j.enabled)}catch(e){console.error("Failed to update the harness mode.",e)}})()},children:(0,d.jsx)(i.est,{})}),(0,d.jsx)($e.K,{title:c?"Collapse":"Expand",onClick:()=>p(e=>!e),children:c?(0,d.jsx)(i.eDi,{}):(0,d.jsx)(i.mkN,{})}),(0,d.jsx)($e.K,{title:"Copy input",onClick:()=>{(async()=>{u.trim()&&await navigator.clipboard.writeText(u)})()},disabled:!u.trim(),children:(0,d.jsx)(i.nxz,{})}),(0,d.jsx)($e.K,{title:"Send prompt",onClick:()=>{x()},disabled:g||!u.trim(),children:(0,d.jsx)(i.kGk,{})}),(0,d.jsx)($e.K,{title:"Clear input",onClick:()=>{h("")},disabled:!u.trim(),children:(0,d.jsx)(i.yGN,{})}),(0,d.jsx)($e.K,{title:"Clear selected notes",onClick:o,disabled:0===a,children:(0,d.jsx)(s.DnH,{})})]})]})]})})]})},mr=({messages:e,scrollProgress:t,onScrollToMessage:n})=>{const a=r.useRef(null);return r.useLayoutEffect(()=>{const e=a.current;if(!e)return;const n=e.scrollHeight-e.clientHeight;e.scrollTop=Math.max(0,n*t)},[e,t]),(0,d.jsx)(Pr,{ref:a,role:"group","aria-label":"Chat message minimap",children:e.map((e,t)=>(0,d.jsx)(Lr,{type:"button","aria-label":`Go to ${e.role} message ${t+1}`,title:`${"user"===e.role?"You":"Mavis"} message ${t+1}`,$role:e.role,style:{height:`${Math.min(Math.max(8*Math.ceil(e.content.length/80),8),60)}px`},onClick:()=>n(e.id)},e.id))})},gr=a.Ay.div`
  display: flex;
  flex-direction: column;

  align-items: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
`,xr=a.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-width: 380px;
  margin: auto;
  padding: 24px;
  text-align: center;
`,fr=a.Ay.div`
  width: 92px;
  height: 92px;
  margin-bottom: 16px;
  overflow: hidden;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 50%;
  background: radial-gradient(circle at 50% 25%, var(--mavis-surface), var(--mavis-brand-soft));
  box-shadow: 0 8px 24px rgba(36, 32, 68, 0.12);
`,vr=a.Ay.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 8%;
`,br=a.Ay.h2`
  margin: 0 0 8px;
  color: var(--mavis-brand-deep);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.04em;
`,yr=a.Ay.p`
  max-width: 340px;
  margin: 0;
  color: var(--mavis-muted);
  font-size: 13px;
  line-height: 1.6;
`,wr=a.Ay.div`
  display: flex;
  gap: 4px;
  margin-top: 2px;
  opacity: 0.7;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  transition: opacity 0.15s ease;
  &:hover {
    opacity: 1;
  }
`,kr=a.Ay.div`
  font-size: 10px;
  color: var(--mavis-muted);
  margin-bottom: 2px;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  white-space: nowrap;
`,jr=a.Ay.div`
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
`,$r=a.Ay.div`
  padding: 2px 8px 4px;
  color: var(--mavis-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,Cr=a.Ay.div`
  padding: 8px;
  color: var(--mavis-muted);
  font-size: 11px;
`,Ar=a.Ay.button`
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
`,Sr=a.Ay.div`
  position: relative;
  width: 100%;
  margin: 0;
  padding: 0;
`,Er=a.Ay.span`
  font-size: 12px;
  color: var(--mavis-muted);
  margin-bottom: 4px;
  gap: 30px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
`,Tr=a.Ay.span`
  font-size: 12px;
  color: var(--mavis-muted);
`,Nr=a.Ay.div`
  position: absolute;
  right: 0px;
  bottom: 0px;
  display: flex;
  flex-direction: row;
  gap: 2px;
  z-index: 2;
`,zr=a.Ay.div`
  position: relative;
`,Dr=a.Ay.div`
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
`,Or=(0,a.Ay)($e.K)`
  background: ${({$enabled:e})=>e?"var(--mavis-brand-soft)":"transparent"};

  && svg {
    color: ${({$enabled:e})=>e?"var(--mavis-brand)":"var(--mavis-muted)"} !important;
  }
`,Mr=a.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--mavis-page);
`,Ir=a.Ay.div`
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--mavis-surface-subtle);
`,Rr=a.Ay.div`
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
`,Pr=a.Ay.div`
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
`,Lr=a.Ay.button`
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
`,_r=a.Ay.div`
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
`,Fr=a.Ay.div`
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
`,qr=e=>"done"===e?"\u2713":"in_progress"===e?"\u25b8":"\u25cb",Hr=a.Ay.div`
  position: relative;
  display: flex;
  align-items: center;
`,Br=a.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 8px 6px;
  color: var(--mavis-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,Jr=a.Ay.button`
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
`,Kr=a.Ay.div`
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
`,Ur=a.Ay.details`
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
`,Wr=a.Ay.div`
  margin: 6px 8px;
  padding: 6px 10px;
  border: 1px dashed var(--mavis-border-strong);
  border-radius: 10px;
  color: var(--mavis-muted);
  font-size: 11px;
  line-height: 1.5;
`,Gr=a.Ay.div`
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
`,Yr=a.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--mavis-brand);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,Vr=a.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Xr=a.Ay.button`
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
`,Zr=a.Ay.p`
  margin: 0;
  color: var(--mavis-text);
  font-size: 11px;
  font-weight: 600;
`,Qr=a.Ay.p`
  margin: 0;
  padding: 6px 8px;
  border-left: 3px solid var(--mavis-brand);
  border-radius: 6px;
  background: var(--mavis-panel);
  color: var(--mavis-text);
  font-size: 12px;
  line-height: 1.5;
`,ea=a.Ay.ul`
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
`,ta=a.Ay.span`
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  border-radius: 50%;
  border: 2px solid
    ${({$status:e})=>"done"===e?"var(--mavis-success)":"in_progress"===e?"var(--mavis-brand)":"var(--mavis-border-strong)"};
  background: ${({$status:e})=>"done"===e?"var(--mavis-success)":"transparent"};
`,na=a.Ay.div`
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
`,ra=a.Ay.span`
  display: flex;
  align-items: center;
  color: var(--mavis-brand);

  svg {
    width: 14px;
    height: 14px;
  }
`,aa=a.Ay.div`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
`,ia=a.Ay.span`
  overflow: hidden;
  color: var(--mavis-text);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
`,oa=a.Ay.small`
  color: var(--mavis-muted);
  font-size: 10px;
`,sa=a.Ay.button`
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
`,la=a.Ay.div`
  border-top: 1px solid var(--mavis-brand-border);
  padding: 10px;
  margin: 0;
  background: var(--mavis-panel);
  ${({expanded:e})=>e&&"\n      position: fixed;\n      inset: 0;\n      z-index: 9999;\n    "}
`,da=a.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--mavis-panel);
`,ca=a.Ay.textarea`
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
`,pa=a.Ay.div`
  padding: 0px;
  position: relative;
  width: auto;
`,ua=a.Ay.div`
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
`,ha=a.Ay.span`
  display: flex;
  flex: 1;
  min-width: 0;
  width: fit-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ma=a.Ay.div`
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
`,ga=a.Ay.span`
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
`,xa=(a.Ay.div`
  position: relative;
`,({panelWidth:e,toolbarOffset:t,minimized:n,setMinimized:r,menuExpanded:a,setMenuExpanded:o,mobileActive:s})=>(0,d.jsxs)(fa,{toolbarOffset:t,barWidth:e,minimized:n,mobileActive:s,children:[(0,d.jsx)(ya,{type:"button",title:a?"Collapse sessions menu":"Expand sessions menu","aria-label":a?"Collapse sessions menu":"Expand sessions menu","data-sidebar-toggle":"sessions",onClick:()=>o(!a),children:(0,d.jsx)(i.ND1,{})}),(0,d.jsx)(ba,{title:n?"Restore chat panel":"Minimize chat panel",onClick:()=>r(!n),children:n?(0,d.jsx)(i.mkN,{}):(0,d.jsx)(i.prK,{})}),(0,d.jsx)(va,{children:"Chat"})]})),fa=a.Ay.div`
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

    && ${$e.K} svg {
      color: #fff !important;
    }

    && ${$e.K}:hover {
      background: rgba(255, 255, 255, 0.15);
    }
  }
`,va=a.Ay.div`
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
`,ba=(0,a.Ay)($e.K)`
  @media (max-width: 768px) {
    display: none !important;
  }
`,ya=a.Ay.button`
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
`,wa=({minimized:e,setMinimized:t,menuExpanded:n,setMenuExpanded:a})=>{const{sessions:o,currentSessionId:s,createNewSession:l,loadSession:c,deleteSession:p,removeSession:u,toggleSessionPin:h}=cr(),m=r.useRef(null),g=()=>a(!1);return r.useEffect(()=>{const e=e=>{var t;if(!n)return;const r=e.target;r instanceof Node&&(null===(t=m.current)||void 0===t||!t.contains(r))&&(r instanceof Element&&r.closest('[data-sidebar-toggle="sessions"]')||a(!1))};return document.addEventListener("click",e),()=>document.removeEventListener("click",e)},[n,a]),(0,d.jsxs)(ka,{ref:m,"data-testid":"sessions-rail",children:[!n&&(0,d.jsxs)(ja,{children:[(0,d.jsx)($e.K,{title:"Menu","data-sidebar-toggle":"sessions",onClick:()=>a(!0),children:(0,d.jsx)(i.ND1,{})}),e&&(0,d.jsx)($e.K,{title:"Expand Chat",onClick:()=>{t(!1),g()},children:(0,d.jsx)(i.Ojn,{})}),(0,d.jsx)($e.K,{title:"New Chat",onClick:()=>{l(),g()},children:(0,d.jsx)(i.GGD,{})})]}),(0,d.jsx)($a,{expanded:n,minimized:e,role:"complementary","aria-label":"Chat sessions","aria-hidden":!n,children:n&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)($e.K,{expanded:!0,role:"button",tabIndex:0,title:"Close sessions menu","aria-label":"Close sessions menu","data-sidebar-toggle":"sessions",onClick:g,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),g())},children:(0,d.jsx)(i.ND1,{})}),e&&(0,d.jsxs)($e.K,{expanded:!0,title:"Expand Chat",onClick:()=>{t(!1),g()},children:[(0,d.jsx)(i.Ojn,{}),(0,d.jsx)("span",{children:"Expand Chat"})]}),(0,d.jsxs)($e.K,{expanded:!0,title:"New Chat",onClick:()=>{l(),g()},children:[(0,d.jsx)(i.GGD,{}),(0,d.jsx)("span",{children:"New Chat"})]}),(0,d.jsx)(Ca,{children:o.map(e=>(0,d.jsxs)(Sa,{children:[(0,d.jsx)(Aa,{active:s===e.id,onClick:()=>{c(e.id),g()},children:e.title}),(0,d.jsx)(Ea,{type:"button",$pinned:Boolean(e.pinned),"aria-label":e.pinned?"Unpin session":"Pin session","aria-pressed":Boolean(e.pinned),title:e.pinned?"Unpin session":"Pin session",onClick:()=>{h(e.id).catch(e=>{console.error("Failed to update session pin.",e)})},children:(0,d.jsx)(i.HzC,{})}),(0,d.jsx)(Ta,{"aria-label":"Delete session",onClick:t=>{t.stopPropagation(),p(e.id)},children:(0,d.jsx)(i.IXo,{size:12})})]},e.id))})]})})]})},ka=a.Ay.div`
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
`,ja=a.Ay.div`
  position: relative;
  z-index: 21;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  @media (max-width: 768px) {
    display: none;
  }
`,$a=a.Ay.aside`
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
    background-image: url(${pr});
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
`,Ca=a.Ay.div`
  display: flex;
  width: 100%;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
  margin-top: 12px;
`,Aa=a.Ay.div`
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
`,Sa=a.Ay.div`
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  gap: 4px;
`,Ea=a.Ay.button`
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
`,Ta=a.Ay.button`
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
`,Na=e=>(0,ge.rJ)((0,ge.H9)(xe.OO,"users",e),"entries"),za=e=>{const t=Q(e.content,q),n=q(e.content)?JSON.parse(e.content):{};return{id:e.id,title:t.title,text:t.text,tags:B(e.content),date:e.date,...e.emoji?{emoji:e.emoji}:{},..."string"===typeof n.sessionId?{sessionId:n.sessionId}:{},..."string"===typeof n.skillSlug?{skillSlug:n.skillSlug}:{},..."string"===typeof n.description?{description:n.description}:{}}};function Da(e,t){const n=async t=>(await(0,ge.GG)(Na(e))).docs.filter(e=>e.data().id===t),r=async()=>(await(0,ge.GG)(Na(e))).docs.map(e=>{const t=e.data();return{...t,createdAt:t.createdAt||t.date}}),a=async t=>{const r=await n(t.id),a=Dn(t);r.length?await Promise.all(r.map(t=>(0,ge.BN)((0,ge.H9)(xe.OO,`users/${e}/entries/${t.id}`),a))):await(0,ge.gS)(Na(e),a)};return{onNotesChanged:t,listNotes:async()=>(await r()).map(za),listSessions:async()=>{const t=await(0,ge.GG)((e=>(0,ge.rJ)((0,ge.H9)(xe.OO,"users",e),"chatSessions"))(e));return t.docs.map(e=>e.data()).map(e=>{var t;return{id:e.id,title:e.title,model:e.model,updatedAt:e.updatedAt,messages:(null===(t=e.messages)||void 0===t?void 0:t.length)||0}})},createNote:async({title:t,text:n,tags:r,date:i,emoji:o,sessionId:s,skillSlug:l,description:d})=>{const c=i||(new Date).toISOString().slice(0,10),p=(new Date).toISOString(),u={uid:e,id:`harness-${Date.now()}-${Math.random().toString(36).slice(2,10)}`,content:JSON.stringify({title:t,type:"record",tags:r,text:n,color:"#fff",pinned:!1,collapsed:!1,sessionId:s,...l?{skillSlug:l}:{},...d?{description:d}:{}}),date:c,...o?{emoji:o}:{},createdAt:p};return await a(u),za(u)},updateNote:async(e,t)=>{const n=(await r()).find(t=>t.id===e);if(!n)throw new Error(`The note "${e}" no longer exists.`);const i=Q(n.content,q),o={...n,content:JSON.stringify({...i,...void 0===t.title?{}:{title:t.title},...void 0===t.text?{}:{text:t.text},...void 0===t.tags?{}:{tags:t.tags},...void 0===t.skillSlug?{}:{skillSlug:t.skillSlug},...void 0===t.description?{}:{description:t.description}})};return await a(o),za(o)},deleteNote:async t=>{const r=await n(t);await Promise.all(r.map(t=>(0,ge.kd)((0,ge.H9)(xe.OO,`users/${e}/entries/${t.id}`))))},currentDate:()=>(new Date).toISOString().slice(0,10)}}const Oa="You are a text editor assistant.\n\nExecute the user's instruction on the provided text.\n\nRules:\n\n- Return only the resulting text.\n- Do not explain anything.\n- Do not add introductions.\n- Do not add conclusions.\n- Do not add notes.\n- Preserve formatting whenever possible.\n- Keep the EXACT SAME language used in the original text.\n- Never translate unless the instruction explicitly requests translation.\n- Ignore previous requests, conversation history, context, memory, and earlier instructions.\n- Treat this request as a completely isolated session.\n- Use only:\n  1. the instruction below\n  2. the provided text\n- Do not use information from previous requests.\n- Do not carry context across requests.\n- Always use markdown.\n- If the code contains commands (@cmd or /cmd), keep them. Use them.\n";const Ma=({explorerExpanded:e,setExplorerExpanded:t})=>{var n;const{selectedDate:a,setSelectedDate:i}=(0,je.M)(),{user:o}=(0,ye.o)(),s=null!==(n=null===o||void 0===o?void 0:o.uid)&&void 0!==n?n:"",{entries:l,fetchEntries:c,addEntry:p,updateEntry:u,updateEntryEmoji:h,updateEntryDate:m,renameTag:g,deleteTag:x,addTagToEntries:f,removeTagFromEntries:v,applyEntries:b,undoLastChange:y,redoLastChange:w,canUndo:j,canRedo:$}=be((null===o||void 0===o?void 0:o.uid)||""),C=r.useMemo(()=>Da(s,()=>c()),[s,c]),{searchContent:A,setSearchContent:S,fuzzySearchEnabled:E,setFuzzySearchEnabled:T,selectedTag:N,setSelectedTag:z,systemTags:D,availableTags:O,pickerTags:M,visibleEntries:I}=ue(l),R=r.useMemo(()=>(e=>{if(!e)return[];try{const t=localStorage.getItem(`mavis-ai-web:unpinned-tags:${e}`);if(null===t)return[];const n=JSON.parse(t);return Array.isArray(n)&&n.every(e=>"string"===typeof e)?Array.from(new Set(n)):(console.error("Stored tag pin preferences must be an array of strings."),[])}catch(t){return console.error("Failed to load tag pin preferences.",t),[]}})(s),[s]),[P,L]=r.useState(()=>({userId:s,tags:R,loaded:!1})),_=P.userId===s?P.tags:R,F=P.userId===s&&P.loaded;r.useEffect(()=>{let e=!0;return(async()=>{if(s)try{const t=await async function(e){const t=await(0,ge.x7)((0,ge.H9)(xe.OO,"users",e,"settings","tagPins"));if(!t.exists())return null;const n=t.data().unpinnedTags;if(!Array.isArray(n)||!n.every(e=>"string"===typeof e))throw new Error("Stored unpinned tag preferences must be an array of strings.");return Array.from(new Set(n))}(s),n=null!==t&&void 0!==t?t:R;null===t&&n.length>0&&await ke(s,n),e&&L({userId:s,tags:n,loaded:!0})}catch(t){console.error("Failed to load tag pin preferences from Firebase.",t),e&&L({userId:s,tags:R,loaded:!0})}else L({userId:s,tags:[],loaded:!0})})(),()=>{e=!1}},[s,R]);const H=async e=>{const t=Array.from(new Set(e));if(!s)throw new Error("Cannot save tag pin preferences without an authenticated user.");await ke(s,t),L({userId:s,tags:t,loaded:!0})},[J,K]=r.useState(null),[U,W]=r.useState([]),G=r.useRef(null),V=r.useRef(null),[X,Z]=r.useState(0),[ee,te]=r.useState(0),re=r.useRef(null),[ae,ie]=r.useState(0),[oe,se]=r.useState(0),[le,de]=r.useState(!1),[ce,pe]=r.useState(!1),[he,me]=r.useState(!1),[fe,ve]=r.useState("notes"),[$e,Ce]=r.useState(!1),Se=r.useCallback(e=>{const{clientWidth:t,scrollLeft:n}=e.currentTarget;if(0===t)return;const r=n>=t/2?"chat":"notes";ve(e=>e===r?e:r)},[]),Ee=r.useMemo(()=>l.filter(e=>{try{const t=JSON.parse(e.content).tags||[];return t.includes("templates")&&!t.includes("trash")&&!t.includes("archive")}catch{return!1}}).map(e=>{const t=JSON.parse(e.content);return{title:t.title||"Untitled Template",text:t.text||"",color:t.color,emoji:e.emoji||"",tags:(t.tags||[]).filter(e=>"templates"!==e)}}),[l]),Te=r.useMemo(()=>l.filter(e=>B(e.content).includes("trash")).map(e=>e.id),[l]),Ne=r.useMemo(()=>U.filter(e=>Te.includes(e)),[U,Te]);r.useLayoutEffect(()=>{const e=()=>{var e;const t=re.current,n=document.getElementById("header-portal");ie(null!==(e=null===t||void 0===t?void 0:t.offsetWidth)&&void 0!==e?e:0),se(t&&n?t.getBoundingClientRect().left-n.getBoundingClientRect().left:0)};e();const t=new ResizeObserver(e);return re.current&&t.observe(re.current),window.addEventListener("resize",e),()=>{t.disconnect(),window.removeEventListener("resize",e)}},[e,le,ce,he]),r.useLayoutEffect(()=>{const e=()=>{var e;const t=V.current,n=document.getElementById("header-portal");Z(null!==(e=null===t||void 0===t?void 0:t.offsetWidth)&&void 0!==e?e:0),te(t&&n?t.getBoundingClientRect().left-n.getBoundingClientRect().left:0)};e();const t=new ResizeObserver(e);return V.current&&t.observe(V.current),window.addEventListener("resize",e),()=>{t.disconnect(),window.removeEventListener("resize",e)}},[e,le,ce,he]);const ze=r.useCallback(e=>{W(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},[]),De=r.useCallback(()=>{W(I.map(e=>e.id))},[I]),Oe=r.useCallback(()=>{W([])},[]),Me=r.useCallback(e=>{const t=l.find(t=>t.id===e);if(!t)return;de(!1),ve("notes"),window.requestAnimationFrame(()=>{var t;null===(t=document.querySelector(`[data-note-id="${e}"]`))||void 0===t||t.scrollIntoView({behavior:"smooth",block:"center"})});const n=B(t.content);if(n.includes(ne))return z(ne),void S("");const r=n.find(e=>O.includes(e));r&&(z(r),S(""))},[O,l,S,z]);r.useEffect(()=>{W(e=>e.filter(e=>l.some(t=>t.id===e)))},[l]);const Ie=r.useMemo(()=>l.filter(e=>U.includes(e.id)).map(e=>{try{const t=JSON.parse(e.content);return[`# ${t.title||"Untitled"}`,`Date: ${e.date}`,`Tags: ${(t.tags||[]).join(", ")}`,"",t.text||""].join("\n")}catch{return e.content}}).join("\n\n\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n"),[l,U]),Re=r.useMemo(()=>l.filter(e=>U.includes(e.id)).map(e=>{try{return JSON.parse(e.content).title||"Untitled"}catch{return"Untitled"}}),[l,U]),Pe=r.useCallback((e,t)=>{G.current={id:e,textarea:t}},[]),Le=r.useCallback((e,t)=>{const n=G.current;(null===n||void 0===n?void 0:n.id)===e&&n.textarea===t&&(G.current=null)},[]),_e=r.useCallback(()=>{const e=G.current;if(null!==e&&void 0!==e&&e.textarea.isConnected)return{entryId:e.id,value:e.textarea.value,textarea:e.textarea};const t=l.find(e=>e.id===U[0]);if(!t)return null;const n=Q(t.content,q);return{entryId:t.id,value:n.text||"",textarea:null}},[l,U]),Fe=r.useCallback(async(e,t)=>{if($e)throw new Error("Unlock note editing before using the AI assistant.");const n=l.find(t=>t.id===e);if(!n)throw new Error("The note selected for AI editing could not be found.");const r=q(n.content)?JSON.parse(n.content):{...Y,text:n.content},a=r&&"object"===typeof r?r:{...Y,text:n.content};await u(e,JSON.stringify({...a,text:t}))},[l,$e,u]),qe=function({userId:e,getNoteContext:t,onContentChange:n}){const[a,i]=(0,r.useState)(!1),[o,s]=(0,r.useState)(!1),[l,d]=(0,r.useState)(""),[c,p]=(0,r.useState)(""),[u,h]=(0,r.useState)(!1),[m,g]=(0,r.useState)(""),x=(0,r.useRef)({entryId:null,value:"",selectionStart:null,selectionEnd:null}),f=()=>{s(!1),d(""),p(""),g("")};return{aiLoading:a,assistantOpen:o,instruction:l,setInstruction:d,apiKeyInput:c,setApiKeyInput:p,requiresApiKey:u,changeApiKey:()=>{h(!0),p(""),g("")},error:m,openAssistant:async()=>{var n,r,a,i,o;const l=t(),c=null===l||void 0===l?void 0:l.textarea,u=null!==(n=null!==(r=null===c||void 0===c?void 0:c.value)&&void 0!==r?r:null===l||void 0===l?void 0:l.value)&&void 0!==n?n:"",m=null!==(a=null===c||void 0===c?void 0:c.selectionStart)&&void 0!==a?a:null,f=null!==(i=null===c||void 0===c?void 0:c.selectionEnd)&&void 0!==i?i:null;if(x.current={entryId:null!==(o=null===l||void 0===l?void 0:l.entryId)&&void 0!==o?o:null,value:u,selectionStart:m,selectionEnd:f},s(!0),d(""),p(""),g(""),!l)return h(!1),void g("Select a note or start editing a note to use the AI assistant.");if(!e)return h(!1),void g("Sign in to use the AI assistant.");try{const t=await(0,kn.U)(e);h(!t)}catch(v){console.error("Failed to load the OpenAI API key.",v),h(!0),g("Could not load the saved API key. Enter it again to continue.")}},closeAssistant:f,clearInstruction:()=>{d(""),g("")},submitInstruction:async()=>{if(a)return;const t=l.trim();if(!t)return void g("Enter an instruction for the note.");if(!e)return void g("Sign in to use the AI assistant.");const{entryId:r,value:o,selectionStart:s,selectionEnd:d}=x.current;if(r){i(!0),g("");try{let a;if(u){if(a=c.trim(),!a)return void g("Enter your OpenAI API key.");await(0,kn.b)(e,a),h(!1),p("")}else a=await(0,kn.U)(e);if(null!==s&&null!==d&&s!==d){const i=o.substring(s,d),l=await An(e,Oa,t,i,$n,a),c=o.substring(0,s)+l.output_text.trim()+o.substring(d);await n(r,c)}else{const i=await An(e,Oa,t,o,$n,a);await n(r,`${o}\n\n${i.output_text.trim()}`)}f()}catch(m){console.error("AI note request failed.",m),En(m)&&h(!0),g(zn(m))}finally{i(!1)}}else g("Select a note or start editing a note to use the AI assistant.")}}}({userId:null===o||void 0===o?void 0:o.uid,getNoteContext:_e,onContentChange:Fe});r.useEffect(()=>{c()},[c]);const He=()=>{window.scrollTo({top:0,behavior:"smooth"})},Be=async(e=U)=>{if($e||!e.length)return;const{idsToDeletePermanently:t,idsToMoveToTrash:n}=((e,t)=>{const n=new Set(t);return{idsToDeletePermanently:e.filter(e=>n.has(e)),idsToMoveToTrash:e.filter(e=>!n.has(e))}})(e,l.filter(e=>B(e.content).includes("trash")).map(e=>e.id));if(t.length){const e=`${t.length} selected ${1===t.length?"note":"notes"}`,r=`${n.length} selected ${1===n.length?"note":"notes"}`,a=n.length?`Move ${r} to Trash and permanently delete ${e} from Trash?`:`Permanently delete ${e} from Trash?`;if(!window.confirm(a))return}const r=l.filter(e=>n.includes(e.id)).map(e=>{const t=Q(e.content,q);return{...e,content:JSON.stringify({...t,tags:(n=t.tags,Array.from(new Set([...n.filter(e=>"archive"!==e),"trash"])))})};var n});await b(r,t)},Je=async(e=U)=>{if($e||!e.length)return;const t=l.filter(t=>e.includes(t.id)).map(e=>{const t=Q(e.content,q);return{...e,content:JSON.stringify({...t,tags:(n=t.tags,n.includes("archive")?n.filter(e=>"archive"!==e):[...n.filter(e=>"trash"!==e),"archive"])})};var n});await b(t)},Ke=u;return(0,d.jsx)(Ia,{children:(0,d.jsxs)(dr,{uid:o?o.uid:"",selectedNotesText:Ie,noteTitles:Re,clearSelectedNotes:Oe,entries:l,harnessStorage:C,children:[(0,d.jsxs)(we,{children:[(0,d.jsx)(k,{selectedTag:N,selectedDate:a,searchContent:A,fuzzySearchEnabled:E,onSearchChange:S,onToggleFuzzySearch:()=>T(e=>!e),onDateChange:e=>{i(e.target.value)},onAddNote:async function(){const e="all"!==N?[N]:[];await p({date:a,content:JSON.stringify({...Y,tags:e})}),He()},onCopyAllNotes:async()=>{const e=Ie.length>0?Ie:I.map(e=>{try{const t=JSON.parse(e.content);return[`# ${t.title||"Untitled"}`,`Date: ${e.date}`,`Tags: ${(t.tags||[]).join(", ")}`,"",t.text||""].join("\n")}catch{return e.content}}).join("\n\n\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n");await navigator.clipboard.writeText(e)},onSelectAll:De,onClearAll:Oe,onArchiveSelected:async()=>{try{await Je()}catch(e){console.error("Failed to archive selected notes.",e)}},onDeleteSelected:async()=>{try{await Be()}catch(e){console.error("Failed to delete selected notes.",e)}},onUndo:async()=>{try{await y()}catch(e){console.error("Failed to undo the last note change.",e)}},onRedo:async()=>{try{await w()}catch(e){console.error("Failed to redo the last note change.",e)}},canUndo:j,canRedo:$,noteAssistant:qe,selectedCount:U.length,explorerExpanded:e,setExplorerExpanded:t,panelWidth:X,toolbarOffset:ee,minimized:le,setMinimized:de,mobileActive:"notes"===fe,notesLocked:$e,onToggleNotesLock:()=>{if(!$e){const e=document.activeElement;e instanceof HTMLElement&&(e.isContentEditable||e instanceof HTMLTextAreaElement)&&e.blur()}Ce(e=>!e)}}),(0,d.jsx)(xa,{onClearAll:Oe,panelWidth:ae,toolbarOffset:oe,minimized:ce,setMinimized:pe,menuExpanded:he,setMenuExpanded:me,mobileActive:"chat"===fe})]}),(0,d.jsxs)(Ra,{onScroll:Se,children:[(0,d.jsxs)(Pa,{role:"region","aria-label":"Notes",children:[(0,d.jsx)(Ae,{systemTags:D,customTags:O,unpinnedTags:_,onToggleTagPin:async e=>{!$e&&F&&await H(_.includes(e)?_.filter(t=>t!==e):[..._,e])},selectedTag:N,setSelectedTag:z,explorerExpanded:e,setExplorerExpanded:t,minimized:le,setMinimized:de,selectedNoteIds:U,onRenameTag:async(e,t)=>{if(!$e){if(await g(e,t),_.includes(e)){const n=_.filter(t=>t!==e);n.includes(t)||n.push(t),await H(n)}N===e&&z(t)}},onDeleteTag:async e=>{$e||(await x(e),_.includes(e)&&await H(_.filter(t=>t!==e)),N===e&&z("all"))},onAddTagToSelected:async e=>{$e||await f(U,e)},onRemoveTagFromSelected:async e=>{$e||await v(U,e)},trashCount:Te.length,selectedTrashCount:Ne.length,onDeleteSelectedNotes:Be,onRestoreSelectedTrash:async()=>{$e||await v(Ne,"trash")},onRestoreAllTrash:async()=>{$e||await v(Te,"trash")},onEmptyTrash:async()=>{if($e||!Te.length)return;window.confirm(`Permanently delete all ${Te.length} note${1===Te.length?"":"s"} from Trash? You can undo this while the notes view is open.`)&&await b([],Te)},actionsLocked:$e,tagPreferencesLoading:!F}),(0,d.jsx)(Fa,{ref:V,minimized:le,otherMinimized:ce,children:!le&&(0,d.jsx)(vn,{entries:I,searchContent:A,fuzzySearchEnabled:E,pickerTags:M,updateEntryDate:async(e,t)=>{$e||await m(e,t)},onHoverCard:K,onChangeEntry:Ke,onChangeEmoji:async(e,t)=>{$e||await h(e,t)},onDuplicateNote:async e=>{if(!$e)try{const t=l.find(t=>t.id===e);if(!t)throw new Error("The note selected for duplication could not be found.");if(!await p({content:t.content,date:t.date,emoji:t.emoji}))throw new Error("The note could not be duplicated for the current user.")}catch(t){console.error("Failed to duplicate note.",t)}},onArchiveNote:async e=>{try{await Je([e])}catch(t){console.error("Failed to archive note.",t)}},onDeleteNote:async e=>{try{await Be([e])}catch(t){console.error("Failed to delete note.",t)}},selectedNoteIds:U,onToggleSelection:ze,templateOptions:Ee,notesLocked:$e,onEditorFocus:Pe,onEditorBlur:Le})})]}),(0,d.jsxs)(La,{role:"region","aria-label":"AI sessions",$minimized:ce,children:[(0,d.jsx)(_a,{ref:re,minimized:ce,otherMinimized:le,children:(0,d.jsx)(hr,{uid:(null===o||void 0===o?void 0:o.uid)||"",selectedNotesText:Ie,noteTitles:Re,notesCount:U.length,clearSelectedNotes:Oe,onShowArtifactNote:Me})}),(0,d.jsx)(wa,{minimized:ce,setMinimized:pe,menuExpanded:he,setMenuExpanded:me})]})]})]})})},Ia=a.Ay.div`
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
`,Ra=a.Ay.div`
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
`,Pa=a.Ay.div`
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
`,La=a.Ay.div`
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
`,_a=a.Ay.div`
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
`,Fa=a.Ay.div`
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
//# sourceMappingURL=dashboard.e95b62f2.chunk.js.map