# 현재 작업 · 2026-12-08 KST

- 배포 완료: PR#19 병합2b70c23, 구현2f14e02. main 동기화. PoE2DB Pathfinder 참고 전체 전직 노드+클릭 고정 정보창. 변경 목록만 기본 표시하던 PR18 방식을 교정. 0.5 기본 효과 유지+공식1.0 명시 변경 적용, Superdesign 사용 금지.
- 표시27전직/465항목: 원본431 중377그대로+49변경−5삭제+7추가+특수 심연리치1변경+신규 공개31. Master-at-Arms 개별 노드 미공개, 새 노드 위치·연결은 추정하지 않음. 원본431 비교 모드 보존.
- 데이터: ascendancy_panels/새 ascendancy-panels.cjs,22개 PoE2DB 도식·206키워드·53노드 부여스킬. 공식 전직 변경171문단 모두 연결. S831, updates/2026-12-08-ascendancy-panels.json, fixtures/ascendancy-panel-sources-2026-12-08.json(22페이지/190키워드/54부여응답 URL·SHA). 원시 artifacts ignored/배포금지.
- 수치: 질주공격40%+강력기절면역/지속가능영업60%, Beidat33%+기존ES효과/AlteredFlesh15%물리+기존20%번개·냉기 유지. 부여스킬15종 현재값 교정, 이전 설명 보존. 중독4초(O0527), InevitableCriticalHits 재시도당 치명타피해보너스50%감폭. Rage/해당치명타 DB툴팁은 자체1.0표시를 별도기록.
- 통합검색도 현재 한국어 효과·공식1.0표시·출처 반영. 일반트리 원본/마이그레이션594 영수증 보존. 공통키워드 변경이 노드 자체 효과를 덮지 않도록 분리.
- 검증 완료: node scripts/run.cjs check 22종 통과, 새 데이터/검색 회귀 추가 검사 통과. 실제PC 27선택/현재40대원본30/키보드/확대·맞춤·드래그/검색·초기화·빈결과/패치한영·전문이동/혼합물5선택·100–408%스킬/중독4초 확인. 390px 클릭·키워드·인퍼널리스트3효과·신규이미지2선택·첫피 부여스킬/가로넘침없음. 콘솔오류0.
- 배포 검증: PR CI48021643329/병합 CI48021767725/Pages48021766830 성공. 공개 PC Pathfinder24/40%·기존효과·중독4초, 390px 신규FirstBlood/이미지/선택·가로넘침없음·오류0 확인. URL https://baramshu.github.io/poe2-research/?v=20261208-panels-2f14e02#pane-classes . preview 종료. 다음은 아래 미공개 자료 확인 또는 새 사용자 요청; 일반 재개에 과거 이관 스크립트 재실행 불필요.
- 후속: 공식1.0 전체 export/신규 연결·비용/Master-at-Arms 공개 시 고정버전 대조. 정책·파일지도는 docs/ASCENDANCIES_1_0.md와 PROJECT_STATE.md. 공식 수집은 docs/OFFICIAL_PATCH_NOTES.md.

- 조사만 완료: 쉐도우 시작부/주변 일반 패시브 후보15개·원출처5묶음. research/poe2-1.0/captures/shadow-start-2026-12-07.research.json에 효과·링크·영상시각·배치초안 저장(비공개). 사용자 지시로 패치/원장/HTML/배포 미적용. 원영상 프레임·정확한 위치/연결/비용·공식1.0 대조 미완료. 후속은 이 파일부터 읽고 일반 패시브 블록으로 검토; ASC01/ASC02 전직에 합치지 않음.
