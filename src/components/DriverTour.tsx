'use client';

import { driver } from 'driver.js';

export function startDreamplexTour() {
  const driverObj = driver({
    showProgress: true,
    animate: true,
    overlayColor: '#000000',
    overlayOpacity: 0.55,
    nextBtnText: '다음 →',
    prevBtnText: '← 이전',
    doneBtnText: '완료하기 🎉',
    progressText: '{{current}} / {{total}} 단계',
    steps: [
      {
        element: '#tour-header',
        popover: {
          title: '드림플렉스 전화 온보딩',
          description: '학교 전화를 받기 위한 모든 것이 이곳에 있습니다. 실제 통화 기록에서 뽑은 질문과 답변으로 만들었습니다.',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '#tour-logo',
        popover: {
          title: '드림플렉스 브랜드 로고',
          description: '언제든 로고를 클릭하면 첫 화면으로 돌아옵니다.',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '#tour-search',
        popover: {
          title: '빠른 검색 (Ctrl + K)',
          description: "통화 중에도 Ctrl+K로 '세금계산서', '견적' 같은 단어를 바로 찾을 수 있습니다.",
          side: 'bottom',
          align: 'center',
        },
      },
      {
        element: '#tour-sidebar',
        popover: {
          title: '메뉴 구성',
          description: "벨이 울리면 '실전 데스크'의 3초 치트시트부터. 공부할 때는 맨 아래 '훈련'으로 가세요.",
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '#tour-main-content',
        popover: {
          title: '실제 통화 사례와 스크립트',
          description: '실제 통화 사례는 탭으로 전환해 볼 수 있고, 모범 스크립트는 소리 내 읽으면 됩니다.',
          side: 'top',
          align: 'center',
        },
      },
      {
        element: '#tour-toc',
        popover: {
          title: '온페이지 목차 (On this page)',
          description: '긴 문서에서 원하는 부분으로 바로 이동할 수 있습니다.',
          side: 'left',
          align: 'start',
        },
      },
    ],
  });

  driverObj.drive();
}

export function highlightCustomElement(elementId: string, title: string, description: string, side: 'top' | 'right' | 'bottom' | 'left' = 'bottom') {
  const driverObj = driver({
    animate: true,
    overlayColor: '#000000',
    overlayOpacity: 0.5,
  });

  driverObj.highlight({
    element: elementId,
    popover: {
      title,
      description,
      side,
    },
  });
}
