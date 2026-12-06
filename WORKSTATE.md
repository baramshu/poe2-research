# 현재 작업 · 2026-12-07 KST

- 목표: GitHub 저장소만으로 개발을 재개하도록 소스·원장·검증 절차와 짧은 상태 문서 정비.
- 체크아웃: 이 파일이 있는 `poe2-research/`가 실제 Git 루트. 상위 POE2 폴더는 개인 작업 공간이며 Git 저장소가 아니다.
- 구현: 역할별 문서 5종과 이 시작 파일, 소스·공개 원장·기존 검사 7종·정제 fixtures, Node 전용 CLI·npm 별칭·CI·공개 HTML 전용 미리보기 서버 추가. 기존 기능과 최신 로컬 전직 수정본 보존.
- 실행: `node scripts/run.cjs check` → `node scripts/run.cjs preview`. npm 설치 불필요. 과거 import/update 스크립트는 재실행하지 않는다.
- 자동 검증: Node 24.22.3에서 별도 깨끗한 Git 복제본의 전체 7종 통과, 렌더·패키지·배포 staging 해시 일치.
- 실제 Chrome 검수: 데스크톱·390×844. 검색 Shroud 5개, 빈 결과 0개, 초기화, 2페이지 이동, 공격+투사체 AND 89개/OR 384개, 출처 탭, 프리뷰 노드 클릭·한영 상세, 공식 트리·원화·확대/전체 보기, 독립 고유/용어집 확인. 전 노드·인게임 계산 검증은 수행하지 않음.
- 환경 복구: sandbox 서버는 Chrome에서 연결 시간 초과. 동일 루프백 서버를 승인된 호스트 실행으로 띄운 후 reload하여 연결 확인. 임시 390px 에뮬레이션은 해제.
- 원격 출발점: main `d511c15`; PR #1은 draft `003f5f3`의 이전 생성본. 그대로 병합하면 최신 수정이 되돌아갈 수 있다.
- 진행: `maintenance/session-continuity`, PR #2에 업로드. 첫 CI는 SHA-256 저장소를 기본 SHA-1로 초기화해 checkout 실패. 명시적 SHA-256 init과 checkout/setup-node 갱신 후 재검사 중. 아직 main 반영·Pages 배포 성공을 기록하지 않음.
- 다음: 문서/선택 파일 검사 → 커밋 → 깨끗한 체크아웃 전체 검사 → push/CI 확인 → main 반영 → Pages와 공개 화면 확인. 배포 결과 확인 후 이 파일 갱신.
- 남은 제품/조사 작업은 `ROADMAP.md`, 구조는 `PROJECT_STATE.md`, 절차는 `docs/HANDOFF.md`만 필요할 때 읽는다.
