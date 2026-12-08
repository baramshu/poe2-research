# 현재 작업 · 2026-12-08 KST

- 배포 완료: PR#20, 구현ddeb3a1/병합1671eb2. main 동기화. 모바일 이미지 밀림 수정+공개 신규3전직 중앙 배치 공통 트리 구현. Superdesign 금지.
- 모바일: 기본 touch-action pan-y pinch-zoom/터치 드래그 무시로 페이지 스크롤과 분리. 확대 후 ‘트리 이동’ 모드만 터치 이동 허용. 원본 범위 제한, 전체보기/전직/모드전환 시 이동 해제, pointercancel/lostcapture 처리. 설명창 이동 애니메이션 제거.
- 신규: GGG 공식 이미지 중앙 영역+표시 위치30개(어쌔신8/인필트레이터8/나이트14)를 공통 SVG 클릭/키보드·확대·이동·고정 상세에 연결. ElusiveShade는 VeilofNight의 별도 선택 버튼. 원본 청록색 설명선은 이미지 일부로 보존. 게임 내부 좌표/비용/미확인 연결은 추정하지 않음.
- 원장 ascendancy_panels.public_diagrams, 재현 updates/2026-12-08-ascendancy-diagrams.json. S825–830 원본 URL·중앙영역/표시좌표/SHA/확인시각. 기존465효과/431원본/206키워드 보존. presentation-release v12.
- 검증: check22 PASS. 기본 터치 좌표불변/명시이동/극단드래그 제한/취소/전체보기 복구/신규3전직 위치·선택 회귀 추가. PC/390px 실제 브라우저3전직 배치·클릭·키보드·선택효과·확대/드래그/복구·가로넘침없음·콘솔0 확인. IAB 터치 주입 미지원, 물리 iPhone/Safari 검수는 미수행.
- 원격: PR CI48083522578/병합CI48083750616/Pages48083748940 모두 success. 공개 PC3전직 위치8/8/14·Bannerlord5스킬,390px 기본touch-action/이동toggle/전체보기 복구/AssassinFirstBlood·가로넘침없음·콘솔0 확인.
- 공개 https://baramshu.github.io/poe2-research/?v=20261208-touch-ddeb3a1#pane-classes . 작업용 서버 종료됨. 브라우저2 공개탭2 deliverable, 임시 viewport 복구. 로컬 서버 제한 연결 실패 시 승인된 preview 실행+새탭으로 해결(과거 오류 data페이지 재사용 금지).
- 다음: 새 사용자 요청 또는 공식1.0 전체 export/Master-at-Arms 개별 노드 공개 시 대조. docs/ASCENDANCIES_1_0.md가 전직 정책/자료 경로, PROJECT_STATE가 파일 지도. 일반 재개에 과거 이관 스크립트 재실행 불필요. 다음 패치 수집은 docs/OFFICIAL_PATCH_NOTES.md.
- 조사만 완료: 쉐도우 시작부/주변 일반 패시브 후보15개·원출처5묶음. research/poe2-1.0/captures/shadow-start-2026-12-07.research.json에 효과·링크·영상시각·배치초안 저장(비공개). 사용자 지시로 패치/원장/HTML/배포 미적용. 원영상 프레임·정확한 위치/연결/비용·공식1.0 대조 미완료. 후속은 이 파일부터 읽고 일반 패시브 블록으로 검토; ASC01/ASC02 전직에 합치지 않음.
