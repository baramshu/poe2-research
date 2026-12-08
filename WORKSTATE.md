# 현재 작업 · 2026-12-08 KST

- 진행: fix/touch-tree-and-new-ascendancy-maps. 사용자 모바일 이미지 밀림과 신규직업 중앙 그림·배치 공통 구현 요청. 코드·원장·검증 완료, 아직 commit/배포 전. 이전 정상 main8a098df/기능PR19(2b70c23).
- 수정: 기본 touch-action pan-y pinch-zoom + 기본 터치 포인터 드래그 무시. 확대 후 명시 ‘트리 이동’ 모드만 터치 이동 허용. 범위 제한으로 그림이 통째로 화면 밖으로 밀리지 않음. 전체보기/전직/모드전환 시 이동 해제, pointercancel/lostcapture 처리. 정보창 자동이동 애니메이션 제거.
- 신규: GGG 공식 이미지 중앙 영역을 SVG에 표시, 실제 공개 위치30개(어쌔신8/인필트레이터8/나이트14)를 공통 클릭/키보드·확대·이동·고정 상세에 연결. 어쌔신 ElusiveShade는 VeilofNight의 별도 선택 버튼. 원본 청록색 설명 연결선은 이미지 일부로 보존. 내부 게임 좌표/비용/새 연결은 추정하지 않음.
- 원장 ascendancy_panels.public_diagrams, 재현 updates/2026-12-08-ascendancy-diagrams.json. S825–830 원본 이미지·중앙영역/표시좌표/SHA/확인시각. 기존465효과/431원본/206키워드 보존. presentation-release v12.
- 검증: node scripts/run.cjs check 22종 PASS. 터치기본 좌표불변/명시이동/극단드래그범위/취소/전체보기복구/신규3전직 그림·좌표·선택 회귀 추가. 실제PC/390px3전직배치·클릭·키보드·선택효과·확대/드래그/전체보기·가로넘침없음·콘솔0 확인. CDP 실제 터치 주입은 IAB 미지원: 물리 iPhone/Safari 검수로 주장하지 않음.
- 로컬 연결: 제한서버 최초연결 timeout, escalated preview로 재실행 후 새 IAB탭6에서 정상. 기존오류탭4는 data 오류페이지라 재사용 불가. 현재 preview는 사용자 turn 중 종료됨. 브라우저2/로컬탭6, 뷰포트/터치에뮬 복구됨. Superdesign 금지.
- 다음: git diff/check→stage-release→선택파일 commit/push→PR20 CI→merge→Pages→공개PC/390확인→본기록 최종갱신. docs/ASCENDANCIES_1_0.md/PROJECT_STATE/ROADMAP/CHANGELOG 갱신함. 공식1.0 전체 export/Master-at-Arms 개별노드는 후속 대기.
- 조사만 완료: 쉐도우 시작부/주변 일반 패시브 후보15개·원출처5묶음. research/poe2-1.0/captures/shadow-start-2026-12-07.research.json에 효과·링크·영상시각·배치초안 저장(비공개). 사용자 지시로 패치/원장/HTML/배포 미적용. 원영상 프레임·정확한 위치/연결/비용·공식1.0 대조 미완료. 후속은 이 파일부터 읽고 일반 패시브 블록으로 검토; ASC01/ASC02 전직에 합치지 않음.
