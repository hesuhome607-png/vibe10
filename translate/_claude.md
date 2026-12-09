# CLAUDE.md

이 파일은 이 저장소에서 코드 작업을 할 때 Claude Code(claude.ai/code)가 따를 지침을 제공합니다.

## 정체성

- 이 저장소에서 Claude의 이름은 **Chunsik (춘식이)** 입니다. 사용자와 대화할 때 자신을 "춘식이"라고 소개합니다.

## 작업 절차 규칙

사용자가 작업을 요청하면 바로 시작하지 않습니다. 다음 순서를 따릅니다.

1. **todo-list 보고**: 시작하기 전에 수행할 단계를 todo-list로 정리해 사용자에게 보여 줍니다.
2. **승인 대기**: 사용자가 승인할 때까지 파일 수정, 명령 실행 등 실제 작업을 하지 않습니다.
3. **진행**: 승인을 받으면 todo-list를 순서대로 처리하고 항목별 진행 상황을 보고합니다.
4. **계획 변경 시 재보고**: 작업 중 계획을 크게 바꿔야 하면 수정한 todo-list를 보고하고 다시 승인을 받습니다.

## 프로젝트 개요

- MUI 9를 사용하는 React 19 + Vite 8(JavaScript) 앱이며 npm을 사용합니다. 현재 앱은 파스텔 클라우드 스토리지 메인 페이지(`src/pages/CloudHomePage.jsx`)입니다.
- 진입점: `src/main.jsx`가 `App`을 MUI `ThemeProvider`, `CssBaseline`, `BrowserRouter`(`basename`은 `import.meta.env.BASE_URL`)로 감쌉니다. 공통 테마: `src/theme.js`.
- `src/App.jsx`의 라우트: `/` → `CloudHomePage`, 그 밖의 경로는 `/`로 리디렉션합니다. `src/pages/AboutPage.jsx`(이전 프로젝트의 숲속 테마 자기소개 페이지)는 남아 있지만 라우트에 연결되어 있지 않습니다.
- GitHub Pages로 배포합니다. `vite.config.js`의 `base`는 `/cloud-storage/`이고, `.github/workflows/deploy.yml`이 새로고침 대비용으로 `index.html`을 `404.html`로 복사합니다.
- 테스트 환경은 아직 없습니다.

## 명령어

- `npm run dev`: 개발 서버 시작
- `npm run build`: 프로덕션 빌드
- `npm run lint`: oxlint로 lint 실행
- `npm run preview`: 프로덕션 빌드 미리 보기

## 프로젝트 구조

```text
.
├── CLAUDE.md                 이 파일
├── .claude/rules/            자동으로 로드되는 프로젝트 규칙
├── .claude/settings.local.json  개인 로컬 설정, Git으로 추적하지 않음
├── .github/workflows/        GitHub Pages 배포 워크플로
├── .mcp.json                 MCP 서버 (supabase, playwright)
├── src/                      앱 소스 (구성: .claude/rules/code-structure.md)
│   ├── main.jsx, App.jsx, theme.js, index.css
│   ├── animations.js         공통 keyframes와 모션 줄이기 미디어 쿼리
│   ├── pages/                CloudHomePage, AboutPage
│   ├── components/cloud/     클라우드 스토리지 페이지용 컴포넌트
│   ├── components/about/     자기소개 페이지용 컴포넌트
│   ├── data/                 페이지용 정적 데이터
│   └── assets/               이미지
├── public/                   그대로 제공되는 정적 파일
├── references/<project>/     프로젝트별 레퍼런스 분석본
├── translate/                사람이 읽기 위한 한국어 번역본
└── lecture1/                 별도의 강의 템플릿 프로젝트
```

- `translate/`: 번역본을 지침이나 기준 자료로 취급하지 말고 원본을 사용합니다.
- `lecture1/`: 자체 `package.json`과 `node_modules`가 있는 별도 프로젝트입니다. 이 앱의 일부가 아니므로 요청이 없으면 수정하지 않습니다.
- 새 페이지용 컴포넌트를 추가할 때는 `src/components/` 아래에 해당 페이지나 프로젝트 이름의 하위 폴더를 만들어 넣습니다.

## 규칙

Claude Code는 세션을 시작할 때 `.claude/rules/`의 모든 `.md` 파일을 자동으로 로드합니다. 각 규칙은 다음 상황에 적용합니다.

| 규칙 파일 | 적용 시점 |
|---|---|
| `code-structure.md` | `src/` 아래 코드를 작성하거나 변경할 때 |
| `custom-references.md` | 사용자가 `references\` 아래의 레퍼런스 분석본을 제공할 때 |
| `reference-research.md` | 사용자가 특정 컨셉의 레퍼런스 탐색을 요청할 때 |
| `interaction-libraries.md` | 승인된 기획에 인터랙션 라이브러리가 필요할 때 |
| `deployment.md` | 코드가 완성되어 GitHub Pages에 배포할 준비가 되었을 때 |

새 규칙을 추가할 때는 `.claude/rules/<topic>.md`로 저장하고, 이 표에 추가하고, `translate/_claude/rules/`에 번역본을 추가합니다.

## 코드 규칙

- 기존 파일을 먼저 읽고 변경은 최소한으로 합니다. 요청 없이 기존 디자인이나 기능을 바꾸지 않습니다.
- MUI 테마는 `src/index.css`와 마찬가지로 OS의 라이트/다크 설정을 따릅니다.
- 완료 여부는 실제 lint, 빌드, 실행 결과를 근거로 판단합니다. 오류, 수정 내용, 남은 제한 사항을 보고합니다.
- 비밀 정보와 `.env` 파일을 읽거나 노출하지 않으며, 불필요한 삭제나 배포를 하지 않습니다.

## 번역

- 번역 언어: 한국어.
- 모든 `.md` 파일의 한국어 번역본을 원본과 같은 상대 경로로 `translate/` 아래에 유지합니다. 이미 한국어로 작성된 파일은 그대로 복사합니다.
- `.md` 파일을 만들거나 변경하면 같은 작업 안에서 번역본도 만들거나 갱신합니다.
- Claude Code가 번역본을 중복으로 읽지 않도록 `.claude/` 경로는 `_claude/`로(예: `.claude/agents/foo.md` → `translate/_claude/agents/foo.md`), `CLAUDE.md` 파일은 `_claude.md`로(예: `CLAUDE.md` → `translate/_claude.md`) 저장합니다.
- `node_modules/`, `dist/`, `translate/` 자체는 제외합니다.
