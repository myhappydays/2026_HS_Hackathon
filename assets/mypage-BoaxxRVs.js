import{M as e,O as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,r as f,w as p,z as m}from"./auth-D0KI7IDV.js";n();var h=`/`;document.getElementById(`nav-home`).href=`${h}index.html`;var g=document.getElementById(`nav-privacy`);g&&(g.href=`${h}privacy.html`);var _=document.getElementById(`nav-terms`);_&&(_.href=`${h}terms.html`);var v=!1,y=async()=>{confirm(`로그아웃 하시겠습니까?`)&&(v=!0,await d(),location.href=`${h}index.html`)};document.getElementById(`logout-btn`)?.addEventListener(`click`,y),document.getElementById(`profile-logout-btn`)?.addEventListener(`click`,y);var b=document.getElementById(`delete-account-btn`);b?.addEventListener(`click`,async()=>{let n=f();if(!n||!confirm(`정말로 계정을 삭제(회원 탈퇴)하시겠습니까?
작성하신 모든 제보와 계정 정보가 영구 삭제되며 복구할 수 없습니다.`))return;b.disabled=!0;let r=b.innerHTML;b.textContent=`계정 삭제 처리 중...`,v=!0;try{try{let t=await e(n.uid);for(let e of t)try{await p(e.id,e.clusterId)}catch(t){console.warn(`[mypage] 제보 삭제 건너뜀:`,e.id,t)}}catch(e){console.warn(`[mypage] 내 제보 조회 실패:`,e)}try{let e=await t();for(let t of e)if((t.comments||[]).some(e=>e?.userId===n.uid))try{await m(t.id,e=>({...e,comments:(e.comments||[]).filter(e=>e?.userId!==n.uid)}))}catch(e){console.warn(`[mypage] 댓글 삭제 건너뜀:`,t.id,e)}}catch(e){console.warn(`[mypage] 댓글 조회 실패:`,e)}if((await u()).cancelled){v=!1,b.disabled=!1,b.innerHTML=r,alert(`본인 확인(재인증)이 취소되어 계정 삭제가 중단되었습니다.`);return}try{localStorage.removeItem(`reports`),localStorage.removeItem(`clusters`),localStorage.removeItem(`fermata_ai_summary_cache`),localStorage.removeItem(`gemini_api_key`)}catch{}alert(`계정 및 관련 데이터가 모두 삭제되었습니다.`),location.href=`${h}index.html`}catch(e){console.error(`[mypage] 계정 삭제 실패:`,e),v=!1,b.disabled=!1,b.innerHTML=r,alert(`계정 삭제 중 오류가 발생했습니다. 다시 로그인한 뒤 시도하거나 lshjhj0819@naver.com 으로 문의해 주세요.`)}});var x=document.getElementById(`profile-name`),S=document.getElementById(`profile-email`),C=document.getElementById(`profile-img`),w=document.getElementById(`my-report-count`),T=document.getElementById(`my-report-list`),E=document.getElementById(`empty-state`);s(async t=>{if(!t){if(v)return;alert(`마이페이지는 로그인 후 이용하실 수 있습니다.`),location.href=`/index.html`;return}x.textContent=t.displayName||`이름 없음`,S.textContent=t.email||``,t.photoURL&&(C.src=t.photoURL);let n=[];try{n=await e(t.uid)}catch(e){console.error(`[mypage] 내 제보 조회 실패:`,e)}if(w.textContent=`총 ${n.length}건`,n.length===0){E.classList.remove(`hidden`),E.classList.add(`flex`),T.innerHTML=``;return}n.sort((e,t)=>a(t.createdAt)-a(e.createdAt)),T.innerHTML=n.map(e=>{let t=r(e.danger),n=c(e.category),a=l(e.createdAt),s=o(e.imageBase64);return`
      <a href="/detail.html?id=${encodeURIComponent(e.clusterId||e.id)}"
        class="flex gap-3 p-3 rounded-xl bg-card border border-border active:bg-surface transition">
        <div class="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface">
          ${s?`<img src="${s}" class="w-full h-full object-cover" alt="썸네일" loading="lazy">`:`<div class="w-full h-full flex items-center justify-center">
                 <svg class="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                   <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909"/>
                 </svg>
               </div>`}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1.5 mb-1">
            <span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-semibold ${t.bg} ${t.text}">${t.label}</span>
            <span class="text-[10px] text-muted-foreground">${n}</span>
          </div>
          <p class="text-sm font-semibold text-foreground truncate">${i(e.title)}</p>
          <p class="text-xs text-muted-foreground truncate mt-0.5">${i(e.description||`상세 설명 없음`)}</p>
          <div class="flex items-center gap-1 mt-1.5 text-[10px] text-muted-foreground">
            <span class="truncate">${i(e.location?.address||`위치 정보 없음`)}</span>
            <span class="ml-auto flex-shrink-0 text-muted-foreground">${a}</span>
          </div>
        </div>
      </a>
    `}).join(``)});