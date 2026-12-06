# PoE2 빌드 정보 탐색

빌드 설계자가 스킬·패시브·장비·실제 게임 기제와 근거를 한영으로 탐색하는 정적 사이트입니다. POE1 자료와 POE2 자료, 공식 발표와 DB 문구·추정·미확인을 구분합니다.

[공개 사이트](https://baramshu.github.io/poe2-research/) · [작업 상태](WORKSTATE.md) · [구조](PROJECT_STATE.md) · [계획](ROADMAP.md) · [변경 기록](CHANGELOG.md)

## 개발

Node.js 24 권장(22 이상). 외부 패키지 설치 없이 실행합니다.

```sh
node scripts/run.cjs check
node scripts/run.cjs preview
```

브라우저에서 `http://127.0.0.1:4173`을 엽니다. npm이 있으면 `npm run check`, `npm run preview`도 같습니다. 생성 결과만으로 화면 검수를 완료했다고 판정하지 않습니다.

정보 원장은 `research/poe2-1.0/data.json`, 배포 HTML은 루트 3개입니다. 일반 변경은 소스·원장 편집 → 검사 → 실제 UI 검수 → 배포 순서입니다. 상세 절차는 [작업 재개·배포](docs/HANDOFF.md), 조사 규칙은 [AGENTS.md](AGENTS.md)를 참고하세요.

HTML은 서버 없이도 열람할 수 있지만 출처·원격 이미지는 인터넷 연결이 필요합니다. 정보 기준일은 항목별로 다릅니다. PoE2DB 자료 출처·[CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) 표시를 보존합니다. 게임 데이터와 원문 권리는 각 권리자에게 있습니다. 비공식 조사이며 출시 버전의 실제 성능을 보증하지 않습니다.
