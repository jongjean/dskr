# dskr (DeepSeek Korean Engine) - v0.1

DeepSeek API를 활용한 한국어 학습 및 대화 엔진 프로젝트입니다.
본 프로젝트는 **Unity 메타버스 환경 탑재**를 목표로 하며, 웹과 Unity 간 동일한 Core 로직을 사용할 수 있도록 설계되었습니다.

![Version](https://img.shields.io/badge/version-0.1-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🚀 주요 특징 (Features)

*   **3-Layer Architecture**: UI / Core Logic / Transport Layer 분리로 플랫폼 이식성 극대화
*   **Secure Proxy**: Node.js 기반의 API Key 은닉 및 요청 중계 서버
*   **Web & Unity Ready**: 웹(JavaScript) 및 Unity(C#) 환경 동시 지원 구조
*   **Korean Optimized**: 한국어 학습 튜터 페르소나 기본 탑재

## 📂 프로젝트 구조

```text
dskr/
├── server/          # Node.js 프록시 서버 (API Key 보호)
├── client/          # 웹 클라이언트 (HTML/JS/CSS)
│   ├── js/core/     # 플랫폼 독립적 Core 로직
│   └── js/ui/       # 웹 UI 로직
├── unity-adapter/   # Unity 이식용 C# 스크립트 모음
└── docs/            # 개발 문서 및 가이드
```

## 🛠️ 설치 및 실행 (Installation)

### 1. 서버 설정
`.env` 파일 생성 및 API Key 입력 필요:
```bash
cd server
npm install
# .env 파일 생성: DEEPSEEK_API_KEY=your_key_here
node index.js
```

### 2. 웹 클라이언트 실행
브라우저에서 `http://localhost:3000` 접속 또는 웹 서버 배포.

## 🤝 라이선스 (License)
MIT License

## 👨‍💻 개발자 (Developer)
**UCON Creative** (jongjean)
