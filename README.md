# 1. electron.js 를 활용한 데스크톱 앱 개발

![Badge](https://img.shields.io/badge/Licence-GPL-1177AA.svg?style=flat-round)
![Badge](https://img.shields.io/badge/Python-3-1177AA.svg?style=flat-round)
![Badge](https://img.shields.io/badge/Version-0.0.1-1177AA.svg?style=flat-round)

## 1) Introduction

Python Backend 를 활용한 electron desktop 개발 기본 Form 제공

<details>
  <summary>폴더구조</summary>

```sh
path/
  ├── package.json
  ├── src/
  │   ├── main.js  # 애플리케이션의 진입점
  │   ├── api/
  │   ├── components/
  │   ├── constants/
  │   ├── css/
  │   ├── pages/
  │   ├── routes/
  ├── public/
  │   ├── index.html  # 웹 앱의 기본 HTML
  ├── .gitignore
  ├── README.md
```

</details>

### (1) Features

- 정형화: 높은 생산성을 위해 electron과 python backend 정형화를 통해 개발 효율성을 증진
- 체계화: 체계적인 문서화 적용

## 2) Installation

1. 저장소 복제(Clone the repository)
   electron 이라는 이름으로 repository 복제

```sh
git clone https://gitlab.cjcho.site/development/example/electron/py_backend  electron
cd electron
```

2. 환경구축

```sh
# electron 환경 구축
npm install

# python 환경 구축
conda create -n electron python=3.9
conda activate electron
pip install fastapi uvicorn pyinstaller

```

main.js 수정(44 line)
python 경로 수정(아래는 경로 확인 명령어)

- windows: where python
- linux: which python

## 3) 배포

```sh
# python 배포
pyinstaller --onefile server.py
pyinstaller --noconsole server.py # 추천
pyinstaller --noconsole --onedir server.py

# electron 배포
npm run electron:build
```

## Usage

```
npm run electron:start
```

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## Authors

- **Chang Je, cho** - qkdrk7777775@gmail.com
