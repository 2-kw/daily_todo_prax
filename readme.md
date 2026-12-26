# React Native + TypeScript 개발 환경 세팅

## 1. 프로젝트 기술 스택

| 기술 | 버전 |
|-|-|
| Expo | 	~58.1.5 (SDK 58) |
| React | 19.3.0 |
| React Native | 0.88.2 |
| TypeScript | ~6.0.3 |
| Java (JDK) | 25 |
| Spring Boot | 4.2.1 |

## 2. 필수 프로그램 설치

| 프로그램 | 역할 | 다운로드 |
| IntelliJ IDEA | 백엔드 및 TypeScript, React Native 코드 편집 | [다운로드](https://www.jetbrains.com/idea/download/?section=windows) |
| Node.js |JavaScript 실행 환경 | [다운로드](https://nodejs.org/en/download) |
| npm | 패키지 및 의존성 관리 | Node.js 설치 시 포함 |
| Android Studio | Android SDK 및 가상 기기 관리 | [다운로드](https://developer.android.com/studio) |

### 2-1. Android Studio 설치

1. [다운로드 페이지 접속](https://developer.android.com/studio)
![img.png](/image/android_studio_01.png)

2. 설치 중 Android Virtual Device(AVD) 옵션이 표시되면 함께 선택
![img.png](/image/android_studio_02.png)

3. 설치하기
![img.png](/image/android_studio_03.png)

4. Android Studio 실행

5. 최초 실행 시 Setup Wizard에서 Standard를 선택

6. 라이선스에 동의하고 Android SDK 및 구성 요소 설치를 완료
![img.png](/image/android_studio_04.png)

## 3. Android SDK 설정

### 3-1. SDK Platforms

1. Android Studio 초기 화면의 `More Actions → SDK Mana  ger` 메뉴로 이동
![img.png](/image/android_studio_05.png)

2. 에뮬레이터용 Android 버전의 플랫폼을 설치
![img.png](/image/android_studio_06.png)

### 3-2. SDK Tools

- SDK Tools 탭에서 다음 구성 요소를 확인
  - Android SDK Platform-Tools (adb 포함)
  - Android Emulator
  - Android SDK Build-Tools
  - Android SDK Command-line Tools (latest)

![img.png](/image/android_studio_07.png)

## 4. Windows 환경 변수 설정

### 4-1. ANDROID_HOME 등록

```text
일반적인 기본 경로
C:\Users\사용자명\AppData\Local\Android\Sdk
```

1. Windows 검색창에 시스템 환경 변수 편집을 입력하여 실행
2. 환경 변수 버튼을 클릭
3. 사용자 변수 영역에서 새로 만들기를 선택

![img.png](/image/android_studio_08.png)

### 4-2. Path 설정

- 사용자 변수의 Path → 편집 → 새로 만들기를 선택하고 아래 두 경로를 추가

```text
C:\Users\user\AppData\Local\Android\Sdk\platform-tools
C:\Users\user\AppData\Local\Android\Sdk\emulator
```

## 5. 안드로이드 에뮬레이터 설정

### 5-1. 가상 기기 생성

1. Android Studio 초기 화면에서 `More Actions → Virtual Device Manager`를 선택
2. `+` 버튼을 선택
![image](/image/android_studio_09.png)
3. Phone 카테고리에서 기기를 선택(예: Pixel 7)
![img.png](/image/android_studio_10.png)
4. `finsh`를 눌러 가상기기 설치

### 5-2. 에뮬레이터 실행

1. Device Manager에서 생성된 기기 옆의 실행(▶) 버튼
![img.png](/image/android_studio_11.png)

## 6. IntelliJ 프론트엔드 의존성 설치

### 6-2. package.json을 이용한 의존성 설치
![img.png](/image/android_studio_12.png)

- 위 사진처럼 설정 후 실행

## 7. Frontend Run Configuration 설정

![img.png](image/android_studio_13.png)

- 위 사진처럼 설정 후 실행

## expo go에서 실행

- 정상 실행 후 화면

![img_1.png](image/android_studio_14.png)