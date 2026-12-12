import{A as e,C as t,F as n,L as r,O as i,R as a,S as o,a as s,b as c,c as l,d as u,f as d,h as f,i as p,l as m,m as ee,o as h,r as g,t as te,w as _,x as ne}from"./auth-D0KI7IDV.js";l();var v=[],y=[],b=new Map,x=null,S=[],re=!1,C=`all`,ie=`all`,w=`all`,T=`all`,ae=``,E=``,D=!1,O=null,k=30,A=document.getElementById(`kpi-summary-section`),j=document.getElementById(`admin-map-section`),M=document.getElementById(`side-stats-section`),N=document.getElementById(`table-container-section`),P=document.getElementById(`sheet-view-banner`),F=document.getElementById(`table-title-text`),oe=document.getElementById(`table-head-row`),I=document.getElementById(`admin-report-table-body`),se=document.getElementById(`filtered-count-badge`),ce=document.getElementById(`stat-total-reports`),le=document.getElementById(`stat-active-clusters`),ue=document.getElementById(`stat-high-danger`),de=document.getElementById(`stat-resolved`),fe=document.getElementById(`stat-resolve-rate`),pe=document.getElementById(`stat-resolve-bar`),L=document.getElementById(`category-stats`),R=document.getElementById(`ranking-board`),me=document.getElementById(`current-time`),he=document.getElementById(`auto-refresh-status`),z=document.getElementById(`refresh-spinner`),ge=document.getElementById(`btn-toggle-view-mode`),B=document.getElementById(`view-mode-btn-text`),_e=document.getElementById(`btn-back-to-dashboard`),ve=document.getElementById(`btn-manual-refresh`),ye=document.getElementById(`btn-export-csv`),be=document.getElementById(`btn-map-fit`),V=document.getElementById(`map-district-search`),H=document.getElementById(`btn-clear-district`),U=document.getElementById(`map-district-select`),W=document.getElementById(`admin-district-filter-select`),xe=document.getElementById(`admin-search-input`),Se=document.getElementById(`admin-filter-danger`),Ce=document.getElementById(`admin-filter-category`),we=document.querySelectorAll(`.status-tab-btn`),G=document.getElementById(`image-modal`),Te=document.getElementById(`image-modal-img`),Ee=document.getElementById(`image-modal-title`),De=document.getElementById(`btn-close-image-modal`);function Oe(){me&&(me.textContent=new Date().toLocaleString(`ko-KR`,{year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}))}setInterval(Oe,1e3),Oe();function ke(){O&&clearInterval(O),k=30,O=setInterval(()=>{k--,he&&(he.textContent=`자동 갱신: ${k}초 후`),k<=0&&(J(!0),k=30)},1e3)}function K(e){if(!e)return`기타 관할`;let t=e.trim().split(/\s+/);return t.length>=2?`${t[0]} ${t[1]}`:t[0]||`기타 관할`}function Ae(){let e=new Set;v.forEach(t=>{let n=b.get(t.representId)?.location?.address||t.location?.address||``;n&&e.add(K(n))});let t=Array.from(e).sort(),n=e=>`
      <option value="all">전체 관할 구역</option>
      ${t.map(t=>`<option value="${d(t)}" ${e===t?`selected`:``}>${d(t)}</option>`).join(``)}
    `;U&&(U.innerHTML=n(T)),W&&(W.innerHTML=n(T))}function je(){let e=document.getElementById(`admin-map`),t=document.getElementById(`admin-map-loading`);if(!e)return;let n=0,r=()=>{n++,typeof kakao<`u`&&kakao.maps?kakao.maps.load(()=>{try{let n={center:new kakao.maps.LatLng(37.35,126.98),level:8};x=new kakao.maps.Map(e,n),re=!0,t&&(t.style.display=`none`);let r=new kakao.maps.ZoomControl;x.addControl(r,kakao.maps.ControlPosition.RIGHT),setTimeout(()=>{x&&(x.relayout(),q())},150)}catch(e){console.error(`[admin] Kakao Map init error:`,e),t&&(t.innerHTML=`<span class="text-xs text-red-400">지도를 생성하지 못했습니다.</span>`)}}):n<50?setTimeout(r,100):(console.warn(`[admin] Kakao Maps SDK load timeout`),t&&(t.innerHTML=`<span class="text-xs text-amber-400">카카오 지도 로드 실패 (네트워크 또는 키 확인 필요)</span>`))};r()}window.addEventListener(`resize`,()=>{x&&!D&&x.relayout()});function q(){if(!x||!re)return;S.forEach(e=>e.setMap(null)),S=[];let e=new kakao.maps.LatLngBounds,t=!1;Ie().forEach(n=>{let r=Number(n.location?.lat),i=Number(n.location?.lng);if(!r||!i||isNaN(r)||isNaN(i))return;let a=new kakao.maps.LatLng(r,i);e.extend(a),t=!0;let o=n.status===`resolved`,s=o?`#3b82f6`:n.danger===`high`?`#ef4444`:n.danger===`medium`?`#f59e0b`:`#10b981`,c=`
      <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30">
        <circle cx="15" cy="15" r="12" fill="${s}" stroke="#ffffff" stroke-width="2.5" />
        <circle cx="15" cy="15" r="5" fill="#ffffff" />
      </svg>
    `,l=new kakao.maps.MarkerImage(`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(c),new kakao.maps.Size(30,30),{offset:new kakao.maps.Point(15,15)}),u=new kakao.maps.Marker({position:a,image:l,map:x}),f=b.get(n.representId),p=d(f?.title||`위험 제보 구역`),ee=d(f?.location?.address||n.location?.address||`위치 정보 없음`),h=`
      <div style="padding:10px 12px; min-width:210px; font-family:sans-serif; font-size:12px; color:#1e293b; line-height:1.4;">
        <div style="font-weight:700; margin-bottom:4px; font-size:13px; color:${s};">
          ${o?`✅ 조치 완료`:n.danger===`high`?`🚨 초고위험`:`⚠️ 주의`} [${m(n.category)}]
        </div>
        <div style="font-weight:600; margin-bottom:2px; word-break:break-all;">${p}</div>
        <div style="font-size:11px; color:#64748b; margin-bottom:8px;">${ee}</div>
        <a href="detail.html?id=${encodeURIComponent(n.id)}" target="_blank" rel="noopener" style="display:inline-block; padding:4px 10px; border-radius:6px; background:#e11d48; color:#ffffff; text-decoration:none; font-weight:700; font-size:11px;">
          상세 조치 보고서 ↗
        </a>
      </div>
    `,g=new kakao.maps.InfoWindow({content:h,removable:!0});kakao.maps.event.addListener(u,`click`,()=>{g.open(x,u)}),S.push(u)}),t&&S.length>0&&(x.setBounds(e),x.relayout())}function Me(e){if(!x||!re)return;if(!e||e===`all`){q();return}let t=v.filter(t=>(b.get(t.representId)?.location?.address||t.location?.address||``).includes(e));if(t.length>0){let e=new kakao.maps.LatLngBounds;t.forEach(t=>{t.location?.lat&&t.location?.lng&&e.extend(new kakao.maps.LatLng(Number(t.location.lat),Number(t.location.lng)))}),x.setBounds(e),x.relayout();return}if(typeof kakao<`u`&&kakao.maps&&kakao.maps.services)try{new kakao.maps.services.Geocoder().addressSearch(e,(e,t)=>{if(t===kakao.maps.services.Status.OK&&e.length>0){let t=new kakao.maps.LatLng(e[0].y,e[0].x);x.setCenter(t),x.setLevel(7),x.relayout()}})}catch(e){console.warn(`[admin] Geocoder address search failed:`,e)}}async function J(t=!1){!t&&z&&z.classList.add(`animate-spin`);try{let[t,n]=await Promise.all([i(),e()]);v=t||[],y=n||[],b.clear(),y.forEach(e=>b.set(e.id,e)),Ae(),Ne(),Pe(),Fe(),Y(),q(),Ve(),We()}catch(e){console.error(`[admin] loadDashboard failed:`,e)}finally{z&&setTimeout(()=>z.classList.remove(`animate-spin`),400)}}function Ne(){let e=y.length,t=0,n=0,r=0;v.forEach(e=>{e.status===`resolved`?r++:(t++,e.danger===`high`&&n++)});let i=v.length,a=i>0?Math.round(r/i*100):0;ce&&(ce.textContent=e.toLocaleString()),le&&(le.textContent=t.toLocaleString()),ue&&(ue.textContent=n.toLocaleString()),de&&(de.textContent=r.toLocaleString()),fe&&(fe.textContent=`${a}%`),pe&&(pe.style.width=`${a}%`)}function Pe(){if(!L)return;L.innerHTML=``;let e={},t=0;v.forEach(n=>{if(n.status!==`resolved`){let r=n.category||`기타`;e[r]=(e[r]||0)+1,t++}});let n=Object.entries(e).sort((e,t)=>t[1]-e[1]);if(n.length===0){L.innerHTML=`<div class="text-xs text-muted-foreground text-center py-6">현재 접수된 미해결 위험이 없습니다.</div>`;return}n.forEach(([e,n])=>{let r=t>0?Math.round(n/t*100):0,i=m(e),a=document.createElement(`div`);a.className=`w-full flex flex-col gap-1`,a.innerHTML=`
      <div class="flex justify-between items-center text-xs">
        <span class="font-medium text-foreground">${i}</span>
        <span class="text-muted-foreground font-semibold">${n}건 <span class="text-[10px] text-muted-foreground/70">(${r}%)</span></span>
      </div>
      <div class="w-full bg-surface-1 rounded-full h-2 overflow-hidden border border-border/40">
        <div class="bg-primary h-full rounded-full transition-all duration-500" style="width: ${r}%"></div>
      </div>
    `,L.appendChild(a)})}function Fe(){if(!R)return;R.innerHTML=``;let e={};v.forEach(t=>{if(t.status===`resolved`&&t.resolvedAt&&t.createdAt){let n=K(b.get(t.representId)?.location?.address||t.location?.address||``),r=Math.max(0,t.resolvedAt-t.createdAt);e[n]||(e[n]={totalMs:0,count:0}),e[n].totalMs+=r,e[n].count++}});let t=Object.entries(e).map(([e,t])=>({name:e,avgMs:t.totalMs/t.count,count:t.count})).sort((e,t)=>e.avgMs-t.avgMs);if(t.length===0){R.innerHTML=`<div class="text-xs text-muted-foreground text-center py-6">해결된 위험 데이터가 아직 없습니다.</div>`;return}let n=[`🥇`,`🥈`,`🥉`];t.forEach((e,t)=>{let r=e.avgMs/(1e3*60*60),i=r>=24?`${(r/24).toFixed(1)}일`:`${Math.max(1,Math.round(r))}시간`,a=document.createElement(`div`);a.className=`flex items-center justify-between p-2.5 rounded-xl bg-surface/50 border border-border/70 hover:bg-surface transition-all`,a.innerHTML=`
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="text-lg flex-shrink-0">${t<3?n[t]:`<span class="text-xs font-bold text-muted-foreground w-5 text-center inline-block">${t+1}</span>`}</span>
        <div class="truncate">
          <p class="font-bold text-foreground text-xs truncate">${d(e.name)}</p>
          <p class="text-[10px] text-muted-foreground">누적 조치: ${e.count}건</p>
        </div>
      </div>
      <div class="text-right flex-shrink-0 pl-2">
        <p class="text-xs font-extrabold text-primary tabular-nums">${i}</p>
        <p class="text-[9px] text-muted-foreground">평균 대응</p>
      </div>
    `,R.appendChild(a)})}function Ie(){return v.filter(e=>{let t=b.get(e.representId),n=t?.location?.address||e.location?.address||``;if(C!==`all`&&e.status!==C||ie!==`all`&&e.danger!==ie||w!==`all`&&e.category!==w)return!1;if(T!==`all`){let e=K(n);if(!e.includes(T)&&!T.includes(e))return!1}if(E){let e=E.toLowerCase();if(!n.toLowerCase().includes(e))return!1}if(ae){let e=ae.toLowerCase(),r=(t?.title||``).toLowerCase(),i=(t?.description||``).toLowerCase(),a=n.toLowerCase();if(!r.includes(e)&&!i.includes(e)&&!a.includes(e))return!1}return!0})}function Le(){oe&&(D?oe.innerHTML=`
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
    `:oe.innerHTML=`
      <th class="px-4 py-3">상태</th>
      <th class="px-4 py-3">위험도</th>
      <th class="px-4 py-3">분야</th>
      <th class="px-4 py-3">위치 (대표 주소)</th>
      <th class="px-4 py-3">제보 제목 / 설명</th>
      <th class="px-4 py-3 text-center">사진</th>
      <th class="px-4 py-3">접수 일시</th>
      <th class="px-4 py-3 text-center">공감수</th>
      <th class="px-4 py-3 text-right">현장 조치 액션</th>
    `)}function Y(){if(!I)return;Le(),I.innerHTML=``;let e=Ie();e.sort((e,t)=>{if(e.status!==t.status)return e.status===`active`?-1:1;let n={high:3,medium:2,low:1},r=n[e.danger]||1,i=n[t.danger]||1;return r===i?(t.createdAt||0)-(e.createdAt||0):i-r}),se&&(se.textContent=`총 ${e.length}건`);let t=D?13:9;if(e.length===0){I.innerHTML=`
      <tr>
        <td colspan="${t}" class="px-4 py-12 text-center text-muted-foreground">
          조건에 부합하는 위험 제보 데이터가 없습니다.
        </td>
      </tr>
    `;return}e.forEach(e=>{let t=b.get(e.representId),n=e.status===`resolved`,r=u(e.danger),i=t?.location?.address||e.location?.address||`위치 정보 없음`,a=d(i),o=d(K(i)),s=d(t?.title||`대표 제보`),c=d(t?.description||``),l=ee(e.createdAt||Date.now()),p=e.createdAt?new Date(e.createdAt).toLocaleDateString(`ko-KR`,{month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`}):`-`,h=e.resolvedAt?new Date(e.resolvedAt).toLocaleDateString(`ko-KR`,{month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`}):`-`,g=f(t?.imageBase64)||null,te=d((e.id||``).slice(0,8)),_=document.createElement(`tr`);_.className=`hover:bg-surface/40 transition-colors ${n?`opacity-80`:``}`,D?_.innerHTML=`
        <td class="px-3 py-3 font-mono text-muted-foreground text-[11px]">${te}</td>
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
        <td class="px-3 py-3 text-muted-foreground font-medium">${m(e.category)}</td>
        <td class="px-3 py-3 font-bold text-foreground">${o}</td>
        <td class="px-3 py-3 text-foreground truncate max-w-[220px]" title="${a}">${a}</td>
        <td class="px-3 py-3 font-semibold text-foreground truncate max-w-[180px]" title="${s}">${s}</td>
        <td class="px-3 py-3 text-muted-foreground truncate max-w-[220px]" title="${c}">${c||`-`}</td>
        <td class="px-3 py-3 text-center">
          ${g?`
            <button type="button" class="btn-preview-image p-0.5 rounded hover:bg-surface border border-border inline-block" data-img="${g}" data-title="${s}" title="사진 확대">
              <img src="${g}" class="w-6 h-6 rounded object-cover" alt="사진">
            </button>
          `:`<span class="text-muted-foreground text-[10px]">-</span>`}
        </td>
        <td class="px-3 py-3 text-muted-foreground text-[11px] whitespace-nowrap">${p}</td>
        <td class="px-3 py-3 text-muted-foreground text-[11px] whitespace-nowrap">${h}</td>
        <td class="px-3 py-3 text-center font-bold text-red-500">${e.likes||0}</td>
        <td class="px-3 py-3 text-right sticky right-0 bg-background/95 backdrop-blur-sm shadow-sm z-10">
          <div class="inline-flex items-center gap-1 justify-end">
            <button type="button"
              class="btn-toggle-action px-2 py-0.5 rounded text-[11px] font-bold transition-all ${n?`bg-surface hover:bg-surface-1 border border-border text-muted-foreground`:`bg-primary text-white hover:bg-primary/90`}"
              data-id="${d(e.id)}">
              ${n?`재접수`:`조치완료`}
            </button>
            <a href="detail.html?id=${encodeURIComponent(e.id)}" target="_blank" rel="noopener" class="p-1 rounded border border-border bg-surface hover:bg-surface-1 text-foreground" title="보고서">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>
            </a>
          </div>
        </td>
      `:_.innerHTML=`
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
          ${m(e.category)}
        </td>

        <td class="px-4 py-3 text-foreground font-medium max-w-[200px] truncate" title="${a}">
          <span class="font-bold text-primary mr-1">[${o}]</span>${a}
        </td>

        <td class="px-4 py-3 max-w-[240px]">
          <p class="font-bold text-foreground truncate" title="${s}">${s}</p>
          <p class="text-[11px] text-muted-foreground truncate" title="${c}">${c||`-`}</p>
        </td>

        <td class="px-4 py-3 text-center">
          ${g?`
            <button type="button" class="btn-preview-image p-1 rounded-lg hover:bg-surface border border-border inline-block transition-transform hover:scale-105" data-img="${g}" data-title="${s}" title="현장 사진 확대">
              <img src="${g}" class="w-8 h-8 rounded-md object-cover" alt="사진">
            </button>
          `:`
            <span class="text-[10px] text-muted-foreground">-</span>
          `}
        </td>

        <td class="px-4 py-3 text-muted-foreground whitespace-nowrap">
          ${l}
        </td>

        <td class="px-4 py-3 text-center font-bold text-red-500">
          ${e.likes||0}
        </td>

        <td class="px-4 py-3 text-right">
          <div class="inline-flex items-center gap-1.5 justify-end">
            <button type="button"
              class="btn-toggle-action px-2.5 py-1 rounded-lg text-xs font-bold transition-all shadow-sm ${n?`bg-surface hover:bg-surface-1 border border-border text-muted-foreground`:`bg-primary text-white hover:bg-primary/90`}"
              data-id="${d(e.id)}">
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
      `,I.appendChild(_)}),Re()}function Re(){document.querySelectorAll(`.btn-toggle-action`).forEach(e=>{e.addEventListener(`click`,async t=>{t.stopPropagation(),await ze(e.getAttribute(`data-id`))})}),document.querySelectorAll(`.btn-preview-image`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),qe(e.getAttribute(`data-img`),e.getAttribute(`data-title`))})})}async function ze(e){let t=v.find(t=>t.id===e);if(!t)return;let r=t.status===`resolved`?`active`:`resolved`;try{await n(e,{status:r,resolvedAt:r===`resolved`?Date.now():null,resolvedBy:r===`resolved`&&g()?.uid||null,updatedAt:Date.now()})}catch(e){console.error(`[admin] status toggle failed:`,e),alert(a(e,`상태를 변경하지 못했습니다. 잠시 후 다시 시도해 주세요.`));return}await J(!0)}function Be(e=null){D=e===null?!D:e,D?(A&&(A.style.display=`none`),j&&(j.style.display=`none`),M&&(M.style.display=`none`),P&&(P.classList.remove(`hidden`),P.classList.add(`flex`)),N&&(N.classList.remove(`lg:col-span-2`),N.classList.add(`lg:col-span-3`)),B&&(B.textContent=`대시보드 복귀`),F&&(F.textContent=`📑 전면 스프레드시트 시트 뷰 (Sheet View)`)):(A&&(A.style.display=``),j&&(j.style.display=``),M&&(M.style.display=``),P&&(P.classList.add(`hidden`),P.classList.remove(`flex`)),N&&(N.classList.remove(`lg:col-span-3`),N.classList.add(`lg:col-span-2`)),B&&(B.textContent=`시트뷰로 전환`),F&&(F.textContent=`실시간 위험 제보 관제 콘솔`),setTimeout(()=>{x&&(x.relayout(),q())},100)),Y()}var X=e=>typeof e==`string`&&e.startsWith(`demo-`);function Ve(){let e=document.getElementById(`btn-purge-demo`);if(!e)return;let t=v.filter(e=>X(e.id)).length+[...b.keys()].filter(X).length;e.classList.toggle(`hidden`,t===0),e.querySelector(`span`).textContent=`데모 데이터 삭제 (${t})`}async function He(){let e=[...b.keys()].filter(X),n=v.map(e=>e.id).filter(X);if(e.length+n.length===0||!confirm(`시연용 데모 제보 ${e.length}건과 군집 ${n.length}건을 영구 삭제합니다.\n실제 사용자 제보는 지워지지 않습니다. 계속할까요?`))return;let r=0;for(let n of e)try{await t(n)}catch{r++}for(let e of n)try{await o(e)}catch{r++}alert(r?`${r}건을 삭제하지 못했습니다. 다시 시도해 주세요.`:`데모 데이터를 모두 삭제했습니다.`),await J()}function Ue(){let e=[];for(let t of y)(Number(t.reportCount)||0)>0&&e.push({kind:`report`,id:t.id,clusterId:t.clusterId,count:Number(t.reportCount),title:t.title||`(제목 없음)`,text:t.description||``,createdAt:t.createdAt});for(let t of v)for(let n of t.comments||[])(Number(n?.flags)||0)>0&&e.push({kind:`comment`,id:n.id,clusterId:t.id,count:Number(n.flags),title:`댓글 · ${n.author||`익명`}`,text:n.text||``,createdAt:n.createdAt});return e.sort((e,t)=>t.count-e.count)}function We(){let e=document.getElementById(`moderation-count`);if(!e)return;let t=Ue().length;e.textContent=String(t),e.className=t>0?`ml-1 px-1.5 rounded-full bg-red-500 text-white`:`ml-1 text-muted-foreground`}function Ge(){let e=document.getElementById(`moderation-list`);if(!e)return;let t=Ue();if(t.length===0){e.innerHTML=`<p class="text-center text-muted-foreground py-8">검토할 신고가 없습니다.</p>`;return}e.innerHTML=t.map((e,t)=>`
    <div class="p-3 rounded-xl border border-border bg-surface">
      <div class="flex items-center justify-between gap-2 mb-1">
        <span class="font-bold text-foreground truncate">${e.kind===`report`?`제보`:``} ${d(e.title)}</span>
        <span class="shrink-0 text-[11px] font-bold text-red-500">신고 ${e.count}회</span>
      </div>
      <p class="text-xs text-muted-foreground whitespace-pre-wrap break-words mb-2">${d(e.text.slice(0,300))}</p>
      <div class="flex justify-end gap-1.5">
        <a href="detail.html?id=${encodeURIComponent(e.clusterId||``)}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg border border-border text-xs">보기</a>
        <button type="button" class="btn-mod-dismiss px-2.5 py-1 rounded-lg border border-border text-xs" data-i="${t}">신고 기각</button>
        <button type="button" class="btn-mod-delete px-2.5 py-1 rounded-lg bg-red-500 text-white text-xs font-bold" data-i="${t}">삭제</button>
      </div>
    </div>
  `).join(``);let n=async(e,n)=>{let i=t[e];if(!(n&&!confirm(`이 ${i.kind===`report`?`제보`:`댓글`}을(를) 영구 삭제할까요?`))){try{i.kind===`report`?await(n?_(i.id,i.clusterId):ne(i.id)):await(n?r(i.clusterId,i.id):c(i.clusterId,i.id))}catch(e){console.error(`[admin] moderation failed:`,e),alert(a(e,`처리하지 못했습니다. 잠시 후 다시 시도해 주세요.`));return}await J(!0),Ge()}};e.querySelectorAll(`.btn-mod-delete`).forEach(e=>e.addEventListener(`click`,()=>n(Number(e.dataset.i),!0))),e.querySelectorAll(`.btn-mod-dismiss`).forEach(e=>e.addEventListener(`click`,()=>n(Number(e.dataset.i),!1)))}function Ke(){let e=Ie();if(e.length===0){alert(`내보낼 데이터가 없습니다.`);return}let t=[`관리ID`,`진행상태`,`위험도`,`분야`,`지역구`,`위치(주소)`,`대표제보명`,`상세설명`,`제보일시`,`해결일시`,`주민공감수`],n=e.map(e=>{let t=b.get(e.representId),n=e.status===`resolved`?`해결 완료`:`미해결 진행 중`,r=e.danger===`high`?`초고위험`:e.danger===`medium`?`보통`:`낮음`,i=m(e.category),a=t?.location?.address||e.location?.address||``,o=K(a),s=e=>{let t=String(e??``);return`"${(/^[=+\-@\t\r]/.test(t)?`'${t}`:t).replace(/"/g,`""`)}"`},c=s(a),l=s(t?.title||``),u=s(t?.description||``),d=e.createdAt?new Date(e.createdAt).toLocaleString(`ko-KR`):``,f=e.resolvedAt?new Date(e.resolvedAt).toLocaleString(`ko-KR`):``,p=e.likes||0;return[e.id,n,r,i,o,c,l,u,d,f,p].join(`,`)}),r=`﻿`+[t.join(`,`),...n].join(`\r
`),i=new Blob([r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`),s=new Date().toISOString().slice(0,10).replace(/-/g,``);o.href=a,o.download=`fermata_safety_admin_report_${s}.csv`,o.click(),URL.revokeObjectURL(a)}function qe(e,t){!G||!Te||(Te.src=e,Ee&&(Ee.textContent=t||`현장 제보 사진`),G.classList.remove(`hidden`),G.classList.add(`flex`))}function Je(){G&&(G.classList.add(`hidden`),G.classList.remove(`flex`))}function Ye(){ge?.addEventListener(`click`,()=>Be()),_e?.addEventListener(`click`,()=>Be(!1)),V?.addEventListener(`input`,e=>{E=e.target.value.trim(),H&&(E?H.classList.remove(`hidden`):H.classList.add(`hidden`)),Y(),q()}),V?.addEventListener(`keydown`,e=>{if(e.key===`Enter`){let e=V.value.trim();e&&Me(e)}}),H?.addEventListener(`click`,()=>{V&&(V.value=``),E=``,H.classList.add(`hidden`),Y(),q()}),U?.addEventListener(`change`,e=>{T=e.target.value,W&&(W.value=T),Y(),Me(T)}),W?.addEventListener(`change`,e=>{T=e.target.value,U&&(U.value=T),Y(),Me(T)}),we.forEach(e=>{e.addEventListener(`click`,()=>{we.forEach(e=>{e.classList.remove(`bg-primary`,`text-white`),e.classList.add(`text-muted-foreground`)}),e.classList.remove(`text-muted-foreground`),e.classList.add(`bg-primary`,`text-white`),C=e.getAttribute(`data-status`),Y(),q()})}),xe?.addEventListener(`input`,e=>{ae=e.target.value.trim(),Y(),q()}),Se?.addEventListener(`change`,e=>{ie=e.target.value,Y(),q()}),Ce?.addEventListener(`change`,e=>{w=e.target.value,Y(),q()}),ve?.addEventListener(`click`,()=>{J(),k=30}),ye?.addEventListener(`click`,Ke),document.getElementById(`btn-purge-demo`)?.addEventListener(`click`,He);let e=document.getElementById(`moderation-modal`);document.getElementById(`btn-moderation`)?.addEventListener(`click`,()=>{Ge(),e?.classList.remove(`hidden`)}),document.getElementById(`btn-close-moderation`)?.addEventListener(`click`,()=>e?.classList.add(`hidden`)),e?.addEventListener(`click`,t=>{t.target===e&&e.classList.add(`hidden`)}),be?.addEventListener(`click`,()=>{q()}),De?.addEventListener(`click`,Je),G?.addEventListener(`click`,e=>{e.target===G&&Je()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&Je()})}var Xe=document.getElementById(`admin-gate`),Z=document.getElementById(`admin-gate-message`),Ze=document.getElementById(`admin-gate-uid-wrap`),Qe=document.getElementById(`admin-gate-account`),Q=document.getElementById(`admin-gate-uid`),$e=document.getElementById(`admin-gate-copy-uid`),et=document.getElementById(`admin-gate-hint`),tt=document.getElementById(`admin-gate-login`),nt=document.getElementById(`admin-gate-recheck`),rt=document.getElementById(`admin-gate-logout`),it=document.getElementById(`admin-account-badge`),at=!1,ot=0;function $(e,t=null,n=``){let r=e===`denied`||e===`rule-error`||e===`offline`;Xe?.classList.remove(`hidden`),tt?.classList.toggle(`hidden`,e!==`login`),nt?.classList.toggle(`hidden`,!r),rt?.classList.toggle(`hidden`,!r),Ze?.classList.toggle(`hidden`,!r),et&&(et.textContent=n,et.classList.toggle(`hidden`,!n)),r&&(Qe&&(Qe.textContent=t?.email||t?.displayName||``),Q&&(Q.textContent=t?.uid||``)),Z&&(e===`checking`?Z.textContent=`관리자 권한을 확인하고 있습니다...`:e===`login`?Z.textContent=`관리자 전용 페이지입니다. 관리자 계정으로 로그인해 주세요.`:e===`denied`?Z.textContent=`이 계정에는 관리자 권한이 없습니다. Firebase 콘솔의 admins 컬렉션에 아래 UID를 문서 ID로 등록해 주세요.`:e===`rule-error`?Z.textContent=`Firestore 보안 규칙에서 관리자 권한 조회가 차단되었습니다.`:e===`offline`&&(Z.textContent=`네트워크 연결을 확인할 수 없어 관리자 권한을 검증하지 못했습니다.`))}function st(){O&&=(clearInterval(O),null)}function ct(e){Xe?.classList.add(`hidden`),it&&(it.textContent=e?.email||e?.displayName||`관리자`),at||(at=!0,je(),Ye()),J(),ke()}async function lt(e){let t=++ot;if(st(),!e){$(`login`);return}$(`checking`);let n=await te(e);t===ot&&(n.isAdmin?ct(e):n.reason===`permission-denied`?$(`rule-error`,e,`Firebase 콘솔 → Firestore Database → 규칙(Rules)에 firestore.rules의 admins/{uid} 읽기 허용 규칙이 게시되어 있는지 확인해 주세요.`):n.reason===`offline`?$(`offline`,e,`인터넷 연결을 확인한 뒤 [권한 다시 확인]을 눌러 주세요.`):$(`denied`,e,`주의: admins 컬렉션의 "문서 ID" 자체가 위 UID와 정확히 일치해야 합니다(내부 필드가 아닌 문서 ID). 등록 후 [권한 다시 확인]을 눌러 주세요.`))}tt?.addEventListener(`click`,()=>s()),nt?.addEventListener(`click`,()=>lt(g())),rt?.addEventListener(`click`,async()=>{await h(),await s({selectAccount:!0})}),$e?.addEventListener(`click`,async()=>{let e=Q?.textContent?.trim();if(e)try{await navigator.clipboard.writeText(e),$e.textContent=`복사됨!`,setTimeout(()=>{$e.textContent=`복사`},1500)}catch{prompt(`아래 UID를 복사해 주세요.`,e)}}),document.getElementById(`admin-logout-btn`)?.addEventListener(`click`,async()=>{confirm(`관리자 계정에서 로그아웃 하시겠습니까?`)&&await h()});var ut=document.getElementById(`admin-gate-home`);ut&&(ut.href=`/index.html`),p(e=>{lt(e)});