import{E as e,N as t,a as n,b as r,c as i,d as a,f as o,h as s,i as c,j as l,l as u,m as ee,o as d,r as f,t as p,w as m,x as h}from"./auth-RDQi7_-N.js";i();var g=[],_=[],v=new Map,y=null,b=[],x=!1,S=`all`,C=`all`,te=`all`,w=`all`,T=``,E=``,D=!1,O=null,k=30,A=document.getElementById(`kpi-summary-section`),j=document.getElementById(`admin-map-section`),M=document.getElementById(`side-stats-section`),N=document.getElementById(`table-container-section`),P=document.getElementById(`sheet-view-banner`),F=document.getElementById(`table-title-text`),I=document.getElementById(`table-head-row`),L=document.getElementById(`admin-report-table-body`),ne=document.getElementById(`filtered-count-badge`),re=document.getElementById(`stat-total-reports`),ie=document.getElementById(`stat-active-clusters`),ae=document.getElementById(`stat-high-danger`),oe=document.getElementById(`stat-resolved`),se=document.getElementById(`stat-resolve-rate`),ce=document.getElementById(`stat-resolve-bar`),R=document.getElementById(`category-stats`),z=document.getElementById(`ranking-board`),le=document.getElementById(`current-time`),ue=document.getElementById(`auto-refresh-status`),B=document.getElementById(`refresh-spinner`),de=document.getElementById(`btn-toggle-view-mode`),V=document.getElementById(`view-mode-btn-text`),fe=document.getElementById(`btn-back-to-dashboard`),pe=document.getElementById(`btn-manual-refresh`),me=document.getElementById(`btn-export-csv`),he=document.getElementById(`btn-map-fit`),H=document.getElementById(`map-district-search`),U=document.getElementById(`btn-clear-district`),W=document.getElementById(`map-district-select`),G=document.getElementById(`admin-district-filter-select`),ge=document.getElementById(`admin-search-input`),_e=document.getElementById(`admin-filter-danger`),ve=document.getElementById(`admin-filter-category`),ye=document.querySelectorAll(`.status-tab-btn`),K=document.getElementById(`image-modal`),be=document.getElementById(`image-modal-img`),xe=document.getElementById(`image-modal-title`),Se=document.getElementById(`btn-close-image-modal`);function Ce(){le&&(le.textContent=new Date().toLocaleString(`ko-KR`,{year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}))}setInterval(Ce,1e3),Ce();function we(){O&&clearInterval(O),k=30,O=setInterval(()=>{k--,ue&&(ue.textContent=`자동 갱신: ${k}초 후`),k<=0&&(Y(!0),k=30)},1e3)}function q(e){if(!e)return`기타 관할`;let t=e.trim().split(/\s+/);return t.length>=2?`${t[0]} ${t[1]}`:t[0]||`기타 관할`}function Te(){let e=new Set;g.forEach(t=>{let n=v.get(t.representId)?.location?.address||t.location?.address||``;n&&e.add(q(n))});let t=Array.from(e).sort(),n=e=>`
      <option value="all">전체 관할 구역</option>
      ${t.map(t=>`<option value="${o(t)}" ${e===t?`selected`:``}>${o(t)}</option>`).join(``)}
    `;W&&(W.innerHTML=n(w)),G&&(G.innerHTML=n(w))}function Ee(){let e=document.getElementById(`admin-map`),t=document.getElementById(`admin-map-loading`);if(!e)return;let n=0,r=()=>{n++,typeof kakao<`u`&&kakao.maps?kakao.maps.load(()=>{try{let n={center:new kakao.maps.LatLng(37.35,126.98),level:8};y=new kakao.maps.Map(e,n),x=!0,t&&(t.style.display=`none`);let r=new kakao.maps.ZoomControl;y.addControl(r,kakao.maps.ControlPosition.RIGHT),setTimeout(()=>{y&&(y.relayout(),J())},150)}catch(e){console.error(`[admin] Kakao Map init error:`,e),t&&(t.innerHTML=`<span class="text-xs text-red-400">지도를 생성하지 못했습니다.</span>`)}}):n<50?setTimeout(r,100):(console.warn(`[admin] Kakao Maps SDK load timeout`),t&&(t.innerHTML=`<span class="text-xs text-amber-400">카카오 지도 로드 실패 (네트워크 또는 키 확인 필요)</span>`))};r()}window.addEventListener(`resize`,()=>{y&&!D&&y.relayout()});function J(){if(!y||!x)return;b.forEach(e=>e.setMap(null)),b=[];let e=new kakao.maps.LatLngBounds,t=!1;je().forEach(n=>{let r=Number(n.location?.lat),i=Number(n.location?.lng);if(!r||!i||isNaN(r)||isNaN(i))return;let a=new kakao.maps.LatLng(r,i);e.extend(a),t=!0;let s=n.status===`resolved`,c=s?`#3b82f6`:n.danger===`high`?`#ef4444`:n.danger===`medium`?`#f59e0b`:`#10b981`,l=`
      <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">
        <circle cx="15" cy="15" r="12" fill="${c}" stroke="#ffffff" stroke-width="2.5" />
        <circle cx="15" cy="15" r="5" fill="#ffffff" />
      </svg>
    `,ee=new kakao.maps.MarkerImage(`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(l),new kakao.maps.Size(30,30),{offset:new kakao.maps.Point(15,15)}),d=new kakao.maps.Marker({position:a,image:ee,map:y}),f=v.get(n.representId),p=o(f?.title||`위험 제보 구역`),m=o(f?.location?.address||n.location?.address||`위치 정보 없음`),h=`
      <div style="padding:10px 12px; min-width:210px; font-family:sans-serif; font-size:12px; color:#1e293b; line-height:1.4;">
        <div style="font-weight:700; margin-bottom:4px; font-size:13px; color:${c};">
          ${s?`✅ 조치 완료`:n.danger===`high`?`🚨 초고위험`:`⚠️ 주의`} [${u(n.category)}]
        </div>
        <div style="font-weight:600; margin-bottom:2px; word-break:break-all;">${p}</div>
        <div style="font-size:11px; color:#64748b; margin-bottom:8px;">${m}</div>
        <a href="detail.html?id=${encodeURIComponent(n.id)}" target="_blank" rel="noopener" style="display:inline-block; padding:4px 10px; border-radius:6px; background:#e11d48; color:#ffffff; text-decoration:none; font-weight:700; font-size:11px;">
          상세 조치 보고서 ↗
        </a>
      </div>
    `,g=new kakao.maps.InfoWindow({content:h,removable:!0});kakao.maps.event.addListener(d,`click`,()=>{g.open(y,d)}),b.push(d)}),t&&b.length>0&&(y.setBounds(e),y.relayout())}function De(e){if(!y||!x)return;if(!e||e===`all`){J();return}let t=g.filter(t=>(v.get(t.representId)?.location?.address||t.location?.address||``).includes(e));if(t.length>0){let e=new kakao.maps.LatLngBounds;t.forEach(t=>{t.location?.lat&&t.location?.lng&&e.extend(new kakao.maps.LatLng(Number(t.location.lat),Number(t.location.lng)))}),y.setBounds(e),y.relayout();return}if(typeof kakao<`u`&&kakao.maps&&kakao.maps.services)try{new kakao.maps.services.Geocoder().addressSearch(e,(e,t)=>{if(t===kakao.maps.services.Status.OK&&e.length>0){let t=new kakao.maps.LatLng(e[0].y,e[0].x);y.setCenter(t),y.setLevel(7),y.relayout()}})}catch(e){console.warn(`[admin] Geocoder address search failed:`,e)}}async function Y(t=!1){!t&&B&&B.classList.add(`animate-spin`);try{let[t,n]=await Promise.all([m(),e()]);g=t||[],_=n||[],v.clear(),_.forEach(e=>v.set(e.id,e)),Te(),Oe(),ke(),Ae(),X(),J(),Ie()}catch(e){console.error(`[admin] loadDashboard failed:`,e)}finally{B&&setTimeout(()=>B.classList.remove(`animate-spin`),400)}}function Oe(){let e=_.length,t=0,n=0,r=0;g.forEach(e=>{e.status===`resolved`?r++:(t++,e.danger===`high`&&n++)});let i=g.length,a=i>0?Math.round(r/i*100):0;re&&(re.textContent=e.toLocaleString()),ie&&(ie.textContent=t.toLocaleString()),ae&&(ae.textContent=n.toLocaleString()),oe&&(oe.textContent=r.toLocaleString()),se&&(se.textContent=`${a}%`),ce&&(ce.style.width=`${a}%`)}function ke(){if(!R)return;R.innerHTML=``;let e={},t=0;g.forEach(n=>{if(n.status!==`resolved`){let r=n.category||`기타`;e[r]=(e[r]||0)+1,t++}});let n=Object.entries(e).sort((e,t)=>t[1]-e[1]);if(n.length===0){R.innerHTML=`<div class="text-xs text-muted-foreground text-center py-6">현재 접수된 미해결 위험이 없습니다.</div>`;return}n.forEach(([e,n])=>{let r=t>0?Math.round(n/t*100):0,i=u(e),a=document.createElement(`div`);a.className=`w-full flex flex-col gap-1`,a.innerHTML=`
      <div class="flex justify-between items-center text-xs">
        <span class="font-medium text-foreground">${i}</span>
        <span class="text-muted-foreground font-semibold">${n}건 <span class="text-[10px] text-muted-foreground/70">(${r}%)</span></span>
      </div>
      <div class="w-full bg-surface-1 rounded-full h-2 overflow-hidden border border-border/40">
        <div class="bg-primary h-full rounded-full transition-all duration-500" style="width: ${r}%"></div>
      </div>
    `,R.appendChild(a)})}function Ae(){if(!z)return;z.innerHTML=``;let e={};g.forEach(t=>{if(t.status===`resolved`&&t.resolvedAt&&t.createdAt){let n=q(v.get(t.representId)?.location?.address||t.location?.address||``),r=Math.max(0,t.resolvedAt-t.createdAt);e[n]||(e[n]={totalMs:0,count:0}),e[n].totalMs+=r,e[n].count++}});let t=Object.entries(e).map(([e,t])=>({name:e,avgMs:t.totalMs/t.count,count:t.count})).sort((e,t)=>e.avgMs-t.avgMs);if(t.length===0){z.innerHTML=`<div class="text-xs text-muted-foreground text-center py-6">해결된 위험 데이터가 아직 없습니다.</div>`;return}let n=[`🥇`,`🥈`,`🥉`];t.forEach((e,t)=>{let r=e.avgMs/(1e3*60*60),i=r>=24?`${(r/24).toFixed(1)}일`:`${Math.max(1,Math.round(r))}시간`,a=document.createElement(`div`);a.className=`flex items-center justify-between p-2.5 rounded-xl bg-surface/50 border border-border/70 hover:bg-surface transition-all`,a.innerHTML=`
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="text-lg flex-shrink-0">${t<3?n[t]:`<span class="text-xs font-bold text-muted-foreground w-5 text-center inline-block">${t+1}</span>`}</span>
        <div class="truncate">
          <p class="font-bold text-foreground text-xs truncate">${o(e.name)}</p>
          <p class="text-[10px] text-muted-foreground">누적 조치: ${e.count}건</p>
        </div>
      </div>
      <div class="text-right flex-shrink-0 pl-2">
        <p class="text-xs font-extrabold text-primary tabular-nums">${i}</p>
        <p class="text-[9px] text-muted-foreground">평균 대응</p>
      </div>
    `,z.appendChild(a)})}function je(){return g.filter(e=>{let t=v.get(e.representId),n=t?.location?.address||e.location?.address||``;if(S!==`all`&&e.status!==S||C!==`all`&&e.danger!==C||te!==`all`&&e.category!==te)return!1;if(w!==`all`){let e=q(n);if(!e.includes(w)&&!w.includes(e))return!1}if(E){let e=E.toLowerCase();if(!n.toLowerCase().includes(e))return!1}if(T){let e=T.toLowerCase(),r=(t?.title||``).toLowerCase(),i=(t?.description||``).toLowerCase(),a=n.toLowerCase();if(!r.includes(e)&&!i.includes(e)&&!a.includes(e))return!1}return!0})}function Me(){I&&(D?I.innerHTML=`
      <th class="px-3 py-3 w-16">관리번호</th>
      <th class="px-3 py-3">상태</th>
      <th class="px-3 py-3">위험도</th>
      <th class="px-3 py-3">분야</th>
      <th class="px-3 py-3">지역구</th>
      <th class="px-3 py-3 min-w-[180px]">상세 위치 (주소)</th>
      <th class="px-3 py-3 min-w-[160px]">대표 제보명</th>
      <th class="px-3 py-3 min-w-[200px]">상세 설명</th>
      <th class="px-3 py-3 text-center">현장 사진</th>
      <th class="px-3 py-3">접수 일시</th>
      <th class="px-3 py-3">해결 일시</th>
      <th class="px-3 py-3 text-center">공감수</th>
      <th class="px-3 py-3 text-right sticky right-0 bg-surface/90 shadow-sm z-10">현장 조치 액션</th>
    `:I.innerHTML=`
      <th class="px-4 py-3">상태</th>
      <th class="px-4 py-3">위험도</th>
      <th class="px-4 py-3">분야</th>
      <th class="px-4 py-3">위치 (대표 주소)</th>
      <th class="px-4 py-3">제보 제목 / 설명</th>
      <th class="px-4 py-3 text-center">사진</th>
      <th class="px-4 py-3">접수 일시</th>
      <th class="px-4 py-3 text-center">공감수</th>
      <th class="px-4 py-3 text-right">현장 조치 액션</th>
    `)}function X(){if(!L)return;Me(),L.innerHTML=``;let e=je();e.sort((e,t)=>{if(e.status!==t.status)return e.status===`active`?-1:1;let n={high:3,medium:2,low:1},r=n[e.danger]||1,i=n[t.danger]||1;return r===i?(t.createdAt||0)-(e.createdAt||0):i-r}),ne&&(ne.textContent=`총 ${e.length}건`);let t=D?13:9;if(e.length===0){L.innerHTML=`
      <tr>
        <td colspan="${t}" class="px-4 py-12 text-center text-muted-foreground">
          조건에 부합하는 위험 제보 데이터가 없습니다.
        </td>
      </tr>
    `;return}e.forEach(e=>{let t=v.get(e.representId),n=e.status===`resolved`,r=a(e.danger),i=t?.location?.address||e.location?.address||`위치 정보 없음`,c=o(i),l=o(q(i)),d=o(t?.title||`대표 제보`),f=o(t?.description||``),p=ee(e.createdAt||Date.now()),m=e.createdAt?new Date(e.createdAt).toLocaleDateString(`ko-KR`,{month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`}):`-`,h=e.resolvedAt?new Date(e.resolvedAt).toLocaleDateString(`ko-KR`,{month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`}):`-`,g=s(t?.imageBase64)||null,_=o((e.id||``).slice(0,8)),y=document.createElement(`tr`);y.className=`hover:bg-surface/40 transition-colors ${n?`opacity-80`:``}`,D?y.innerHTML=`
        <td class="px-3 py-3 font-mono text-muted-foreground text-[11px]">${_}</td>
        <td class="px-3 py-3">
          ${n?`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/15 text-blue-500 border border-blue-500/30">
                 완료
               </span>`:`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-500 border border-amber-500/30">
                 미해결
               </span>`}
        </td>
        <td class="px-3 py-3">
          <span class="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold ${r.bg} ${r.text}">
            ${r.label}
          </span>
        </td>
        <td class="px-3 py-3 text-muted-foreground font-medium">${u(e.category)}</td>
        <td class="px-3 py-3 font-bold text-foreground">${l}</td>
        <td class="px-3 py-3 text-foreground truncate max-w-[220px]" title="${c}">${c}</td>
        <td class="px-3 py-3 font-semibold text-foreground truncate max-w-[180px]" title="${d}">${d}</td>
        <td class="px-3 py-3 text-muted-foreground truncate max-w-[220px]" title="${f}">${f||`-`}</td>
        <td class="px-3 py-3 text-center">
          ${g?`
            <button type="button" class="btn-preview-image p-0.5 rounded hover:bg-surface border border-border inline-block" data-img="${g}" data-title="${d}" title="사진 확대">
              <img src="${g}" class="w-6 h-6 rounded object-cover" alt="사진">
            </button>
          `:`<span class="text-muted-foreground text-[10px]">-</span>`}
        </td>
        <td class="px-3 py-3 text-muted-foreground text-[11px] whitespace-nowrap">${m}</td>
        <td class="px-3 py-3 text-muted-foreground text-[11px] whitespace-nowrap">${h}</td>
        <td class="px-3 py-3 text-center font-bold text-red-500">${e.likes||0}</td>
        <td class="px-3 py-3 text-right sticky right-0 bg-background/95 backdrop-blur-sm shadow-sm z-10">
          <div class="inline-flex items-center gap-1 justify-end">
            <button type="button"
              class="btn-toggle-action px-2 py-0.5 rounded text-[11px] font-bold transition-all ${n?`bg-surface hover:bg-surface-1 border border-border text-muted-foreground`:`bg-primary text-white hover:bg-primary/90`}"
              data-id="${o(e.id)}">
              ${n?`재접수`:`조치완료`}
            </button>
            <a href="detail.html?id=${encodeURIComponent(e.id)}" target="_blank" rel="noopener" class="p-1 rounded border border-border bg-surface hover:bg-surface-1 text-foreground" title="보고서">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>
            </a>
          </div>
        </td>
      `:y.innerHTML=`
        <td class="px-4 py-3">
          ${n?`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                 <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>
                 해결 완료
               </span>`:`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                 <span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                 진행 중
               </span>`}
        </td>

        <td class="px-4 py-3">
          <span class="inline-flex px-2 py-0.5 rounded-md text-[11px] font-bold ${r.bg} ${r.text}">
            ${r.label}
          </span>
        </td>

        <td class="px-4 py-3 text-muted-foreground font-medium">
          ${u(e.category)}
        </td>

        <td class="px-4 py-3 text-foreground font-medium max-w-[200px] truncate" title="${c}">
          <span class="font-bold text-primary mr-1">[${l}]</span>${c}
        </td>

        <td class="px-4 py-3 max-w-[240px]">
          <p class="font-bold text-foreground truncate" title="${d}">${d}</p>
          <p class="text-[11px] text-muted-foreground truncate" title="${f}">${f||`-`}</p>
        </td>

        <td class="px-4 py-3 text-center">
          ${g?`
            <button type="button" class="btn-preview-image p-1 rounded-lg hover:bg-surface border border-border inline-block transition-transform hover:scale-105" data-img="${g}" data-title="${d}" title="현장 사진 확대">
              <img src="${g}" class="w-8 h-8 rounded-md object-cover" alt="사진">
            </button>
          `:`
            <span class="text-[10px] text-muted-foreground">-</span>
          `}
        </td>

        <td class="px-4 py-3 text-muted-foreground whitespace-nowrap">
          ${p}
        </td>

        <td class="px-4 py-3 text-center font-bold text-red-500">
          ${e.likes||0}
        </td>

        <td class="px-4 py-3 text-right">
          <div class="inline-flex items-center gap-1.5 justify-end">
            <button type="button"
              class="btn-toggle-action px-2.5 py-1 rounded-lg text-xs font-bold transition-all shadow-sm ${n?`bg-surface hover:bg-surface-1 border border-border text-muted-foreground`:`bg-primary text-white hover:bg-primary/90`}"
              data-id="${o(e.id)}">
              ${n?`재접수 전환`:`조치 완료`}
            </button>
            <a href="detail.html?id=${encodeURIComponent(e.id)}" target="_blank" rel="noopener"
              class="p-1.5 rounded-lg border border-border bg-surface hover:bg-surface-1 text-foreground transition"
              title="상세 보고서 보기">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
              </svg>
            </a>
          </div>
        </td>
      `,L.appendChild(y)}),Ne()}function Ne(){document.querySelectorAll(`.btn-toggle-action`).forEach(e=>{e.addEventListener(`click`,async t=>{t.stopPropagation(),await Pe(e.getAttribute(`data-id`))})}),document.querySelectorAll(`.btn-preview-image`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),ze(e.getAttribute(`data-img`),e.getAttribute(`data-title`))})})}async function Pe(e){let n=g.find(t=>t.id===e);if(!n)return;let r=n.status===`resolved`?`active`:`resolved`;try{await l(e,{status:r,resolvedAt:r===`resolved`?Date.now():null,resolvedBy:r===`resolved`&&f()?.uid||null,updatedAt:Date.now()})}catch(e){console.error(`[admin] status toggle failed:`,e),alert(t(e,`상태를 변경하지 못했습니다. 잠시 후 다시 시도해 주세요.`));return}await Y(!0)}function Fe(e=null){D=e===null?!D:e,D?(A&&(A.style.display=`none`),j&&(j.style.display=`none`),M&&(M.style.display=`none`),P&&(P.classList.remove(`hidden`),P.classList.add(`flex`)),N&&(N.classList.remove(`lg:col-span-2`),N.classList.add(`lg:col-span-3`)),V&&(V.textContent=`대시보드 복귀`),F&&(F.textContent=`📑 전면 스프레드시트 시트 뷰 (Sheet View)`)):(A&&(A.style.display=``),j&&(j.style.display=``),M&&(M.style.display=``),P&&(P.classList.add(`hidden`),P.classList.remove(`flex`)),N&&(N.classList.remove(`lg:col-span-3`),N.classList.add(`lg:col-span-2`)),V&&(V.textContent=`시트뷰로 전환`),F&&(F.textContent=`실시간 위험 제보 관제 콘솔`),setTimeout(()=>{y&&(y.relayout(),J())},100)),X()}var Z=e=>typeof e==`string`&&e.startsWith(`demo-`);function Ie(){let e=document.getElementById(`btn-purge-demo`);if(!e)return;let t=g.filter(e=>Z(e.id)).length+[...v.keys()].filter(Z).length;e.classList.toggle(`hidden`,t===0),e.querySelector(`span`).textContent=`데모 데이터 삭제 (${t})`}async function Le(){let e=[...v.keys()].filter(Z),t=g.map(e=>e.id).filter(Z);if(e.length+t.length===0||!confirm(`시연용 데모 제보 ${e.length}건과 군집 ${t.length}건을 영구 삭제합니다.\n실제 사용자 제보는 지워지지 않습니다. 계속할까요?`))return;let n=0;for(let t of e)try{await h(t)}catch{n++}for(let e of t)try{await r(e)}catch{n++}alert(n?`${n}건을 삭제하지 못했습니다. 다시 시도해 주세요.`:`데모 데이터를 모두 삭제했습니다.`),await Y()}function Re(){let e=je();if(e.length===0){alert(`내보낼 데이터가 없습니다.`);return}let t=[`관리ID`,`진행상태`,`위험도`,`분야`,`지역구`,`위치(주소)`,`대표제보명`,`상세설명`,`제보일시`,`해결일시`,`주민공감수`],n=e.map(e=>{let t=v.get(e.representId),n=e.status===`resolved`?`해결 완료`:`미해결 진행 중`,r=e.danger===`high`?`초고위험`:e.danger===`medium`?`보통`:`낮음`,i=u(e.category),a=t?.location?.address||e.location?.address||``,o=q(a),s=e=>{let t=String(e??``);return`"${(/^[=+\-@\t\r]/.test(t)?`'${t}`:t).replace(/"/g,`""`)}"`},c=s(a),l=s(t?.title||``),ee=s(t?.description||``),d=e.createdAt?new Date(e.createdAt).toLocaleString(`ko-KR`):``,f=e.resolvedAt?new Date(e.resolvedAt).toLocaleString(`ko-KR`):``,p=e.likes||0;return[e.id,n,r,i,o,c,l,ee,d,f,p].join(`,`)}),r=`﻿`+[t.join(`,`),...n].join(`\r
`),i=new Blob([r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`),s=new Date().toISOString().slice(0,10).replace(/-/g,``);o.href=a,o.download=`fermata_safety_admin_report_${s}.csv`,o.click(),URL.revokeObjectURL(a)}function ze(e,t){!K||!be||(be.src=e,xe&&(xe.textContent=t||`현장 제보 사진`),K.classList.remove(`hidden`),K.classList.add(`flex`))}function Be(){K&&(K.classList.add(`hidden`),K.classList.remove(`flex`))}function Ve(){de?.addEventListener(`click`,()=>Fe()),fe?.addEventListener(`click`,()=>Fe(!1)),H?.addEventListener(`input`,e=>{E=e.target.value.trim(),U&&(E?U.classList.remove(`hidden`):U.classList.add(`hidden`)),X(),J()}),H?.addEventListener(`keydown`,e=>{if(e.key===`Enter`){let e=H.value.trim();e&&De(e)}}),U?.addEventListener(`click`,()=>{H&&(H.value=``),E=``,U.classList.add(`hidden`),X(),J()}),W?.addEventListener(`change`,e=>{w=e.target.value,G&&(G.value=w),X(),De(w)}),G?.addEventListener(`change`,e=>{w=e.target.value,W&&(W.value=w),X(),De(w)}),ye.forEach(e=>{e.addEventListener(`click`,()=>{ye.forEach(e=>{e.classList.remove(`bg-primary`,`text-white`),e.classList.add(`text-muted-foreground`)}),e.classList.remove(`text-muted-foreground`),e.classList.add(`bg-primary`,`text-white`),S=e.getAttribute(`data-status`),X(),J()})}),ge?.addEventListener(`input`,e=>{T=e.target.value.trim(),X(),J()}),_e?.addEventListener(`change`,e=>{C=e.target.value,X(),J()}),ve?.addEventListener(`change`,e=>{te=e.target.value,X(),J()}),pe?.addEventListener(`click`,()=>{Y(),k=30}),me?.addEventListener(`click`,Re),document.getElementById(`btn-purge-demo`)?.addEventListener(`click`,Le),he?.addEventListener(`click`,()=>{J()}),Se?.addEventListener(`click`,Be),K?.addEventListener(`click`,e=>{e.target===K&&Be()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&Be()})}var He=document.getElementById(`admin-gate`),Q=document.getElementById(`admin-gate-message`),Ue=document.getElementById(`admin-gate-uid-wrap`),We=document.getElementById(`admin-gate-account`),Ge=document.getElementById(`admin-gate-uid`),Ke=document.getElementById(`admin-gate-copy-uid`),qe=document.getElementById(`admin-gate-hint`),Je=document.getElementById(`admin-gate-login`),Ye=document.getElementById(`admin-gate-recheck`),Xe=document.getElementById(`admin-gate-logout`),Ze=document.getElementById(`admin-account-badge`),Qe=!1,$e=0;function $(e,t=null,n=``){let r=e===`denied`||e===`rule-error`||e===`offline`;He?.classList.remove(`hidden`),Je?.classList.toggle(`hidden`,e!==`login`),Ye?.classList.toggle(`hidden`,!r),Xe?.classList.toggle(`hidden`,!r),Ue?.classList.toggle(`hidden`,!r),qe&&(qe.textContent=n,qe.classList.toggle(`hidden`,!n)),r&&(We&&(We.textContent=t?.email||t?.displayName||``),Ge&&(Ge.textContent=t?.uid||``)),Q&&(e===`checking`?Q.textContent=`관리자 권한을 확인하고 있습니다...`:e===`login`?Q.textContent=`관리자 전용 페이지입니다. 관리자 계정으로 로그인해 주세요.`:e===`denied`?Q.textContent=`이 계정에는 관리자 권한이 없습니다. Firebase 콘솔의 admins 컬렉션에 아래 UID를 문서 ID로 등록해 주세요.`:e===`rule-error`?Q.textContent=`Firestore 보안 규칙에서 관리자 권한 조회가 차단되었습니다.`:e===`offline`&&(Q.textContent=`네트워크 연결을 확인할 수 없어 관리자 권한을 검증하지 못했습니다.`))}function et(){O&&=(clearInterval(O),null)}function tt(e){He?.classList.add(`hidden`),Ze&&(Ze.textContent=e?.email||e?.displayName||`관리자`),Qe||(Qe=!0,Ee(),Ve()),Y(),we()}async function nt(e){let t=++$e;if(et(),!e){$(`login`);return}$(`checking`);let n=await p(e);t===$e&&(n.isAdmin?tt(e):n.reason===`permission-denied`?$(`rule-error`,e,`Firebase 콘솔 → Firestore Database → 규칙(Rules)에 firestore.rules의 admins/{uid} 읽기 허용 규칙이 게시되어 있는지 확인해 주세요.`):n.reason===`offline`?$(`offline`,e,`인터넷 연결을 확인한 뒤 [권한 다시 확인]을 눌러 주세요.`):$(`denied`,e,`주의: admins 컬렉션의 "문서 ID" 자체가 위 UID와 정확히 일치해야 합니다(내부 필드가 아닌 문서 ID). 등록 후 [권한 다시 확인]을 눌러 주세요.`))}Je?.addEventListener(`click`,()=>n()),Ye?.addEventListener(`click`,()=>nt(f())),Xe?.addEventListener(`click`,async()=>{await d(),await n({selectAccount:!0})}),Ke?.addEventListener(`click`,async()=>{let e=Ge?.textContent?.trim();if(e)try{await navigator.clipboard.writeText(e),Ke.textContent=`복사됨!`,setTimeout(()=>{Ke.textContent=`복사`},1500)}catch{prompt(`아래 UID를 복사해 주세요.`,e)}}),document.getElementById(`admin-logout-btn`)?.addEventListener(`click`,async()=>{confirm(`관리자 계정에서 로그아웃 하시겠습니까?`)&&await d()});var rt=document.getElementById(`admin-gate-home`);rt&&(rt.href=`/index.html`),c(e=>{nt(e)});