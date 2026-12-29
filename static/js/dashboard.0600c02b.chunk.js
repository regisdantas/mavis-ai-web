"use strict";(Array.isArray(globalThis.webpackChunkmavis_ai_web)?globalThis.webpackChunkmavis_ai_web:globalThis.webpackChunkmavis_ai_web=[]).push([[945],{3628(e,t,n){n.r(t),n.d(t,{default:()=>ia});var r=n(5043),i=n(2816),a=n(1009),o=n(4960),s=n(7149),l=n(7950),d=n(579);const c=({instruction:e,setInstruction:t,apiKeyInput:n,setApiKeyInput:r,requiresApiKey:i,onChangeApiKey:o,error:s,loading:c,onClear:k,onSend:j,onClose:$,dropdownRef:S})=>(0,l.createPortal)((0,d.jsxs)(p,{ref:S,role:"dialog","aria-label":"AI assistant",onMouseDown:e=>e.stopPropagation(),children:[(0,d.jsxs)(u,{children:[(0,d.jsx)(h,{children:"AI assistant"}),(0,d.jsx)(m,{type:"button","data-keepeditor":"true","aria-label":"Close AI assistant",onClick:$,children:(0,d.jsx)(a.yGN,{})})]}),i&&(0,d.jsx)(g,{type:"password","data-keepeditor":"true",autoComplete:"off",placeholder:"OpenAI API key","aria-label":"OpenAI API key",value:n,onChange:e=>r(e.target.value)}),!i&&(0,d.jsx)(v,{type:"button","data-keepeditor":"true",onClick:o,children:"Change API key"}),(0,d.jsx)(x,{"data-keepeditor":"true",autoFocus:!0,rows:5,placeholder:"What should I change? For example: fix grammar, summarize, or rewrite professionally.","aria-label":"AI instruction",value:e,onChange:e=>t(e.target.value),onKeyDown:e=>{if("Escape"===e.key)return void $();const t="function"===typeof window.matchMedia?window.matchMedia("(max-width: 768px)").matches:window.innerWidth<=768;"Enter"!==e.key||t||e.ctrlKey||e.shiftKey||(e.preventDefault(),j())}}),s&&(0,d.jsx)(f,{role:"alert",children:s}),(0,d.jsxs)(b,{children:[(0,d.jsx)(y,{type:"button","data-keepeditor":"true",onClick:k,disabled:c,children:"Clear"}),(0,d.jsxs)(w,{type:"button","data-keepeditor":"true",onClick:j,disabled:c||!e.trim(),children:[(0,d.jsx)(a.kGk,{}),c?"Sending...":"Send"]})]})]}),document.body),p=i.Ay.div`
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
`,u=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,h=i.Ay.h2`
  margin: 0;
  color: var(--mavis-text);
  font-size: 16px;
  font-weight: 600;
`,m=i.Ay.button`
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
`,g=i.Ay.input`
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
`,x=i.Ay.textarea`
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
`,f=i.Ay.p`
  margin: 0;
  color: var(--mavis-danger-text);
  font-size: 13px;
`,v=i.Ay.button`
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
`,b=i.Ay.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`,y=i.Ay.button`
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
`,w=i.Ay.button`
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
`,k=({selectedTag:e,selectedDate:t,searchContent:n,fuzzySearchEnabled:i,onSearchChange:l,onToggleFuzzySearch:p,onDateChange:u,onAddNote:h,onCopyAllNotes:m,onSelectAll:g,onClearAll:x,onArchiveSelected:f,onDeleteSelected:v,onUndo:b,onRedo:y,canUndo:w,canRedo:k,noteAssistant:D,selectedCount:L,explorerExpanded:_,setExplorerExpanded:F,panelWidth:q,toolbarOffset:H,minimized:B,setMinimized:J,mobileActive:K,notesLocked:W,onToggleNotesLock:U})=>{const G=""!==n.trim(),[Y,X]=r.useState(!1),V=Y||G,Z=r.useRef(null),Q=r.useRef(null),ee=r.useRef(null),te=r.useRef(null);r.useEffect(()=>{if(!V)return;const e=e=>{var t;const n=e.target;n instanceof Node&&null!==(t=Z.current)&&void 0!==t&&t.contains(n)||G||X(!1)};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[V,G]),r.useEffect(()=>{var e;Y&&(null===(e=Q.current)||void 0===e||e.focus())},[Y]),r.useEffect(()=>{K||X(!1)},[K]),r.useEffect(()=>{if(!D.assistantOpen)return;const e=e=>{var t,n;const r=e.target;r instanceof Node&&(null!==(t=ee.current)&&void 0!==t&&t.contains(r)||null!==(n=te.current)&&void 0!==n&&n.contains(r))||D.closeAssistant()};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[D]);const ne=L>0?x:g,re=""===n.trim()?e.charAt(0).toUpperCase()+e.slice(1):"Search";return(0,d.jsxs)(j,{role:"toolbar","aria-label":`${re} notes tools`,title:`${re} notes`,toolbarOffset:H,barWidth:q,minimized:B,mobileActive:K,children:[(0,d.jsxs)(E,{$searchExpanded:V,children:[!B&&(0,d.jsx)(R,{type:"button",title:"Minimize notes panel","aria-label":"Minimize notes panel",onClick:()=>J(!0),children:(0,d.jsx)(a.prK,{})}),!B&&(0,d.jsx)(T,{children:re})]}),(0,d.jsx)(z,{children:(0,d.jsxs)(N,{$minimized:B,"data-search-expanded":V,children:[(0,d.jsx)(P,{type:"button",title:_?"Collapse notes menu":"Expand notes menu","aria-label":_?"Collapse notes menu":"Expand notes menu","data-sidebar-toggle":"notes",onClick:()=>F(!_),children:(0,d.jsx)(a.ND1,{})}),(0,d.jsxs)($,{ref:Z,$searchExpanded:V,children:[(0,d.jsx)(S,{$searchExpanded:V,type:"button","aria-label":"Open search","aria-expanded":V,tabIndex:V?-1:0,onClick:()=>X(!0),children:(0,d.jsx)(a.CKj,{})}),(0,d.jsx)("input",{ref:Q,"aria-hidden":!V,tabIndex:V?0:-1,placeholder:"Search",value:n,onChange:e=>l(e.target.value),onKeyDown:e=>{if("Escape"===e.key)return e.preventDefault(),e.currentTarget.blur(),void X(!1);"Enter"===e.key&&(e.preventDefault(),e.currentTarget.blur(),G||X(!1))}}),(0,d.jsx)(A,{$searchExpanded:V,$active:i,type:"button","aria-label":i?"Disable fuzzy search":"Enable fuzzy search","aria-pressed":i,title:i?"Disable fuzzy search":"Enable fuzzy search",tabIndex:V?0:-1,onClick:p,children:(0,d.jsx)(a.FrA,{})}),(0,d.jsx)(C,{$searchExpanded:V,type:"button","aria-label":"Clear search",title:"Clear search",tabIndex:V?0:-1,disabled:!n,onClick:()=>{l(""),X(!1)},children:(0,d.jsx)(s.rOP,{})})]}),(0,d.jsx)(I,{type:"button",$active:W,title:W?"Unlock note editing":"Lock note editing","aria-label":W?"Unlock note editing":"Lock note editing","aria-pressed":W,onClick:U,children:W?(0,d.jsx)(a.F5$,{}):(0,d.jsx)(a.K4k,{})}),(0,d.jsx)(M,{type:"button",$tone:"add",title:"Add note","aria-label":"Add note",onClick:h,children:(0,d.jsx)(o.n4h,{})}),(0,d.jsx)(M,{ref:ee,type:"button",$tone:"ai",title:"AI assistant","aria-label":"AI assistant","aria-expanded":D.assistantOpen,disabled:W,onMouseDown:e=>e.preventDefault(),onClick:()=>{D.assistantOpen?D.closeAssistant():D.openAssistant()},children:(0,d.jsx)(a.Ojn,{})}),(0,d.jsx)(M,{type:"button",$tone:"copy",title:"Copy selected or visible notes","aria-label":"Copy selected or visible notes",onClick:m,children:(0,d.jsx)(a.nxz,{})}),(0,d.jsx)(M,{type:"button",$tone:"redo",title:"Redo last note change","aria-label":"Redo last note change",disabled:W||!k,onClick:y,children:(0,d.jsx)(a.VI6,{})}),(0,d.jsx)(M,{type:"button",$tone:"undo",title:"Undo last note change","aria-label":"Undo last note change",disabled:W||!w,onClick:b,children:(0,d.jsx)(a.cO3,{})}),(0,d.jsx)(O,{"aria-hidden":"true"}),(0,d.jsx)(M,{type:"button",$selected:L>0,$tone:"select",title:L>0?"Deselect all notes":"Select all visible notes","aria-label":L>0?"Deselect all notes":"Select all visible notes","aria-pressed":L>0,onClick:ne,children:L>0?(0,d.jsx)(a.TG1,{}):(0,d.jsx)(a.NLe,{})}),(0,d.jsx)(M,{type:"button",$tone:"archive",title:"Archive selected notes","aria-label":"Archive selected notes",disabled:W||0===L,onClick:f,children:(0,d.jsx)(a.OZ2,{})}),(0,d.jsx)(M,{type:"button",$tone:"trash",$rightSpace:!0,title:"Delete selected notes","aria-label":"Delete selected notes",disabled:W||0===L,onClick:v,children:(0,d.jsx)(a.IXo,{})})]})}),D.assistantOpen&&(0,d.jsx)(c,{instruction:D.instruction,setInstruction:D.setInstruction,apiKeyInput:D.apiKeyInput,setApiKeyInput:D.setApiKeyInput,requiresApiKey:D.requiresApiKey,onChangeApiKey:D.changeApiKey,error:D.error,loading:D.aiLoading,onClear:D.clearInstruction,onSend:()=>{D.submitInstruction()},onClose:D.closeAssistant,dropdownRef:te})]})},j=i.Ay.div`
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
`,$=i.Ay.div`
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
`,S=i.Ay.button`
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
`,C=i.Ay.button`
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
`,A=i.Ay.button`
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
`,E=i.Ay.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  height: 30px;
  white-space: nowrap;

  @media (max-width: 768px) {
    display: ${({$searchExpanded:e})=>e?"none":"flex"};
  }
`,T=i.Ay.div`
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
`,z=i.Ay.div`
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
`,N=i.Ay.div`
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
`,D=(e,t,n=!1,r)=>{const i=(null===r||void 0===r?void 0:r.brand)||"#5b4bd8",a=(null===r||void 0===r?void 0:r.brandStrong)||"#4c3bc8",o=(null===r||void 0===r?void 0:r.brandBlue)||"#7185e8",s=(null===r||void 0===r?void 0:r.danger)||"#dc2626",l=(null===r||void 0===r?void 0:r.textMuted)||"#716d86",d=(null===r||void 0===r?void 0:r.textSecondary)||"#4b4960";return"undo"===e?n?"#fecaca":s:"redo"===e?n?"#bfdbfe":o:"archive"===e?n?"#c4b5fd":i:"trash"===e?n?"#fecaca":s:"ai"===e||"add"===e?n?"#c4b5fd":i:"search"===e?n?"#bfdbfe":i:"copy"===e?n?"#e2ddf5":l:"select"===e?t?n?"#c4b5fd":a:n?"#bfdbfe":i:n?"#fff":d},M=i.Ay.button`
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
`,O=i.Ay.span`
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
`,I=i.Ay.button`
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
`,R=(i.Ay.div`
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
`),P=i.Ay.button`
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
`;var L=n(2815),_=n(4966),F=n(2127);const q=e=>{try{JSON.parse(e)}catch(t){return!1}return!0},H=e=>{const t=e.split("-");return 3!==t.length?e:`${t[2]}/${t[1]}/${t[0]}`},B=e=>{if(!q(e))return[];const t=JSON.parse(e);return Array.from(new Set(t.tags||[]))},J=/[\p{L}\p{N}]+/gu,K=e=>Array.from(e.matchAll(J),e=>{var t;return{value:e[0],index:null!==(t=e.index)&&void 0!==t?t:0}}),W=e=>{if(!q(e))return e;const t=JSON.parse(e);if("object"!==typeof(n=t)||null===n||Array.isArray(n))return e;var n;return["string"===typeof t.title?t.title:"","string"===typeof t.text?t.text:"",Array.isArray(t.tags)?t.tags.filter(e=>"string"===typeof e).join(" "):""].filter(Boolean).join("\n")},U=(e,t)=>{if(t.includes(e))return!0;if(e.length<3)return!1;if(((e,t)=>{let n=0;for(const r of t)if(r===e[n]&&(n+=1,n===e.length))return!0;return 0===e.length})(e,t))return!0;return((e,t,n)=>{if(Math.abs(e.length-t.length)>n)return!1;let r=Array.from({length:t.length+1},(e,t)=>t);for(let i=1;i<=e.length;i+=1){const n=[i];for(let a=1;a<=t.length;a+=1){const o=e[i-1]===t[a-1]?0:1;n[a]=Math.min(n[a-1]+1,r[a]+1,r[a-1]+o)}r=n}return r[t.length]<=n})(e,t,e.length>=8?2:1)},G=(e,t,n=!1)=>{const r=t.trim();if(!r)return[];const i=((e,t)=>{const n=e.toLowerCase(),r=t.toLowerCase(),i=[];let a=0;for(;a<n.length;){const e=n.indexOf(r,a);if(e<0)break;i.push({start:e,end:e+r.length}),a=e+r.length}return i})(e,r);if(i.length>0||!n)return i;const a=K(r).map(e=>e.value.toLowerCase()),o=K(e),s=[];return a.forEach(e=>{o.forEach(t=>{const n=t.value.toLowerCase();if(!U(e,n))return;const r=n.indexOf(e);r>=0?s.push({start:t.index+r,end:t.index+r+e.length}):s.push({start:t.index,end:t.index+t.value.length})})}),(e=>[...e].sort((e,t)=>e.start-t.start||e.end-t.end).reduce((e,t)=>{const n=e[e.length-1];return n&&t.start<=n.end?n.end=Math.max(n.end,t.end):e.push({...t}),e},[]))(s)},Y={title:"",type:"record",tags:[],text:"",color:"#fff",pinned:!1,collapsed:!1},X=["#F8F9FA","#CED4DA","#FFF4B5","#FFDCC8","#FFCDD2","#FADCE6","#DCCCFB","#BBDEFB","#C8E6C9","#B2DFDB","#F3E5C8","#D7CCC8"],V={"#fff":"#242338","#ffffff":"#242338","#f8f9fa":"#2b2d3b","#ced4da":"#343b4b","#fff4b5":"#4a3e1a","#ffdcc8":"#4b3027","#ffcdd2":"#4b2831","#fadce6":"#472b38","#dcccfb":"#362c4c","#bbdefb":"#243849","#c8e6c9":"#273c2c","#b2dfdb":"#243c3b","#f3e5c8":"#463b2b","#d7ccc8":"#3c302d"},Z=(e,t)=>{if(!t)return e;const n=e.trim().toLowerCase();return V[n]||(e=>{const t=/^#([a-f\d]{3}|[a-f\d]{6})$/i.exec(e);if(!t)return"#292739";const n=t[1];return`#${(3===n.length?Array.from(n,e=>parseInt(`${e}${e}`,16)):(n.match(/.{2}/g)||[]).map(e=>parseInt(e,16))).map(e=>Math.round(.3*e).toString(16).padStart(2,"0")).join("")}`})(n)},Q=(e,t)=>{const n=t(e)?JSON.parse(e):{...Y,text:e};return n&&"object"===typeof n&&delete n.locked,{...Y,...n,tags:Array.from(new Set([...n.tags||[]]))}},ee="ai-instructions",te="ai-skills",ne="artifacts",re=e=>e===ee||"prompts"===e,ie=e=>e===te,ae=e=>e.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"skill",oe=(e,t)=>{const n=t.trim().replace(/^\//,"").toLowerCase();return e.find(e=>e.slug===n)||e.find(e=>e.slug.toLowerCase()===n)||e.find(e=>ae(e.title)===n||e.title.toLowerCase()===n)||null},se=e=>`AI-${e}`,le=e=>"string"===typeof e&&e.startsWith("AI-"),de=e=>{if("string"===typeof e.content)try{return JSON.parse(e.content)}catch{return null}return{title:e.title,text:e.text,tags:e.tags,skillSlug:e.skillSlug,description:e.description}},ce=e=>{const t=new Set;return e.flatMap(e=>{var n,r;const i=de(e);if(!i||!(i.tags||[]).some(ie))return[];const a=(null===(n=i.title)||void 0===n?void 0:n.trim())||"Untitled skill",o=i.skillSlug&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i.skillSlug)?i.skillSlug:ae(a);let s=o,l=2;for(;t.has(s);)s=`${o}-${l}`,l+=1;t.add(s);const d=i.text||"",c=d.split(/\r?\n/).map(e=>e.replace(/^#+\s*/,"").trim()).find(Boolean);return[{id:e.id,slug:s,title:a,description:(null===(r=i.description)||void 0===r?void 0:r.trim())||(c||"").slice(0,180),instruction:d}]})},pe=e=>re(e)?"AI Instructions":ie(e)?"AI Skills":e.replace(/\b\w/g,e=>e.toUpperCase());function ue(e){const[t,n]=r.useState(""),[i,o]=r.useState(!1),[s,l]=r.useState("favorite"),d=r.useMemo(()=>[{name:"all",icon:a.Vap,system:!0,position:"top"},{name:"favorite",icon:a.usP,system:!0,position:"top"},{name:"journal",icon:F.Fsq,system:!0,position:"top"},{name:"templates",icon:a.MRc,system:!0,position:"top"},{name:ee,icon:_.vTI,system:!0,position:"top"},{name:te,icon:a.FrA,system:!0,position:"top"},{name:ne,icon:a.jH2,system:!0,position:"top"},{name:"other",icon:L.uoj,system:!0,position:"top"},{name:"archive",icon:a.OZ2,system:!0,position:"bottom"},{name:"trash",icon:a.IXo,system:!0,position:"bottom"}],[]),c=r.useMemo(()=>d.map(e=>e.name),[d]),p=r.useMemo(()=>Array.from(new Set(e.flatMap(e=>B(e.content)))).filter(e=>!c.includes(e)&&!le(e)&&!re(e)&&!ie(e)).sort(),[e,c]),u=r.useMemo(()=>Array.from(new Set(["journal","templates",ee,...p])).sort(),[p]),h=r.useCallback(e=>{const n=B(e.content),r=n.includes("trash"),a=n.includes("archive"),o=n.includes("templates"),l=n.some(re),d=n.some(ie),c=n.includes(ne);return""!==t.trim()?((e,t,n=!1)=>{const r=t.trim().toLowerCase();if(!r)return!0;if(e.toLowerCase().includes(r))return!0;if(!n)return!1;const i=K(r).map(e=>e.value),a=K(e).map(e=>e.value.toLowerCase());return i.length>0&&i.every(e=>a.some(t=>U(e,t)))})(W(e.content),t,i):"all"===s?!r&&!a:"favorite"===s?n.includes("favorite")&&!r&&!a:"journal"===s?n.includes("journal")&&!o&&!r&&!a:"templates"===s?o&&!r&&!a:s===ee?l&&!r&&!a:s===te?d&&!r&&!a:s===ne?c&&!r&&!a:"other"===s?!r&&!a&&!o&&!l&&!d&&!c&&!n.includes("journal"):"archive"===s?a&&!r:"trash"===s?r:n.includes(s)&&!r&&!a&&!o&&!l&&!d&&!c},[i,t,s]),m=r.useMemo(()=>e.filter(h),[e,h]);return{searchContent:t,setSearchContent:n,fuzzySearchEnabled:i,setFuzzySearchEnabled:o,selectedTag:s,setSelectedTag:l,systemTags:d,availableTags:p,pickerTags:u,visibleEntries:m,isEntryVisible:h}}var he=n(8222),me=n.n(he),ge=n(8046),xe=n(1286);const fe=e=>[...e].sort((e,t)=>e.date>t.date?-1:e.date<t.date?1:e.createdAt>t.createdAt?-1:e.createdAt<t.createdAt?1:0),ve=e=>{const t=(0,ge.H9)(xe.OO,"users",e);return(0,ge.rJ)(t,"entries")};function be(e){const[t,n]=r.useState([]),i=r.useRef(t),a=r.useRef([]),o=r.useRef([]),[,s]=r.useState(0),l=r.useRef(Promise.resolve()),d=r.useRef(e);r.useEffect(()=>{d.current!==e&&(d.current=e,i.current=[],n([]),a.current=[],o.current=[],s(e=>e+1))},[e]);const c=r.useCallback((t,n)=>{if(!e)return Promise.resolve();const r=l.current.then(async()=>{const r=new Map(n.map(e=>[e.id,e]));await Promise.all(t.map(async t=>{const n=r.get(t),i=await(async(e,t)=>{const n=ve(e);return(await(0,ge.GG)((0,ge.P)(n,(0,ge._M)("id","==",t)))).docs})(e,t);n?i.length?await Promise.all(i.map(t=>(0,ge.BN)((0,ge.H9)(xe.OO,`users/${e}/entries/${t.id}`),n))):await(0,ge.gS)(ve(e),n):await Promise.all(i.map(t=>(0,ge.kd)((0,ge.H9)(xe.OO,`users/${e}/entries/${t.id}`))))}))});return l.current=r.catch(()=>{}),r},[e]),p=r.useCallback(async(t,r=[],l=!0)=>{if(!e)return;const d=Array.from(new Set([...t.map(e=>e.id),...r]));if(!d.length)return;const p=new Set(d),u=i.current.filter(e=>p.has(e.id)),h=new Map(t.filter(e=>p.has(e.id)).map(e=>[e.id,e])),m=Array.from(h.values());if(u.length===m.length&&u.every(e=>{const t=h.get(e.id);return void 0!==t&&e.uid===t.uid&&e.content===t.content&&e.emoji===t.emoji&&e.date===t.date&&e.createdAt===t.createdAt}))return;const g=fe([...i.current.filter(e=>!p.has(e.id)),...m]);i.current=g,n(g),l&&(a.current.push({ids:d,before:u,after:m}),o.current=[],s(e=>e+1)),await c(d,m)},[c,e]),u=r.useCallback(async()=>{if(!e)return;const t=ve(e),r=(await(0,ge.GG)(t)).docs.map(e=>{const t=e.data();return{...t,createdAt:t.createdAt||t.date}}),a=fe(r);i.current=a,n(a)},[e]),h=r.useCallback(async({content:t,date:n,emoji:r})=>{if(!e)return null;const i={uid:e,id:me()(),content:t,date:n,...void 0===r?{}:{emoji:r},createdAt:(new Date).toISOString()};return await p([i]),i},[p,e]),m=r.useCallback(async(t,n)=>{if(!e)return;const r=i.current.find(e=>e.id===t);r&&await p([{...r,content:n}])},[p,e]),g=r.useCallback(async(t,n)=>{if(!e)return;const r=i.current.find(e=>e.id===t);r&&await p([{...r,emoji:n}])},[p,e]),x=r.useCallback(async t=>{e&&i.current.some(e=>e.id===t.id)&&await p([t])},[p,e]),f=r.useCallback(async(e,t)=>{const n=i.current.filter(t=>{try{return(JSON.parse(t.content).tags||[]).includes(e)}catch{return!1}}).map(n=>{const r=JSON.parse(n.content);return{...n,content:JSON.stringify({...r,tags:(r.tags||[]).map(n=>n===e?t:n)})}});await p(n)},[p]),v=r.useCallback(async e=>{const t=i.current.filter(t=>{try{return(JSON.parse(t.content).tags||[]).includes(e)}catch{return!1}}).map(t=>{const n=JSON.parse(t.content);return{...t,content:JSON.stringify({...n,tags:(n.tags||[]).filter(t=>t!==e)})}});await p(t)},[p]),b=r.useCallback(async(e,t)=>{const n=i.current.filter(t=>e.includes(t.id)).map(e=>{const n=JSON.parse(e.content);return{...e,content:JSON.stringify({...n,tags:Array.from(new Set([...n.tags||[],t]))})}});await p(n)},[p]),y=r.useCallback(async(e,t)=>{const n=i.current.filter(t=>e.includes(t.id)).map(e=>{const n=JSON.parse(e.content);return{...e,content:JSON.stringify({...n,tags:(n.tags||[]).filter(e=>e!==t)})}});await p(n)},[p]),w=r.useCallback(async(t,n)=>{if(!e)return;const r=i.current.find(e=>e.id===t);r&&await p([{...r,date:n}])},[p,e]),k=r.useCallback(async t=>{e&&await p([],[t])},[p,e]),j=r.useCallback(async()=>{const e=a.current.pop();if(!e)return;o.current.push(e),s(e=>e+1);const t=e.ids.filter(t=>!e.before.some(e=>e.id===t));await p(e.before,t,!1)},[p]),$=r.useCallback(async()=>{const e=o.current.pop();if(!e)return;a.current.push(e),s(e=>e+1);const t=e.ids.filter(t=>!e.after.some(e=>e.id===t));await p(e.after,t,!1)},[p]),S=a.current.length>0,C=o.current.length>0;return{entries:t,fetchEntries:u,addEntry:h,updateEntry:m,updateEntryEmoji:g,replaceEntry:x,deleteEntry:k,updateEntryDate:w,renameTag:f,deleteTag:v,addTagToEntries:b,removeTagFromEntries:y,applyEntries:p,undoLastChange:j,redoLastChange:$,canUndo:S,canRedo:C}}var ye=n(6625);const we=({children:e})=>{const t=document.getElementById("header-portal");return t?(0,l.createPortal)(e,t):null};async function ke(e,t){await(0,ge.BN)((0,ge.H9)(xe.OO,"users",e,"settings","tagPins"),{unpinnedTags:Array.from(new Set(t))})}var je=n(5561),$e=n(7246),Se=n(5263);const Ce=44,Ae=200,Ee=180,Te=360,ze=.28,Ne=.72,De="mavis.panelLayout.explorerWidth",Me="mavis.panelLayout.notesShare",Oe=(e,t,n)=>Math.min(n,Math.max(t,e)),Ie=(e,t,n,r)=>{if("undefined"===typeof window)return t;try{const i=window.localStorage.getItem(e);if(null===i)return t;const a=Number(i);return Number.isFinite(a)?Oe(a,n,r):t}catch{return t}},Re=(e,t)=>{if("undefined"!==typeof window)try{window.localStorage.setItem(e,String(t))}catch{}},Pe=({systemTags:e,customTags:t,unpinnedTags:n,onToggleTagPin:i,selectedTag:o,setSelectedTag:s,explorerExpanded:c,setExplorerExpanded:p,minimized:u,setMinimized:h,selectedNoteIds:m,onRenameTag:g,onDeleteTag:x,onAddTagToSelected:f,onRemoveTagFromSelected:v,trashCount:b,selectedTrashCount:y,onDeleteSelectedNotes:w,onRestoreSelectedTrash:k,onRestoreAllTrash:j,onEmptyTrash:$,actionsLocked:S=!1,tagPreferencesLoading:C=!1,sidebarWidth:A,onSidebarWidthChange:E})=>{const[T,z]=r.useState(null),[N,D]=r.useState(null),[M,O]=r.useState(""),[I,R]=r.useState(()=>Ie(De,Ae,Ee,Te)),P=null!==A&&void 0!==A?A:I,[L,_]=r.useState(!1),F=r.useRef(null),q=r.useCallback(e=>{E?E(e):(R(e),Re(De,e))},[E]),[H,B]=r.useState(null),J=r.useRef(null),K=r.useRef(null),W=r.useRef(null),U=r.useRef(null),G=r.useCallback(()=>{z(null),D(null)},[]);r.useEffect(()=>{if(!L)return;const e=F.current;if(!e)return;const t=document.body.style.cursor,n=document.body.style.userSelect;document.body.style.cursor="col-resize",document.body.style.userSelect="none";const r=t=>{q(Oe(e.startWidth+(t.clientX-e.startX),Ee,Te))},i=()=>{F.current=null,_(!1)};return window.addEventListener("pointermove",r),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),()=>{document.body.style.cursor=t,document.body.style.userSelect=n,window.removeEventListener("pointermove",r),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i)}},[L,q]),r.useEffect(()=>{const e=e=>{var t;const n=e.target;!(K.current&&n instanceof Node)||K.current.contains(n)||null!==(t=U.current)&&void 0!==t&&t.contains(n)||G()};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[G]);const Y=r.useCallback(()=>{var e,t;const n=W.current;if(!n)return void B(null);const r=n.getBoundingClientRect(),i=null!==(e=null===(t=U.current)||void 0===t?void 0:t.offsetHeight)&&void 0!==e?e:0,a=r.bottom+i<=window.innerHeight||r.top<i?r.bottom:r.top-i;B({top:a,right:Math.max(window.innerWidth-r.right,0)})},[]);r.useLayoutEffect(()=>{if(T)return Y(),window.addEventListener("resize",Y),window.addEventListener("scroll",Y,!0),()=>{window.removeEventListener("resize",Y),window.removeEventListener("scroll",Y,!0)};B(null)},[T,Y]);const X=e=>{var t,n;return(0,l.createPortal)((0,d.jsx)(Ye,{ref:U,style:{top:null!==(t=null===H||void 0===H?void 0:H.top)&&void 0!==t?t:0,right:null!==(n=null===H||void 0===H?void 0:H.right)&&void 0!==n?n:0,visibility:H?"visible":"hidden"},children:e}),document.body)};r.useEffect(()=>{S&&G()},[S,G]);const V=()=>{window.innerWidth<=768&&p(!1)},Z=e=>{s(e),V()};r.useEffect(()=>{const e=e=>{var t,n;if(window.innerWidth>768||!c)return;const r=e.target;!(r instanceof Node)||null!==(t=J.current)&&void 0!==t&&t.contains(r)||null!==(n=U.current)&&void 0!==n&&n.contains(r)||r instanceof Element&&r.closest('[data-sidebar-toggle="notes"]')||p(!1)};return document.addEventListener("click",e),()=>document.removeEventListener("click",e)},[c,p]);const Q=async e=>{try{await e(),z(null),V()}catch(t){console.error("Failed to complete tag menu action.",t)}},ee=e=>{const t=e.icon,n="all"!==e.name&&"other"!==e.name,r="trash"===e.name,i=o===e.name;return(0,d.jsxs)(qe,{ref:T===e.name?K:null,$active:T===e.name,children:[(0,d.jsxs)(Ke,{expanded:c,selected:i,$selected:i,title:e.name,onClick:()=>Z(e.name),children:[(0,d.jsx)(t,{}),c&&(0,d.jsx)("span",{children:pe(e.name)})]}),c&&n&&(0,d.jsxs)(We,{children:[(0,d.jsx)(Ge,{ref:T===e.name?W:null,type:"button",disabled:S,"aria-label":`Manage ${e.name} tag`,title:`Manage ${pe(e.name)} tag`,onClick:t=>{t.stopPropagation(),z(T===e.name?null:e.name)},children:(0,d.jsx)(a.ZZB,{})}),T===e.name&&X(r?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Xe,{type:"button",disabled:!m.length,onClick:()=>{Q(w)},children:"Delete Selected"}),(0,d.jsx)(Xe,{type:"button",disabled:0===y,onClick:()=>{Q(k)},children:"Restore Selected"}),(0,d.jsx)(Xe,{type:"button",disabled:0===b,onClick:()=>{Q(j)},children:"Restore All"}),(0,d.jsx)(Xe,{type:"button",disabled:0===b,onClick:()=>{Q($)},children:"Empty Bin"})]}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Xe,{type:"button",disabled:!m.length,onClick:()=>{Q(()=>f(e.name))},children:"Add Selected"}),(0,d.jsx)(Xe,{type:"button",disabled:!m.length,onClick:()=>{Q(()=>v(e.name))},children:"Remove Selected"})]}))]})]},e.name)},te=e=>{const t=!n.includes(e),r=o===e;return(0,d.jsxs)(qe,{ref:T===e?K:null,$active:T===e,children:[(0,d.jsxs)(Ke,{expanded:c,selected:r,$selected:r,title:pe(e),onClick:()=>Z(e),children:[(0,d.jsx)(a.UDU,{}),N===e?(0,d.jsx)(Ve,{autoFocus:!0,value:M,onClick:e=>e.stopPropagation(),onChange:e=>{e.currentTarget.setCustomValidity(""),O(e.target.value)},onKeyDown:t=>{if("Enter"===t.key){const n=M.trim();if(!n)return t.currentTarget.setCustomValidity("A tag name is required."),void t.currentTarget.reportValidity();Q(async()=>{await g(e,n),D(null)})}"Escape"===t.key&&G()}}):c&&(0,d.jsx)("span",{children:pe(e)})]}),c&&(0,d.jsxs)(We,{children:[(0,d.jsx)(Ge,{ref:T===e?W:null,type:"button",disabled:S,"aria-label":`Manage ${e} tag`,title:`Manage ${pe(e)} tag`,onClick:t=>{t.stopPropagation(),z(T===e?null:e)},children:(0,d.jsx)(a.ZZB,{})}),T===e&&X((0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Xe,{type:"button",disabled:S||C,onClick:()=>{Q(()=>i(e))},children:t?"Unpin":"Pin"}),(0,d.jsx)(Xe,{type:"button",onClick:()=>{D(e),O(e)},children:"Rename"}),(0,d.jsx)(Xe,{type:"button",onClick:()=>{Q(()=>x(e))},children:"Delete"}),(0,d.jsx)(Xe,{type:"button",disabled:!m.length,onClick:()=>{Q(()=>f(e))},children:"Add Selected"}),(0,d.jsx)(Xe,{type:"button",disabled:!m.length,onClick:()=>{Q(()=>v(e))},children:"Remove Selected"})]}))]})]},e)},ne=t.filter(e=>!n.includes(e)),re=t.filter(e=>n.includes(e));return(0,d.jsxs)(Le,{ref:J,expanded:c,$expandedWidth:P,children:[(0,d.jsx)(_e,{role:"separator","aria-label":"Resize explorer sidebar","aria-orientation":"vertical","aria-valuemin":Ee,"aria-valuemax":Te,"aria-valuenow":Math.round(P),tabIndex:c?0:-1,$dragging:L,$visible:c,onPointerDown:e=>{window.innerWidth<=768||!c||(e.preventDefault(),e.stopPropagation(),F.current={startX:e.clientX,startWidth:P},_(!0))},onKeyDown:e=>{const t="ArrowRight"===e.key?16:"ArrowLeft"===e.key?-16:0;t&&(e.preventDefault(),q(Oe(P+t,Ee,Te)))}}),(0,d.jsxs)(He,{expanded:c,title:c?"Collapse notes explorer":"Menu",onClick:()=>p(!c),children:[(0,d.jsx)(a.ND1,{}),c&&(0,d.jsx)("span",{children:"Explorer"})]}),u&&(0,d.jsxs)(Ue,{expanded:c,title:"Expand Notes Explorer",onClick:()=>h(!u),children:[(0,d.jsx)(Se.$ZN,{}),c&&(0,d.jsx)("span",{children:"Expand Notes Explorer"})]}),c&&(0,d.jsx)(Be,{children:"Locations"}),e.filter(e=>"top"===e.position).map(ee),ne.length>0&&c&&(0,d.jsx)(Be,{children:"Pinned Tags"}),ne.length>0&&(0,d.jsx)(Je,{$expanded:c,children:ne.map(te)}),e.filter(e=>"bottom"===e.position).map(ee),re.length>0&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(Fe,{role:"separator"}),c&&(0,d.jsx)(Be,{children:"Tags"}),(0,d.jsx)(Je,{$expanded:c,children:re.map(te)})]})]})},Le=i.Ay.div`
  position: relative;
  width: ${e=>e.expanded?`${e.$expandedWidth}px`:`${Ce}px`};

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
`,_e=i.Ay.div`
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
`,Fe=i.Ay.div`
  width: 100%;
  height: 1px;
  margin: 8px 0 4px;
  background: var(--mavis-brand-border);
`,qe=i.Ay.div`
  position: relative;
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  gap: 4px;
  margin: 1px 0;
  z-index: ${({$active:e})=>e?9999:1};
`,He=(0,i.Ay)($e.K)`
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
`,Be=i.Ay.div`
  padding: 8px 8px 4px;
  color: var(--mavis-muted);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
`,Je=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-left: ${({$expanded:e})=>e?"10px":"0"};
  padding-left: ${({$expanded:e})=>e?"6px":"0"};
  border-left: ${({$expanded:e})=>e?"1px solid var(--mavis-brand-border)":"0"};
`,Ke=(0,i.Ay)($e.K)`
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
`,We=i.Ay.div`
  position: relative;
  flex: 0 0 22px;
`,Ue=(0,i.Ay)($e.K)`
  && svg {
    color: var(--mavis-brand) !important;
  }
`,Ge=i.Ay.button`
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
`,Ye=i.Ay.div`
  position: fixed;
  min-width: 160px;
  background: var(--mavis-surface);
  color: var(--mavis-text);
  border: 1px solid var(--mavis-brand-border);
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  z-index: 10000;
`,Xe=i.Ay.button`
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
`,Ve=i.Ay.input`
  width: 100px;
  margin-left: 8px;
  border: 1px solid var(--mavis-border);
  border-radius: 6px;
  background: var(--mavis-input);
  color: var(--mavis-text);
`;var Ze=n(5369);const Qe=({colors:e,onColorClicked:t,dropdownRef:n})=>(0,d.jsx)(et,{ref:n,onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:e.map(e=>(0,d.jsxs)(tt,{type:"button",onMouseDown:n=>{n.preventDefault(),n.stopPropagation(),t(e)},children:[(0,d.jsx)(nt,{color:e}),(0,d.jsx)(rt,{children:e})]},e))}),et=i.Ay.div`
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
`,tt=i.Ay.button`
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
`,nt=i.Ay.div`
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
`,rt=i.Ay.span`
  font-size: 12px;
  font-weight: 600;

  color: var(--mavis-text-secondary);
`;var it=n(8214),at=n(8756);const ot=new Map;Object.values(at.g).forEach(e=>{e.forEach(({n:e,u:t})=>{const n=String.fromCodePoint(...t.split("-").map(e=>parseInt(e,16)));ot.set(t,{unified:t,emoji:n,name:e[e.length-1]||e[0],names:e})})});const st=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),lt=(e,t)=>{if(t===e)return 0;if(t.includes(e))return.5;const n=Math.max(1,Math.floor(Math.max(e.length,t.length)/4));if(Math.abs(e.length-t.length)>n)return null;const r=((e,t)=>{const n=Array.from({length:e.length+1},()=>Array(t.length+1).fill(0));for(let r=0;r<=e.length;r+=1)n[r][0]=r;for(let r=0;r<=t.length;r+=1)n[0][r]=r;for(let r=1;r<=e.length;r+=1)for(let i=1;i<=t.length;i+=1){const a=e[r-1]===t[i-1]?0:1;n[r][i]=Math.min(n[r-1][i]+1,n[r][i-1]+1,n[r-1][i-1]+a),r>1&&i>1&&e[r-1]===t[i-2]&&e[r-2]===t[i-1]&&(n[r][i]=Math.min(n[r][i],n[r-2][i-2]+1))}return n[e.length][t.length]})(e,t);return r<=n?r+1:e.length>=3&&((e,t)=>{let n=0;for(const r of t)if(r===e[n]&&(n+=1),n===e.length)return!0;return!1})(e,t)?n+1:null},dt=(e,t,n)=>{let r=Number.POSITIVE_INFINITY;return e.forEach(e=>{const i=st(e);if(i===t)return void(r=Math.min(r,0));if(i.startsWith(t))return void(r=Math.min(r,1));if(i.includes(t))return void(r=Math.min(r,2));const a=i.split(" ");let o=3;for(const t of n){const e=a.reduce((e,n)=>{var r;return Math.min(e,null!==(r=lt(t,n))&&void 0!==r?r:1/0)},Number.POSITIVE_INFINITY);if(!Number.isFinite(e)){o=Number.POSITIVE_INFINITY;break}o+=e}r=Math.min(r,o)}),r};const ct="mavis.recentEmojis",pt=new Set;let ut=null;const ht=()=>{if(ut)return ut;if("undefined"===typeof window)return ut=[],ut;try{const e=window.localStorage.getItem(ct),t=e?JSON.parse(e):[];ut=Array.isArray(t)?t.filter(e=>"string"===typeof e):[]}catch{ut=[]}return ut},mt=e=>{if(!e)return ht();const t=[e,...ht().filter(t=>t!==e)].slice(0,12);return(e=>{if(ut=e,"undefined"!==typeof window)try{window.localStorage.setItem(ct,JSON.stringify(e))}catch{}pt.forEach(t=>t(e))})(t),t},gt=({emoji:e,onEmojiSelected:t,triggerRef:n,dropdownRef:i})=>{const[o,s]=r.useState(""),[c,p]=r.useState(()=>ht()),[u,h]=r.useState(null),m=r.useMemo(()=>function(e){const t=e.trim();if(!t)return[];const n=st(t);if(!n)return Array.from(ot.values()).filter(e=>e.emoji.includes(t)).slice(0,60);const r=n.split(" ");return Array.from(ot.values()).map(e=>({emoji:e,score:dt(e.names,n,r)})).filter(({score:e})=>Number.isFinite(e)).sort((e,t)=>e.score-t.score||e.emoji.name.localeCompare(t.emoji.name)).slice(0,60).map(({emoji:e})=>e)}(o),[o]);r.useEffect(()=>{return e=p,pt.add(e),()=>{pt.delete(e)};var e},[]);const g=r.useCallback(e=>{mt(e),t(e)},[t]);return r.useLayoutEffect(()=>{const e=()=>{const e=n.current;if(!e)return;const t=e.getBoundingClientRect(),r=Math.min(332,window.innerWidth-24),i=Math.min(410,window.innerHeight-24),a=t.bottom+8,o=a+i<=window.innerHeight-12?a:t.top-i-8>=12?t.top-i-8:Math.max(12,window.innerHeight-i-12),s=Math.max(12,Math.min(t.left,window.innerWidth-r-12));h({top:o,left:s,width:r})};return e(),window.addEventListener("resize",e),window.addEventListener("scroll",e,!0),()=>{window.removeEventListener("resize",e),window.removeEventListener("scroll",e,!0)}},[n]),u&&"undefined"!==typeof document?(0,l.createPortal)((0,d.jsxs)(xt,{ref:i,role:"dialog","aria-label":"Emoji picker","data-emoji-picker":"true",style:{top:u.top,left:u.left,width:u.width},onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:[(0,d.jsxs)(bt,{children:[(0,d.jsx)(a.CKj,{"aria-hidden":"true"}),(0,d.jsx)(yt,{type:"text","aria-label":"Search emojis",placeholder:"Search emojis",autoComplete:"off",autoFocus:!0,value:o,onChange:e=>s(e.currentTarget.value)}),o&&(0,d.jsx)(wt,{type:"button","aria-label":"Clear emoji search",onClick:()=>s(""),children:(0,d.jsx)(a.yGN,{"aria-hidden":"true"})})]}),o.trim()?(0,d.jsx)(kt,{"aria-label":"Emoji search results",children:m.length?(0,d.jsx)(jt,{children:m.map(e=>(0,d.jsx)($t,{type:"button",title:e.name,"aria-label":e.name,onClick:()=>g(e.emoji),children:e.emoji},e.unified))}):(0,d.jsx)(St,{role:"status",children:"No emojis found. Try another search."})}):(0,d.jsxs)(d.Fragment,{children:[c.length>0&&(0,d.jsxs)(ft,{"aria-label":"Recently used emojis",children:[(0,d.jsx)(vt,{children:"Recently used"}),(0,d.jsx)(jt,{children:c.map((e,t)=>(0,d.jsx)($t,{type:"button",title:`Use ${e}`,"aria-label":`Use ${e}`,onClick:()=>g(e),children:e},`${e}-${t}`))})]}),(0,d.jsx)(it.Ay,{searchDisabled:!0,width:"100%",height:300,previewConfig:{showPreview:!1},style:{width:"100%",height:300,border:0,boxShadow:"none"},onEmojiClick:e=>g(e.emoji)})]}),e&&(0,d.jsx)(Ct,{type:"button",onClick:()=>g(""),children:"Remove emoji"})]}),document.body):null},xt=i.Ay.div`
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
`,ft=i.Ay.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px;
`,vt=i.Ay.span`
  padding: 0 2px;
  color: var(--mavis-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`,bt=i.Ay.div`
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
`,yt=i.Ay.input`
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
`,wt=i.Ay.button`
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
`,kt=i.Ay.div`
  min-height: 220px;
  max-height: 300px;
  overflow-y: auto;
  padding: 4px;
`,jt=i.Ay.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));
  gap: 4px;
`,$t=i.Ay.button`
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
`,St=i.Ay.p`
  margin: 0;
  padding: 24px 12px;
  color: var(--mavis-muted);
  font-size: 13px;
  text-align: center;
`,Ct=i.Ay.button`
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
`,At=({options:e,onPicked:t,dropdownRef:n})=>(0,d.jsx)(Et,{ref:n,onMouseDown:e=>e.stopPropagation(),onClick:e=>e.stopPropagation(),children:e.map((e,n)=>(0,d.jsx)(Tt,{type:"button",onMouseDown:n=>{n.preventDefault(),n.stopPropagation(),t(e)},children:(0,d.jsx)(zt,{children:(0,d.jsx)(Nt,{children:e.title})})},n))}),Et=i.Ay.div`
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
`,Tt=i.Ay.button`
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
`,zt=i.Ay.div`
  && {
    width: 100%;
    margin: 0;
  }

  display: flex;
  flex-direction: column;
  gap: 2px;

  min-width: 0;
`,Nt=i.Ay.span`
  color: var(--mavis-text-secondary);

  font-size: 12px;
  font-weight: 600;

  line-height: 1.3;
`,Dt=(e,t,n,r)=>{const i=G(t,n,r);if(!i.length)return void(e.innerText!==t&&(e.textContent=t));const a=document.createDocumentFragment();let o=0;i.forEach(e=>{e.start>o&&a.append(t.slice(o,e.start));const n=document.createElement("mark");n.textContent=t.slice(e.start,e.end),a.append(n),o=e.end}),o<t.length&&a.append(t.slice(o)),e.innerText!==t&&e.replaceChildren(a)},Mt=({title:e,emoji:t,titleRef:n,searchContent:i,fuzzySearchEnabled:l,readOnly:c,collapsed:p,isFavorite:u,isArchived:h,isTrashed:m,selected:g,onToggleSelection:x,toolboxOpen:f,setToolboxOpen:v,showColorPicker:b,showTemplatePicker:y,showEmojiPicker:w,setShowColorPicker:k,setShowTemplatePicker:j,setShowEmojiPicker:$,toolboxRef:S,emojiPickerRef:C,emojiDropdownRef:A,colorPickerRef:E,templatePickerRef:T,colorDropdownRef:z,templateDropdownRef:N,noteColors:D,templateOptions:M,onColorSelected:O,onTemplateSelected:I,onEmojiSelected:R,copyFormattedContent:P,onToggleFavorite:L,onDuplicateNote:_,onArchiveNote:F,onDeleteNote:q,onToggleCollapse:H,onTitleChange:B})=>{const J=r.useRef(!1),K=r.useRef(null),W=r.useRef(null);return r.useEffect(()=>{const e=W.current,t=null===e||void 0===e?void 0:e.parentElement;if(!e||!t)return;const n=()=>{t.style.setProperty("--mavis-note-header-height",`${e.offsetHeight}px`)};if(n(),"undefined"===typeof ResizeObserver)return;const r=new ResizeObserver(n);return r.observe(e),()=>{r.disconnect(),t.style.removeProperty("--mavis-note-header-height")}},[]),r.useLayoutEffect(()=>{const t=n.current,r=K.current;!t||J.current||r&&r.title===e&&r.query===i&&r.fuzzy===l||(Dt(t,e,i,l),K.current={title:e,query:i,fuzzy:l})},[e,i,l,n]),(0,d.jsxs)(It,{ref:W,children:[(0,d.jsxs)(Rt,{children:[(0,d.jsx)(Ot,{title:g?"Unselect note":"Select note",onClick:x,children:g?"\u2713":""}),(0,d.jsxs)(Pt,{ref:C,children:[(0,d.jsx)(Lt,{type:"button",disabled:c,title:t||"Choose note emoji","aria-label":"Choose note emoji","aria-haspopup":"dialog","aria-expanded":w,onClick:()=>$(e=>!e),children:t||(0,d.jsx)(a.WAO,{})}),w&&(0,d.jsx)(gt,{emoji:t,onEmojiSelected:R,triggerRef:C,dropdownRef:A})]}),(0,d.jsx)(_t,{ref:n,title:"Note name",role:"textbox",contentEditable:!c,suppressContentEditableWarning:!0,"data-placeholder":"\ud83d\ude4b Give me a name",onFocus:()=>{J.current=!0},onBlur:e=>{J.current=!1;const t=e.currentTarget.innerText;K.current={title:t,query:i,fuzzy:l},Dt(e.currentTarget,t,i,l),B(t)}})]}),(0,d.jsxs)(Ft,{children:[u?(0,d.jsx)($e.K,{disabled:c,title:"Remove favorite",onClick:L,children:(0,d.jsx)(Ze.gt3,{})}):(0,d.jsx)($e.K,{disabled:c,title:"Add favorite",onClick:L,children:(0,d.jsx)(a.usP,{})}),(0,d.jsxs)(qt,{ref:S,children:[(0,d.jsx)(Ht,{type:"button",disabled:c,title:"Options","aria-label":"Options","aria-haspopup":"menu","aria-expanded":f,onClick:()=>v(e=>!e),children:(0,d.jsx)(a.ZZB,{})}),f&&(0,d.jsxs)(Bt,{role:"menu","aria-label":"Options",children:[(0,d.jsxs)(Kt,{type:"button",role:"menuitem",title:"Change note background color",disabled:c,onClick:()=>{k(!0),j(!1),v(!1)},children:[(0,d.jsx)(s.$di,{}),(0,d.jsx)("span",{children:"Color"})]}),(0,d.jsxs)(Kt,{type:"button",role:"menuitem",title:"Apply template",disabled:c||0===M.length,onClick:()=>{k(!1),j(!0),v(!1)},children:[(0,d.jsx)(a.MRc,{}),(0,d.jsx)("span",{children:"Template"})]}),(0,d.jsx)(Jt,{role:"separator"}),(0,d.jsxs)(Kt,{type:"button",role:"menuitem",title:"Duplicate note",disabled:c,onClick:()=>{v(!1),_()},children:[(0,d.jsx)(a.nxz,{}),(0,d.jsx)("span",{children:"Duplicate"})]}),(0,d.jsxs)(Kt,{type:"button",role:"menuitem",title:h?"Unarchive note":"Archive note",disabled:c,onClick:()=>{v(!1),F()},children:[(0,d.jsx)(a.OZ2,{}),(0,d.jsx)("span",{children:h?"Unarchive":"Archive"})]}),(0,d.jsxs)(Kt,{type:"button",role:"menuitem",title:m?"Permanently delete note":"Move to trash",disabled:c,$danger:!0,onClick:()=>{v(!1),q()},children:[(0,d.jsx)(a.IXo,{}),(0,d.jsx)("span",{children:m?"Delete permanently":"Delete"})]})]}),b&&(0,d.jsx)(Wt,{ref:E,children:(0,d.jsx)(Qe,{colors:D,onColorClicked:O,dropdownRef:z})}),y&&(0,d.jsx)(Wt,{ref:T,children:(0,d.jsx)(At,{options:M,onPicked:I,dropdownRef:N})})]}),(0,d.jsx)($e.K,{title:"Copy note",onClick:P,children:(0,d.jsx)(a.nxz,{})}),p?(0,d.jsx)($e.K,{title:"Expand note",onClick:H,children:(0,d.jsx)(o.BSQ,{})}):(0,d.jsx)($e.K,{title:"Collapse note",onClick:H,children:(0,d.jsx)(o.q2p,{})})]})]})},Ot=i.Ay.span`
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
`,It=i.Ay.header`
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
`,Rt=i.Ay.strong`
  width: 100%;

  display: flex;
  align-items: center;
  gap: 8px;

  margin: 0;
  padding: 0;

  color: var(--mavis-text);
`,Pt=i.Ay.div`
  && {
    width: auto;
    margin: 0;
  }

  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin: 0;
`,Lt=i.Ay.button`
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
`,_t=i.Ay.span`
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
`,Ft=i.Ay.span`
  position: relative;

  width: auto;

  display: flex;
  align-items: center;
  justify-content: flex-end;

  margin: 0;
  padding: 0;

  z-index: 8;
`,qt=i.Ay.div`
  && {
    width: auto;
    margin: 0;
  }

  position: relative;
  display: flex;
  align-items: center;
  flex: 0 0 auto;
`,Ht=i.Ay.button`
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
`,Bt=i.Ay.div`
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
`,Jt=i.Ay.div`
  height: 1px;
  flex: 0 0 1px;
  margin: 4px 6px;
  background: var(--mavis-brand-border);
`,Kt=i.Ay.button`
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
`,Wt=i.Ay.div`
  && {
    width: max-content;
    margin: 0;
  }

  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 21;
  width: max-content;
`;var Ut=n(8849),Gt=n(5709),Yt=n(8420),Xt=n(6801),Vt=n(8452),Zt=n(285),Qt=n(4853),en=n(8550),tn=n(3596),nn=n(5312),rn=n.n(nn);const an=e=>{const t=e=>{for(let i=0;i<e.children.length;i+=1){const a=e.children[i];if("text"===a.type){var n,r;const t=null===(n=a.position)||void 0===n||null===(r=n.start)||void 0===r?void 0:r.offset;void 0!==t&&(e.children[i]={type:"element",tagName:"span",properties:{"data-note-source-start":t},children:[a]})}else"element"===a.type&&t(a)}};t(e)},on=()=>an,sn=(e,t,n)=>{if(null===e||void 0===e||!e.start||!e.end)return;const r=e.start.offset;return{...e,start:{...e.start,offset:void 0===r?e.start.offset:r+t},end:{...e.end,offset:void 0===r?e.end.offset:r+n}}},ln=(e,t)=>n=>((e,t,n)=>{if(!t.trim())return e;const r=e=>{for(let i=0;i<e.children.length;i+=1){const a=e.children[i];if("text"===a.type){const r=G(a.value,t,n);if(!r.length)continue;const o=[];let s=0;r.forEach(e=>{e.start>s&&o.push({type:"text",value:a.value.slice(s,e.start),position:sn(a.position,s,e.start)});const t={type:"text",value:a.value.slice(e.start,e.end),position:sn(a.position,e.start,e.end)};o.push({type:"element",tagName:"mark",properties:{},children:[t],position:sn(a.position,e.start,e.end)}),s=e.end}),s<a.value.length&&o.push({type:"text",value:a.value.slice(s),position:sn(a.position,s,a.value.length)}),e.children[i]={type:"element",tagName:"span",properties:{},children:o,position:a.position}}else"element"===a.type&&r(a)}};return r(e),e})(n,e,t),dn=i.Ay.mark`
  border-radius: 2px;
  padding: 0 1px;
  background: #fde047;
  color: #713f12;
`,cn=({text:e,query:t,fuzzySearchEnabled:n})=>{const r=G(e,t,n);if(!r.length)return(0,d.jsx)(d.Fragment,{children:e});const i=[];let a=0;return r.forEach(t=>{t.start>a&&i.push(e.slice(a,t.start)),i.push((0,d.jsx)(dn,{children:e.slice(t.start,t.end)},`${t.start}-${t.end}`)),a=t.end}),a<e.length&&i.push(e.slice(a)),(0,d.jsx)(d.Fragment,{children:i})},pn=({label:e,expression:t,onExecute:n,disabled:r})=>(0,d.jsx)("button",{className:"markdownButton",disabled:r,onClick:()=>n(t),children:e}),un=({darkMode:e,value:t,searchContent:n,fuzzySearchEnabled:i,readOnly:o,editing:s,onEditorFocus:l,onEditorBlur:c,textareaRef:p,markdownRef:u,setValue:h,setEditing:m,onSave:g,onMarkdownClick:x,processMarkdown:f,onExecuteExpression:v})=>{const[b,y]=r.useState(!1),w=r.useRef(null),k=r.useRef(null),j=r.useRef(!1),$=r.useRef(null),S=r.useRef(()=>{});r.useEffect(()=>{j.current=b},[b]),r.useEffect(()=>{S.current=()=>{g(),m(!1)}},[g,m]);const C=e=>{j.current=e,y(e)};r.useEffect(()=>{if(!s||!b)return;const e=e=>{var t,n,r;const i=e.target;i instanceof Node&&(null!==(t=w.current)&&void 0!==t&&t.contains(i)||null!==(n=k.current)&&void 0!==n&&n.contains(i)||null!==(r=p.current)&&void 0!==r&&r.contains(i)||(C(!1),S.current()))};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[s,b,p]);const A=e=>{var n,r,i;if(C(!1),!e)return;const a=p.current,o=null!==(n=null!==(r=null===a||void 0===a?void 0:a.value)&&void 0!==r?r:t)&&void 0!==n?n:"",s=null!==(i=$.current)&&void 0!==i?i:{start:o.length,end:o.length},l=Math.min(s.start,o.length),d=Math.min(Math.max(s.end,l),o.length),c=o.slice(0,l)+e+o.slice(d),u=l+e.length;$.current={start:u,end:u},h(c),a&&(a.style.height="auto",a.style.height=`${a.scrollHeight}px`),window.requestAnimationFrame(()=>{const e=p.current;e&&(e.focus(),e.setSelectionRange(u,u))})};if(s)return(0,d.jsxs)(xn,{children:[(0,d.jsx)(fn,{role:"toolbar","aria-label":"Note editor tools",children:(0,d.jsxs)(vn,{ref:w,children:[(0,d.jsx)(bn,{type:"button","data-keepeditor":"true",title:"Insert emoji","aria-label":"Insert emoji","aria-haspopup":"dialog","aria-expanded":b,onMouseDown:e=>e.preventDefault(),onClick:()=>b?C(!1):(()=>{const e=p.current;if(e){var t,n;const r=null!==(t=e.selectionStart)&&void 0!==t?t:e.value.length,i=null!==(n=e.selectionEnd)&&void 0!==n?n:r;$.current={start:r,end:i}}C(!0)})(),children:(0,d.jsx)(a.WAO,{})}),b&&(0,d.jsx)(gt,{emoji:"",onEmojiSelected:A,triggerRef:w,dropdownRef:k})]})}),(0,d.jsx)(yn,{$darkMode:e,ref:p,readOnly:o,placeholder:"* \u2753 What do you have for today?\n\n<markdown editor>",autoFocus:!0,value:t||"",onFocus:e=>{const t=e.currentTarget;t.style.height="auto",t.style.height=`${t.scrollHeight}px`,l(t)},onChange:e=>{const t=e.currentTarget;t.style.height=`${t.scrollHeight}px`,h(e.target.value)},onBlur:e=>{var t;const n=e.relatedTarget;j.current||"true"===(null===n||void 0===n||null===(t=n.dataset)||void 0===t?void 0:t.keepeditor)?g():(c(e.currentTarget),g(),m(!1))}})]});const E=f(t||"* \u2753 What do you have for today?");return(0,d.jsx)(hn,{$darkMode:e,ref:u,onClick:e=>{if(o)return;const n=e.target;if(n.closest("button"))return;const r=E===t?((e,t,n)=>{var r,i,a;const o=document,s=null===(r=o.caretPositionFromPoint)||void 0===r?void 0:r.call(o,t,n),l=(null===s||void 0===s?void 0:s.offsetNode.nodeType)===Node.TEXT_NODE,d=l?null:null===(i=o.caretRangeFromPoint)||void 0===i?void 0:i.call(o,t,n),c=l?null===s||void 0===s?void 0:s.offsetNode:null===d||void 0===d?void 0:d.startContainer,p=l?null===s||void 0===s?void 0:s.offset:null===d||void 0===d?void 0:d.startOffset;if(!c||void 0===p||c.nodeType!==Node.TEXT_NODE||!e.contains(c))return null;const u=null===(a=c.parentElement)||void 0===a?void 0:a.closest("[data-note-source-start]"),h=null===u||void 0===u?void 0:u.getAttribute("data-note-source-start");if(null===h||void 0===h)return null;const m=Number(h)+p;return Number.isFinite(m)?m:null})(e.currentTarget,e.clientX,e.clientY):null;x(n.innerText||n.textContent||"",r)},children:(0,d.jsx)(Ut.oz,{rehypePlugins:[Gt.A,[ln,n,i],on],components:{mark:({node:e,children:t})=>(0,d.jsx)(dn,{children:t}),button(e){var t,n,r;const i=decodeURIComponent(String(null!==(t=null===(n=e.node)||void 0===n||null===(r=n.properties)||void 0===r?void 0:r.dataExpression)&&void 0!==t?t:""));return(0,d.jsx)(pn,{label:String(e.children),expression:i,onExecute:v,disabled:o})},table:({node:e,children:t,...n})=>(0,d.jsx)(mn,{children:(0,d.jsx)("table",{...n,children:t})}),img:({node:e,...t})=>(0,d.jsx)(gn,{children:(0,d.jsx)("img",{...t,alt:t.alt||""})})},remarkPlugins:[[Vt.A,{padSpaceAfter:!1,emoticon:!0}],[en.A,{tight:!0,ordered:!0}],[Yt.A,{stringLength:rn()}],Zt.A,Qt.A,tn.A,Xt.A],children:E})})},hn=i.Ay.div`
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
`,mn=i.Ay.div`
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
`,gn=i.Ay.span`
  display: inline-block;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  vertical-align: bottom;

  img {
    display: block;
    max-width: none;
  }
`,xn=i.Ay.div`
  && {
    display: flex;
    width: 100%;
    margin: 0;
    flex-direction: column;
  }
`,fn=i.Ay.div`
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
`,vn=i.Ay.div`
  && {
    display: flex;
    width: auto;
    margin: 0;
  }

  position: relative;
  align-items: center;
`,bn=i.Ay.button`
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

  &:hover {
    background: var(--mavis-brand-soft);
  }

  svg {
    width: 17px;
    height: 17px;
  }
`,yn=i.Ay.textarea`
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
`,wn=({date:e,tags:t,searchContent:n,fuzzySearchEnabled:i,availableTags:s,readOnly:c,tagPickerRef:p,tagDropdownRef:u,showTagPicker:h,creatingTag:m,newTagName:g,setShowTagPicker:x,setCreatingTag:f,setNewTagName:v,onDateChange:b,hasTag:y,toggleTag:w,createTag:k,formatTag:j,formatDate:$})=>{const S=r.useRef(null);return(0,d.jsxs)(kn,{children:[(0,d.jsx)(jn,{$disabled:c,"aria-disabled":c,onClick:()=>{var e,t,n;c||(null===(e=S.current)||void 0===e||null===(t=e.showPicker)||void 0===t||t.call(e),null===(n=S.current)||void 0===n||n.click())},children:$(e)}),(0,d.jsx)("input",{ref:S,type:"date",value:e,style:{display:"none"},onChange:e=>b(e.target.value)}),t.map(e=>{const t=le(e);return(0,d.jsx)($n,{type:"button",disabled:c||t,$system:t,title:t?"Harness session tag":void 0,"aria-label":t?`Harness session tag ${j(e)}`:void 0,onClick:()=>{t||w(e)},children:(0,d.jsx)(cn,{text:j(e),query:n,fuzzySearchEnabled:i})},e)}),(0,d.jsxs)(Sn,{ref:p,children:[!c&&(0,d.jsx)(Cn,{type:"button",title:"Add tag","aria-label":"Add tag",onClick:()=>x(!h),children:(0,d.jsx)(o.n4h,{})}),h&&(0,l.createPortal)((0,d.jsxs)(An,{ref:u,children:[s.map(e=>(0,d.jsxs)(En,{className:y(e)?"selected":"",onClick:()=>{c||w(e)},children:[(0,d.jsx)(a.cnX,{}),(0,d.jsx)("span",{children:j(e)})]},e)),m?(0,d.jsx)(zn,{autoFocus:!0,placeholder:"Tag name...",value:g,onChange:e=>!c&&v(e.target.value),onKeyDown:e=>{c||"Enter"!==e.key||k(g),"Escape"===e.key&&(f(!1),v(""))},onBlur:()=>{if(c)return f(!1),void v("");g.trim()?k(g):f(!1)}}):(0,d.jsxs)(Tn,{onClick:()=>!c&&f(!0),children:[(0,d.jsx)(a.cnX,{}),"New Tag"]})]}),document.body)]})]})},kn=i.Ay.div`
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
`,jn=i.Ay.span`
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
`,$n=i.Ay.button`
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
`,Sn=i.Ay.div`
  && {
    width: fit-content;
    margin-left: 0;
  }

  position: relative;
  flex: 0 0 auto;
  width: fit-content;
  margin: 0;
`,Cn=i.Ay.button`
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
`,An=i.Ay.div`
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
`,En=i.Ay.span`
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
`,Tn=i.Ay.span`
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
`,zn=i.Ay.input`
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
`,Nn=(e={})=>{const t=new Date;return{now:t,year:t.getFullYear(),month:t.getMonth()+1,week:Math.ceil(((t.getTime()-new Date(t.getFullYear(),0,1).getTime())/864e5+new Date(t.getFullYear(),0,1).getDay()+1)/7),countDates:e=>new Set(String(e||"").split(",").map(e=>e.trim()).filter(Boolean)).size,hasDate:(e,t)=>String(e||"").includes(t),...e}},Dn=(e,t={},n=!1,r=0)=>{const i=new Date;return(e=e.replace(/@date\b/g,()=>i.toLocaleDateString()).replace(/@time\b/g,()=>i.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})).replace(/@datetime\b/g,()=>i.toLocaleString()).replace(/@dayofweek\b/g,()=>i.toLocaleDateString(void 0,{weekday:"long"})).replace(/@week\b/g,()=>String(t.week)).replace(/@month\b/g,()=>String(i.getMonth()+1)).replace(/@monthname\b/g,()=>i.toLocaleDateString(void 0,{month:"long"})).replace(/@year\b/g,()=>String(i.getFullYear())).replace(/@today\b/g,()=>i.toLocaleDateString()).replace(/@weather\b/g,()=>t.weather||"@weather").replace(/@temperature\b/g,()=>t.temperature||"@temperature").replace(/@city\b/g,()=>t.city||"@city").replace(/@country\b/g,()=>t.country||"@country").replace(/@upper\((.*?)\)/g,(e,t)=>t.toUpperCase()).replace(/@lower\((.*?)\)/g,(e,t)=>t.toLowerCase()).replace(/@select\[(.*?)\|(.*?)\]/g,(e,t)=>t.trim()).replace(/@bmi\(([\d.]+),([\d.]+)\)/g,(e,t,n)=>{const r=Number(t),i=Number(n);return r&&i?(r/(i*i)).toFixed(1):"[BMI error]"}).replace(/@calculate\((.*?)\)/g,(e,t)=>{try{return String(Function(`return (${t})`)())}catch{return"[Calculation error]"}}).replace(/@countdown\((.*?)\)/g,(e,t)=>{const n=new Date(t).getTime()-i.getTime();return String(Math.max(0,Math.ceil(n/864e5)))}).replace(/@rating\((\d+)\)/g,(e,t)=>{const n=Math.max(0,Math.min(5,Number(t)));return`${"\u2605".repeat(n)}${"\u2606".repeat(5-n)}`}).replace(/@progress\((-?[\d.]+)\)/g,(e,n)=>{const r=Math.max(-1,Math.min(1,Number(n))),i=t.isMobile?5:10,a=Math.abs(r),o=`${Math.round(100*r)}%`,s=Math.round(a*i);let l=r>=0?"\u2588".repeat(s)+"\u2591".repeat(i-s):"\u2591".repeat(i-s)+"\u2588".repeat(s);const d=Math.max(0,Math.floor((i-o.length)/2));return l.slice(0,d)+o+l.slice(d+o.length)}).replace(/@eval\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(e,n)=>{try{const e=Function(...Object.keys(t),`return (${n})`);return String(e(...Object.values(t)))}catch{return"[Expression error]"}})).includes("@")&&r<5?Dn(e,t,n,r+1):e},Mn=/^\$\{([a-zA-Z_]\w*)\}=(.*)$/gm,On=(e,t)=>{const n={};e.replace(Mn,(e,t,r)=>(n[t]=r.trim(),""));let r=!0;for(;r;){r=!1;for(const[e,i]of Object.entries(n)){if(!i.includes("@"))continue;const a=Dn(In(i,n),Nn({...t,...n}));a!==i&&(n[e]=a,r=!0)}}return n},In=(e,t)=>e.replace(/\$\{([a-zA-Z_]\w*)\}/g,(e,n)=>{var r;return null!==(r=t[n])&&void 0!==r?r:""}),Rn=(e,t,n)=>{const r=On(e),i=Nn({...t,...Object.fromEntries(Object.entries(r).map(([e,t])=>{if(""===t)return[e,""];const n=Number(t);return[e,Number.isNaN(n)?t:n]}))});return Dn(In((e=>e.replace(/^\$\{([a-zA-Z_]\w*)\}=(.*)$/gm,""))((e=>e.replace(/@button\(\s*([^,]+?)\s*,\s*(.+?)\s*\)/g,(e,t,n)=>`<button data-expression="${encodeURIComponent(n.trim())}">${t}</button>`))(e)),r),i,n)};function Pn(){const[e,t]=(0,r.useState)(""),[n,i]=(0,r.useState)(""),[a,o]=(0,r.useState)({city:"",country:""});return(0,r.useEffect)(()=>{(async()=>new Promise((e,t)=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(async({coords:n})=>{try{const t=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${n.latitude}&longitude=${n.longitude}&current=temperature_2m,weather_code`),l=await t.json();let d="",c="";try{var r,i,a,o;const e=await fetch(`https://geocode.maps.co/reverse?lat=${n.latitude}&lon=${n.longitude}&api_key=6a769ff32713b140131224gcj534262`),t=await e.json();d=(null===(r=t.address)||void 0===r?void 0:r.city)||(null===(i=t.address)||void 0===i?void 0:i.town)||(null===(a=t.address)||void 0===a?void 0:a.village)||"",c=(null===(o=t.address)||void 0===o?void 0:o.country)||""}catch{console.warn("Reverse geocoding failed")}e({temperature:`${Math.round(l.current.temperature_2m)}\xb0C`,weather:(s=l.current.weather_code,0===s?"\u2600\ufe0f Sunny":[1,2].includes(s)?"\ud83c\udf24\ufe0f Partly Cloudy":3===s?"\u2601\ufe0f Cloudy":[45,48].includes(s)?"\ud83c\udf2b\ufe0f Foggy":[51,53,55,56,57].includes(s)?"\ud83c\udf26\ufe0f Light Rain":[61,63,65,66,67].includes(s)?"\ud83c\udf27\ufe0f Rainy":[71,73,75,77].includes(s)?"\u2744\ufe0f Snowing":[80,81,82].includes(s)?"\ud83c\udf27\ufe0f Rain Showers":[95,96,99].includes(s)?"\u26c8\ufe0f Stormy":"\u2601\ufe0f Cloudy"),city:d,country:c})}catch(l){t(l)}var s}):t(new Error("Geolocation not available"))}))().then(e=>{t(e.temperature),i(e.weather),o({city:e.city,country:e.country})}).catch(console.error)},[]),{temperature:e,weather:n,location:a}}var Ln=n(6178);const _n=(e,t,n)=>{let r=0;for(;r<e.length&&r<t.length&&e[r]===t[r];)r+=1;let i=0;for(;i<e.length-r&&i<t.length-r&&e[e.length-1-i]===t[t.length-1-i];)i+=1;if(n<=r)return n;return n>=e.length-i?n+t.length-e.length:t.length-i},Fn=({id:e,date:t,content:n,emoji:i,searchContent:a,fuzzySearchEnabled:o,notesLocked:s,onChangeContent:l,onChangeEmoji:c,onChangeDate:p,onDuplicateNote:u,onArchiveNote:h,onDeleteNote:m,tags:g,selected:x,onToggleSelection:f,templateOptions:v,onEditorFocus:b,onEditorBlur:y})=>{const[w,k]=r.useState(!1),[j,$]=r.useState(!1),[S,C]=r.useState(!1),[A,E]=r.useState(!1),[T,z]=r.useState(!1),N=r.useRef(null),D=r.useRef(null),M=r.useRef(null),O=r.useRef(null),I=r.useRef(null),R=r.useRef(null),P=r.useRef(null),L=r.useRef(null),_=r.useRef(null),F=r.useRef(null),B=r.useRef(null),J=r.useRef(null),[K,W]=r.useState(window.innerWidth<1260),{darkMode:U}=(0,Ln.D)(),{temperature:G,weather:Y,location:V}=Pn(),{setCursorPosition:ee,findBestCursorPosition:te}=function({editing:e,textareaRef:t}){const[n,i]=(0,r.useState)(null);return(0,r.useEffect)(()=>{if(!e||!t.current||null===n)return;const r=t.current;r.focus(),r.setSelectionRange(n,n);const i=requestAnimationFrame(()=>{if(!r.isConnected)return;const e=document.createElement("div"),t=window.getComputedStyle(r);e.style.position="absolute",e.style.visibility="hidden",e.style.whiteSpace="pre-wrap",e.style.wordWrap="break-word",e.style.boxSizing=t.boxSizing,e.style.font=t.font,e.style.lineHeight=t.lineHeight,e.style.letterSpacing=t.letterSpacing,e.style.wordSpacing=t.wordSpacing,e.style.textIndent=t.textIndent,e.style.tabSize=t.tabSize,e.style.padding=t.padding,e.style.border=t.border,e.style.width=t.width,e.textContent=`${r.value.substring(0,n)}\u200b`,document.body.appendChild(e);const i=e.offsetHeight;document.body.removeChild(e);const a=r.getBoundingClientRect().top;let o=r.parentElement;for(;o;){const e=window.getComputedStyle(o).overflowY;if("auto"===e||"scroll"===e||"overlay"===e){const e=o.getBoundingClientRect().top,t=o.scrollTop+a+i-e-o.clientHeight/2;return void o.scrollTo({top:Math.max(0,t),behavior:"smooth"})}o=o.parentElement}window.scrollTo({top:Math.max(0,window.scrollY+a+i-window.innerHeight/2),behavior:"smooth"})});return()=>cancelAnimationFrame(i)},[e,n,t]),{cursorPosition:n,setCursorPosition:i,findBestCursorPosition:(e,t)=>{const n=e.replace(/[\u2588\u2591]+/g,"").replace(/\d+(?:<strong data-lexical-text="true">\.<\/strong>\d+)?%?/g,"").replace(/\s+/g," ").trim();if(!n)return t.length;const r=n.split(" ");for(let i=Math.min(r.length,8);i>=2;i--)for(let e=0;e<=r.length-i;e++){const n=r.slice(e,e+i).join(" "),a=t.indexOf(n);if(a>=0)return a}for(const i of r){if(i.length<4)continue;const e=t.indexOf(i);if(e>=0)return e}return t.length}}}({editing:w,textareaRef:N});!function({tagPickerRef:e,tagDropdownRef:t,colorPickerRef:n,colorDropdownRef:i,templatePickerRef:a,templateDropdownRef:o,toolboxRef:s,emojiPickerRef:l,emojiDropdownRef:d,closeTagPicker:c,closeColorPicker:p,closeTemplatePicker:u,closeEmojiPicker:h,closeToolbox:m}){(0,r.useEffect)(()=>{const r=r=>{var g,x,f,v,b,y,w,k,j,$,S,C,A,E,T,z,N,D;const M=r.target,O=null!==(g=null===(x=e.current)||void 0===x?void 0:x.contains(M))&&void 0!==g&&g,I=null!==(f=null===(v=t.current)||void 0===v?void 0:v.contains(M))&&void 0!==f&&f;O||I||c();const R=null!==(b=null===(y=n.current)||void 0===y?void 0:y.contains(M))&&void 0!==b&&b,P=null!==(w=null===(k=i.current)||void 0===k?void 0:k.contains(M))&&void 0!==w&&w;R||P||p();const L=null!==(j=null===($=a.current)||void 0===$?void 0:$.contains(M))&&void 0!==j&&j,_=null!==(S=null===(C=o.current)||void 0===C?void 0:C.contains(M))&&void 0!==S&&S;L||_||u();const F=null!==(A=null===(E=l.current)||void 0===E?void 0:E.contains(M))&&void 0!==A&&A,q=null!==(T=null===(z=d.current)||void 0===z?void 0:z.contains(M))&&void 0!==T&&T;F||q||h(),null!==(N=null===(D=s.current)||void 0===D?void 0:D.contains(M))&&void 0!==N&&N||m()};return document.addEventListener("pointerdown",r),()=>{document.removeEventListener("pointerdown",r)}},[e,t,n,i,a,o,s,l,d,c,p,u,h,m])}({tagPickerRef:O,tagDropdownRef:F,colorPickerRef:I,colorDropdownRef:B,templatePickerRef:R,templateDropdownRef:J,toolboxRef:P,emojiPickerRef:L,emojiDropdownRef:_,closeTagPicker:()=>{le(!1),de(!1)},closeColorPicker:()=>{C(!1)},closeTemplatePicker:()=>{E(!1)},closeEmojiPicker:()=>{z(!1)},closeToolbox:()=>{$(!1)}}),r.useEffect(()=>{const e=()=>{W(window.innerWidth<1260)};return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]);const ne=r.useMemo(()=>Q(n,q),[n]),re="string"===typeof ne.color&&ne.color||"#eee",ie=s,{showTagPicker:ae,creatingTag:oe,newTagName:se,setShowTagPicker:le,setCreatingTag:de,setNewTagName:ce,hasTag:ue,toggleTag:he,createTag:me}=function({tags:e,onTagsChange:t}){const[n,i]=(0,r.useState)(!1),[a,o]=(0,r.useState)(!1),[s,l]=(0,r.useState)(""),d=t=>e.includes(t),c=n=>{console.log("current tags",e);const r=Array.from(new Set(d(n)?e.filter(e=>e!==n):[...e,n]));console.log("updated tags",r),t(r)};return{showTagPicker:n,creatingTag:a,newTagName:s,setShowTagPicker:i,setCreatingTag:o,setNewTagName:l,hasTag:d,toggleTag:c,createTag:e=>{const t=e.trim().toLowerCase();t&&(c(t),l(""),o(!1))}}}({tags:ne.tags,onTagsChange:t=>{ie||l(e,JSON.stringify({...ne,tags:t}))}}),ge=r.useCallback(e=>ue("templates")?e:((e,t={})=>{const n=new Date;return e.replace(/\/date\b/g,()=>n.toLocaleDateString()).replace(/\/time\b/g,()=>n.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})).replace(/\/datetime\b/g,()=>n.toLocaleString()).replace(/\/dayofweek\b/g,()=>n.toLocaleDateString(void 0,{weekday:"long"})).replace(/\/month\b/g,()=>String(n.getMonth()+1)).replace(/\/quarter\b/g,()=>String(Math.floor(n.getMonth()/3)+1)).replace(/\/week\b/g,()=>{const e=new Date(n);e.setHours(0,0,0,0),e.setDate(e.getDate()+3-(e.getDay()+6)%7);const t=new Date(e.getFullYear(),0,4);return String(1+Math.round(((e.getTime()-t.getTime())/864e5-3+(t.getDay()+6)%7)/7))}).replace(/\/monthname\b/g,()=>n.toLocaleDateString(void 0,{month:"long"})).replace(/\/year\b/g,()=>String(n.getFullYear())).replace(/\/today\b/g,()=>n.toLocaleDateString()).replace(/\/yesterday\b/g,()=>{const e=new Date(n);return e.setDate(e.getDate()-1),e.toLocaleDateString()}).replace(/\/tomorrow\b/g,()=>{const e=new Date(n);return e.setDate(e.getDate()+1),e.toLocaleDateString()}).replace(/\/weather\b/g,()=>t.weather||"/weather").replace(/\/temperature\b/g,()=>t.temperature||"/temperature").replace(/\/city\b/g,()=>t.city||"/city").replace(/\/country\b/g,()=>t.country||"/country").replace(/\/moon\b/g,()=>{const e=2551443,t=(n.getTime()/1e3-new Date("2001-01-24").getTime()/1e3)%e/e;return t<.03?"\ud83c\udf11 New Moon":t<.22?"\ud83c\udf12 Waxing Crescent":t<.28?"\ud83c\udf13 First Quarter":t<.47?"\ud83c\udf14 Waxing Gibbous":t<.53?"\ud83c\udf15 Full Moon":t<.72?"\ud83c\udf16 Waning Gibbous":t<.78?"\ud83c\udf17 Last Quarter":"\ud83c\udf18 Waning Crescent"}).replace(/\/season\b/g,()=>{const e=n.getMonth()+1;return[12,1,2].includes(e)?"\u2600\ufe0f Summer":[3,4,5].includes(e)?"\ud83c\udf42 Autumn":[6,7,8].includes(e)?"\u2744\ufe0f Winter":"\ud83c\udf38 Spring"}).replace(/\/guid\b/g,()=>crypto.randomUUID()).replace(/\/uuid\b/g,()=>crypto.randomUUID()).replace(/\/random\((\d+),(\d+)\)/g,(e,t,n)=>{const r=Number(t),i=Number(n);return String(Math.floor(Math.random()*(i-r+1))+r)}).replace(/\/random\((\d+)\)/g,(e,t)=>String(Math.floor(Math.random()*Number(t))+1)).replace(/\/random\b/g,()=>String(Math.floor(100*Math.random())+1)).replace(/\/password\((\d+)\)/g,(e,t)=>{const n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*",r=Number(t);return Array.from({length:r},()=>n[Math.floor(70*Math.random())]).join("")}).replace(/\/password\b/g,()=>{const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";return Array.from({length:12},()=>e[Math.floor(70*Math.random())]).join("")}).replace(/\/barcode\((.*?)\)/g,(e,t)=>`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(t)}`).replace(/\/qrcode\((.*?)\)/g,(e,t)=>`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(t)}`).replace(/\/upper\((.*?)\)/g,(e,t)=>t.toUpperCase()).replace(/\/lower\((.*?)\)/g,(e,t)=>t.toLowerCase()).replace(/\/stars\((\d+)\)/g,(e,t)=>"\u2b50".repeat(Math.max(0,Math.min(Number(t),10)))).replace(/\/age\((.*?)\)/g,(e,t)=>{const r=new Date(t);let i=n.getFullYear()-r.getFullYear();const a=n.getMonth()-r.getMonth();return(a<0||0===a&&n.getDate()<r.getDate())&&i--,String(i)}).replace(/\/countdown\((.*?)\)/g,(e,t)=>{const r=new Date(t).getTime()-n.getTime();return String(Math.max(0,Math.ceil(r/864e5)))}).replace(/\/lorem\((\d+)\)/g,(e,t)=>{const n="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua".split(" ");return Array.from({length:Number(t)},(e,t)=>n[t%n.length]).join(" ")}).replace(/\/lorem\b/g,()=>"Lorem ipsum dolor sit amet, consectetur adipiscing elit.").replace(/\/eval\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g,(e,n)=>{try{const e=Function(...Object.keys(t),`return (${n})`);return String(e(...Object.values(t)))}catch{return"[Expression error]"}})})(e,{weather:Y,temperature:G,city:V.city,country:V.country}),[ue,V.city,V.country,G,Y]),[xe,fe]=r.useState(ne.text||""),ve=r.useRef(null),be=r.useRef(ne.text||""),ye=r.useRef({text:ne.text||"",title:ne.title||""}),we=r.useCallback(e=>{const t=N.current;if(w&&t&&document.activeElement===t&&t.value!==e){const n=t.value;ve.current={start:_n(n,e,t.selectionStart),end:_n(n,e,t.selectionEnd),direction:t.selectionDirection,scrollTop:t.scrollTop}}fe(t=>t===e?t:e)},[w]);r.useLayoutEffect(()=>{const e=ve.current;if(!e)return;const t=N.current;if(!w||!t)return void(ve.current=null);ve.current=null;const n=t.value.length;t.setSelectionRange(Math.min(e.start,n),Math.min(e.end,n),e.direction),t.scrollTop=e.scrollTop},[w,xe]),r.useEffect(()=>{ye.current={text:ne.text||"",title:ne.title||""}},[ne.text,ne.title]),r.useEffect(()=>{const e=ne.text||"",t=be.current;t!==e&&(be.current=e,w&&xe!==t||we(e))},[w,ne.text,we,xe]);const ke=r.useCallback((t,n)=>{var r,i,a,o,s;const d=null!==t&&void 0!==t?t:w&&null!==(r=null===(i=N.current)||void 0===i?void 0:i.value)&&void 0!==r?r:xe,c=null!==(a=null!==(o=null!==n&&void 0!==n?n:null===(s=M.current)||void 0===s?void 0:s.innerText)&&void 0!==o?o:ne.title)&&void 0!==a?a:"",p=ge(d),u=ge(c),h=ye.current;h.text===p&&h.title===u||(ye.current={text:p,title:u},we(p),l(e,JSON.stringify({...ne,text:p,title:u})).catch(e=>{console.error("Failed to autosave note.",e),ye.current.text===p&&ye.current.title===u&&(ye.current=h)}))},[w,e,ge,ne,l,we,xe]);r.useEffect(()=>{if(!w||ie)return;const e=window.setTimeout(()=>ke(),500);return()=>window.clearTimeout(e)},[w,ie,ke,xe]),r.useEffect(()=>{const e=()=>ke(),t=()=>{"hidden"===document.visibilityState&&ke()};return document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),()=>{document.removeEventListener("visibilitychange",t),window.removeEventListener("pagehide",e),window.removeEventListener("beforeunload",e)}},[ke]),r.useEffect(()=>{var e;ie&&(C(!1),E(!1),z(!1),le(!1),de(!1),$(!1),w&&(null===(e=N.current)||void 0===e||e.blur()))},[w,ie,de,le,C,E,z,$]);return(0,d.jsx)(qn,{selected:x,$overlayOpen:j||S||A||T,children:(0,d.jsxs)("div",{className:"ContentContainer",style:{backgroundColor:Z(re,U)},children:[(0,d.jsx)(Mt,{title:ne.title,emoji:i||"",titleRef:M,searchContent:a,fuzzySearchEnabled:o,readOnly:s,collapsed:ne.collapsed,isArchived:ue("archive"),isTrashed:ue("trash"),selected:x,onToggleSelection:()=>f(e),toolboxOpen:j,setToolboxOpen:$,showColorPicker:S,showTemplatePicker:A,showEmojiPicker:T,setShowColorPicker:C,setShowTemplatePicker:E,setShowEmojiPicker:z,toolboxRef:P,emojiPickerRef:L,emojiDropdownRef:_,colorPickerRef:I,templatePickerRef:R,colorDropdownRef:B,templateDropdownRef:J,noteColors:X,templateOptions:v,onColorSelected:t=>{ie||(l(e,JSON.stringify({...ne,color:t})),C(!1),$(!1))},onTemplateSelected:t=>{if(ie)return;let n=t.text.replace(/\\\$\{/g,"${");n=ge(n);const r=Array.from(new Set([...ne.tags||[],...t.tags||[]]));l(e,JSON.stringify({...ne,collapsed:!1,color:t.color,text:n,title:ge(t.title),tags:r})),c(e,t.emoji||"").catch(e=>{console.error("Failed to apply template emoji.",e)}),fe(n),E(!1),$(!1)},onEmojiSelected:t=>{ie||(z(!1),c(e,t).catch(e=>{console.error("Failed to save note emoji.",e)}))},isFavorite:ue("favorite"),copyFormattedContent:async()=>{if(!D.current)return;const e=D.current.innerHTML,t=D.current.innerText;await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([e],{type:"text/html"}),"text/plain":new Blob([t],{type:"text/plain"})})])},onDuplicateNote:()=>{u(e)},onArchiveNote:()=>{h(e)},onDeleteNote:()=>{m(e)},onToggleFavorite:()=>{ie||he("favorite")},onToggleCollapse:()=>{l(e,JSON.stringify({...ne,collapsed:!ne.collapsed}))},onTitleChange:e=>ke(void 0,e)}),!ne.collapsed&&(0,d.jsx)(un,{darkMode:U,value:xe,searchContent:a,fuzzySearchEnabled:o,readOnly:ie,editing:w,onEditorFocus:t=>b(e,t),onEditorBlur:t=>y(e,t),textareaRef:N,markdownRef:D,setValue:fe,setEditing:k,processMarkdown:e=>Rn(e,{temperature:G,weather:Y,city:V.city,country:V.country},K),onExecuteExpression:t=>{if(ie)return;const n=((e,t,n)=>{const r=t.match(/^\$\{(\w+)\}=(.*)$/);if(!r)return e;const i=r[1];let a=r[2];const o=On(e);a=Dn(a,Nn({...n,...o})),a=a.replace(/\$\{([a-zA-Z_]\w*)\}/g,(e,t)=>{var n;return JSON.stringify(null!==(n=o[t])&&void 0!==n?n:"")});const s="${"+i+"}="+Function(`return (${a})`)(),l=new RegExp(`^\\$\\{${i}\\}\\s*=([^\\r\\n]*)`,"m");return l.test(e)?e.replace(l,s):e.trimEnd()+"\n"+s})(xe,t,{temperature:G,weather:Y,city:V.city,country:V.country});fe(n),l(e,JSON.stringify({...ne,text:n}))},onSave:()=>{var e,t;return ke(null!==(e=null===(t=N.current)||void 0===t?void 0:t.value)&&void 0!==e?e:xe)},onMarkdownClick:(e,t)=>{if(ie)return;const n=null!==t&&void 0!==t?t:te(e,xe);ee(n),k(!0)}}),(0,d.jsx)("footer",{className:"footer",children:(0,d.jsx)("span",{className:"footbox",children:(0,d.jsx)(wn,{tagDropdownRef:F,date:t,tags:ne.tags,searchContent:a,fuzzySearchEnabled:o,availableTags:g,readOnly:ie,tagPickerRef:O,showTagPicker:ae,creatingTag:oe,newTagName:se,setShowTagPicker:le,setCreatingTag:de,setNewTagName:ce,onDateChange:t=>{ie||p(e,t)},hasTag:ue,toggleTag:he,createTag:me,formatTag:pe,formatDate:H})})})]})},e)},qn=i.Ay.div`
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

`,Hn=({entries:e,searchContent:t,fuzzySearchEnabled:n,pickerTags:r,onHoverCard:i,onChangeEntry:a,onChangeEmoji:o,onDuplicateNote:s,onArchiveNote:l,onDeleteNote:c,updateEntryDate:p,selectedNoteIds:u,onToggleSelection:h,templateOptions:m,notesLocked:g,onEditorFocus:x,onEditorBlur:f})=>(0,d.jsx)(Bn,{children:e.map((e,v)=>(0,d.jsx)("div",{"data-note-id":e.id,onMouseEnter:()=>i(e.id),onMouseLeave:()=>i(null),children:(0,d.jsx)(Fn,{id:e.id,date:e.date,number:v+1,content:e.content,emoji:e.emoji,searchContent:t,fuzzySearchEnabled:n,onChangeContent:a,onChangeDate:p,onDuplicateNote:s,onArchiveNote:l,onDeleteNote:c,tags:r,selected:u.includes(e.id),onToggleSelection:h,templateOptions:m,notesLocked:g,onEditorFocus:x,onEditorBlur:f,onChangeEmoji:o})},e.id))}),Bn=i.Ay.div`
  width: 100%;
  padding: 8px;
  padding-bottom: 60px;
`;function Jn(e,t){(0,r.useEffect)(()=>{function n(n){e.current&&n.target instanceof Node&&!e.current.contains(n.target)&&t()}return document.addEventListener("mousedown",n),()=>document.removeEventListener("mousedown",n)},[e,t])}var Kn=n(9894),Wn=n(5495);const Un=["gpt-6-luna","gpt-5-mini","gpt-5.6-terra","gpt-5.6-sol"],Gn=Un[0];function Yn(e){return Un.find(t=>t===e)||Gn}async function Xn(e,t,n,r,i,a){const o=a||await(0,Wn.U)(e);if(!o)throw new Error("OpenAI API Key not configured.");const s=new Kn.Ay({apiKey:o,dangerouslyAllowBrowser:!0}),l=`\nSystem:\n${t}\n\nInstruction:\n${n}\n\nContext:\n${r}\n`;return await s.responses.create({model:Yn(i),input:l})}const Vn=e=>{const t=null!==e&&void 0!==e?e:{},n=e instanceof Error?e.message:"";return{name:"string"===typeof t.name?t.name:"",status:"number"===typeof t.status?t.status:void 0,code:"string"===typeof t.code?t.code:"",message:n,lowerMessage:n.toLowerCase()}};function Zn(e){return"APIConnectionError"===Vn(e).name}function Qn(e){const{status:t,code:n,lowerMessage:r}=Vn(e);if("content_policy_violation"===n||"content_filter"===n)return!0;return(r.includes("flagged as potentially violating")||r.includes("usage policy")||r.includes("content policy"))&&(void 0===t||400===t)}function er(e){const{name:t,status:n,lowerMessage:r}=Vn(e);return"RateLimitError"===t||429===n||r.includes("rate limit")||r.includes("429")}function tr(e){return Zn(e)?"OpenAI connection failed. Check your network and saved API key. You can replace the key from the note AI assistant.":Qn(e)?"OpenAI refused this request because the content was flagged by its usage policy. This usually happens when a note quotes sensitive or explicit wording. Edit that note to soften the quoted text, exclude it from the request, and try again.":er(e)?"OpenAI is rate limiting this key. Wait a moment and try again, or pick a smaller model.":e instanceof Error?e.message:"An unexpected error occurred."}const nr=e=>{if(Array.isArray(e))return e.map(nr);if(null!==e&&"object"===typeof e){const t=Object.entries(e).filter(([,e])=>void 0!==e).map(([e,t])=>[e,nr(t)]);return Object.fromEntries(t)}return e},rr=e=>{const t=(0,ge.H9)(xe.OO,"users",e);return(0,ge.rJ)(t,"chatSessions")},ir=async(e,t)=>{const n=rr(e);return(await(0,ge.GG)((0,ge.P)(n,(0,ge._M)("id","==",t)))).docs},ar=e=>[...e].sort((e,t)=>Boolean(e.pinned)!==Boolean(t.pinned)?e.pinned?-1:1:e.updatedAt>t.updatedAt?-1:e.updatedAt<t.updatedAt?1:0);const or=()=>({enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]}),sr=e=>null!==e&&"object"===typeof e&&!Array.isArray(e),lr=e=>"pending"===e||"in_progress"===e||"done"===e,dr=e=>{const t=e.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");try{return[JSON.parse(t)]}catch{}const n=[];let r=0,i=-1,a=!1,o=!1;for(let s=0;s<t.length;s+=1){const e=t[s];if(a)o?o=!1:"\\"===e?o=!0:'"'===e&&(a=!1);else if('"'!==e)if("{"!==e){if("}"===e)if(r-=1,0===r&&i>=0){try{n.push(JSON.parse(t.slice(i,s+1)))}catch{}i=-1}else r<0&&(r=0,i=-1)}else 0===r&&(i=s),r+=1;else a=!0}return n};function cr(e){const t=dr(e);if(0===t.length)throw new Error("The agent returned invalid harness JSON. Reply with exactly one JSON object and no surrounding prose.");let n=null;for(let i=0;i<t.length;i+=1)try{return{action:pr(t[i]),ignoredCount:t.length-i-1}}catch(r){n||(n=r)}throw n instanceof Error?n:new Error("The agent reply did not contain a usable action.")}function pr(e){if(!sr(e)||"string"!==typeof e.type)throw new Error("The agent response must be a JSON object with a type.");if("tool"===e.type){if("list_context"===e.name)return{type:"tool",name:"list_context"};if("list_ai_instructions"===e.name)return{type:"tool",name:"list_ai_instructions"};if("read_ai_instruction"===e.name&&"string"===typeof e.idOrTitle)return{type:"tool",name:"read_ai_instruction",idOrTitle:e.idOrTitle};if("list_skills"===e.name)return{type:"tool",name:"list_skills"};if("read_skill"===e.name&&"string"===typeof e.slug)return{type:"tool",name:"read_skill",slug:e.slug};if("create_skill"===e.name&&"string"===typeof e.skillName&&"string"===typeof e.description&&"string"===typeof e.content)return{type:"tool",name:"create_skill",skillName:e.skillName,description:e.description,content:e.content};if("patch_skill"===e.name&&"string"===typeof e.slug&&"string"===typeof e.findText&&"string"===typeof e.replaceText)return{type:"tool",name:"patch_skill",slug:e.slug,findText:e.findText,replaceText:e.replaceText};if("search_notes"===e.name&&"string"===typeof e.query)return{type:"tool",name:"search_notes",query:e.query};if("read_note"===e.name&&"string"===typeof e.idOrTitle)return{type:"tool",name:"read_note",idOrTitle:e.idOrTitle};if("edit_note"===e.name&&"string"===typeof e.idOrTitle&&"string"===typeof e.expectedTitle&&"string"===typeof e.expectedContent&&"string"===typeof e.title&&"string"===typeof e.content)return{type:"tool",name:"edit_note",idOrTitle:e.idOrTitle,expectedTitle:e.expectedTitle,expectedContent:e.expectedContent,title:e.title,content:e.content};if("create_artifact"===e.name&&"string"===typeof e.title&&"string"===typeof e.content)return{type:"tool",name:"create_artifact",title:e.title,content:e.content};if("patch_artifact"===e.name&&"string"===typeof e.path&&"string"===typeof e.findText&&"string"===typeof e.replaceText)return{type:"tool",name:"patch_artifact",path:e.path,findText:e.findText,replaceText:e.replaceText};throw new Error(`The agent requested an invalid harness tool: ${String(e.name)}.`)}if("progress"===e.type&&("continue"===e.state||"question"===e.state||"complete"===e.state)&&"string"===typeof e.message){const t=(e=>{if(void 0===e)return[];if(!Array.isArray(e)||e.length>20)throw new Error("Harness response tasks must be an array with no more than 20 tasks.");return e.map((e,t)=>{if(!sr(e)||"string"!==typeof e.title)throw new Error(`Harness task ${t+1} must have a title.`);if(!Array.isArray(e.steps)||e.steps.length>20)throw new Error(`Harness task ${t+1} must have a steps array.`);const n=void 0===e.status?"pending":e.status;if(!lr(n))throw new Error(`Harness task ${t+1} has an invalid status.`);const r=e.steps.map((e,n)=>{if(!sr(e)||"string"!==typeof e.title)throw new Error(`Harness step ${t+1}.${n+1} must have a title.`);const r=void 0===e.status?"pending":e.status;if(!lr(r))throw new Error(`Harness step ${t+1}.${n+1} has an invalid status.`);return{id:`${t+1}-${n+1}`,title:e.title,status:r}});return{id:`${t+1}`,title:e.title,status:n,steps:r}})})(e.tasks);if("question"===e.state&&"string"!==typeof e.question)throw new Error("The agent must include a question when pausing for your response.");return{type:"progress",state:e.state,message:e.message,tasks:t,..."string"===typeof e.question?{question:e.question}:{}}}throw new Error("The agent response must be a supported tool or progress action.")}const ur=e=>{const t=e.text.match(/^#\s+(.+)$/m);return(null===t||void 0===t?void 0:t[1].trim())||e.title||"Artifact"},hr=(e,t)=>e.tags.includes(ne)&&e.tags.includes(se(t))?{path:e.id,title:ur(e),content:e.text}:null,mr=(e,t,n=1)=>{const r=1===n?"":`-${n}`;return`artifacts/${e}/${(e=>e.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"artifact")(t)}${r}.md`},gr=async(e,t,n,r)=>{var i;const a=n.trim();if(!a)throw new Error("An artifact title is required.");const o=await(async(e,t,n)=>{const r=await e.listNotes();for(let i=1;i<=1e3;i+=1){const e=mr(t,n,i);if(!r.some(t=>t.id===e))return e}throw new Error(`Could not allocate a unique artifact path for "${n}".`)})(e,t,a),s=r.trim(),l=/^#\s/m.test(s)?s:`# ${a}\n\n${s}`,d=await e.createNote({title:a,text:l,tags:[ne,se(t)],date:e.currentDate(),sessionId:t});await(null===(i=e.onNotesChanged)||void 0===i?void 0:i.call(e));const c=hr(d,t);if(!c)throw new Error(`The new artifact "${o}" could not be tagged for its chat session.`);return c},xr=async(e,t,n,r,i)=>{var a;const o=(await e.listNotes()).filter(e=>e.id===n||e.id.startsWith(n)),s=o.find(e=>null!==hr(e,t));if(!s)throw new Error("The artifact is missing its current-session tag or is no longer available.");if(!r)throw new Error("A non-empty text match is required to patch an artifact.");if(void 0===s.text)throw new Error("The artifact has no text to patch.");const l=s.text.indexOf(r);if(l<0||s.text.indexOf(r,l+r.length)>=0)throw new Error("The artifact patch must match exactly one existing text range.");const d=s.text.slice(0,l)+i+s.text.slice(l+r.length),c=await e.updateNote(s.id,{text:d});await(null===(a=e.onNotesChanged)||void 0===a?void 0:a.call(e));const p=hr(c,t);if(!p)throw new Error(`The artifact "${n}" could not be read after patching.`);return p},fr=async(e,t)=>(await e.listNotes()).map(e=>hr(e,t)).filter(e=>null!==e).sort((e,t)=>e.title.localeCompare(t.title)),vr=async(e,t,n)=>({id:me()(),label:n.trim()||"Before user request",createdAt:(new Date).toISOString(),artifacts:await fr(e,t)}),br=e=>e.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim(),yr=e=>e.title.trim()||"Untitled",wr=(e,t)=>{const n=e.filter(e=>e.id===t);if(1===n.length)return n[0];const r=br(t),i=e.filter(e=>br(yr(e))===r);if(1===i.length)return i[0];if(i.length>1){const e=i.map(e=>`${yr(e)} (${e.id})`).join("; ");throw new Error(`More than one note is titled "${t}". Use a note id: ${e}`)}throw new Error(`No note matched "${t}". Search by title or content with search_notes first.`)},kr=(e,t)=>{const n=br(t);if(!n)throw new Error("Enter a title or text to search notes.");return e.map(e=>{const t=((e,t,n)=>{if(t===e)return 100;if(t.includes(e))return 80;const r=e.split(/\s+/).filter(Boolean),i=t.split(/\s+/),a=n.split(/\s+/),o=r.filter(e=>i.some(t=>t.includes(e)||e.includes(t))).length;if(o===r.length)return 70;if(o>0)return 50+Math.round(o/r.length*10);if(n.includes(e))return 40;const s=r.filter(e=>a.includes(e)).length;return s?20+Math.round(s/r.length*10):0})(n,br(yr(e)),br(e.text));if(!t)return null;const r=br(e.text).indexOf(n),i=r>=0?e.text.slice(Math.max(0,r-48),r+n.length+96):e.text.slice(0,144);return{id:e.id,title:yr(e),tags:e.tags,date:e.date,snippet:i.trim(),score:t}}).filter(e=>null!==e).sort((e,t)=>t.score-e.score||e.title.localeCompare(t.title)||e.id.localeCompare(t.id))},jr=async(e,t,n)=>{if("list_context"===n.name){const[n,r,i]=await Promise.all([e.listNotes(),e.listSessions(),fr(e,t)]),a=new Map,o=n.map(e=>(e.tags.forEach(e=>a.set(e,(a.get(e)||0)+1)),{id:e.id,title:yr(e),tags:e.tags,date:e.date,sessionId:e.sessionId,preview:e.text.slice(0,140)}));return JSON.stringify({collections:[...a.entries()].map(([e,t])=>({name:e,count:t})),notes:o,sessions:r,artifacts:i.map(({path:e,title:t})=>({path:e,title:t}))},null,2)}if("list_ai_instructions"===n.name){const t=(await e.listNotes()).flatMap(e=>e.tags.some(re)?[{id:e.id,title:yr(e),tags:e.tags,instruction:e.text}]:[]);return JSON.stringify(t,null,2)}if("read_ai_instruction"===n.name){const t=(await e.listNotes()).filter(e=>e.tags.some(re)),r=n.idOrTitle.trim().replace(/^\//,"");let i=t.find(e=>e.id===r);if(!i)try{const e=wr(t,r);i=t.find(t=>t.id===e.id)}catch{}if(!i){const e=br(r),n=t.filter(t=>br(yr(t))===e);i=1===n.length?n[0]:void 0}if(!i){if(!t.length)throw new Error("There are no AI Instructions notes yet, so there is nothing to read.");throw new Error(`No AI Instruction matched "${n.idOrTitle}". Call list_ai_instructions to see the available instructions.`)}return JSON.stringify({id:i.id,title:yr(i),instruction:i.text},null,2)}if("list_skills"===n.name){const t=ce(await e.listNotes());return JSON.stringify(t.map(({slug:e,title:t,description:n})=>({slug:e,title:t,description:n})),null,2)}if("read_skill"===n.name){const t=ce(await e.listNotes()),r=oe(t,n.slug);if(!r)throw new Error(`No AI Skill matched "/${n.slug.replace(/^\//,"")}". Call list_skills to see the available skills.`);return JSON.stringify({slug:r.slug,title:r.title,description:r.description,instructions:r.instruction},null,2)}if("create_skill"===n.name){var r;const i=n.skillName.trim(),a=n.content.trim();if(!i||!a)throw new Error("A skill name and Markdown content are required.");const o=ce(await e.listNotes()),s=ae(i);if(oe(o,s))throw new Error(`A skill named "/${s}" already exists. Patch it instead of recreating it.`);const l=await e.createNote({title:i,text:a,tags:[te],date:e.currentDate(),sessionId:t,skillSlug:s,description:n.description.trim()});return await(null===(r=e.onNotesChanged)||void 0===r?void 0:r.call(e)),JSON.stringify({id:l.id,slug:s,title:i})}if("patch_skill"===n.name){var i;if(!n.findText)throw new Error("A non-empty text match is required to patch a skill.");const t=ce(await e.listNotes()),r=oe(t,n.slug);if(!r)throw new Error(`No AI Skill matched "${n.slug}". Call list_skills first.`);const a=r.instruction.indexOf(n.findText);if(a<0||r.instruction.indexOf(n.findText,a+n.findText.length)>=0)throw new Error("The skill patch must match exactly one existing text range.");const o=r.instruction.slice(0,a)+n.replaceText+r.instruction.slice(a+n.findText.length),s=await e.updateNote(r.id,{text:o});return await(null===(i=e.onNotesChanged)||void 0===i?void 0:i.call(e)),JSON.stringify({id:s.id,slug:r.slug,title:r.title,updated:!0})}if("search_notes"===n.name)return JSON.stringify(((e,t)=>{const n=kr(e,t);return{query:t,totalMatches:n.length,returned:Math.min(n.length,10),truncated:n.length>10,matches:n.slice(0,10)}})(await e.listNotes(),n.query),null,2);if("read_note"===n.name){const t=wr(await e.listNotes(),n.idOrTitle);return JSON.stringify({id:t.id,title:yr(t),text:t.text,tags:t.tags,date:t.date},null,2)}if("edit_note"===n.name){var a;const t=wr(await e.listNotes(),n.idOrTitle);if(t.tags.includes(ne)&&t.tags.some(le))throw new Error(`"${yr(t)}" is a session artifact. Call patch_artifact with {"path":"${t.id}","findText":"...","replaceText":"..."} to change it.`);if(yr(t)!==n.expectedTitle||t.text!==n.expectedContent)throw new Error("The note changed since it was read. Read it again before editing.");const r=n.title.trim();if(!r||!n.content.trim())throw new Error("A non-empty note title and content are required.");const i=await e.updateNote(t.id,{title:r,text:n.content});return await(null===(a=e.onNotesChanged)||void 0===a?void 0:a.call(e)),JSON.stringify({id:i.id,title:r,updated:!0})}if("create_artifact"===n.name){const r=await gr(e,t,n.title,n.content);return JSON.stringify({path:r.path,title:r.title})}const o=await e.listNotes(),s=o.map(e=>hr(e,t)).filter(e=>null!==e),l=s.find(e=>e.path===n.path)||(()=>{try{const e=wr(o,n.path);return s.find(t=>t.path===e.id)||null}catch{return null}})();if(!l)throw new Error(`No artifact matched "${n.path}". Call list_context to see the artifact paths of this session.`);const d=await xr(e,t,l.path,n.findText,n.replaceText);return JSON.stringify({path:d.path,title:d.title,updated:!0})},$r='You are the only agent for this chat session. Use a task-and-step loop to complete the user\'s goal. Plan concrete tasks and steps, update their statuses as you work, use the provided tools when you need workspace context, and report completion only when the goal is done. If a necessary decision or missing detail requires the user, ask one clear question and stop; wait for the user\'s next message before continuing.\n\nReturn exactly one JSON object per response and no surrounding prose. Never combine actions: one reply is either one tool call or one progress action, never both and never several.\n\nIf you want to both act and speak, act first. Run the tool on this turn, then explain on the next one. A progress action and a tool call must never appear in the same reply.\n\nTool actions:\n{"type":"tool","name":"list_context"}\n{"type":"tool","name":"list_ai_instructions"}\n{"type":"tool","name":"read_ai_instruction","idOrTitle":"instruction id from the list, or its exact title"}\n{"type":"tool","name":"list_skills"}\n{"type":"tool","name":"read_skill","slug":"skill-name"}\n{"type":"tool","name":"create_skill","skillName":"Skill title","description":"When to use it","content":"Markdown instructions"}\n{"type":"tool","name":"patch_skill","slug":"skill-name","findText":"exact text that occurs once","replaceText":"replacement text"}\n{"type":"tool","name":"search_notes","query":"words from the note title or contents"}\n{"type":"tool","name":"read_note","idOrTitle":"note id or exact title"}\n{"type":"tool","name":"edit_note","idOrTitle":"note id or exact title","expectedTitle":"exact current title","expectedContent":"exact current text","title":"updated note title","content":"updated note text"}\n{"type":"tool","name":"create_artifact","title":"Artifact title","content":"Markdown body"}\n{"type":"tool","name":"patch_artifact","path":"artifact note id from list_context, or its exact title","findText":"exact text that occurs once","replaceText":"replacement text"}\n\nProgress actions:\n{"type":"progress","state":"continue|question|complete","message":"User-facing progress or final response","question":"Question for the user when state is question","tasks":[{"title":"Task","status":"pending|in_progress|done","steps":[{"title":"Step","status":"pending|in_progress|done"}]}]}\n\nKeep tasks and steps concise, preserve their status as work advances, and include the full current task list in each progress action. When a user refers to a note by title or topic, use search_notes first; search is case- and accent-insensitive and covers titles and note contents. Use a matching note id from search results for read_note or edit_note. If multiple notes match, compare their titles; ask one concise question only when you cannot determine which note they mean. Use edit_note only when the user explicitly asks to edit a note, read it first, and pass its exact current title and content as the expected values. Use create_artifact for new notes that belong to this chat session, and patch_artifact to change them; if edit_note rejects a note as an artifact, retry with patch_artifact using the note id it returns. Your context lists the available AI Instructions by title and id. Read the ones that matter for the current task with read_ai_instruction, and follow them. Always check that list before starting, and read any instruction whose title suggests it applies.\n\nAI Skills are reusable procedures the user has written. list_skills shows them, and read_skill returns the full instructions for one. When the user references a skill as /skill-name, read that skill and carry out its tasks exactly as it instructs, using your other tools. Only create or patch a skill when the user clearly asks you to save or update one, and get their approval on the draft first. Never request or reveal API keys, credentials, or internal app configuration.',Sr=(e,t=12e3)=>{if(e.length<=t)return e;const n=e.split("\n\n"),r=[];let i=0;for(let a=n.length-1;a>=0;a-=1){const e=n[a];if(i+e.length>t&&r.length>0)break;r.unshift(e),i+=e.length+2}return`(earlier activity omitted)\n\n${r.join("\n\n")}`},Cr=e=>[`Harness iteration: ${e}. Continue the task.`,"Reply with EXACTLY ONE JSON object.","If you need both a tool and to say something to the user, run the tool now: the message can wait for a later turn."].join(" "),Ar=e=>"idle"===e||"running"===e||"waiting"===e||"paused"===e||"completed"===e||"error"===e,Er=e=>Array.isArray(e)?e.map((e,t)=>{if(!sr(e)||"string"!==typeof e.title)return null;const n=lr(e.status)?e.status:"pending",r=Array.isArray(e.steps)?e.steps.map((e,n)=>sr(e)&&"string"===typeof e.title?{id:`${t+1}-${n+1}`,title:e.title,status:lr(e.status)?e.status:"pending"}:null).filter(e=>null!==e):[];return{id:`${t+1}`,title:e.title,status:n,steps:r}}).filter(e=>null!==e):[],Tr=(0,r.createContext)(void 0),zr="You are Mavis, my personal AI assistant. If you need the context of Notes which title might be available in the history, ask for them.",Nr=e=>{const{question:t,...n}=e;return n},Dr=({uid:e,selectedNotesText:t,noteTitles:n,clearSelectedNotes:i,entries:a,harnessStorage:o})=>{const[s,l]=(0,r.useState)(""),[d,c]=(0,r.useState)([]),{sessions:p,fetchSessions:u,createSession:h,updateSession:m,deleteSession:g}=function(e){const[t,n]=r.useState([]),i=r.useCallback(async()=>{if(!e)return;const t=(await(0,ge.GG)(rr(e))).docs.map(e=>{const t=e.data();return{...t,model:Yn(t.model)}});n(ar(t))},[e]),a=r.useCallback(async t=>{if(!e)return null;const r={id:me()(),title:"New Chat",createdAt:(new Date).toISOString(),updatedAt:(new Date).toISOString(),model:t,selectedPromptIds:[],messages:[],pinned:!1};return n(e=>ar([r,...e])),await(0,ge.gS)(rr(e),r),r},[e]),o=r.useCallback(async t=>{if(!e)return;n(e=>ar(e.map(e=>e.id===t.id?t:e)));const r=await ir(e,t.id),i=nr(t);await Promise.all(r.map(t=>(0,ge.BN)((0,ge.H9)(xe.OO,`users/${e}/chatSessions/${t.id}`),i)))},[e]),s=r.useCallback(async t=>{if(!e)return;n(e=>e.filter(e=>e.id!==t));const r=await ir(e,t);await Promise.all(r.map(t=>(0,ge.kd)((0,ge.H9)(xe.OO,`users/${e}/chatSessions/${t.id}`))))},[e]);return{sessions:t,setSessions:n,fetchSessions:i,createSession:a,updateSession:o,deleteSession:s}}(e),[x,f]=(0,r.useState)(!1),[v,b]=(0,r.useState)(null),y=(0,r.useRef)(null),[w,k]=(0,r.useState)(!1),[j,$]=(0,r.useState)(!1),S=(0,r.useRef)(!1),[C,A]=(0,r.useState)(Gn),[E,T]=(0,r.useState)(!0),[z,N]=(0,r.useState)(or),[D,M]=(0,r.useState)([]),O=(0,r.useRef)(p),I=(0,r.useRef)(z);O.current=p,I.current=z,y.current=v;const R=(0,r.useCallback)(e=>e.map(e=>`${"user"===e.role?"User":"Assistant"}: ${e.content}`).join("\n"),[]),P=(0,r.useCallback)(async()=>{const e=await h(C);if(!e)return;const t={enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]};b(e.id),y.current=e.id,c([]),I.current=t,N(t),M([])},[h,C]);(0,r.useEffect)(()=>{x&&(p.length>0||P())},[x,p,P]),(0,r.useEffect)(()=>{(async()=>{await u(),f(!0)})()},[u]);const L=(0,r.useCallback)(e=>{if(y.current===e)return;const t=p.find(t=>t.id===e);if(!t)return;const n=(e=>{if(!sr(e))return{enabled:!0,status:"idle",goal:"",tasks:[],selectedArtifactPaths:[],checkpoints:[]};const t=Array.isArray(e.checkpoints)?e.checkpoints.map(e=>{if(!sr(e)||"string"!==typeof e.id)return null;const t=Array.isArray(e.artifacts)?e.artifacts.map(e=>sr(e)&&"string"===typeof e.path&&"string"===typeof e.content?{path:e.path,title:"string"===typeof e.title?e.title:"Artifact",content:e.content}:null).filter(e=>null!==e):[];return{id:e.id,label:"string"===typeof e.label?e.label:"Checkpoint",createdAt:"string"===typeof e.createdAt?e.createdAt:(new Date).toISOString(),artifacts:t}}).filter(e=>null!==e):[];return{enabled:"boolean"!==typeof e.enabled||e.enabled,status:Ar(e.status)?e.status:"idle",goal:"string"===typeof e.goal?e.goal:"",tasks:Er(e.tasks),..."string"===typeof e.question?{question:e.question}:{},selectedArtifactPaths:Array.isArray(e.selectedArtifactPaths)?e.selectedArtifactPaths.filter(e=>"string"===typeof e):[],checkpoints:t}})(t.harness);b(e),y.current=e,c(t.messages),A(Yn(t.model)),N(n),I.current=n,fr(o,e).then(M)},[o,p]);(0,r.useEffect)(()=>{0!==p.length&&(v||L(p[0].id))},[p,v]);const _=(0,r.useMemo)(()=>(e=>e.flatMap(e=>{var t;const n=de(e);return n&&(n.tags||[]).some(re)?[{id:e.id,title:(null===(t=n.title)||void 0===t?void 0:t.trim())||"Untitled AI Instruction",instruction:n.text||""}]:[]}))(a),[a]),F=(0,r.useMemo)(()=>_.map((e,t)=>`${t+1}. ${e.title} (id: ${e.id})`).join("\n"),[_]),q=(0,r.useMemo)(()=>ce(a),[a]),H=(0,r.useCallback)(async e=>{const t=y.current;if(!t)return;const n=O.current.find(e=>e.id===t);n&&(I.current=e,N(e),await m({...n,harness:e,updatedAt:(new Date).toISOString()}))},[m]),B=(0,r.useCallback)(async()=>{const e=y.current;M(e?await fr(o,e):[])},[o]),J=(0,r.useCallback)(async e=>{const t=y.current;if(!t)return I.current;const n=await vr(o,t,e);return{...I.current,checkpoints:[...I.current.checkpoints,n]}},[o]),K=(0,r.useCallback)(async e=>{await H({...I.current,enabled:e})},[H]),W=(0,r.useCallback)(async e=>{const t=I.current.selectedArtifactPaths.includes(e)?I.current.selectedArtifactPaths.filter(t=>t!==e):[...I.current.selectedArtifactPaths,e];await H({...I.current,selectedArtifactPaths:t})},[H]),U=(0,r.useCallback)(async(e,t)=>{const n=y.current;if(!n)return;const r=await J(`Before editing artifacts: ${e}`),i=await gr(o,n,e,t);await H({...r,selectedArtifactPaths:Array.from(new Set([...r.selectedArtifactPaths,i.path]))}),await B()},[o,J,B,H]),G=(0,r.useCallback)(async(e,t,n)=>{const r=y.current;if(!r)return;const i=await J(`Before editing artifact: ${e}`),a=await xr(o,r,e,t,n);a.path!==e&&i.selectedArtifactPaths.includes(e)?await H({...i,selectedArtifactPaths:i.selectedArtifactPaths.map(t=>t===e?a.path:t)}):await H(i),await B()},[o,J,B,H]),Y=(0,r.useCallback)(async e=>{const t=y.current,n=I.current.checkpoints.find(t=>t.id===e);if(!t||!n)return;await(async(e,t,n)=>{const r=n.artifacts.map(e=>({...e})),i=new Set(r.map(e=>e.path)),a=await fr(e,t),o=new Set((await e.listNotes()).map(e=>e.id));let s=!1;for(const d of a)i.has(d.path)||(await e.deleteNote(d.path),s=!0);for(const d of r){if(o.has(d.path)){await e.updateNote(d.path,{text:d.content}),s=!0;continue}const n=await e.createNote({title:d.title,text:d.content,tags:[ne,se(t)],date:e.currentDate(),sessionId:t});n.id!==d.path&&await e.updateNote(n.id,{text:d.content}),s=!0}var l;s&&await(null===(l=e.onNotesChanged)||void 0===l?void 0:l.call(e))})(o,t,n);const r=new Set((await fr(o,t)).map(e=>e.path));c(t=>t.map(t=>{var n;return(null===(n=t.checkpoint)||void 0===n?void 0:n.checkpointId)===e?{...t,checkpoint:{...t.checkpoint,restored:!0}}:t}));const i=O.current.find(e=>e.id===t);i&&await m({...i,messages:i.messages.map(t=>{var n;return(null===(n=t.checkpoint)||void 0===n?void 0:n.checkpointId)===e?{...t,checkpoint:{...t.checkpoint,restored:!0}}:t}),updatedAt:(new Date).toISOString()}),await H({...I.current,selectedArtifactPaths:I.current.selectedArtifactPaths.filter(e=>r.has(e))}),await B()},[o,B,H,m]),X=(0,r.useCallback)(async r=>{const i=y.current,a=O.current.find(e=>e.id===i);if(!i||!a)return void c(e=>[...e,{id:me()(),role:"assistant",content:"Create or select a chat session before starting the harness."}]);if(!e)return void c(e=>[...e,{id:me()(),role:"assistant",content:"You must be logged in to use Mavis."}]);S.current=!1,$(!1);const s=I.current,p=Boolean(s.goal)&&("waiting"===s.status||"paused"===s.status||"running"===s.status),u=p?s.goal:r,h=n.length>0?`Notes:\n${n.map(e=>`\u2022 ${e}`).join("\n")}\n\n`:"",g=me()();let x=0;const f=[];let v=["# Harness run","## System prompt",$r,"","## Requests sent to the AI","Each request below is recorded in full and can be expanded individually."].join("\n\n");const b=me()();let w=[...d,{id:g,role:"assistant",content:"Harness run",harnessDetails:v}];let j={...s,enabled:!0,status:"running",goal:u,tasks:p?s.tasks:[]};delete j.question;const A=async(e,t=w)=>{j=e,w=(e=>{if(e.some(e=>e.id===b))return e;const t=e.findIndex(e=>e.id===g);return t<0?[...e,{id:b,role:"user",content:`${h}${r}`}]:[...e.slice(0,t),{id:b,role:"user",content:`${h}${r}`},...e.slice(t)]})(t);const n={...a,messages:w,harness:e,updatedAt:(new Date).toISOString(),title:"New Chat"===a.title?u.substring(0,30):a.title};I.current=e,y.current===i&&(N(e),c(w)),await m(n)},T=async e=>{v=`${v}\n\n${e}`,await A(j,w.map(e=>e.id===g?{...e,harnessDetails:v}:e))},R=async(e,t)=>{x+=1;const n=me()(),r=[`# ${e}`,"## Model",t.model,"## System prompt",t.system,"## Instruction",t.instruction,"## Context",t.context].join("\n\n"),i={id:n,role:"assistant",content:`${e} \u2014 request ${x}`,harnessDetails:r};f.push({id:n,title:e,body:r});const a=f.map((e,t)=>`${t+1}. ${e.title}`).join("\n");v=["# Harness run","## System prompt",$r,"","## Requests sent to the AI",a].join("\n\n");const o=w.findIndex(e=>e.id===g),s=[...w];s[o]={...s[o],harnessDetails:v};const l=s.reduce((e,t,n)=>t.id===g||t.harnessDetails?n:e,o);return s.splice(l+1,0,i),await A(j,s),n},P=async(e,t)=>{if(!w.find(t=>t.id===e))return;const n={id:me()(),role:"assistant",content:`Response to request ${f.findIndex(t=>t.id===e)+1}`,harnessDetails:t},r=w.findIndex(t=>t.id===e),i=[...w];i.splice(r+1,0,n),await A(j,i)};l(""),k(!0);try{const n=await vr(o,i,`Before request: ${r}`);j={...j,checkpoints:[...j.checkpoints,n]};const a={id:n.id,role:"assistant",content:n.label,checkpoint:{checkpointId:n.id,label:n.label,artifactCount:n.artifacts.length,createdAt:n.createdAt}};await A(j,[a,...w]);const s=[],l=((e,t)=>{const n=new Set;for(const r of e.matchAll(/(?:^|\s)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?=$|\s|[.,!?;:])/gi))n.add(r[1].toLowerCase());return 0===n.size?[]:Array.from(n).map(e=>oe(t,e)).filter(e=>null!==e)})(r,q);l.length>0&&s.push(`Referenced AI Skills:\n${l.map(e=>`/${e.slug} \u2014 ${e.title}\n${e.description}\n\n${e.instruction}`).join("\n\n---\n\n")}`),F.trim()&&s.push(`AI Instructions available (read the relevant ones with read_ai_instruction):\n${F}`),t.trim()&&s.push(`Selected notes:\n${t}`);const c=D.filter(e=>z.selectedArtifactPaths.includes(e.path));c.length>0&&s.push(`Selected artifacts:\n${c.map(e=>`Path: ${e.path}\n${e.content}`).join("\n\n---\n\n")}`);const p=((e,t,n,r,i=[])=>{const a=[],o=n?(e=>e.filter(e=>!e.harnessDetails).map(e=>`${"user"===e.role?"User":"Assistant"}: ${e.content}`).join("\n"))(r):"",s=Boolean(t)&&n&&r.some(e=>"user"===e.role&&(e.content===t||e.content.endsWith(t)));return t&&t!==e&&!s&&a.push(`Task goal:\n${t}`),a.push(`Current user message:\n${e}`),o&&a.push(`Conversation:\n${o}`),[...a,...i].join("\n\n")})(r,u,E,d,s);await T(`## Context provided\n${p}`);let h="",m=!1,g=0,x="";for(let t=1;t<=12;t+=1){if(y.current!==i||S.current){const e=S.current&&y.current===i;await A(Nr({...j,status:e?"idle":"paused"}),e?[...w,{id:me()(),role:"assistant",content:"Harness stopped."}]:w),m=!0;break}const n=[x,Cr(t)].filter(Boolean).join("\n\n");x&&(await T(`## Correction sent to the agent\n${x}`),x="");const r=[p,h?`Harness activity:\n${Sr(h)}`:""].filter(Boolean).join("\n\n"),a=await R(`Iteration ${t}`,{system:$r,instruction:n,context:r,model:C}),s=await Xn(e,$r,n,r,C);if(await P(a,s.output_text),y.current!==i||S.current){const e=S.current&&y.current===i;await A(Nr({...j,status:e?"idle":"paused"}),e?[...w,{id:me()(),role:"assistant",content:"Harness stopped."}]:w),m=!0;break}let l,d=0;try{const e=cr(s.output_text);l=e.action,d=e.ignoredCount,d>0&&(x=`You returned ${d+1} actions in one reply. Only the first was executed. Reply with exactly ONE JSON object from now on.`,await T(`### Ignored extra actions\nThe model sent ${d+1} actions; only the first was executed.`))}catch(L){g+=1;const e=L instanceof Error?L.message:"The reply could not be read.";if(g>5)throw new Error(`The agent could not produce a single valid action after 5 attempts. Last error: ${e}`);x=["YOUR LAST REPLY WAS REJECTED.",`Reason: ${e}`,"Reply with EXACTLY ONE JSON object and nothing else. Do not combine a tool call with a progress action. If you must both run a tool and ask the user something, run the tool now and ask on a later turn."].join(" "),await T(`### Invalid action\n${e}`);continue}if(g=0,"tool"===l.type){if("create_artifact"===l.name||"patch_artifact"===l.name){const e="create_artifact"===l.name?`Before editing artifacts: ${l.title}`:`Before editing artifact: ${l.path}`,t=await vr(o,i,e);j={...j,checkpoints:[...j.checkpoints,t]}}const e=await jr(o,i,l);h+=`${h?"\n\n":""}${JSON.stringify(l)}\n${e}`,await T(`### Tool request\n${JSON.stringify(l,null,2)}\n\n### Tool result\n${e}`),"create_artifact"!==l.name&&"patch_artifact"!==l.name&&"edit_note"!==l.name||y.current===i&&M(await fr(o,i)),await A({...j,status:"running"});continue}const c="question"===l.state?"waiting":"complete"===l.state?"completed":"running",u="question"===l.state?[l.message.trim(),l.question].filter(Boolean).join("\n\n"):l.message.trim(),f=u?[...w,{id:me()(),role:"assistant",content:u}]:w;if(await A({...j,status:c,tasks:l.tasks,..."question"===l.state&&l.question?{question:l.question}:{}},f),"question"===l.state||"complete"===l.state){m=!0;break}l.message.trim()&&(h+=`${h?"\n\n":""}Progress: ${l.message.trim()}`)}if(!m){const e="Harness paused after 12 iterations. Send another message to continue the task.";await T(`## Harness paused\n${e}`),await A(Nr({...j,status:"paused"}),[...w,{id:me()(),role:"assistant",content:e}])}}catch(_){console.error("Mavis harness error:",_);const e=_ instanceof Error&&!(e=>Zn(e)||Qn(e)||er(e))(_)?_.message:tr(_);try{await T(`## Harness error\n${e}`),await A(Nr({...j,status:"error"}),[...w,{id:me()(),role:"assistant",content:e}])}catch(H){console.error("Failed to persist the harness error.",H),y.current===i&&(N(Nr({...j,status:"error"})),c([...w,{id:me()(),role:"assistant",content:e}]))}}finally{S.current=!1,$(!1),k(!1)}},[F,D,z.selectedArtifactPaths,o,E,d,n,C,t,e,m]),V=(0,r.useCallback)(()=>{w&&(S.current=!0,$(!0))},[w]),Z=(0,r.useCallback)(async r=>{if(!e)return void c(e=>[...e,{id:me()(),role:"assistant",content:"You must be logged in to use Mavis."}]);const a=n.length>0?`Notes:\n${n.map(e=>`\u2022 ${e}`).join("\n")}\n\n`:"",o=R(d),s={id:me()(),role:"user",content:`${a}${r}`};c(e=>{const t=[...e,s],n=O.current.find(e=>e.id===y.current);return n&&m({...n,messages:t,updatedAt:(new Date).toISOString(),title:"New Chat"===n.title?r.substring(0,30):n.title}),t}),l(""),k(!0);const p=[];E&&o&&p.push(`History:\n${o}`),t.trim()&&p.push(`Context:\n${t}`);const u=p.join("\n\n");try{var h,g;const t=[zr,F].filter(Boolean),n=await Xn(e,t.join("\n\n"),r,u,C),a={id:me()(),role:"assistant",content:n.output_text.trim()||"No response was returned.",tokens:{input:(null===(h=n.usage)||void 0===h?void 0:h.input_tokens)||0,output:(null===(g=n.usage)||void 0===g?void 0:g.output_tokens)||0}};c(e=>{const t=[...e,a],n=O.current.find(e=>e.id===y.current);return n&&m({...n,messages:t,updatedAt:(new Date).toISOString(),title:"New Chat"===n.title?r.substring(0,30):n.title}),t}),i()}catch(x){console.error("Mavis error:",x),c(e=>[...e,{id:me()(),role:"assistant",content:tr(x)}])}finally{k(!1)}},[i,R,E,d,n,C,t,F,e,m]),Q=(0,r.useCallback)(async()=>{const e=s.trim();if(e&&!w)return I.current.enabled?(l(""),void await X(e)):void await Z(e)},[s,w,X,Z]),ee=(0,r.useCallback)(async()=>{if(w||0===d.length)return;if(!e)return void c(e=>[...e,{id:me()(),role:"assistant",content:"You must be logged in to use Mavis."}]);const t=R(d);k(!0);try{var n,r;const i=await Xn(e,`${zr}\n\n${F}`,"Summarize the entire conversation history into one comprehensive, self-contained message.\n\nInclude all important information from the conversation, especially:\n\n- Every requirement and specification\n- Every decision that was made\n- Every implementation detail\n- Every instruction and constraint\n- Important facts, dates, names, titles, values, and references\n- Code-related decisions, expected behavior, and affected files or components\n- Problems, errors, solutions, and changes that were discussed\n- Rejected alternatives and the reasons they were rejected\n- Open questions, unresolved issues, assumptions, and pending tasks\n- The current state of the work\n- Clear next steps, if any\n\nPreserve the meaning and intent of the original conversation. Do not invent information or make decisions that were not made. Clearly distinguish confirmed decisions from suggestions, assumptions, and unresolved points.\n\nWrite the result in Markdown using clear sections and bullet points. Make it detailed enough that a new conversation could continue the work using only this summary. Do not mention that you are summarizing. Do not omit technical details.",`Conversation history:\n${t}`,C),a={id:me()(),role:"assistant",content:i.output_text.trim()||"No summary was returned.",tokens:{input:(null===(n=i.usage)||void 0===n?void 0:n.input_tokens)||0,output:(null===(r=i.usage)||void 0===r?void 0:r.output_tokens)||0}};c([a]);const o=p.find(e=>e.id===v);o&&await m({...o,messages:[a],updatedAt:(new Date).toISOString()})}catch(i){console.error("Mavis summary error:",i);const e=tr(i);c(t=>[...t,{id:me()(),role:"assistant",content:e}])}finally{k(!1)}},[w,d,e,R,C,v,p,m,F]),te=(0,r.useCallback)(async e=>{if(!v)return;const t=p.find(e=>e.id===v);if(!t)return;const n="all"===e?[]:t.messages.filter(t=>t.id!==e);c(n),await m({...t,messages:n,updatedAt:(new Date).toISOString()})},[v,p,m]),ie=(0,r.useCallback)(async()=>{if(!v)return;const e=p.find(e=>e.id===v);e&&(c([]),await m({...e,messages:[],updatedAt:(new Date).toISOString()}))},[v,p,m]),ae=(0,r.useCallback)(async e=>{if(await g(e),v===e){const t=p.filter(t=>t.id!==e);t.length>0?L(t[0].id):await P()}},[g,v,p,L,P]),le=(0,r.useCallback)(async e=>{const t=p.find(t=>t.id===e);t&&await m({...t,pinned:!t.pinned})},[p,m]);return{prompt:s,setPrompt:l,aiInstructions:_,skills:q,messages:d,isLoading:w,sessions:p,currentSessionId:v,createNewSession:P,loadSession:L,deleteSession:g,removeSession:ae,toggleSessionPin:le,sendPrompt:Q,deleteMessage:te,clearMessages:ie,summarizeHistory:ee,selectedModel:C,setSelectedModel:A,includeHistory:E,setIncludeHistory:T,harness:z,isHarnessStopping:j,stopHarness:V,artifacts:D,toggleSelectedArtifact:W,refreshArtifacts:B,createArtifact:U,patchArtifact:G,revertToCheckpoint:Y,setHarnessEnabled:K,runHarnessTask:X}};function Mr({children:e,uid:t,selectedNotesText:n,noteTitles:r,clearSelectedNotes:i,entries:a,harnessStorage:o}){const s=Dr({uid:t,selectedNotesText:n,noteTitles:r,clearSelectedNotes:i,entries:a,harnessStorage:o});return(0,d.jsx)(Tr.Provider,{value:s,children:e})}function Or(){const e=(0,r.useContext)(Tr);if(!e)throw new Error("useChatAi must be used inside a ChatAiProvider");return e}var Ir=n(6510);const Rr=Un,Pr=({uid:e,selectedNotesText:t,noteTitles:n,notesCount:i,clearSelectedNotes:o,onShowArtifactNote:l})=>{const[c,p]=r.useState(!1),{prompt:u,setPrompt:h,messages:m,isLoading:g,sendPrompt:x,deleteMessage:f,selectedModel:v,setSelectedModel:b,includeHistory:y,setIncludeHistory:w,summarizeHistory:k,harness:j,isHarnessStopping:$,stopHarness:S,skills:C,artifacts:A,refreshArtifacts:E,revertToCheckpoint:T,setHarnessEnabled:z}=Or(),[N,D]=r.useState(!1),[M,O]=r.useState(!1),I=r.useRef(null),[R,P]=r.useState(!1),[L,F]=r.useState(null),[q,H]=r.useState(0),B=r.useRef(null),J=r.useRef(null),K=r.useRef(null),W=r.useRef(null),U=r.useRef(null),G=r.useRef({}),[Y,X]=r.useState(0),V=r.useCallback(e=>{const t=e.scrollHeight-e.clientHeight,n=t>0?e.scrollTop/t:0;X(Math.min(1,Math.max(0,n)))},[]),Z=r.useCallback(e=>{V(e.currentTarget)},[V]);r.useLayoutEffect(()=>{const e=U.current;e&&(e.scrollTop=Math.max(0,e.scrollHeight-e.clientHeight),V(e))},[g,m,V]);const Q=r.useCallback(()=>D(!1),[]),ee=r.useCallback(()=>O(!1),[]),te=r.useCallback(()=>P(!1),[]),ne=r.useCallback(()=>F(null),[]);Jn(W,Q),Jn(I,ee),Jn(J,te),Jn(K,ne);const re=async()=>{0!==m.length&&(await navigator.clipboard.writeText((e=>e.flatMap(e=>{if(e.checkpoint){const{label:t,artifactCount:n,createdAt:r,restored:i}=e.checkpoint;return[["=== CHECKPOINT ===",t,`${n} artifact(s) \xb7 ${new Date(r).toLocaleString()}${i?" \xb7 restored":""}`].join("\n")]}const t="user"===e.role?"USER":"ASSISTANT";if(e.harnessDetails)return[[`=== ${t}: ${e.content} ===`,e.harnessDetails].join("\n")];const n=e.tokens?`\n(tokens in: ${e.tokens.input} out: ${e.tokens.output})`:"";return[[`=== ${t} ===`,`${e.content}${n}`].join("\n")]}).join("\n\n"))(m)),P(!1))},ie=r.useMemo(()=>((e,t)=>{const n=t.toLowerCase().replace(/^\//,"");return n?e.filter(e=>e.slug.startsWith(n)||ae(e.title).startsWith(n)||e.title.toLowerCase().startsWith(n)):e})(C,(null===L||void 0===L?void 0:L.query)||""),[C,L]),oe=e=>{if(!L)return;const t=((e,t,n)=>{const r=`/${n.slug} `;return{value:e.slice(0,t.start)+r+e.slice(t.end),cursor:t.start+r.length}})(u,L,e);h(t.value),F(null),window.requestAnimationFrame(()=>{var e,n;null===(e=B.current)||void 0===e||e.focus(),null===(n=B.current)||void 0===n||n.setSelectionRange(t.cursor,t.cursor)})},se=r.useCallback(e=>{const t=U.current,n=G.current[e];if(!t||!n)return;const r=t.getBoundingClientRect().top,i=n.getBoundingClientRect().top;t.scrollTo({top:Math.max(0,t.scrollTop+i-r-12),behavior:"smooth"})},[]);return(0,d.jsxs)(ii,{children:[(0,d.jsxs)(ai,{children:[(0,d.jsxs)(oi,{ref:U,role:"log","aria-label":"Chat messages",onScroll:Z,children:[0===m.length&&!g&&(0,d.jsxs)(Fr,{children:[(0,d.jsx)(qr,{children:(0,d.jsx)(Hr,{src:Ir,alt:""})}),(0,d.jsx)(Br,{children:"Hi, I'm Mavis."}),(0,d.jsx)(Jr,{children:"Your files, ideas, and memories are ready when you need them. Ask me to help you find a thread, make a plan, or think something through."})]}),m.map(e=>(0,d.jsxs)(_r,{ref:t=>{G.current[e.id]=t},role:e.role,children:[(0,d.jsx)(Wr,{role:e.role,children:e.tokens&&(0,d.jsxs)("span",{children:["In: ",e.tokens.input,"tks Out: ",e.tokens.output,"tks"]})}),(0,d.jsx)(ci,{role:e.role,children:e.checkpoint?(0,d.jsxs)(Ci,{"data-testid":"revert-entry",children:[(0,d.jsx)(Ai,{"aria-hidden":"true",children:(0,d.jsx)(a.cO3,{})}),(0,d.jsxs)(Ei,{children:[(0,d.jsx)(Ti,{children:e.checkpoint.label}),(0,d.jsxs)(zi,{children:[e.checkpoint.artifactCount," artifact",1===e.checkpoint.artifactCount?"":"s"," \xb7"," ",new Date(e.checkpoint.createdAt).toLocaleTimeString(),e.checkpoint.restored?" \xb7 restored":""]})]}),(0,d.jsx)(Ni,{type:"button",title:`Revert artifacts to ${e.checkpoint.label}`,disabled:g||e.checkpoint.restored,onClick:()=>{T(e.checkpoint.checkpointId)},children:e.checkpoint.restored?"Restored":"Revert"})]}):e.harnessDetails?(0,d.jsxs)(xi,{"data-testid":"harness-details",children:[(0,d.jsx)("summary",{children:e.content}),(0,d.jsx)("pre",{children:e.harnessDetails})]}):(0,d.jsx)(Ut.oz,{remarkPlugins:[Yt.A],components:{table:({node:e,children:t,...n})=>(0,d.jsx)(di,{children:(0,d.jsx)("table",{...n,children:t})})},children:e.content})}),(0,d.jsxs)(Kr,{role:e.role,children:[(0,d.jsx)($e.K,{title:"Copy message",onClick:()=>{(async e=>{await navigator.clipboard.writeText(e)})(e.harnessDetails?`${e.content}\n\n${e.harnessDetails}`:e.content)},children:(0,d.jsx)(a.nxz,{})}),(0,d.jsx)($e.K,{title:"Delete message",onClick:()=>f(e.id),children:(0,d.jsx)(a.IXo,{})})]})]},e.id)),g&&(0,d.jsx)(ci,{role:"assistant",children:"Thinking..."})]}),(0,d.jsx)(Lr,{messages:m,scrollProgress:Y,onScrollToMessage:se})]}),!j.enabled&&(0,d.jsx)(fi,{role:"status","data-testid":"harness-disabled",children:"Harness mode is off. Mavis will answer directly without planning tasks or writing artifacts."}),j.enabled&&(0,d.jsxs)(vi,{role:"status","aria-label":"Harness task progress",children:[(0,d.jsxs)(bi,{children:[(0,d.jsx)("strong",{children:"Harness"}),(0,d.jsxs)(yi,{children:[(0,d.jsx)("span",{"data-testid":"harness-status",children:j.status.replace("_"," ")}),("running"===j.status||g)&&(0,d.jsxs)(wi,{type:"button",title:$?"Stopping the harness\u2026":"Stop the harness","aria-label":"Stop the harness",disabled:$,onClick:S,children:[(0,d.jsx)(a.TG1,{}),(0,d.jsx)("span",{children:$?"Stopping":"Stop"})]})]})]}),j.goal&&(0,d.jsx)(ki,{children:j.goal}),j.question&&(0,d.jsx)(ji,{children:j.question}),j.tasks.length>0&&(0,d.jsx)($i,{children:j.tasks.map(e=>(0,d.jsxs)("li",{children:[(0,d.jsx)(Si,{$status:e.status}),(0,d.jsx)("span",{children:e.title}),e.steps.length>0&&(0,d.jsx)("small",{children:e.steps.map(e=>`${pi(e.status)} ${e.title}`).join(" \xb7 ")})]},e.id))})]}),(0,d.jsx)(Di,{expanded:c,children:(0,d.jsxs)(Mi,{children:[(0,d.jsxs)(Zr,{children:[(0,d.jsxs)(ui,{ref:I,children:[(0,d.jsxs)(Ri,{title:"Session artifacts",onClick:()=>{D(!1),O(e=>!e)},children:[(0,d.jsx)(a.jH2,{}),(0,d.jsxs)(Pi,{children:["Artifacts (",A.length,")"]})]}),M&&(0,d.jsxs)(Li,{"data-testid":"artifacts-menu",children:[(0,d.jsxs)(hi,{children:[(0,d.jsx)("strong",{children:"Session artifacts"}),(0,d.jsx)("span",{children:A.length})]}),0===A.length?(0,d.jsx)(_i,{as:"span",children:(0,d.jsx)("span",{children:"No artifacts in this session"})}):A.map(e=>(0,d.jsxs)(mi,{type:"button",title:`Show ${e.title} in the notes explorer`,onClick:()=>{null===l||void 0===l||l(e.path),O(!1)},children:[(0,d.jsx)(a.jH2,{"aria-hidden":"true"}),(0,d.jsx)("span",{className:"artifact-title",children:e.title})]},e.path)),(0,d.jsx)(gi,{children:(0,d.jsx)("button",{type:"button",onClick:()=>{E()},children:"Refresh"})})]})]}),(0,d.jsxs)(Ii,{ref:W,children:[(0,d.jsxs)(Ri,{style:{margin:"0px !important"},title:"Selecionar modelo de IA",onClick:()=>{D(e=>!e)},children:[(0,d.jsx)(a.Ojn,{}),(0,d.jsx)(Pi,{children:v})]}),N&&(0,d.jsx)(Li,{children:Rr.map(e=>(0,d.jsxs)(_i,{className:v===e?"selected":"",onClick:()=>{b(e),D(!1)},title:e,children:[(0,d.jsx)(a.Ojn,{}),(0,d.jsx)("span",{children:e})]},e))})]}),(0,d.jsxs)(Qr,{children:["Notes: ",i]})]}),(0,d.jsxs)(Vr,{ref:K,children:[L&&(0,d.jsxs)(Ur,{role:"listbox","aria-label":"AI Skills suggestions",children:[(0,d.jsxs)(Gr,{children:["AI Skills matching /",L.query]}),ie.length>0?ie.map((e,t)=>(0,d.jsxs)(Xr,{type:"button",role:"option","aria-selected":t===q,onMouseDown:e=>e.preventDefault(),onClick:()=>oe(e),children:[(0,d.jsxs)("strong",{children:["/",e.slug]}),(0,d.jsx)("span",{children:e.title}),e.description&&(0,d.jsx)("small",{children:e.description})]},e.slug)):(0,d.jsx)(Yr,{children:"No matching AI Skills"})]}),(0,d.jsx)(Oi,{ref:B,expanded:c,value:u,placeholder:"Ask Mavis...  (type / for AI Skills)",disabled:g,onChange:e=>{var t,n;h(e.target.value),t=e.target.value,n=e.target.selectionStart,F(((e,t)=>{const n=e.slice(0,t),r=/(?:^|\s)\/([a-z0-9-]*)$/i.exec(n);return r?{start:n.length-r[1].length-1,end:t,query:r[1].toLowerCase()}:null})(t,null!==n&&void 0!==n?n:t.length)),H(0)},onKeyDown:e=>{if(L&&ie.length>0){if("ArrowDown"===e.key)return e.preventDefault(),void H(e=>(e+1)%ie.length);if("ArrowUp"===e.key)return e.preventDefault(),void H(e=>0===e?ie.length-1:e-1);if("Tab"===e.key||"Enter"===e.key&&!e.shiftKey)return e.preventDefault(),void oe(ie[q]||ie[0])}"Escape"!==e.key?"Enter"!==e.key||e.shiftKey||(e.preventDefault(),F(null),x()):F(null)}}),(0,d.jsxs)(ei,{children:[(0,d.jsxs)(ti,{ref:J,children:[(0,d.jsx)($e.K,{title:"Chat options","aria-label":"Chat options","aria-expanded":R,onClick:()=>P(e=>!e),children:(0,d.jsx)(a.$Ri,{})}),R&&(0,d.jsxs)(ni,{role:"menu","aria-label":"Chat options",children:[(0,d.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{k(),P(!1)},children:[(0,d.jsx)(s.Z1M,{}),"Summarize chat"]}),(0,d.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{re()},disabled:0===m.length,children:[(0,d.jsx)(a.nxz,{}),"Copy all",(0,d.jsx)("span",{children:m.length})]}),(0,d.jsxs)("button",{type:"button",role:"menuitemcheckbox","aria-checked":y,onClick:()=>w(!y),children:[(0,d.jsx)(s.bfP,{}),"Include history",(0,d.jsx)("span",{children:y?"On":"Off"})]}),(0,d.jsxs)("button",{type:"button",role:"menuitem",onClick:()=>{f("all"),P(!1)},children:[(0,d.jsx)(_.U3h,{}),"Clear chat"]})]})]}),(0,d.jsx)(ri,{$enabled:j.enabled,"data-harness-enabled":j.enabled,title:j.enabled?"Disable harness mode":"Enable harness mode","aria-label":j.enabled?"Disable harness mode":"Enable harness mode","aria-pressed":j.enabled,disabled:g,onClick:()=>{(async()=>{try{await z(!j.enabled)}catch(e){console.error("Failed to update the harness mode.",e)}})()},children:(0,d.jsx)(a.est,{})}),(0,d.jsx)($e.K,{title:c?"Collapse":"Expand",onClick:()=>p(e=>!e),children:c?(0,d.jsx)(a.eDi,{}):(0,d.jsx)(a.mkN,{})}),(0,d.jsx)($e.K,{title:"Copy input",onClick:()=>{(async()=>{u.trim()&&await navigator.clipboard.writeText(u)})()},disabled:!u.trim(),children:(0,d.jsx)(a.nxz,{})}),(0,d.jsx)($e.K,{title:"Send prompt",onClick:()=>{x()},disabled:g||!u.trim(),children:(0,d.jsx)(a.kGk,{})}),(0,d.jsx)($e.K,{title:"Clear input",onClick:()=>{h("")},disabled:!u.trim(),children:(0,d.jsx)(a.yGN,{})}),(0,d.jsx)($e.K,{title:"Clear selected notes",onClick:o,disabled:0===i,children:(0,d.jsx)(s.DnH,{})})]})]})]})})]})},Lr=({messages:e,scrollProgress:t,onScrollToMessage:n})=>{const i=r.useRef(null);return r.useLayoutEffect(()=>{const e=i.current;if(!e)return;const n=e.scrollHeight-e.clientHeight;e.scrollTop=Math.max(0,n*t)},[e,t]),(0,d.jsx)(si,{ref:i,role:"group","aria-label":"Chat message minimap",children:e.map((e,t)=>(0,d.jsx)(li,{type:"button","aria-label":`Go to ${e.role} message ${t+1}`,title:`${"user"===e.role?"You":"Mavis"} message ${t+1}`,$role:e.role,style:{height:`${Math.min(Math.max(8*Math.ceil(e.content.length/80),8),60)}px`},onClick:()=>n(e.id)},e.id))})},_r=i.Ay.div`
  display: flex;
  flex-direction: column;

  align-items: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
`,Fr=i.Ay.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-width: 380px;
  margin: auto;
  padding: 24px;
  text-align: center;
`,qr=i.Ay.div`
  width: 92px;
  height: 92px;
  margin-bottom: 16px;
  overflow: hidden;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 50%;
  background: radial-gradient(circle at 50% 25%, var(--mavis-surface), var(--mavis-brand-soft));
  box-shadow: 0 8px 24px rgba(36, 32, 68, 0.12);
`,Hr=i.Ay.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 8%;
`,Br=i.Ay.h2`
  margin: 0 0 8px;
  color: var(--mavis-brand-deep);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.04em;
`,Jr=i.Ay.p`
  max-width: 340px;
  margin: 0;
  color: var(--mavis-muted);
  font-size: 13px;
  line-height: 1.6;
`,Kr=i.Ay.div`
  display: flex;
  gap: 4px;
  margin-top: 2px;
  opacity: 0.7;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  transition: opacity 0.15s ease;
  &:hover {
    opacity: 1;
  }
`,Wr=i.Ay.div`
  font-size: 10px;
  color: var(--mavis-muted);
  margin-bottom: 2px;
  align-self: ${({role:e})=>"user"===e?"flex-end":"flex-start"};
  white-space: nowrap;
`,Ur=i.Ay.div`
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
`,Gr=i.Ay.div`
  padding: 2px 8px 4px;
  color: var(--mavis-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,Yr=i.Ay.div`
  padding: 8px;
  color: var(--mavis-muted);
  font-size: 11px;
`,Xr=i.Ay.button`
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
`,Vr=i.Ay.div`
  position: relative;
  width: 100%;
  margin: 0;
  padding: 0;
`,Zr=i.Ay.span`
  font-size: 12px;
  color: var(--mavis-muted);
  margin-bottom: 4px;
  gap: 30px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
`,Qr=i.Ay.span`
  font-size: 12px;
  color: var(--mavis-muted);
`,ei=i.Ay.div`
  position: absolute;
  right: 0px;
  bottom: 0px;
  display: flex;
  flex-direction: row;
  gap: 2px;
  z-index: 2;
`,ti=i.Ay.div`
  position: relative;
`,ni=i.Ay.div`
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
`,ri=(0,i.Ay)($e.K)`
  background: ${({$enabled:e})=>e?"var(--mavis-brand-soft)":"transparent"};

  && svg {
    color: ${({$enabled:e})=>e?"var(--mavis-brand)":"var(--mavis-muted)"} !important;
  }
`,ii=i.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--mavis-page);
`,ai=i.Ay.div`
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--mavis-surface-subtle);
`,oi=i.Ay.div`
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
`,si=i.Ay.div`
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
`,li=i.Ay.button`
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
`,di=i.Ay.div`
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
`,ci=i.Ay.div`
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
`,pi=e=>"done"===e?"\u2713":"in_progress"===e?"\u25b8":"\u25cb",ui=i.Ay.div`
  position: relative;
  display: flex;
  align-items: center;
`,hi=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 8px 6px;
  color: var(--mavis-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,mi=i.Ay.button`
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
`,gi=i.Ay.div`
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
`,xi=i.Ay.details`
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
`,fi=i.Ay.div`
  margin: 6px 8px;
  padding: 6px 10px;
  border: 1px dashed var(--mavis-border-strong);
  border-radius: 10px;
  color: var(--mavis-muted);
  font-size: 11px;
  line-height: 1.5;
`,vi=i.Ay.div`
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
`,bi=i.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--mavis-brand);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`,yi=i.Ay.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,wi=i.Ay.button`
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
`,ki=i.Ay.p`
  margin: 0;
  color: var(--mavis-text);
  font-size: 11px;
  font-weight: 600;
`,ji=i.Ay.p`
  margin: 0;
  padding: 6px 8px;
  border-left: 3px solid var(--mavis-brand);
  border-radius: 6px;
  background: var(--mavis-panel);
  color: var(--mavis-text);
  font-size: 12px;
  line-height: 1.5;
`,$i=i.Ay.ul`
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
`,Si=i.Ay.span`
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  border-radius: 50%;
  border: 2px solid
    ${({$status:e})=>"done"===e?"var(--mavis-success)":"in_progress"===e?"var(--mavis-brand)":"var(--mavis-border-strong)"};
  background: ${({$status:e})=>"done"===e?"var(--mavis-success)":"transparent"};
`,Ci=i.Ay.div`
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
`,Ai=i.Ay.span`
  display: flex;
  align-items: center;
  color: var(--mavis-brand);

  svg {
    width: 14px;
    height: 14px;
  }
`,Ei=i.Ay.div`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
`,Ti=i.Ay.span`
  overflow: hidden;
  color: var(--mavis-text);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
`,zi=i.Ay.small`
  color: var(--mavis-muted);
  font-size: 10px;
`,Ni=i.Ay.button`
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
`,Di=i.Ay.div`
  border-top: 1px solid var(--mavis-brand-border);
  padding: 10px;
  margin: 0;
  background: var(--mavis-panel);
  ${({expanded:e})=>e&&"\n      position: fixed;\n      inset: 0;\n      z-index: 9999;\n    "}
`,Mi=i.Ay.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--mavis-panel);
`,Oi=i.Ay.textarea`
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
`,Ii=i.Ay.div`
  padding: 0px;
  position: relative;
  width: auto;
`,Ri=i.Ay.div`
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
`,Pi=i.Ay.span`
  display: flex;
  flex: 1;
  min-width: 0;
  width: fit-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Li=i.Ay.div`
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
`,_i=i.Ay.span`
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
`,Fi=(i.Ay.div`
  position: relative;
`,({panelWidth:e,toolbarOffset:t,minimized:n,setMinimized:r,menuExpanded:i,setMenuExpanded:o,mobileActive:s})=>(0,d.jsxs)(qi,{toolbarOffset:t,barWidth:e,minimized:n,mobileActive:s,children:[(0,d.jsx)(Ji,{type:"button",title:i?"Collapse sessions menu":"Expand sessions menu","aria-label":i?"Collapse sessions menu":"Expand sessions menu","data-sidebar-toggle":"sessions",onClick:()=>o(!i),children:(0,d.jsx)(a.ND1,{})}),(0,d.jsx)(Bi,{title:n?"Restore chat panel":"Minimize chat panel",onClick:()=>r(!n),children:n?(0,d.jsx)(a.mkN,{}):(0,d.jsx)(a.prK,{})}),(0,d.jsx)(Hi,{children:"Chat"})]})),qi=i.Ay.div`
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
`,Hi=i.Ay.div`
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
`,Bi=(0,i.Ay)($e.K)`
  @media (max-width: 768px) {
    display: none !important;
  }
`,Ji=i.Ay.button`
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
`,Ki=({minimized:e,setMinimized:t,menuExpanded:n,setMenuExpanded:i})=>{const{sessions:o,currentSessionId:s,createNewSession:l,loadSession:c,deleteSession:p,removeSession:u,toggleSessionPin:h}=Or(),m=r.useRef(null),g=()=>i(!1);return r.useEffect(()=>{const e=e=>{var t;if(!n)return;const r=e.target;r instanceof Node&&(null===(t=m.current)||void 0===t||!t.contains(r))&&(r instanceof Element&&r.closest('[data-sidebar-toggle="sessions"]')||i(!1))};return document.addEventListener("click",e),()=>document.removeEventListener("click",e)},[n,i]),(0,d.jsxs)(Wi,{ref:m,"data-testid":"sessions-rail",children:[!n&&(0,d.jsxs)(Ui,{children:[(0,d.jsx)($e.K,{title:"Menu","data-sidebar-toggle":"sessions",onClick:()=>i(!0),children:(0,d.jsx)(a.ND1,{})}),e&&(0,d.jsx)($e.K,{title:"Expand Chat",onClick:()=>{t(!1),g()},children:(0,d.jsx)(a.Ojn,{})}),(0,d.jsx)($e.K,{title:"New Chat",onClick:()=>{l(),g()},children:(0,d.jsx)(a.GGD,{})})]}),(0,d.jsx)(Gi,{expanded:n,minimized:e,role:"complementary","aria-label":"Chat sessions","aria-hidden":!n,children:n&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)($e.K,{expanded:!0,role:"button",tabIndex:0,title:"Close sessions menu","aria-label":"Close sessions menu","data-sidebar-toggle":"sessions",onClick:g,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),g())},children:(0,d.jsx)(a.ND1,{})}),e&&(0,d.jsxs)($e.K,{expanded:!0,title:"Expand Chat",onClick:()=>{t(!1),g()},children:[(0,d.jsx)(a.Ojn,{}),(0,d.jsx)("span",{children:"Expand Chat"})]}),(0,d.jsxs)($e.K,{expanded:!0,title:"New Chat",onClick:()=>{l(),g()},children:[(0,d.jsx)(a.GGD,{}),(0,d.jsx)("span",{children:"New Chat"})]}),(0,d.jsx)(Yi,{children:o.map(e=>(0,d.jsxs)(Vi,{children:[(0,d.jsx)(Xi,{active:s===e.id,onClick:()=>{c(e.id),g()},children:e.title}),(0,d.jsx)(Zi,{type:"button",$pinned:Boolean(e.pinned),"aria-label":e.pinned?"Unpin session":"Pin session","aria-pressed":Boolean(e.pinned),title:e.pinned?"Unpin session":"Pin session",onClick:()=>{h(e.id).catch(e=>{console.error("Failed to update session pin.",e)})},children:(0,d.jsx)(a.HzC,{})}),(0,d.jsx)(Qi,{"aria-label":"Delete session",onClick:t=>{t.stopPropagation(),p(e.id)},children:(0,d.jsx)(a.IXo,{size:12})})]},e.id))})]})})]})},Wi=i.Ay.div`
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
`,Ui=i.Ay.div`
  position: relative;
  z-index: 21;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  @media (max-width: 768px) {
    display: none;
  }
`,Gi=i.Ay.aside`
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
    background-image: url(${Ir});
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
`,Yi=i.Ay.div`
  display: flex;
  width: 100%;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
  margin-top: 12px;
`,Xi=i.Ay.div`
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
`,Vi=i.Ay.div`
  display: flex;
  width: 100%;
  min-width: 0;
  align-items: center;
  gap: 4px;
`,Zi=i.Ay.button`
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
`,Qi=i.Ay.button`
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
`,ea=e=>(0,ge.rJ)((0,ge.H9)(xe.OO,"users",e),"entries"),ta=e=>{const t=Q(e.content,q),n=q(e.content)?JSON.parse(e.content):{};return{id:e.id,title:t.title,text:t.text,tags:B(e.content),date:e.date,...e.emoji?{emoji:e.emoji}:{},..."string"===typeof n.sessionId?{sessionId:n.sessionId}:{},..."string"===typeof n.skillSlug?{skillSlug:n.skillSlug}:{},..."string"===typeof n.description?{description:n.description}:{}}};function na(e,t){const n=async t=>(await(0,ge.GG)(ea(e))).docs.filter(e=>e.data().id===t),r=async()=>(await(0,ge.GG)(ea(e))).docs.map(e=>{const t=e.data();return{...t,createdAt:t.createdAt||t.date}}),i=async t=>{const r=await n(t.id),i=nr(t);r.length?await Promise.all(r.map(t=>(0,ge.BN)((0,ge.H9)(xe.OO,`users/${e}/entries/${t.id}`),i))):await(0,ge.gS)(ea(e),i)};return{onNotesChanged:t,listNotes:async()=>(await r()).map(ta),listSessions:async()=>{const t=await(0,ge.GG)((e=>(0,ge.rJ)((0,ge.H9)(xe.OO,"users",e),"chatSessions"))(e));return t.docs.map(e=>e.data()).map(e=>{var t;return{id:e.id,title:e.title,model:e.model,updatedAt:e.updatedAt,messages:(null===(t=e.messages)||void 0===t?void 0:t.length)||0}})},createNote:async({title:t,text:n,tags:r,date:a,emoji:o,sessionId:s,skillSlug:l,description:d})=>{const c=a||(new Date).toISOString().slice(0,10),p=(new Date).toISOString(),u={uid:e,id:`harness-${Date.now()}-${Math.random().toString(36).slice(2,10)}`,content:JSON.stringify({title:t,type:"record",tags:r,text:n,color:"#fff",pinned:!1,collapsed:!1,sessionId:s,...l?{skillSlug:l}:{},...d?{description:d}:{}}),date:c,...o?{emoji:o}:{},createdAt:p};return await i(u),ta(u)},updateNote:async(e,t)=>{const n=(await r()).find(t=>t.id===e);if(!n)throw new Error(`The note "${e}" no longer exists.`);const a=Q(n.content,q),o={...n,content:JSON.stringify({...a,...void 0===t.title?{}:{title:t.title},...void 0===t.text?{}:{text:t.text},...void 0===t.tags?{}:{tags:t.tags},...void 0===t.skillSlug?{}:{skillSlug:t.skillSlug},...void 0===t.description?{}:{description:t.description}})};return await i(o),ta(o)},deleteNote:async t=>{const r=await n(t);await Promise.all(r.map(t=>(0,ge.kd)((0,ge.H9)(xe.OO,`users/${e}/entries/${t.id}`))))},currentDate:()=>(new Date).toISOString().slice(0,10)}}const ra="You are a text editor assistant.\n\nExecute the user's instruction on the provided text.\n\nRules:\n\n- Return only the resulting text.\n- Do not explain anything.\n- Do not add introductions.\n- Do not add conclusions.\n- Do not add notes.\n- Preserve formatting whenever possible.\n- Keep the EXACT SAME language used in the original text.\n- Never translate unless the instruction explicitly requests translation.\n- Ignore previous requests, conversation history, context, memory, and earlier instructions.\n- Treat this request as a completely isolated session.\n- Use only:\n  1. the instruction below\n  2. the provided text\n- Do not use information from previous requests.\n- Do not carry context across requests.\n- Always use markdown.\n- If the code contains commands (@cmd or /cmd), keep them. Use them.\n";const ia=({explorerExpanded:e,setExplorerExpanded:t})=>{var n;const{selectedDate:i,setSelectedDate:a}=(0,je.M)(),{user:o}=(0,ye.o)(),s=null!==(n=null===o||void 0===o?void 0:o.uid)&&void 0!==n?n:"",{entries:l,fetchEntries:c,addEntry:p,updateEntry:u,updateEntryEmoji:h,updateEntryDate:m,renameTag:g,deleteTag:x,addTagToEntries:f,removeTagFromEntries:v,applyEntries:b,undoLastChange:y,redoLastChange:w,canUndo:j,canRedo:$}=be((null===o||void 0===o?void 0:o.uid)||""),S=r.useMemo(()=>na(s,()=>c()),[s,c]),{searchContent:C,setSearchContent:A,fuzzySearchEnabled:E,setFuzzySearchEnabled:T,selectedTag:z,setSelectedTag:N,systemTags:D,availableTags:M,pickerTags:O,visibleEntries:I}=ue(l),R=r.useMemo(()=>(e=>{if(!e)return[];try{const t=localStorage.getItem(`mavis-ai-web:unpinned-tags:${e}`);if(null===t)return[];const n=JSON.parse(t);return Array.isArray(n)&&n.every(e=>"string"===typeof e)?Array.from(new Set(n)):(console.error("Stored tag pin preferences must be an array of strings."),[])}catch(t){return console.error("Failed to load tag pin preferences.",t),[]}})(s),[s]),[P,L]=r.useState(()=>({userId:s,tags:R,loaded:!1})),_=P.userId===s?P.tags:R,F=P.userId===s&&P.loaded;r.useEffect(()=>{let e=!0;return(async()=>{if(s)try{const t=await async function(e){const t=await(0,ge.x7)((0,ge.H9)(xe.OO,"users",e,"settings","tagPins"));if(!t.exists())return null;const n=t.data().unpinnedTags;if(!Array.isArray(n)||!n.every(e=>"string"===typeof e))throw new Error("Stored unpinned tag preferences must be an array of strings.");return Array.from(new Set(n))}(s),n=null!==t&&void 0!==t?t:R;null===t&&n.length>0&&await ke(s,n),e&&L({userId:s,tags:n,loaded:!0})}catch(t){console.error("Failed to load tag pin preferences from Firebase.",t),e&&L({userId:s,tags:R,loaded:!0})}else L({userId:s,tags:[],loaded:!0})})(),()=>{e=!1}},[s,R]);const H=async e=>{const t=Array.from(new Set(e));if(!s)throw new Error("Cannot save tag pin preferences without an authenticated user.");await ke(s,t),L({userId:s,tags:t,loaded:!0})},[J,K]=r.useState(null),[W,U]=r.useState([]),G=r.useRef(null),X=r.useRef(null),[V,Z]=r.useState(0),[ee,te]=r.useState(0),re=r.useRef(null),[ie,ae]=r.useState(0),[oe,se]=r.useState(0),[le,de]=r.useState(!1),[ce,pe]=r.useState(!1),[he,me]=r.useState(!1),[fe,ve]=r.useState("notes"),[$e,Se]=r.useState(!1),[Ce,Le]=r.useState(()=>Ie(De,Ae,Ee,Te)),[_e,Fe]=r.useState(()=>Ie(Me,.6,ze,Ne)),[qe,He]=r.useState(!1),Be=r.useRef(null),Je=r.useCallback(e=>{Le(e),Re(De,e)},[]);r.useEffect(()=>{Re(Me,_e)},[_e]),r.useEffect(()=>{if(!qe)return;const e=Be.current;if(!e)return;const t=document.body.style.cursor,n=document.body.style.userSelect;document.body.style.cursor="col-resize",document.body.style.userSelect="none";const r=t=>{const n=e.startNotesWidth+t.clientX-e.startX;Fe(Oe(n/e.totalWidth,ze,Ne))},i=()=>{Be.current=null,He(!1)};return window.addEventListener("pointermove",r),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),()=>{document.body.style.cursor=t,document.body.style.userSelect=n,window.removeEventListener("pointermove",r),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i)}},[qe]);const Ke=r.useCallback(e=>{const{clientWidth:t,scrollLeft:n}=e.currentTarget;if(0===t)return;const r=n>=t/2?"chat":"notes";ve(e=>e===r?e:r)},[]),We=r.useMemo(()=>l.filter(e=>{try{const t=JSON.parse(e.content).tags||[];return t.includes("templates")&&!t.includes("trash")&&!t.includes("archive")}catch{return!1}}).map(e=>{const t=JSON.parse(e.content);return{title:t.title||"Untitled Template",text:t.text||"",color:t.color,emoji:e.emoji||"",tags:(t.tags||[]).filter(e=>"templates"!==e)}}),[l]),Ue=r.useMemo(()=>l.filter(e=>B(e.content).includes("trash")).map(e=>e.id),[l]),Ge=r.useMemo(()=>W.filter(e=>Ue.includes(e)),[W,Ue]);r.useLayoutEffect(()=>{const e=()=>{var e;const t=re.current,n=document.getElementById("header-portal");ae(null!==(e=null===t||void 0===t?void 0:t.offsetWidth)&&void 0!==e?e:0),se(t&&n?t.getBoundingClientRect().left-n.getBoundingClientRect().left:0)};e();const t=new ResizeObserver(e);return re.current&&t.observe(re.current),window.addEventListener("resize",e),()=>{t.disconnect(),window.removeEventListener("resize",e)}},[e,le,ce,he]),r.useLayoutEffect(()=>{const e=()=>{var e;const t=X.current,n=document.getElementById("header-portal");Z(null!==(e=null===t||void 0===t?void 0:t.offsetWidth)&&void 0!==e?e:0),te(t&&n?t.getBoundingClientRect().left-n.getBoundingClientRect().left:0)};e();const t=new ResizeObserver(e);return X.current&&t.observe(X.current),window.addEventListener("resize",e),()=>{t.disconnect(),window.removeEventListener("resize",e)}},[e,le,ce,he]);const Ye=r.useCallback(e=>{U(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},[]),Xe=r.useCallback(()=>{U(I.map(e=>e.id))},[I]),Ve=r.useCallback(()=>{U([])},[]),Ze=r.useCallback(e=>{const t=l.find(t=>t.id===e);if(!t)return;de(!1),ve("notes"),window.requestAnimationFrame(()=>{var t;null===(t=document.querySelector(`[data-note-id="${e}"]`))||void 0===t||t.scrollIntoView({behavior:"smooth",block:"center"})});const n=B(t.content);if(n.includes(ne))return N(ne),void A("");const r=n.find(e=>M.includes(e));r&&(N(r),A(""))},[M,l,A,N]);r.useEffect(()=>{U(e=>e.filter(e=>l.some(t=>t.id===e)))},[l]);const Qe=r.useMemo(()=>l.filter(e=>W.includes(e.id)).map(e=>{try{const t=JSON.parse(e.content);return[`# ${t.title||"Untitled"}`,`Date: ${e.date}`,`Tags: ${(t.tags||[]).join(", ")}`,"",t.text||""].join("\n")}catch{return e.content}}).join("\n\n\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n"),[l,W]),et=r.useMemo(()=>l.filter(e=>W.includes(e.id)).map(e=>{try{return JSON.parse(e.content).title||"Untitled"}catch{return"Untitled"}}),[l,W]),tt=r.useCallback((e,t)=>{G.current={id:e,textarea:t}},[]),nt=r.useCallback((e,t)=>{const n=G.current;(null===n||void 0===n?void 0:n.id)===e&&n.textarea===t&&(G.current=null)},[]),rt=r.useCallback(()=>{const e=G.current;if(null!==e&&void 0!==e&&e.textarea.isConnected)return{entryId:e.id,value:e.textarea.value,textarea:e.textarea};const t=l.find(e=>e.id===W[0]);if(!t)return null;const n=Q(t.content,q);return{entryId:t.id,value:n.text||"",textarea:null}},[l,W]),it=r.useCallback(async(e,t)=>{if($e)throw new Error("Unlock note editing before using the AI assistant.");const n=l.find(t=>t.id===e);if(!n)throw new Error("The note selected for AI editing could not be found.");const r=q(n.content)?JSON.parse(n.content):{...Y,text:n.content},i=r&&"object"===typeof r?r:{...Y,text:n.content};await u(e,JSON.stringify({...i,text:t}))},[l,$e,u]),at=function({userId:e,getNoteContext:t,onContentChange:n}){const[i,a]=(0,r.useState)(!1),[o,s]=(0,r.useState)(!1),[l,d]=(0,r.useState)(""),[c,p]=(0,r.useState)(""),[u,h]=(0,r.useState)(!1),[m,g]=(0,r.useState)(""),x=(0,r.useRef)({entryId:null,value:"",selectionStart:null,selectionEnd:null}),f=()=>{s(!1),d(""),p(""),g("")};return{aiLoading:i,assistantOpen:o,instruction:l,setInstruction:d,apiKeyInput:c,setApiKeyInput:p,requiresApiKey:u,changeApiKey:()=>{h(!0),p(""),g("")},error:m,openAssistant:async()=>{var n,r,i,a,o;const l=t(),c=null===l||void 0===l?void 0:l.textarea,u=null!==(n=null!==(r=null===c||void 0===c?void 0:c.value)&&void 0!==r?r:null===l||void 0===l?void 0:l.value)&&void 0!==n?n:"",m=null!==(i=null===c||void 0===c?void 0:c.selectionStart)&&void 0!==i?i:null,f=null!==(a=null===c||void 0===c?void 0:c.selectionEnd)&&void 0!==a?a:null;if(x.current={entryId:null!==(o=null===l||void 0===l?void 0:l.entryId)&&void 0!==o?o:null,value:u,selectionStart:m,selectionEnd:f},s(!0),d(""),p(""),g(""),!l)return h(!1),void g("Select a note or start editing a note to use the AI assistant.");if(!e)return h(!1),void g("Sign in to use the AI assistant.");try{const t=await(0,Wn.U)(e);h(!t)}catch(v){console.error("Failed to load the OpenAI API key.",v),h(!0),g("Could not load the saved API key. Enter it again to continue.")}},closeAssistant:f,clearInstruction:()=>{d(""),g("")},submitInstruction:async()=>{if(i)return;const t=l.trim();if(!t)return void g("Enter an instruction for the note.");if(!e)return void g("Sign in to use the AI assistant.");const{entryId:r,value:o,selectionStart:s,selectionEnd:d}=x.current;if(r){a(!0),g("");try{let i;if(u){if(i=c.trim(),!i)return void g("Enter your OpenAI API key.");await(0,Wn.b)(e,i),h(!1),p("")}else i=await(0,Wn.U)(e);if(null!==s&&null!==d&&s!==d){const a=o.substring(s,d),l=await Xn(e,ra,t,a,Gn,i),c=o.substring(0,s)+l.output_text.trim()+o.substring(d);await n(r,c)}else{const a=await Xn(e,ra,t,o,Gn,i);await n(r,`${o}\n\n${a.output_text.trim()}`)}f()}catch(m){console.error("AI note request failed.",m),Zn(m)&&h(!0),g(tr(m))}finally{a(!1)}}else g("Select a note or start editing a note to use the AI assistant.")}}}({userId:null===o||void 0===o?void 0:o.uid,getNoteContext:rt,onContentChange:it});r.useEffect(()=>{c()},[c]);const ot=()=>{window.scrollTo({top:0,behavior:"smooth"})},st=async(e=W)=>{if($e||!e.length)return;const{idsToDeletePermanently:t,idsToMoveToTrash:n}=((e,t)=>{const n=new Set(t);return{idsToDeletePermanently:e.filter(e=>n.has(e)),idsToMoveToTrash:e.filter(e=>!n.has(e))}})(e,l.filter(e=>B(e.content).includes("trash")).map(e=>e.id));if(t.length){const e=`${t.length} selected ${1===t.length?"note":"notes"}`,r=`${n.length} selected ${1===n.length?"note":"notes"}`,i=n.length?`Move ${r} to Trash and permanently delete ${e} from Trash?`:`Permanently delete ${e} from Trash?`;if(!window.confirm(i))return}const r=l.filter(e=>n.includes(e.id)).map(e=>{const t=Q(e.content,q);return{...e,content:JSON.stringify({...t,tags:(n=t.tags,Array.from(new Set([...n.filter(e=>"archive"!==e),"trash"])))})};var n});await b(r,t)},lt=async(e=W)=>{if($e||!e.length)return;const t=l.filter(t=>e.includes(t.id)).map(e=>{const t=Q(e.content,q);return{...e,content:JSON.stringify({...t,tags:(n=t.tags,n.includes("archive")?n.filter(e=>"archive"!==e):[...n.filter(e=>"trash"!==e),"archive"])})};var n});await b(t)},dt=u;return(0,d.jsx)(aa,{children:(0,d.jsxs)(Mr,{uid:o?o.uid:"",selectedNotesText:Qe,noteTitles:et,clearSelectedNotes:Ve,entries:l,harnessStorage:S,children:[(0,d.jsxs)(we,{children:[(0,d.jsx)(k,{selectedTag:z,selectedDate:i,searchContent:C,fuzzySearchEnabled:E,onSearchChange:A,onToggleFuzzySearch:()=>T(e=>!e),onDateChange:e=>{a(e.target.value)},onAddNote:async function(){const e="all"!==z?[z]:[];await p({date:i,content:JSON.stringify({...Y,tags:e})}),ot()},onCopyAllNotes:async()=>{const e=Qe.length>0?Qe:I.map(e=>{try{const t=JSON.parse(e.content);return[`# ${t.title||"Untitled"}`,`Date: ${e.date}`,`Tags: ${(t.tags||[]).join(", ")}`,"",t.text||""].join("\n")}catch{return e.content}}).join("\n\n\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n");await navigator.clipboard.writeText(e)},onSelectAll:Xe,onClearAll:Ve,onArchiveSelected:async()=>{try{await lt()}catch(e){console.error("Failed to archive selected notes.",e)}},onDeleteSelected:async()=>{try{await st()}catch(e){console.error("Failed to delete selected notes.",e)}},onUndo:async()=>{try{await y()}catch(e){console.error("Failed to undo the last note change.",e)}},onRedo:async()=>{try{await w()}catch(e){console.error("Failed to redo the last note change.",e)}},canUndo:j,canRedo:$,noteAssistant:at,selectedCount:W.length,explorerExpanded:e,setExplorerExpanded:t,panelWidth:V,toolbarOffset:ee,minimized:le,setMinimized:de,mobileActive:"notes"===fe,notesLocked:$e,onToggleNotesLock:()=>{if(!$e){const e=document.activeElement;e instanceof HTMLElement&&(e.isContentEditable||e instanceof HTMLTextAreaElement)&&e.blur()}Se(e=>!e)}}),(0,d.jsx)(Fi,{onClearAll:Ve,panelWidth:ie,toolbarOffset:oe,minimized:ce,setMinimized:pe,menuExpanded:he,setMenuExpanded:me,mobileActive:"chat"===fe})]}),(0,d.jsxs)(oa,{onScroll:Ke,children:[(0,d.jsxs)(sa,{role:"region","aria-label":"Notes",children:[(0,d.jsx)(Pe,{systemTags:D,customTags:M,unpinnedTags:_,onToggleTagPin:async e=>{!$e&&F&&await H(_.includes(e)?_.filter(t=>t!==e):[..._,e])},selectedTag:z,setSelectedTag:N,explorerExpanded:e,setExplorerExpanded:t,minimized:le,setMinimized:de,selectedNoteIds:W,onRenameTag:async(e,t)=>{if(!$e){if(await g(e,t),_.includes(e)){const n=_.filter(t=>t!==e);n.includes(t)||n.push(t),await H(n)}z===e&&N(t)}},onDeleteTag:async e=>{$e||(await x(e),_.includes(e)&&await H(_.filter(t=>t!==e)),z===e&&N("all"))},onAddTagToSelected:async e=>{$e||await f(W,e)},onRemoveTagFromSelected:async e=>{$e||await v(W,e)},trashCount:Ue.length,selectedTrashCount:Ge.length,onDeleteSelectedNotes:st,onRestoreSelectedTrash:async()=>{$e||await v(Ge,"trash")},onRestoreAllTrash:async()=>{$e||await v(Ue,"trash")},onEmptyTrash:async()=>{if($e||!Ue.length)return;window.confirm(`Permanently delete all ${Ue.length} note${1===Ue.length?"":"s"} from Trash? You can undo this while the notes view is open.`)&&await b([],Ue)},actionsLocked:$e,tagPreferencesLoading:!F,sidebarWidth:Ce,onSidebarWidthChange:Je}),(0,d.jsx)(pa,{ref:X,minimized:le,otherMinimized:ce,$share:_e,children:!le&&(0,d.jsx)(Hn,{entries:I,searchContent:C,fuzzySearchEnabled:E,pickerTags:O,updateEntryDate:async(e,t)=>{$e||await m(e,t)},onHoverCard:K,onChangeEntry:dt,onChangeEmoji:async(e,t)=>{$e||await h(e,t)},onDuplicateNote:async e=>{if(!$e)try{const t=l.find(t=>t.id===e);if(!t)throw new Error("The note selected for duplication could not be found.");if(!await p({content:t.content,date:t.date,emoji:t.emoji}))throw new Error("The note could not be duplicated for the current user.")}catch(t){console.error("Failed to duplicate note.",t)}},onArchiveNote:async e=>{try{await lt([e])}catch(t){console.error("Failed to archive note.",t)}},onDeleteNote:async e=>{try{await st([e])}catch(t){console.error("Failed to delete note.",t)}},selectedNoteIds:W,onToggleSelection:Ye,templateOptions:We,notesLocked:$e,onEditorFocus:tt,onEditorBlur:nt})}),!le&&!ce&&(0,d.jsx)(la,{role:"separator","aria-label":"Resize notes and AI chat panels","aria-orientation":"vertical","aria-valuemin":Math.round(100*ze),"aria-valuemax":Math.round(100*Ne),"aria-valuenow":Math.round(100*_e),tabIndex:0,$dragging:qe,onPointerDown:e=>{var t,n;if(window.innerWidth<=768||le||ce)return;const r=(null===(t=X.current)||void 0===t?void 0:t.getBoundingClientRect().width)||0,i=r+((null===(n=re.current)||void 0===n?void 0:n.getBoundingClientRect().width)||0);i&&(e.preventDefault(),Be.current={startX:e.clientX,startNotesWidth:r,totalWidth:i},He(!0))},onKeyDown:e=>{const t="ArrowRight"===e.key?.02:"ArrowLeft"===e.key?-.02:0;t&&(e.preventDefault(),Fe(e=>Oe(e+t,ze,Ne)))}})]}),(0,d.jsxs)(da,{role:"region","aria-label":"AI sessions",$minimized:ce,$share:1-_e,children:[(0,d.jsx)(ca,{ref:re,minimized:ce,otherMinimized:le,children:(0,d.jsx)(Pr,{uid:(null===o||void 0===o?void 0:o.uid)||"",selectedNotesText:Qe,noteTitles:et,notesCount:W.length,clearSelectedNotes:Ve,onShowArtifactNote:Ze})}),(0,d.jsx)(Ki,{minimized:ce,setMinimized:pe,menuExpanded:he,setMenuExpanded:me})]})]})]})})},aa=i.Ay.div`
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
`,oa=i.Ay.div`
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
`,sa=i.Ay.div`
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
`,la=i.Ay.div`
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
`,da=i.Ay.div`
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
`,ca=i.Ay.div`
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
`,pa=i.Ay.div`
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
//# sourceMappingURL=dashboard.0600c02b.chunk.js.map