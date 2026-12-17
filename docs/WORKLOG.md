# 프로젝트 작업 기록 & 대화 요약 (`redsunset.github.io`)

이 문서는 `redsunset.github.io` 저장소의 작업 히스토리, AI 에이전트와의 주요 대화 핵심 내용, 그리고 전체 진행 과정을 정리하는 살아있는 기록(Worklog)입니다.

---

## 1. 프로젝트 개요

- **저장소**: [`redsunset/redsunset.github.io`](https://github.com/redsunset/redsunset.github.io)
- **브랜치**: `main`
- **주요 파일**:
  - `index.html`: **redsunset Developer Hub** 메인 페이지 (모던 다크/라이트 개발자 허브, 프로젝트·아카이브·WoW 공략 서고 연결)
  - `og-image.jpg`: SNS 공유용 Open Graph 배너 이미지 (`1344×756`)
  - `WORKLOG.md`: 프로젝트 진행 히스토리 및 대화 핵심 요약 문서
  - `docs/archive/README.md`: 오래된 작업 기록 보관 아카이브 인덱스
  - `AGENTS.md`: AI 에이전트 작업 규칙 (WORKLOG.md 업데이트 및 아카이브 기준 포함)

---

## 2. 전체 과정 요약 (Timeline)

### Phase 1. GitHub Pages 초기 구축 (`2026-12-09`)
| 커밋 | 시각 (KST) | 내용 |
| :--- | :--- | :--- |
| `46d9f7b` | 2026-12-09 16:59 | `index.html` 최초 생성 (기본 HTML/CSS 골격 및 테마 변수 정의) |
| `177fc26` | 2026-12-09 17:00 | `index.html` 전체 UI 및 인터랙션 완성 (일식 그래픽, 파티클 애니메이션, 공허 폭주 토글, 3단 포털 카드) |
| `2ea7796` | 2026-12-09 19:11 | 메인 CTA 버튼(`연대기 입장 (GitHub)`) 링크를 실제 저장소 URL로 연결 |

### Phase 2. CLI 작업 환경 점검 및 Git 커밋/푸시 준비 (`2026-12-10`)
1. **모델 및 추론 강도(Effort) 조정**
   - 에이전트는 현재 세션의 모델/추론 강도를 직접 변경할 수 없으므로, CLI 슬래시 명령어(`/model`, `/effort medium`)를 안내.
   - 사용자가 모델을 **Gemini 4 Neon (Medium)** 으로 전환.
2. **Git 커밋·푸시 가능 여부 점검**
   - 원격 저장소 `origin` (`https://github.com/redsunset/redsunset.github.io.git`) 및 `main` 브랜치 동기화 상태 확인.
   - `gh auth git-credential` 자격 증명 도우미가 정상 연결되어 있음을 확인.
   - `user.name` (`redsunset`)은 설정되어 있었으나 `user.email`이 비어 있는 상태임을 발견.
3. **Git 작성자 이메일 설정 완료**
   - 이전 커밋 이력과 동일하게 저장소 `user.email`을 `redsunset1203@gmail.com`으로 설정하여 바로 커밋·푸시할 수 있는 환경 완성.
4. **작업 히스토리 문서화 및 관리 규칙 수립**
   - 대화 핵심 내용과 작업 이력을 정리한 `WORKLOG.md` 단일 파일 생성 및 커밋·푸시(`3680c23`).
   - 토큰 효율을 고려해 매 턴 자동 기록 대신, 의미 있는 작업·커밋 전에 업데이트 여부를 제안하는 절충안을 `AGENTS.md` 프로젝트 규칙으로 등록.
   - 오래된 기록 분리 보관용 `docs/archive/README.md` 아카이브 구조 추가 및 규칙 반영.
5. **사이트 구조 분리 및 메인 페이지 개편**
   - `redsunset.github.io`는 메인/개발 허브로 유지하고, WoW 공략 전용 저장소 [`redsunset/wow-chronicles`](https://github.com/redsunset/wow-chronicles)를 별도 생성해 GitHub Pages(`https://redsunset.github.io/wow-chronicles/`) 활성화 완료(`2b2dd57`).
   - `index.html`을 모던 다크/라이트 개발자 허브 디자인으로 전면 개편하고, 모든 허브 카드(`주요 프로젝트`, `WoW 공략 서고`, `작업 기록`)에 실제 링크 연결.
   - 두 저장소 모두 SVG 파비콘, 모바일 터치·여백·성능 최적화, 전용 OG 배너(`og-image.jpg`) 및 Open Graph / Twitter Card / Canonical 메타 태그 적용.
   - `wow-chronicles`에도 독립된 `WORKLOG.md` · `AGENTS.md` · `docs/archive/` 체계를 분리 구축.
6. **CLI 멀티 워크스페이스 및 `/browser` MCP 환경 구축**
   - `agy` 실행 시 `redsunset.github.io`와 `wow-chronicles` 두 저장소를 함께 열 수 있도록 `--add-dir` / `/add-dir` 및 셸 함수 자동 연결 방식 정리.
   - 최신 데이터를 에이전트가 직접 검증할 수 있도록 WSL2에 Node.js + Chrome + `chrome_devtools` MCP(`chrome-devtools-mcp`) 환경 구성 완료.

### Phase 3. 아키텍처 패턴 학습 및 사이트 구조 검토 (`2026-12-14`)
- **MVC vs MVVM 비교 학습**:
  - **MVC**: Controller가 입력을 받아 Model을 갱신하고 View를 직접 지정. 단순하고 직관적이나 규모가 커지면 Controller가 비대해지고 테스트가 어려워짐.
  - **MVVM**: ViewModel과 데이터 바인딩/상태 관찰로 View를 자동 갱신. View와 로직 결합도가 낮아 단위 테스트에 유리하지만, 단순 프로젝트에서는 보일러플레이트·설계 부담(오버엔지니어링)이 될 수 있음.
- **두 사이트 적용 결론**:
  - `redsunset.github.io`: 관리할 UI 상태가 거의 없으므로 MVC/MVVM을 도입하지 않고 **현재의 단순 정적 HTML/CSS + 최소 Vanilla JS 구조 유지**.
  - `wow-chronicles`: 현재는 **데이터 분리(`data/*.js`) 기반 정적 구조 유지**. 추후 Forever/Classic 공략 및 복잡한 인터랙션이 커지면 **MVVM 계열(Vue/Svelte) 또는 Astro**로 전환 검토.
- **Vue 3 MVVM 학습 일지 (`dev-study-log`) 신규 구축 및 허브 연결**:
  - 별도 저장소 [`redsunset/dev-study-log`](https://github.com/redsunset/dev-study-log) 생성(Vue 3 + TypeScript + Vite MVVM 구조, 마크다운 일지·검색/필터/통계·SVG 시각적 사용 가이드 탭·GitHub Actions 자동 배포).
  - `redsunset.github.io/index.html` 메인 허브를 2×2 카드 그리드로 개편하고 `개발 학습 일지(/dev-study-log)` 링크 연결 완료.

### Phase 4. WoW 증강 체스 (`wow-augment-chess`) 허브 연결 (`2026-12-16`)
- **결론**: React + TypeScript + Vite 기반 PvE 로그라이크 증강 체스 [`redsunset/wow-augment-chess`](https://github.com/redsunset/wow-augment-chess)를 독립 저장소로 생성·GitHub Pages 배포(`https://redsunset.github.io/wow-augment-chess/`)하고, 메인 허브에 바로가기 버튼 및 프로젝트 카드 추가.
- **변경 파일**: `index.html`, `docs/WORKLOG.md`
- **다음 할 일**: 게임 플레이 테스트 및 추가 보스·증강 확장 시 허브 설명 업데이트.

### Phase 5. ROFL 내전 보드 (`lol-inhouse-board`) 허브 연결 (`2026-12-17`)
- **결론**: 100% 브라우저 로컬 LoL `.rofl` 내전/개인 전적 분석기 [`redsunset/lol-inhouse-board`](https://github.com/redsunset/lol-inhouse-board) (`https://redsunset.github.io/lol-inhouse-board/`)를 메인 허브의 히어로 버튼, 프로젝트 카드(`06 items`), 푸터, `README.md` 표에 연결.
- **변경 파일**: `index.html`, `README.md`, `docs/WORKLOG.md`
- **다음 할 일**: 신규 프로젝트 추가 또는 주요 기능 개편 시 허브 카드 최신화.

---

## 3. 대화 핵심 정리

- **CLI 모델 변경 방법**: 현재 대화의 모델이나 추론 강도는 채팅창에서 `/model` 또는 `/effort <level>` 명령으로 직접 변경한다.
- **Git 설정 상태**:
  - `user.name`: `redsunset`
  - `user.email`: `redsunset1203@gmail.com`
  - 인증 방식: GitHub CLI (`gh auth git-credential`)
- **사이트 역할 분리 결정**:
  - `redsunset.github.io`: 메인 허브 / 개발 작업용
  - [`redsunset.github.io/wow-chronicles/`](https://redsunset.github.io/wow-chronicles/): World of Warcraft 직업별 공략·PvE 컨텐츠 전용 사이트 (`redsunset/wow-chronicles` 저장소)
- **문서 관리 원칙** (`AGENTS.md` 등록 완료):
  - 당분간 `WORKLOG.md` 단일 파일로 유지하고, 문서가 200~300줄 이상 커지면 오래된 기록을 [`docs/archive/`](docs/archive/README.md)로 분리.
  - 매 턴 자동 누적 대신, 의미 있는 변경을 커밋·푸시하기 전에 업데이트 여부를 먼저 확인하고 결론·변경 파일·다음 할 일 위주로 간결하게 기록.
- **CLI 작업 환경 (WSL2)**:
  - **멀티 워크스페이스**: `agy --add-dir` / `/add-dir` 또는 `~/.bashrc` 셸 함수로 `redsunset.github.io` ↔ `wow-chronicles` 자동 동시 연결.
  - **브라우저 에이전트 (`/browser`)**: WSL2에 Node.js + Chrome 설치 및 `agy mcp add chrome_devtools -- npx -y chrome-devtools-mcp@latest` 등록 완료 (`agy` 재시작 후 활성화).
- **아키텍처 방향 결정 (`2026-12-14`)**:
  - 정적 GitHub Pages 특성상 전통적 서버 MVC는 부적합하며, 단순 프로젝트에 MVVM을 억지 적용하지 않음.
  - `redsunset.github.io`는 현 정적 구조 유지(필요 시 SSG), `wow-chronicles`는 현 데이터 분리 구조 유지 후 확장 시 MVVM 계열/Astro 검토.

---

## 4. 향후 작업 예정 (To-Do)

- [x] `WORKLOG.md` 및 `AGENTS.md` 커밋 및 원격 저장소(`origin/main`) 푸시
- [x] `docs/archive/` 아카이브 구조 생성 및 `AGENTS.md` 반영
- [x] `redsunset/wow-chronicles` 별도 저장소 생성·GitHub Pages 배포 및 메인 포털 연결
- [x] 메인 `index.html` 모던 개발자 허브 디자인 개편 및 전 카드 링크 연결
- [x] 파비콘, 모바일 UX, SNS 공유(OG 이미지·메타 태그) 최적화
- [x] CLI 멀티 워크스페이스 및 WSL2 `/browser` (`chrome_devtools` MCP) 환경 구축
- [x] Vue 3 MVVM 개발 학습 일지(`redsunset/dev-study-log`) 구축·GitHub Pages 배포 및 메인 허브 연결
- [x] WoW 증강 체스(`redsunset/wow-augment-chess`) 구축·GitHub Pages 배포 및 메인 허브 연결
