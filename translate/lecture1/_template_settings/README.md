# React + Vite

이 템플릿은 Vite에서 HMR과 몇 가지 Oxlint 규칙으로 React를 동작시키기 위한 최소한의 설정을 제공합니다.

현재 두 가지 공식 플러그인을 사용할 수 있습니다.

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react)는 [Oxc](https://oxc.rs)를 사용합니다.
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc)는 [SWC](https://swc.rs/)를 사용합니다.

## React Compiler

개발 및 빌드 성능에 미치는 영향 때문에 이 템플릿에서는 React Compiler가 활성화되어 있지 않습니다. 추가하려면 [이 문서](https://react.dev/learn/react-compiler/installation)를 참고하세요.

## Oxlint 설정 확장

프로덕션 애플리케이션을 개발한다면, 타입 인식 lint 규칙을 활성화한 TypeScript 사용을 권장합니다. TypeScript와 Oxlint의 TypeScript 관련 규칙을 프로젝트에 통합하는 방법은 [TS 템플릿](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)을 확인하세요.
