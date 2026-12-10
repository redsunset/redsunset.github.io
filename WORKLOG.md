# 프로젝트 작업 기록 & 대화 요약 (`redsunset.github.io`)

이 문서는 `redsunset.github.io` 저장소의 작업 히스토리, AI 에이전트와의 주요 대화 핵심 내용, 그리고 전체 진행 과정을 정리하는 살아있는 기록(Worklog)입니다.

---

## 1. 프로젝트 개요

- **저장소**: [`redsunset/redsunset.github.io`](https://github.com/redsunset/redsunset.github.io)
- **브랜치**: `main`
- **주요 파일**:
  - `index.html`: **"한밤의 연대기 | GitHub Pages"** 테마의 랜딩 페이지 (태양샘 일식 & 룬 마법진, 빛/공허 파티클 캔버스, 공허 폭주 모드 토글, 3단 포털 카드 구성)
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
5. **사이트 구조 분리 및 메인 페이지 업데이트**
   - `redsunset.github.io`는 메인/개발 허브로 유지하고, WoW 공략 전용 저장소 [`redsunset/wow-chronicles`](https://github.com/redsunset/wow-chronicles)를 별도 생성해 GitHub Pages(`https://redsunset.github.io/wow-chronicles/`) 활성화 완료.
   - `index.html` 푸터 저작권 이름을 `redsunset`으로 수정하고, 3번째 포털 카드를 `WoW 공략 서고` 링크로 연결.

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

---

## 4. 향후 작업 예정 (To-Do)

- [x] `WORKLOG.md` 및 `AGENTS.md` 커밋 및 원격 저장소(`origin/main`) 푸시
- [x] `docs/archive/` 아카이브 구조 생성 및 `AGENTS.md` 반영
- [x] `redsunset/wow-chronicles` 별도 저장소 생성·GitHub Pages 배포 및 메인 포털 연결
- [ ] `index.html` 내 남은 플레이스홀더 영역 업데이트
  - [x] 하단 푸터 저작권 문구 (`YOUR NAME` → `redsunset`)
  - [ ] 남은 포털 카드(`모험가 소개`, `주요 프로젝트`) 링크 및 세부 페이지 연결
- [ ] `wow-chronicles` 하위 공략 페이지(직업별 공략, PvE 컨텐츠, 애드온·팁) 구조 확장
