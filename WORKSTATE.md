# 현재 작업 · 2026-12-07 KST

- 완료: Superdesign 승인안을 데스크톱·태블릿·모바일에 구현하고 GitHub Pages 배포·공개 화면 확인까지 마침.
- 실제 Git 루트는 이 파일이 있는 poe2-research. 현재 main이며 최신 문서 커밋은 git log -1 --oneline으로 확인한다.
- 기능 배포: PR #4 병합 e21071e. Source checks 47691595756 성공, Pages 47691595227 성공. https://baramshu.github.io/poe2-research/
- 구현: explorer-theme.css 반응형 스타일, discovery.cjs 결과/페이지 도구 줄, builder-view.cjs 테마 로딩, presentation-release.json UI 갱신일 분리. 효과·정보 확인일·출처·검색/전직 동작 보존.
- 검증: node scripts/run.cjs check 8종 통과. 이미지 검사에서 효과·이름·기존 정보 확인일·기존 media 해시 보존 통과. 원격 작업 브랜치/PR/main CI도 성공.
- 실제 Chrome: 1280×900 3열·첫 결과 937→619px, 768×1024 2열, 390×844 1열·첫 결과 약833px. 가로 넘침 없음. AND89/OR384, 초기화·빈 결과0·2/627 페이지, 전직 Enter 선택, 독립 고유/용어집 검수.
- 공개 배포 재확인: 데스크톱 619px·11탭, 모바일 1열·넘침 없음, Contagion 검색1개와 실제 이미지 로딩. 임시 viewport override 해제.
- 이전 이미지 전수 작업도 배포 완료(PR #3, 36453c3). 1,393개 연결; 남은 611개는 구조·문서 개념·0.5 미확인·404 이유별 표시. docs/IMAGE_AUDIT.md에 요약, 큰 JSON은 ID/상태 요약만 조회.
- 디자인 검수·구현 요약: docs/DESIGN_REVIEW.md. Superdesign 프로젝트 f644dc50-f097-4aae-be0e-6ed909716ca1, 초안 bc3245fa-18e6-4e0d-b457-6b0efc8b4c67 버전5(기준 버전2).
- 캔버스 https://superdesign.dev/teams/89be584d-77f3-4860-9cd7-33829a0949a4/projects/f644dc50-f097-4aae-be0e-6ed909716ca1
- 다음 디자인 요청: .superdesign/resume.json의 저장 ID/선택 문맥 우선. 구현으로 소스 해시가 바뀌었으므로 incremental refresh로 관련 파일과 explorer-theme.css만 보완. init 전체 재독·기준안 재생성 금지. 일반 개발에 Superdesign/네트워크는 필요하지 않음.
- 로컬 임시 npm/Superdesign 도구·로그·인증은 Git에 포함하지 않음. 공개 소스/문서와 재개용 문맥·ID만 저장.
- 이번 배포에 필요한 미완료 없음. 새 요청이 오면 관련 소스만 조회한다. 후속 제품/조사 개선은 ROADMAP.md.
