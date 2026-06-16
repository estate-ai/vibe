<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

1. 사용자가 PLANNING.md 에 맞게 바이브 코딩을 요청한다.
2. PLANNING.md 에 있는 이미지들은 project/docs/assets 안에 있으므로 참고한다.
3. project/src/app 안에 project/src/app/`자기모델명-숫자` 폴더를 만들고, 그 안에 필요한 공통ui 컴포넌트는 \_components/ui 폴더 안에, 큰 규모의 위젯들은 \_components/widget 폴더 안에 만들며, 더미데이터는 \_components/fixture 폴더 안에 만든다. /main, /..., /... 식으로 페이지 주소별 폴더를 만들며 진행한다.
4. project/src/app/`자기모델명-숫자` 밖은 수정이 불가능하다. 단 필요한 패키지는 자유롭게 추가설치할 수 있으며, 차트는 recharts를 쓴다.
5. PLANNING은 구체적인 UX가 없는 초안이므로 꼼꼼하게 더 추가할 수 있다. 가령 온보딩에서 주고 받는 질문, 사용자 분류 방식, form에 들어갈 요소 등등
6. 실제 외부 API를 연결할 필요는 없지만 최대한 실제 UX가 보이도록 만든다.
7. 디자인은 라이트 모드를 기준으로 하며 불필요한 그라데이션은 넣지 않는다.
8. 자신이 만든 project/src/app/`자기모델명-숫자`폴더 외의 project/src/app/`자기모델명-숫자`폴더는 읽지 않는다.(디자인 컨닝 금지!)
9. 작업을 완료한 후 project/src/app/page.tsx 안에 최소수정으로 자신이 만은 페이지 링크를 추가한다. project/src/app/`자기모델명-숫자`/README.md 에는 자신의 프로젝트에 대한 상세한 설명을 쓴다.
